<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

## Website architecture
- Keep shared navigation and footer in the root shell via network site components so all public pages share the selected design.
- Keep everything on one page: every nav and footer link is an in-page anchor (#home, #about, #leadership, #events, #contact) on the homepage, because separate pages mixed with anchors confused visitors. /events and /contact only redirect to their sections, so old links keep working.
- Keep draft content visibly marked and do not enable contact submission until real destinations are supplied, to avoid false membership confirmations.
- The people running the site are non-technical, so content comes from Sanity (Studio embedded at /studio from `src/studio/`, client-only; the home page reads published content in `src/content/sanity.ts` over Sanity's public HTTP API) and newsletter sign-ups go to a MailerLite embedded form through `src/content/mailerlite.ts`. Both are set in `src/site-config.ts` (MailerLite can also come from the MAILERLITE_FORM env var). Keep `src/content/defaults.ts` as the fallback when Sanity isn't set or can't be reached, and keep docs/editing-the-site.md in step with any schema change.
- Serve uploaded branding through an asset pointer and derive the local favicon from the same artwork, so the header and browser icon remain consistent.
