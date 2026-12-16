<!-- LOVABLE:BEGIN -->

> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.

<!-- LOVABLE:END -->

## Project structure

- Keep shared typography, colour roles and corner radii in `src/styles.css`; this keeps conference pages visually consistent.
- Use the shared `section-heading` utility for section titles; it matches Agenda's size at each breakpoint without changing page or card headings.
- Scroll reveals must not mutate React-owned DOM attributes; use the Web Animations API to avoid racing lazy-route hydration.
- Keep the original conference content and bilingual state in shared modules, and render the shared header and footer in the root layout; this preserves one coherent navigation and translation contract.
- Keep existing bundled media and document `?url` imports; new downloaded media uses asset pointers with absolute published-host URLs so it also resolves on alternate hosts.

- Keep the home-banner crop centred at every screen width; this keeps both the storm sky and the green savanna foreground in view without changing the banner dimensions or text alignment.
- Home Past editions photos live in `src/routes/index.tsx` as asset pointers with absolute published-host URLs (2021 `edition-2021-team-call.jpg`, 2024 `edition-2024-group.jpg`); the 2021 crop sits at `center 55%` so the whole laptop call grid, including the bottom tile row, stays in view; the Past editions page keeps text-only cards (owner choice).
- Assign each editorial photograph to one site location; check asset references before adding photos so page imagery does not repeat.
- Size the About banner for its seated and standing delegates on wide displays; this keeps their faces inside the crop.
- Point every Register button and the FAQ registration answer at `REGISTRATION_URL` in `src/lib/conference.ts`; this keeps one registration destination across the header, Home and FAQs.
