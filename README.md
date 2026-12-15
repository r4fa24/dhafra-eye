# DHAFRA EYE · عين الظفرة

### One region. One platform. Endless discoveries.

A bilingual discovery and travel-planning platform dedicated to **Al Dhafra, Abu Dhabi, UAE**. DHAFRA EYE brings the region’s destinations, heritage, festivals, local businesses and community stories into one editorial experience—from discovering a place to shaping a personal itinerary.

**[Explore the live app](https://dhafra-eye.lovable.app)** · **[Open in Lovable](https://lovable.dev/projects/e958055f-d665-4ed8-bba2-e99c9e7a8c23)**

---

## Discover Al Dhafra

The platform focuses exclusively on seven destinations:

| Destination | Discover |
| --- | --- |
| **Liwa** | Oasis landscapes, desert heritage, dunes and festivals |
| **Madinat Zayed** | Community life, traditional markets and cultural events |
| **Sir Bani Yas Island** | Wildlife, beaches and outdoor experiences |
| **Ruwais & Al Dhannah** | Shopping, cafés and community destinations |
| **Al Mirfa** | Coastal escapes, waterfront activities and beaches |
| **Delma Island** | Island heritage, museums and maritime stories |
| **Ghayathi** | Agriculture, local businesses and community discovery |

## The experience

### Explore destinations and local stories
Browse destination guides, attractions, businesses and icon-led youth profiles. Search, categories and view preferences stay in the URL so navigation preserves context. A zoomable regional map provides another way to explore.

### Find events and festivals
Discover event details and activities, with date-aware statuses that distinguish confirmed dates from seasonal or unannounced events. The prototype includes streamlined booking flows, digital tickets and Dhafra Pass activity.

### Plan with Dhafra AI
A catalogue-grounded concierge turns natural-language requests into regional itineraries. Visitors can:

- Plan across multiple destinations rather than treating one festival as the whole trip.
- Review morning, afternoon and evening activities with approximate travel notes.
- Move, remove or replace activities and recalculate known costs.
- Separate paid activities, free entry, registration and prices still to be confirmed.
- Confirm a trip through simulated checkout and receive order references and QR tickets.

Explicit itinerary edits use deterministic planning rules, while AI interprets broader requests against the available catalogue.

### Keep a personal My Dhafra collection
Save places, events and itineraries; review bookings and tickets; and view the Dhafra Pass. Prototype visitor data persists in the same browser across refreshes.

### Discover heritage with Dhafra Lens
Upload or capture a landmark photo to request AI recognition. The current catalogue includes **Mezairaa Fort**, with English and Arabic stories and audio narration. Uncertain matches require confirmation, and unrecognised images are handled without inventing a landmark.

### Switch between English and Arabic
A language switcher, Arabic typography and right-to-left layouts support bilingual discovery. The language preference is remembered. Translation coverage and Arabic wording remain subject to review.

### Manage content and understand activity
A separate administrator area includes access-code sign-in, content editing and image uploads for destinations, attractions, businesses and events. Its dashboard separates illustrative analytics from recorded platform activity; destination interest does not imply a verified physical visit.

## Prototype boundaries

> Visual demonstration only. No real bookings or financial transactions are processed.

- **Payments and tickets:** checkout, order references and QR tickets are demonstrations, not provider reservations or valid admission credentials. Never enter real payment details.
- **Visitor sign-in:** the UAE Pass-style experience is simulated; it is not connected to UAE Pass or real identity verification.
- **Personal data:** saved trips, bookings and Pass activity are browser-local, not a cross-device visitor account.
- **Pricing and travel:** estimates are not live operator quotes or routing data. The safari planning estimate is **AED 250 per person**; unknown prices are not treated as free.
- **Businesses and community:** fictional business concepts are labelled “Illustrative business.” Khalas Corner is a featured fictional vendor concept, and youth profiles do not represent real people.
- **Administration:** content tools and analytics are implemented, but their complete browser validation remains open. Sample metrics are not official tourism statistics.

Real identity, payments, operator availability and verified check-in integrations are outside the current prototype.

## Technology

| Layer | Stack |
| --- | --- |
| Application | React 19, TypeScript, TanStack Start and TanStack Router |
| Styling | Tailwind CSS v4, Radix UI and Lucide icons |
| Data and media | Lovable Cloud database and storage |
| AI | Lovable AI Gateway via `@lovable.dev/ai-gateway` |
| UI data fetching | TanStack Query |
| Maps, charts and tickets | react-zoom-pan-pinch, Recharts and qrcode.react |
| Tooling | Bun, Vite, Vitest and Testing Library |

## Project structure

```text
src/
├── routes/                  # Visitor pages, admin pages and public HTTP endpoints
├── components/
│   ├── dhafra/              # Discovery catalogue, planner, checkout, language and visitor state
│   └── admin/               # Admin presentation and sample analytics
├── lib/                     # Server functions and server-only helpers
├── integrations/            # Cloud clients and supporting integration utilities
├── assets/                  # Image and narration asset references
├── test/                    # Planning, booking, catalogue and application tests
└── styles.css               # Shared visual tokens and layouts
```

Planning and pricing rules live in `planner.ts`; AI interpretation lives in `planner.functions.ts`. `DemoProvider` owns browser-local visitor state. Cloud listings overlay the seed catalogue so editorial content can be managed separately from the presentation.

## Local development

Install [Bun](https://bun.sh), clone this repository, and run these commands from its root:

```sh
bun install
bun run dev
```

Open the local address printed by Vite. Features that depend on Lovable Cloud, AI or administrator sessions also require the corresponding environment configuration; installing dependencies alone does not provision those services.

### Useful commands

```sh
bun run test --maxWorkers=2  # Run the test suite
bun run lint               # Check lint rules
bun run build              # Create a production build
bun run preview            # Preview the production build
```

### Secrets and configuration

Keep private configuration out of source control and browser code. Administrator access uses `ADMIN_ACCESS_CODE` and `SESSION_SECRET`; configure them through Lovable Project Settings → Secrets. Cloud and AI configuration should follow the project’s managed integration setup. Never commit a populated environment file or private credentials.

## Continuing development

Develop through the [Lovable project](https://lovable.dev/projects/e958055f-d665-4ed8-bba2-e99c9e7a8c23) or locally using the connected Git repository. Consult `AGENTS.md` for architecture and integration constraints and `roadmap.md` for outstanding validation work. Generated routes, database types and migration history are managed files and should not be rewritten by hand.

---

**DHAFRA EYE** — a single window into Al Dhafra’s places, people and possibilities.
