# DHAFRA EYE · عين الظفرة

**One region. One platform. Endless discoveries.**

DHAFRA EYE is a bilingual visitor-discovery and trip-planning prototype for Al Dhafra, Abu Dhabi. It brings regional places, heritage, events, local-business concepts and community experiences into one connected visitor journey—from exploring a destination to building and saving a practical itinerary.

The project addresses a discovery gap: information about a large, diverse region can be spread across separate destinations, event listings and business pages. DHAFRA EYE demonstrates how one regional guide could help visitors find relevant experiences while giving local businesses, young people and regional stakeholders a clearer place in the visitor journey. It is a prototype, not an official government service or a measurement of regional economic impact.

For the detailed feature walkthrough, implementation evidence, user feedback and limitations, see [JUDGES.md](./JUDGES.md).

## Who it is for

- **Visitors and residents** planning a day out or a multi-day trip across Al Dhafra.
- **Families, heritage and nature visitors** looking for experiences suited to their interests and party.
- **Local-business and community stakeholders** who want to understand how regional discovery could connect visitors with local offerings.
- **Regional decision-makers** evaluating a possible visitor-insights dashboard concept.

The community focus is to make discovery more connected and inclusive, surface local experiences, and represent youth and community opportunities. The application does not claim partnerships, official deployment or measured economic outcomes.

## Explore seven destinations

| Destination | Examples of the regional story |
| --- | --- |
| **Liwa** | Oasis and desert heritage, dunes, festivals and date-related experiences |
| **Madinat Zayed** | Community destinations, markets, camel heritage and cultural events |
| **Sir Bani Yas Island** | Wildlife, beaches and outdoor experiences |
| **Ruwais & Al Dhannah** | Neighbourhood shopping, cafés and community destinations |
| **Al Mirfa** | Coast, beaches and water-based activities |
| **Delma Island** | Island heritage, museums and maritime experiences |
| **Ghayathi** | Agriculture and community discovery |

## Visitor experience

- **Explore:** Browse destination pages, attractions and business listings; use search, category filters, view modes and the regional map. Navigation state is retained in validated URL search parameters.
- **Events & festivals:** Explore a curated event catalogue and event activities. Dates and statuses are computed from the available event data; seasonal or unannounced entries remain marked accordingly.
- **Dhafra AI itinerary planner:** Describe dates, group size, interests, pace, destinations and budget in natural language. The planner uses an AI language service to interpret the request into structured intent, then builds an itinerary from the application's catalogue. It can also search the catalogue and update an existing plan.
- **Khalas dates discovery:** A specific Liwa Festival/Khalas dates scenario opens its prepared vendor-finding interaction inside the Dhafra AI chat. The demonstration uses supplied demo data; it does not verify a real festival stall or invent a seller.
- **Dhafra Lens:** Try the prepared Mezairaa Fort heritage-guide path, read the bilingual story and listen to narration through the device's browser speech voices. This is a prepared demonstration, not general image recognition.
- **My Dhafra:** Save places and events, keep an itinerary, and review demonstration bookings and Pass activity. Visitor demo data is stored in this browser under `dhafra-eye-demo-v1`.
- **Dhafra Pass:** Explore the prototype points and activity experience. Points, attendance and rewards are demo state, not live merchant rewards.
- **Youth & community:** Discover community and youth opportunity profiles. Illustrative profiles are not verified real people or organisations.
- **English and Arabic:** The visitor application and portal selection support English and Arabic, including right-to-left layout.

### How Dhafra AI works

Dhafra AI is an implemented, interactive planning feature—not a static response mockup. A server function sends the visitor's message and a bounded summary of the current itinerary to the Lovable AI Gateway, requesting structured intent such as plan, edit, search or no action. The prompt includes the existing attractions, businesses and events catalogue and instructs the model not to invent catalogue facts.

The application then applies local planning rules: it chooses catalogue items by region and interest, respects dates and family suitability, organizes activities by time of day, estimates known prices from catalogue values, and adds approximate regional travel notes. Editing an existing trip (for example, relaxing its pace, changing an activity, or seeking a cheaper plan) and checkout totals are handled by deterministic application logic. If the language service is unavailable, the built-in intent fallback keeps basic planning and search available and indicates that fallback in the conversation.

Bookings and checkout shown in the prototype do not contact operators, collect payment or create valid admissions. Values marked estimated or unknown remain identified as such.

## Government and administration prototypes

The separate **Government Portal** has a demonstration sign-in and eight dashboard sections: Overview, Visitor Insights, Destination Performance, Events & Festivals, Local Business Impact, Youth & Community, Dhafra Pass Insights and AI Regional Insights. Its charts and dashboard metrics are illustrative sample data, not official or live government statistics.

The separate **Admin/content-management area** supports editing destinations, attractions, businesses and events, plus image upload, through Supabase-backed server functions when configured. Administrator access uses a server-checked access code and session; it is not UAE PASS. The admin sample dashboard is explicitly illustrative. A separate recorded-activity view can use configured Supabase event data; it represents application activity only, not verified visits or regional statistics.

## What is implemented and what is simulated

| Area | Current scope |
| --- | --- |
| Discovery, destination pages, events, map, bilingual visitor UI | Implemented against the local catalogue and application routes |
| Dhafra AI itinerary interpretation and catalogue-based plan generation | Interactive AI-assisted flow with deterministic catalogue, planning, editing and cost rules |
| Khalas vendor-finding interaction | Prepared demonstration data and flow; not a verified real vendor lookup |
| Dhafra Lens | Prepared Mezairaa Fort guide; uploaded photos do not receive general landmark recognition |
| Visitor sign-in and Government Portal sign-in | Demonstration flows; no UAE PASS authentication or real user identity |
| Bookings, checkout, QR tickets and Dhafra Pass rewards | Simulated local interactions; no payment, operator reservation, valid ticket or live redemption |
| Government dashboard figures | Illustrative prototype data, not official statistics |
| Admin-managed catalogue and image storage | Supabase-backed integration when project services and server credentials are configured |

## Technology and architecture

- **Application:** React 19, TypeScript, TanStack Start and TanStack Router.
- **UI:** Tailwind CSS v4, Radix UI primitives, Lucide icons and Recharts.
- **AI:** `@lovable.dev/ai-gateway`, called from server functions; the current itinerary intent model is `openai/gpt-6-astra`.
- **Data services:** Supabase client/server integrations, Drizzle schema and SQL migrations. Catalogue seed data and demo visitor state also live in the application; demo saves, trips, bookings and Pass transactions use browser `localStorage`.
- **Other libraries:** TanStack Query, `react-zoom-pan-pinch`, `qrcode.react`, Zod, Vitest and Testing Library.
- **Build/runtime:** Vite with the Lovable TanStack configuration and Nitro's Cloudflare-oriented build target.

Useful source areas:

```text
src/routes/                    Visitor, portal, Government and admin routes
src/components/dhafra/         Catalogue, event data, planner, checkout and demo state
src/components/dashboard/      Government dashboard navigation and sections
src/components/lens/           Prepared heritage guide and audio controls
src/data/                      Illustrative Government dashboard dataset
src/lib/                        Server functions, admin and Lens helpers
src/integrations/supabase/     Supabase client, auth and database integration
src/test/                       Planner, discovery, events and routing tests
src/styles.css                  Shared design tokens and styling
```

## Run locally

Clone the repository and use Bun (the project includes `bun.lock`):

```sh
git clone https://github.com/r4fa24/dhafra-eye.git
cd dhafra-eye
bun install
bun run dev
```

Open the local URL printed by Vite. Common route paths:

If you use npm instead, install from `package.json` and run the same scripts with `npm install`, `npm run dev`, `npm test` and `npm run build`.

| Page | Path |
| --- | --- |
| Portal selection | `/` |
| Visitor sign-in | `/visitor/sign-in` |
| Visitor home | `/visitor` |
| Explore | `/visitor/explore` |
| Events | `/visitor/events` |
| Dhafra AI | `/visitor/dhafra-ai` |
| Dhafra Lens | `/visitor/dhafra-lens` |
| My Dhafra | `/visitor/my-dhafra` |
| Government sign-in | `/government/sign-in` |
| Government dashboard | `/government` |
| Admin sign-in | `/admin-login` |

Cloud-backed listings, admin actions and the AI service require their respective project integrations and server-side environment configuration. Depending on the route, configure Supabase URL and publishable key, the server-only Supabase service-role key, admin access/session secrets, and the managed Lovable AI Gateway. Keep populated `.env` files and all secret values out of Git; use the hosting or local secret-management mechanism appropriate to your environment. The repository intentionally does not include a populated environment file.

### Validation commands

```sh
bun run test
bun run build
bun run lint
```

The test suite covers deterministic planner, discovery, event, admin-catalogue, sample-analytics and routing behavior. It does not replace live-provider, payment, authentication-provider or production deployment testing.

## Demo and deployment

The demo is available by running the application locally and opening the route paths above. No public hosted demo URL or official deployment is asserted here. For a judge walkthrough, start at `/`, enter the Visitor Portal, try Dhafra AI with a normal itinerary request and the prepared Khalas scenario, then explore Dhafra Lens and the Government Portal. Treat all sign-in, booking, ticket, reward and sample analytics screens according to the limitations described above.

## Future scope

Production UAE PASS integration; payment processing and confirmed bookings; live merchant and reward redemption integrations; broader verified landmark recognition and real camera capture; dependable voice interaction across devices; verified live regional analytics and government data integrations; and operational review of catalogue accuracy, accessibility and privacy.

---

**DHAFRA EYE** — a connected way to discover Al Dhafra's places, experiences and community.
