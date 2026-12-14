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
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project architecture
- Keep reusable discovery data and presentation in src/components/dhafra; routes compose these for a consistent editorial experience.
- DemoProvider owns browser-local sample saves, itineraries, demo bookings and Pass activity; do not imply real accounts without Cloud-backed storage.
- Discovery searches, categories, tabs and view modes use validated URL search state so navigation retains context.
- Region map uses react-zoom-pan-pinch behind a lazy ClientOnly boundary for safe SSR and anchored touch/wheel navigation.
- Dhafra AI uses planner.functions.ts for Gateway structured intent; planner.ts owns catalogue search, plan/edit/cost rules, with deterministic handling for explicit itinerary edits. Why: natural-language planning must not invent catalogue facts or restart existing trips.
- Event catalogue lives in src/components/dhafra/events-data.ts as typed data; statuses are computed from dates, seasonal/TBA entries stay 'seasonal'. Why: verified facts stay editable in one place.
- Demo bookings, interests and Pass transactions live in DemoProvider, persisted to localStorage (key dhafra-eye-demo-v1) with pure reducers in demo.ts covered by tests. Why: survives refresh without implying accounts.
- Activity pages use events_.$id_.activities.$activityId.tsx so they are not nested under the event page. Why: event page has no Outlet.
- Destination attractions, business and youth profiles live in src/components/dhafra/discovery-data.ts; explore_.$id resolves destination/business/youth by id. Why: one detail route, typed data.
- bookingOptions() in events-data.ts decides what every event can demo-book (non-past verified dates, TBA registration for seasonal). Why: one tested rule for all booking buttons.
- Mock UAE Pass state is a display name in localStorage (uae-pass.tsx), separate from DemoProvider. Why: no real auth.
- Itinerary checkout lives in src/components/dhafra/checkout.tsx; buildCheckout/chooseRegions/move/remove are pure in planner.ts with tests. Why: payment totals and regional variety are business rules.
