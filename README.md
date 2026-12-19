# DHAFRA EYE · عين الظفرة
**One region. One platform. Endless discoveries.**

Tatweer Hackathon Edition 2 · Track 2: Community · *From Visitors to Opportunity*

**Repository:** https://github.com/r4fa24/dhafra-eye · **Live demo:** https://dhafra-eye-r.vercel.app/ · **Demo video:** https://drive.google.com/file/d/13cRQw8iASuxICpABd7DSM3ZMAOoItPOL/view?usp=drivesdk · **Judge guide:** [JUDGES.md](https://github.com/r4fa24/dhafra-eye/blob/main/JUDGES.md)

## Overview
DHAFRA EYE is a bilingual (English/Arabic) regional discovery and community-opportunity platform for Al Dhafra, Abu Dhabi. It takes a visitor from "what is there to do here?" to a planned itinerary, saved bookings and a reason to return, while putting local businesses, producers, artisans and young people in front of the visitors who already come.

It is not just a tourism directory. Its purpose is to turn visitor attention into lasting opportunities for the people, businesses and communities of Al Dhafra.

## The problem
Al Dhafra attracts visitors through major festivals and destinations, but many discover only a small part of the region. Many don't know how many festivals and events run beyond the best-known one. Local businesses, farms, producers, artisans, young people and community initiatives miss the chance to reach visitors, and information is spread across separate sources.

The challenge is not bringing visitors in. It is helping the people of Al Dhafra benefit from the visitors who already come.

## Who benefits
Visitors are the audience. Al Dhafra's people are the beneficiaries.

| Beneficiary | What they gain |
|---|---|
| Local businesses and family enterprises | Visibility and potential enquiries from visitors across the region |
| Farmers, date producers, artisans | A way to be found, even when a visitor only remembers "the stall with the great dates" |
| Young people | A stage for their skills, creativity and cultural knowledge |
| Event organisers and initiatives | Wider participation |
| The Al Dhafra community and economy | Visitor attention spread beyond a single festival or destination |

## The visitor journey
**DISCOVER → CONNECT → EXPERIENCE → SAVE → RETURN**

1. **Discover:** the visitor signs in and explores the region, its events, destinations and local providers.
2. **Connect:** Dhafra AI turns a loose plan into an itinerary and helps the visitor find local businesses.
3. **Experience:** Dhafra Lens tells the story of heritage sites.
4. **Save:** bookings, tickets and favourites live in My Dhafra.
5. **Return:** Dhafra Pass rewards bookings with points to redeem on future visits.

## Seven destinations
| Destination | The regional story |
|---|---|
| Liwa | Oasis and desert heritage, dunes, festivals and date-related experiences |
| Madinat Zayed | Community destinations, markets, camel heritage and cultural events |
| Sir Bani Yas Island | Wildlife, beaches and outdoor experiences |
| Ruwais & Al Dhannah | Shopping, cafés and community destinations |
| Al Mirfa | Coast, beaches and water-based activities |
| Delma Island | Island heritage, museums and maritime experiences |
| Ghayathi | Agriculture and community discovery |

## Features

### Welcome and sign-in
A welcome page lets users choose the **Visitor Portal** or the **Government Portal**. Visitors sign in through a UAE Pass-style flow and arrive at a home page with an overview of the region. English and Arabic are supported throughout, including right-to-left layout.

### Events and festivals
Many visitors don't know how many festivals run beyond the best-known one. The events catalogue shows event details and activities, with dates and statuses computed from event data (seasonal or unannounced events are marked accordingly). Visitors can book through the platform and earn Dhafra Pass points.

### Explore
Browse destination pages, attractions, local businesses and youth and community profiles, with search, category filters, view modes and a regional map. Navigation state is kept in the URL, so views can be shared.

### Dhafra AI
An AI agent that plans and acts with the visitor, not just a chatbot.
- **Plans around your day.** Describe dates, group size, interests, pace, destinations and budget in natural language, for example "I'm going to the festival but I don't want to spend the whole day there". The AI interprets the request into structured intent and the planner builds a multi-destination itinerary from the real catalogue, organised by time of day with approximate travel notes and known costs.
- **Edits the plan.** Relax the pace, change an activity or ask for a cheaper plan; edits and cost totals are handled by deterministic rules, so plans stay consistent and grounded in real catalogue items.
- **Finds a local business from a half-memory.** The prepared Khalas / Liwa Festival scenario ("I had great Khalas dates but forgot the stall's name") leads to Khalas Corner and an offer to message them.
- **Books with the visitor's approval.** The agent offers to book, waits for confirmation, completes the booking and delivers the tickets into the visitor's Dhafra Pass. The visitor confirms every action.
- If the AI service is unavailable, a built-in fallback keeps basic planning and search working and says so in the conversation.

### Voice input
Visitors can speak instead of typing, which makes discovery easier for everyone, especially older visitors. Added after tester feedback.

### Dhafra Lens
A heritage discovery experience with the story, history and bilingual narration of a landmark. The prototype presents a Mezairaa Fort heritage guide: read the story in English or Arabic and listen to audio narration through the device's browser speech voices. Wider landmark coverage and real camera capture are planned.

### My Dhafra and Dhafra Pass
One personal space for the visitor's points, rewards to redeem, passes, bookings and saved places, events and itineraries. The launch pass is free, with a premium pass planned.

### Government dashboard
A separate portal for regional leadership, tourism directors and municipal teams, with time-range and visitor-segment filters and eight sections: Overview, Visitor Insights, Destination Performance, Events & Festivals, Local Business Impact, Youth & Community, Dhafra Pass Insights and AI Regional Insights.

### Admin area
A content-management area for editing destinations, attractions, businesses and events, with image upload, protected by a server-checked access code.

## What real users told us
Two individual feedback sessions, not a formal study, and both led to a change:
- **UAE resident (20+ years in Abu Dhabi):** valued the audio guidance and suggested voice input for older visitors. We added voice input.
- **University professor:** valued how quickly the AI produced visit plans and suggested a government dashboard. We built it.

## Judge demo route
Open the live demo, or run locally (see below), then follow:

1. `/`: select the Visitor Portal.
2. `/visitor/dhafra-ai`: enter an itinerary request, then try the prepared Khalas / Liwa Festival question.
3. `/visitor/explore` and `/visitor/events`: browse destinations and events.
4. `/visitor/dhafra-lens`: choose the Mezairaa Fort path and try the audio controls.
5. `/visitor/my-dhafra`: see saved activity, bookings and Pass.
6. `/government/sign-in` and `/government`: explore the government dashboard (figures are illustrative).
7. `/admin-login`: available only when the server-side admin and data configuration is provided.

## Implementation scope
A working prototype. These parts are built as demonstrations so the full journey can be shown end to end:

| Area | Current scope |
|---|---|
| Discovery, destinations, events, map, bilingual UI | Implemented on the application's catalogue |
| Dhafra AI planning and editing | AI-assisted interpretation with deterministic catalogue, planning and cost rules; built-in fallback when the AI service is unavailable |
| Khalas vendor-finding | Prepared demonstration data; Khalas Corner is a fictional business concept |
| Dhafra Lens | Prepared Mezairaa Fort guide |
| Voice input | Works in supported browsers; depends on browser speech support |
| Visitor and government sign-in | Demonstration flows; not an official UAE Pass integration |
| Bookings, checkout, QR tickets, Dhafra Pass rewards | Simulated; no payment, operator reservation, valid ticket or live redemption |
| Messaging a business | Does not send a real message |
| Government dashboard figures and sample business and youth profiles | Illustrative, not official statistics or verified partners |
| Admin catalogue and image storage | Supabase-backed when services and credentials are configured |

Demo visitor data (saves, trips, bookings, Pass activity) is stored in the browser, under `dhafra-eye-demo-v1`.

## Testing
The repository includes Vitest and Testing Library tests for routing, discovery, event data, planner behaviour, admin catalogue operations and sample analytics: **56 tests across 9 files**. AI provider calls, UAE Pass, live payment, production bookings and official government data are not covered by these tests.

## Roadmap
1. **Live Dhafra AI agent everywhere:** real business messaging and real operator bookings, with the visitor confirming each step.
2. Official UAE Pass sign-in, real payments and valid tickets.
3. **Dhafra Lens across Al Dhafra:** broader verified landmark recognition and real camera capture.
4. Verified local-provider onboarding and genuine enquiries.
5. **Dhafra Pass:** a live merchant network and a premium pass tier.
6. Dependable voice interaction across devices.
7. Verified live regional analytics and government data integrations.

## Technology
| Layer | Stack |
|---|---|
| Application | React 19, TypeScript, TanStack Start and Router |
| UI | Tailwind CSS v4, Radix UI, Lucide icons, Recharts |
| AI | `@lovable.dev/ai-gateway`, called from server functions |
| Data | Supabase integrations, Drizzle schema and SQL migrations; seed catalogue in the app; demo visitor state in browser localStorage |
| Other | TanStack Query, react-zoom-pan-pinch, qrcode.react, Zod |
| Tooling | Bun, Vite, Vitest, Testing Library |
| Hosting | Vercel |

## Run locally
```
git clone https://github.com/r4fa24/dhafra-eye.git
cd dhafra-eye
bun install
bun run dev
```
Open the local URL printed by Vite. Cloud-backed listings, admin actions and the AI service need their server-side environment configuration: the Supabase URL and publishable key, the server-only Supabase service-role key, admin access and session secrets, and the Lovable AI Gateway. Keep populated `.env` files and secrets out of Git. The repository does not include a populated environment file.

Validation: `bun run test` · `bun run build` · `bun run lint`

## Repository structure
```
src/routes/                  Visitor, portal, government and admin routes
src/components/dhafra/       Catalogue, events, planner, checkout, demo state
src/components/dashboard/    Government dashboard navigation and sections
src/components/lens/         Heritage guide and audio controls
src/data/                    Illustrative government dashboard dataset
src/lib/                     Server functions, admin and Lens helpers
src/integrations/supabase/   Supabase client, auth and database integration
src/test/                    Planner, discovery, events and routing tests
```

---
DHAFRA EYE aims to transform the visitors who come to Al Dhafra into lasting opportunities for the people, businesses and communities of Al Dhafra.
