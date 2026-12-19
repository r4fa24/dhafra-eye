# DHAFRA EYE · عين الظفرة: Judge Guide

**GitHub Repository:** https://github.com/r4fa24/dhafra-eye  
**Live Demo (working MVP):** https://dhafra-eye-r.vercel.app/  
**Demo Video:** https://drive.google.com/file/d/13cRQw8iASuxICpABd7DSM3ZMAOoItPOL/view?usp=drivesdk

Tatweer Hackathon Edition 2 · Track 2: Community · *From Visitors to Opportunity*

## 1. Summary
DHAFRA EYE is a bilingual (English/Arabic) regional platform that connects visitors with Al Dhafra's destinations, heritage, events and local providers and guides them through **Discover → Connect → Experience → Save → Return**. Visitors are the audience. Local businesses, producers, artisans, young people, event organisers and communities are the beneficiaries.

**Problem:** many visitors see only a small part of Al Dhafra, and local businesses, farms, artisans, young people and initiatives miss the chance to reach them. Information is spread across separate sources.  
**Answer:** one connected journey that spreads visitor attention across seven destinations, the region's many events and local providers.

## 2. Proof it works
This is a software project, so there is no hardware. The proof is:
- **The live app:** https://dhafra-eye-r.vercel.app/ (open it and follow section 3).
- **The demo video:** link at the top, recorded from the working app.
- **The repository and its commit history,** which shows the project built up over time (see section 9).

## 3. Try it in 3 minutes
1. `/` → choose the **Visitor Portal** (sign-in is a simulated UAE Pass-style flow).
2. **Dhafra AI** (`/visitor/dhafra-ai`): type or speak (mic button, English or Arabic) a request such as "2 days in Liwa and Sir Bani Yas, family of 4, relaxed pace". Edit the plan (cheaper, relaxed, replace an activity, move or remove) and watch costs recalculate. Try the prepared **Khalas / Liwa Festival** question. Confirm the itinerary and go through the simulated checkout.
3. **Explore and Events** (`/visitor/explore`, `/visitor/events`): destinations, local businesses, youth profiles, the map and the festival catalogue.
4. **Dhafra Lens** (`/visitor/dhafra-lens`): open the Mezairaa Fort guide, read the history behind the fort and play the English or Arabic audio.
5. **My Dhafra** (`/visitor/my-dhafra`): saved items, bookings, tickets and Dhafra Pass.
6. Switch **English ↔ Arabic** (right-to-left layout).
7. **Government dashboard** (`/government/sign-in`, then `/government`): change the time range and visitor segment and browse the 8 sections.

## 4. How it works: data flow and structure
**Visitor app**
- **Explore and Events** read the catalogue (seven destinations, attractions, local businesses, ten events).
- **Dhafra AI:** the visitor types or speaks a request → a server function sends it, with a summary of the current itinerary, to the AI gateway → the gateway returns structured intent (plan, edit, search or none) → the planner builds or edits the itinerary from the catalogue and calculates costs → the visitor confirms the itinerary → simulated checkout creates bookings and tickets → they appear in My Dhafra and Dhafra Pass. If the AI service is unavailable, a built-in fallback intent keeps planning working and tells the visitor.
- **Dhafra Lens:** tells the history and heritage story behind a monument or traditional place, in English or Arabic, with audio narration. The prototype presents the Mezairaa Fort guide.
- **My Dhafra and Dhafra Pass:** saves, itineraries, bookings, tickets and points are stored in the browser (`localStorage`, key `dhafra-eye-demo-v1`).

**Government dashboard**
- Eight pages, each reading from one function, `getDashboard()`, with time-range and visitor-segment filters synced to the URL. Connecting real data later means replacing that single data source.


## 5. Technical notes
- **Stack:** React 19, TypeScript, TanStack Start and Router, Tailwind CSS v4, Radix UI, Recharts, `@lovable.dev/ai-gateway`, Supabase, Drizzle, Bun, Vite, Vitest. Hosted on Vercel.
- **Dhafra AI:** the server function `interpretConcierge` (`planner.functions.ts`) gets structured intent from the AI gateway; `fallbackIntent` keeps basic planning working if the call fails.
- **Planning and edits:** `planner.ts` builds the itinerary from the catalogue by region, interest and date, groups activities by time of day, and applies edits (cheaper plan, relaxed pace, add local businesses or a restaurant, replace, move, remove). `recalculate` updates costs after every change. Only known prices are counted; unknown prices are not treated as free.
- **Voice:** browser speech recognition (English and Arabic) in Dhafra AI, with a clear message in unsupported browsers.
- **Dhafra Lens:** presents the history and heritage story of the landmark in English and Arabic, with narration through browser speech synthesis.
- **Run locally:**
  ```
  git clone https://github.com/r4fa24/dhafra-eye.git
  cd dhafra-eye
  bun install
  bun run dev
  ```
  Open the local URL printed by Vite. AI, admin and cloud features need server-side environment configuration (see README). Secrets are not committed.
- **Tests:** `bun run test`. Vitest and Testing Library tests cover routing, discovery, events, planner behaviour, admin catalogue and sample analytics (56 tests across 9 files). They do not cover AI calls, UAE Pass, payments or official data.

## 6. Novelty (and where to see it)
**The new part is the combination.** Individual pieces exist elsewhere, such as trip planners, event listings, audio guides and analytics dashboards. To our knowledge, none brings them together for one region with a single purpose: turning visitor attention into opportunity for local businesses, producers, artisans and young people, with a government view on top. That connected journey is the novelty.

| What is new | Where to see it |
|---|---|
| **One connected journey for one region:** discover, plan, experience, save and return in a single bilingual platform | The whole app, from `/` through My Dhafra |
| **Built around local benefit,** not just attractions | Explore → local businesses and youth profiles; the Khalas scenario in Dhafra AI |
| **AI plus rules planning:** the AI interprets natural-language and spoken requests, while deterministic rules build, edit and cost the plan from the real catalogue, so plans stay grounded and don't invent places | Dhafra AI: make a plan, edit it, watch the costs change |
| **Finding a local business from a half-memory** ("great Khalas dates, forgot the stall's name") | Dhafra AI → the prepared Khalas / Liwa Festival question |
| **Dhafra Lens: the history behind a monument or traditional place,** told in Arabic and English with audio narration | Dhafra Lens → Mezairaa Fort |
| **Visitor side and government side on one model,** the dashboard fed by a single data source | Government portal |
| **Voice input,** added after tester feedback | Dhafra AI → mic button |

## 7. What is real and what is simulated
| Part | Status |
|---|---|
| Explore, events, map, bilingual UI | **Working** on the application's catalogue |
| Dhafra AI planning from typed or spoken requests | **Working**: live AI interpretation with a built-in fallback if the service is unavailable |
| Itinerary editing and cost recalculation | **Working** (deterministic rules) |
| Voice input | **Working** in browsers with speech recognition (English and Arabic) |
| My Dhafra (saves, bookings, tickets, Pass activity) | **Working**, stored in the browser |
| Government dashboard (8 sections, filters) | **Working prototype**; the figures are illustrative sample data |
| Admin area and image upload | **Working** when Supabase and server credentials are configured |
| Khalas business-finding | **Prepared demo data**; Khalas Corner is a fictional business; 
| Dhafra Lens (history and audio guide) | **Working for the prepared Mezairaa Fort guide**; recognising any landmark from any photo is planned |
| Sign-in (visitor and government) | **Simulated**; not UAE Pass and not real identity verification |
| Booking after itinerary confirmation, checkout, QR tickets | **Simulated**; nothing is booked until the visitor confirms; no payment, no operator reservation, no valid admission |
| Dhafra Pass rewards | **Points shown; reward preview only**; no live merchant redemption |
| Business and youth profiles | **Illustrative**, not verified partners |

No partnerships, users, sales or economic impact are claimed.

## 8. Real user evidence
Two individual feedback sessions, not a formal study. Each led to a change:
1. **UAE resident (20+ years of familiarity with Abu Dhabi):** appreciated the audio guidance and suggested voice input as an accessibility improvement, particularly for older visitors. **Learning:** voice and audio make discovery easier for visitors of different ages. **Change:** voice input was added.
2. **University professor:** appreciated how quickly the AI produced visit plans, and suggested a government dashboard. **Learning:** people want convenient planning without searching many pages, and regional stakeholders need visibility. **Change:** the government dashboard was built.

## 9. How this was built
DHAFRA EYE was designed and directed by Rafa (GitHub: r4fa24). Development used AI coding tools. Lovable commits to this repository under the accounts "gpt-engineer-app[bot]" and "Lovable" when it applies my changes, and I also commit directly from my own account. Of the 23 commits in the history, 4 are from my account and the rest come from Lovable's accounts. I defined the product, user journey and features, directed every change, tested the result, gathered user feedback and made the changes that came from it. No other person contributed to this repository. The commit history is left intact so judges can see the project's development.

## 10. Feasibility: a realistic pilot
1. Start with selected destinations and experiences.
2. Onboard a small group of verified local providers.
3. Verify their information, products and contact details.
4. Enable genuine enquiries.
5. Introduce commercial integrations (UAE Pass, payments, operator booking) where appropriate.
6. Measure provider discovery, enquiries, visits and repeat engagement.
7. Expand using evidence and feedback.

**Who runs it:** a regional tourism or municipal body, or a community organisation.  
**What it costs:** ongoing costs are hosting, AI usage, storage, maintenance, content verification and provider onboarding. At pilot scale this is a standard web application on standard hosting with a managed database.  
**Who benefits:** local providers (visibility and enquiries), young people (a stage for their skills), organisers (wider participation), visitors (easier planning) and regional planners (a clearer view of visitor activity).

## 11. Intended impact 
More visibility for local providers, more ways for young people to take part, easier access to heritage, and more reasons for visitors to explore beyond major festivals and return. In a pilot, this would be measured through provider views, enquiries, visits and repeat engagement. Today's dashboard figures are illustrative, and no economic impact has been measured.

## 12. Roadmap
1. **Live agentic Dhafra AI:** real business messaging, in-chat booking confirmation and real operator bookings, with the visitor confirming each step.
2. Official UAE Pass sign-in, real payments and valid tickets.
3. **Dhafra Lens across Al Dhafra:** the history behind any monument or traditional place, recognised from a camera photo or upload.
4. Verified provider network, live Dhafra Pass redemption and a premium pass.
5. Real data feeding the government dashboard.

## 13. Response to the challenge
DHAFRA EYE aims to transform the visitors who come to Al Dhafra into lasting opportunities for the people, businesses and communities of Al Dhafra.
