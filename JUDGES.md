# DHAFRA EYE — Judge's Guide

## The problem and community relevance

Al Dhafra spans desert and oasis landscapes, coast, islands, communities, heritage sites and seasonal events. A visitor can need to consult separate sources to discover what is available, how experiences relate to one another, and where local businesses or community activities fit into a trip.

DHAFRA EYE prototypes a connected regional discovery journey. It makes seven destination areas navigable in one bilingual application, allows visitors to turn their own interests into a multi-day plan, and gives local experiences and community stories a place alongside better-known attractions. This aligns with a community-focused Track 2 by centering visitor access, regional inclusion, local-business discovery and youth/community visibility. The intended community benefits are potential outcomes, not measured results.

There is no claim of official endorsement, government deployment, formal partnership or measured economic impact.

## Target users and beneficiaries

- Visitors and UAE residents who want to explore beyond a single event or destination.
- Families, heritage visitors and nature/outdoor visitors seeking relevant, practical plans.
- Local businesses and community organizations that could benefit from clearer discovery.
- Youth and community members whose opportunities and stories are represented in the prototype.
- Regional stakeholders assessing a possible visitor-insights experience.

The prototype includes illustrative business concepts and community profiles. Unless a source is explicitly provided in the catalogue, those entries must not be interpreted as verified organizations or real people.

## Feature-by-feature walkthrough

### 1. Portal selection and bilingual experience

The landing page offers Visitor and Government Portal entry points. English and Arabic are available, with RTL support for Arabic. The visitor sign-in and Government sign-in are demonstration flows and do not authenticate identities through UAE PASS.

### 2. Explore Al Dhafra

The visitor application covers seven destinations:

1. Liwa
2. Madinat Zayed
3. Sir Bani Yas Island
4. Ruwais & Al Dhannah
5. Al Mirfa
6. Delma Island
7. Ghayathi

Visitors can browse destination detail pages, attractions and businesses, search/filter discovery data, change view mode, and use the regional map. Search and view context is carried in validated URL state. Catalogue entries distinguish named places from concept experiences where applicable; fictional business concepts are labelled as illustrative.

### 3. Events and festivals

The event experience presents a typed catalogue with event details and activity pages. Event status is computed from its dates, while seasonal or unconfirmed dates remain seasonal or unverified. Demo booking interactions do not establish current availability, reserve with an organizer, or grant admission.

### 4. Dhafra AI itinerary planner

Dhafra AI is an implemented interactive AI-assisted planner. A visitor can type a natural-language request, including trip length, dates, party size, interests, preferred regions, pace and budget. On the server, `interpretConcierge` sends the message, a bounded summary of any current trip, and the catalogue facts to the Lovable AI Gateway. It requests a validated structured response describing an action—plan, edit, search or none—and extracted intent. The current model identifier in source is `openai/gpt-6-astra`.

The model interprets the request; it does not supply the catalogue's facts or directly author unchecked attractions and prices. The application uses deterministic code to:

- Parse fallback details such as dates, duration, party size, budget, pace, interests and region.
- Select catalogue activities according to destination, interest, date, time-of-day, family suitability and regional variety.
- Build days and add approximate road/boat travel notes.
- Recalculate known costs from stored price values and keep estimated or unknown prices distinct.
- Apply explicit edits to an existing trip, including cheaper/relaxed changes, more local businesses, adding a restaurant, replacing an activity and reducing festival time.
- Split checkout items into paid, free/registration, price-confirmation and pay-on-site categories.

When a user asks for an existing itinerary edit, recognized explicit edits can be applied locally without restarting the trip. If the AI language service is unavailable, the local fallback can still handle basic planning/search and the conversation indicates that fallback was used. This is a working AI feature with a deterministic application layer—not a static mockup—but its quality and service availability still depend on the configured gateway and catalogue.

### 5. Khalas dates / Liwa Festival vendor-finding demonstration

The exact prepared Khalas/Liwa Festival question is routed to a separate, integrated demo interaction inside the existing Dhafra AI chat. Its prepared chat, search progress and response data are used rather than sending that scenario to the itinerary planner. The demonstration is not a live vendor directory. It does not establish the name of a real stall unless the supplied demo data itself provides it; any fictional business concept remains labelled as such.

### 6. Dhafra Lens and audio guidance

Dhafra Lens offers a prepared bilingual heritage guide for Mezairaa Fort. The user can upload an image or choose the supplied demonstration photo; the current route then displays the prepared guide. The upload is not analyzed by a general recognition model in this UI, and the “take a photo” action explains that camera capture is not active in this demo.

The guide contains an English/Arabic story and browser-based speech-synthesis controls. Narration uses speech voices available on the visitor's device; Arabic playback depends on an Arabic voice being installed. The photo/guide interaction is therefore a heritage-content demonstration, not robust image recognition or production-grade audio/voice service.

### 7. My Dhafra and Dhafra Pass

Visitors can save discoveries, preserve a trip, view their demo bookings and review Pass activity. `DemoProvider` persists these records in browser `localStorage` under `dhafra-eye-demo-v1`. The Pass demonstrates points and attendance-related state.

Checkout, booking references, QR-style tickets and reward transactions are simulated. No payment is collected, no provider is contacted, no reservation is confirmed with an operator, and a displayed ticket is not a valid real-world admission credential. Pass rewards are not live merchant redemptions.

### 8. Youth and community features

The discovery catalogue includes youth/community profiles and opportunities. These illustrate how local participation might be surfaced alongside trip planning; profile details are not endorsements and are not represented as verified real people or organizations.

### 9. Government Portal analytics prototype

The separate Government Portal has demonstration sign-in and eight sections:

1. Overview
2. Visitor Insights
3. Destination Performance
4. Events & Festivals
5. Local Business Impact
6. Youth & Community
7. Dhafra Pass Insights
8. AI Regional Insights

Its charts, metrics, observations and recommendations use an internally consistent illustrative dataset. They are not actual government statistics, live visitor counts, verified visits or an official government analytics system. Filters and bilingual RTL/LTR presentation are implemented as part of the prototype experience.

### 10. Admin and content management

The Admin area includes a server-checked access-code/session flow, catalogue editing for destinations, attractions, businesses and events, and image uploads through Supabase-backed server functions. Content changes are intended to overlay seed catalogue entries. Admin dashboard sample analytics are illustrative. A separate recorded-activity view can query configured Supabase event data; those application events are not evidence of physical attendance or representative regional tourism statistics.

## What genuinely works in this MVP

- Visitor and Government route flows, page composition and bilingual UI.
- Searchable destination, attraction, event and business catalogue surfaces.
- An interactive AI intent interpretation flow connected to an application-side itinerary planner.
- Deterministic itinerary construction, edits, catalogue search, known-cost calculations and checkout categorization.
- The integrated prepared Khalas vendor-finding conversation.
- A prepared Mezairaa Fort guide and browser speech-synthesis controls.
- Browser-persisted visitor demo state for saves, trips, bookings and Pass activity.
- Government dashboard interactions using explicitly illustrative data.
- Admin content-management operations when the required Supabase services and secrets are configured.
- Automated tests for deterministic business rules and routing.

“Works” here refers to implemented prototype behavior. It does not imply production identity, payment, booking, merchant or government integrations.

## What works through predefined demonstration paths

- **Khalas vendor lookup:** the specific scenario uses prepared response data and a prepared interaction.
- **Dhafra Lens:** the Mezairaa Fort story is prepared; a submitted photo is not generally recognized.
- **Visitor and Government sign-in:** the flows demonstrate navigation and profile/session presentation, not real identity verification.
- **Checkout, tickets and Pass:** the UI and state transitions are demonstrable, but transactions are local simulations.
- **Government dashboard:** sections, filters and chart interactions are demonstrable with synthetic values.
- **Admin analytics:** sample metrics are illustrative; recorded application events require configured data services.

## AI implementation and behavior

The AI call is a server-side structured-intent operation, not a browser-exposed provider key. The server prompt receives current catalogue facts and asks the language model to interpret the visitor's request. The application validates the structured result with Zod, reconciles it with local fallback intent, and executes the corresponding catalogue and planning operations.

Examples:

- **New trip request:** AI extracts trip intent; deterministic planner chooses matching catalogue items and builds a day-by-day plan.
- **Explicit edit to an existing trip:** local rules recognize supported edit commands and update the current plan; the planner recalculates known costs rather than replacing the trip with a fresh one.
- **Catalogue/business lookup:** AI may classify the request as search; the app searches its existing catalogue. The exact Khalas Festival prompt takes a separate prepared-demo path first.
- **AI service unavailable:** fallback intent and deterministic planning/search remain available for supported patterns, and the response discloses the fallback.
- **Unsupported or out-of-catalogue request:** the system is intended to rely on known catalogue content and must not invent real places, operators, prices, hours or availability.

The exact model response and final itinerary may vary with the service; deterministic selection, edits and pricing operations are implemented in application code. The AI output is not a verified travel booking or live route plan.

## User-testing observations

Two pieces of qualitative feedback were relayed to the project:

- A UAE resident with more than 20 years of familiarity with Abu Dhabi valued the audio guidance and suggested voice input as an accessibility improvement, particularly for older visitors.
- A university professor appreciated how quickly the AI planner generated visit plans.

These observations reinforce two design priorities: make heritage information accessible through audio and consider voice input as an additional way to express a trip request; and reduce planning effort by turning a short natural-language prompt into a useful first itinerary. This is informal feedback, not a formal study: no participant names, sample size beyond these two observations, research protocol, or measured usability outcomes are claimed.

## What differentiates DHAFRA EYE

- It treats Al Dhafra as a multi-destination region rather than a single attraction.
- It links discovery, planning, events, local-business concepts, heritage and community profiles in one visitor journey.
- It uses catalogue-grounded AI interpretation with deterministic planning and transparent pricing categories.
- It embeds the prepared vendor-finding demonstration in the existing planner chat instead of sending visitors to a separate page.
- It communicates demonstration boundaries instead of presenting mock tickets, fictional profiles or sample analytics as real.
- It includes English/Arabic interface support and an audio-first heritage guide concept.

## Feasibility and potential community impact

The current app demonstrates a feasible web architecture: a shared catalogue, browser-based visitor experience, server-side AI gateway call, deterministic planning rules, and optional managed data/content services. A real operating service would require verified content ownership and update processes, privacy and security review, production identity and booking integrations, provider/merchant agreements where applicable, and reliable regional data governance.

If those conditions were met, a connected guide could make less-prominent destinations easier to discover, help visitors build trips that include local businesses and community experiences, and give stakeholders a structured way to think about visitor engagement. These are potential impacts only; the prototype has not measured economic uplift, visitation change or community outcomes.

## Technical architecture evidence

- **Routes:** `src/routes/` uses TanStack file-based routing for the landing page, visitor portal, Government Portal and Admin.
- **AI and planning:** `src/components/dhafra/planner.functions.ts` interprets natural-language intent through the Lovable AI Gateway; `planner.ts` performs deterministic catalogue, itinerary, edit and cost logic.
- **Catalogue and demo state:** `discovery-data.ts`, `events-data.ts`, `catalog-store.ts` and `demo.ts` separate catalogue facts, event status, managed listing overlays and pure demo-state reducers.
- **Persistence and integrations:** visitor demo data uses browser storage; Supabase server/client integrations support managed listings, storage and recorded application events when configured.
- **Lens:** the route and components present a prepared bilingual Mezairaa Fort guide, with narration using the browser's Speech Synthesis API.
- **Government data:** `src/data/dashboard.ts` labels its internally consistent dashboard dataset as illustrative.
- **Validation:** Vitest/Testing Library tests cover application routing and core deterministic rules. Build and tests are useful checks, not a substitute for provider credentials or production deployment verification.

## Limitations and future scope

1. **Production UAE PASS:** current visitor and Government flows are demonstrations, not UAE PASS authentication.
2. **Real bookings and payments:** connect operators, inventory, payment processing, cancellation and admission validation; current bookings/QR output are simulated.
3. **Live merchant and Pass integration:** verify businesses, enable merchant redemption, and validate attendance/rewards with participating providers.
4. **Broader landmark recognition and camera capture:** add reliable recognition for a verified landmark catalogue and implement real camera capture; current Lens content is a prepared Mezairaa Fort guide.
5. **Production-grade voice:** voice input uses browser speech-recognition support where available; audio narration relies on device speech voices. Reliability, Arabic voice coverage and accessibility require device testing and further integration.
6. **Live Government analytics:** connect governed, verified regional datasets and clearly document their sources, update frequency, privacy and definitions; current Government dashboard values are illustrative.
7. **Operational content and community validation:** review destination details, event updates, businesses, youth opportunities, translations, accessibility and privacy with appropriate local contributors before public deployment.
8. **Production operations:** establish monitoring, security review, data retention, support and deployment processes.

## Judge demo route

Run the app locally using the README instructions, then follow:

1. `/` — select the Visitor Portal.
2. `/visitor/dhafra-ai` — enter a normal itinerary request, then try the prepared Khalas/Liwa Festival question.
3. `/visitor/explore` and `/visitor/events` — browse destinations and events.
4. `/visitor/dhafra-lens` — choose the Mezairaa Fort demonstration path and try the audio controls.
5. `/visitor/my-dhafra` — inspect browser-local demo activity.
6. `/government/sign-in` and `/government` — explore the separate Government dashboard; treat its figures as illustrative.
7. `/admin-login` — available only when the required server-side admin and data configuration is provided.

## Test and implementation scope

The repository includes Vitest/Testing Library tests for routing, discovery, event data, planner behavior, admin catalogue operations and sample analytics. The available suite has 56 tests across 9 files. AI provider calls, UAE PASS, live payment, production bookings, real-world recognition and official government data are not validated by these unit tests.
