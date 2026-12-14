# Complete the DHAFRA EYE Events section

- Replace the illustrative event catalogue with the supplied verified events, activities, festival stages, official links, audience rules, and unannounced-date states.
- Rebuild Events discovery around featured, happening now, upcoming, seasonal, and past groups, with working search, category, status, and audience filters preserved in the URL.
- Create rich event and activity detail pages that clearly distinguish watching, attending, and eligible participation; keep Al Ain stages explicitly outside Al Dhafra.
- Add a multi-step spectator-only demo booking journey for suitable verified activities, with validated visitor details, dynamically generated references and QR codes, official ticketing links kept separate, and clear not-a-real-ticket messaging.
- Extend the existing demo state to persist saved events, bookings, interest registrations, cancellations, and demo Pass activity across refreshes without introducing accounts or payments.
- Add upcoming/past bookings and demo tickets to My Dhafra, plus configurable demo rewards for eligible bookings and simulated verified attendance (initially 50 and 100 points).
- Add focused tests for catalogue facts, date/status and filtering rules, participation safeguards, booking persistence, references, and rewards; verify the complete flow on desktop and mobile.

## Technical notes

Keep the current TanStack routes, shared DHAFRA components, design tokens, and exact logo. Use structured typed event data and small reusable booking/ticket components. Extend DemoProvider with browser-safe local persistence and hydration handling; this remains a local demonstration, not real ticketing, accounts, availability, payments, or rewards. Use a lightweight QR generator for scannable demo references.
