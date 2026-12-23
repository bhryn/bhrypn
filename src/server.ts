import "./lib/error-capture";

import { consumeLastCapturedError } from "./lib/error-capture";
import { renderErrorPage } from "./lib/error-page";

type ServerEntry = {
  fetch: (request: Request, env: unknown, ctx: unknown) => Promise<Response> | Response;
};

let serverEntryPromise: Promise<ServerEntry> | undefined;

async function getServerEntry(): Promise<ServerEntry> {
  if (!serverEntryPromise) {
    serverEntryPromise = import("@tanstack/react-start/server-entry").then(
      (m) => (m.default ?? m) as ServerEntry,
    );
  }
  return serverEntryPromise;
}

// h3 swallows in-handler throws into a normal 500 Response with body
// {"unhandled":true,"message":"HTTPError"} — try/catch alone never fires for those.
async function normalizeCatastrophicSsrResponse(response: Response): Promise<Response> {
  if (response.status < 500) return response;
  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) return response;

  const body = await response.clone().text();
  if (!isH3SwallowedErrorBody(body)) return response;

  console.error(consumeLastCapturedError() ?? new Error(`h3 swallowed SSR error: ${body}`));
  return new Response(renderErrorPage(), {
    status: 500,
    headers: { "content-type": "text/html; charset=utf-8" },
  });
}

function isH3SwallowedErrorBody(body: string): boolean {
  try {
    const payload = JSON.parse(body) as { unhandled?: unknown; message?: unknown };
    return payload.unhandled === true && payload.message === "HTTPError";
  } catch {
    return false;
  }
}

export default {
  async fetch(request: Request, env: unknown, ctx: unknown) {
    try {
      const url = new URL(request.url);
      if (url.pathname === "/events.ics" && (request.method === "GET" || request.method === "HEAD")) {
        return withSecurityHeaders(await calendarResponse(url, request.method === "HEAD"));
      }
      const handler = await getServerEntry();
      const response = await handler.fetch(request, env, ctx);
      return withSecurityHeaders(await normalizeCatastrophicSsrResponse(response));
    } catch (error) {
      console.error(error);
      return new Response(renderErrorPage(), {
        status: 500,
        headers: { "content-type": "text/html; charset=utf-8" },
      });
    }
  },
};

// Basic security headers on every page the server renders.
function withSecurityHeaders(response: Response): Response {
  const out = new Response(response.body, response);
  out.headers.set("X-Content-Type-Options", "nosniff");
  out.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  out.headers.set("X-Frame-Options", "SAMEORIGIN");
  out.headers.set("Permissions-Policy", "camera=(), microphone=(), geolocation=(), interest-cohort=()");
  return out;
}

// The subscribable calendar: /events.ics lists every dated event in Sanity, and
// /events.ics?event=<id> is one event, for an "Add to calendar" link.
async function calendarResponse(url: URL, headOnly: boolean): Promise<Response> {
  const [{ loadSiteContent }, { buildCalendar }] = await Promise.all([import("./content/sanity"), import("./content/ics")]);
  const content = await loadSiteContent();
  const all = content.fromCms ? content.events.filter((e) => e.id && e.isoDate) : [];
  const one = url.searchParams.get("event");
  const chosen = one ? all.filter((e) => e.id === one) : all;
  if (one && chosen.length === 0) return new Response("Event not found", { status: 404, headers: { "content-type": "text/plain; charset=utf-8" } });
  const body = buildCalendar(chosen.map((e) => ({
    id: e.id ?? "", title: e.title, date: e.isoDate ?? "", startTime: e.startTime ?? "", endTime: e.endTime ?? "",
    timeZone: e.timeZone ?? "", location: e.location, description: e.description, link: e.link,
  })));
  const headers: Record<string, string> = {
    "content-type": "text/calendar; charset=utf-8",
    "cache-control": "public, max-age=300, s-maxage=300",
  };
  if (one) headers["content-disposition"] = 'attachment; filename="bhrypn-event.ics"';
  return new Response(headOnly ? null : body, { status: 200, headers });
}
