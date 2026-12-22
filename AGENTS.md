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
- Serve uploaded branding through an asset pointer and derive the local favicon from the same artwork, so the header and browser icon remain consistent.
