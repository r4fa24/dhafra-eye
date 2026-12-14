import { createServerFn } from '@tanstack/react-start';
import { GatewayError, streamResponse } from '@lovable.dev/ai-gateway';
import { z } from 'zod';
import { conciergeIntentSchema } from './planner';
import { attractions, businessProfiles } from './discovery-data';
import { events } from './events-data';

const inputSchema = z.object({ message: z.string().trim().min(1).max(1200), planSummary: z.string().max(12000), lang: z.enum(['en', 'ar']).default('en') });
const responseSchema = {
  type: 'object', additionalProperties: false,
  properties: {
    action: { type: 'string', enum: ['plan', 'edit', 'search', 'none'] }, response: { type: 'string' },
    arrival: { type: ['string', 'null'] }, departure: { type: ['string', 'null'] }, days: { type: ['integer', 'null'] },
    adults: { type: ['integer', 'null'] }, children: { type: ['integer', 'null'] }, budgetAED: { type: ['number', 'null'] },
    accommodation: { type: ['string', 'null'] }, pace: { type: ['string', 'null'], enum: ['relaxed', 'balanced', 'packed', null] },
    party: { type: ['string', 'null'], enum: ['family', 'friends', 'solo', 'couple', 'unspecified', null] },
    interests: { type: 'array', items: { type: 'string' } }, regions: { type: 'array', items: { type: 'string' } },
    edit: { type: 'string', enum: ['none', 'cheaper', 'relaxed', 'more-businesses', 'add-restaurant', 'replace-activity', 'less-festival'] },
    day: { type: ['integer', 'null'] }, activityName: { type: ['string', 'null'] }, replacementName: { type: ['string', 'null'] }, searchQuery: { type: ['string', 'null'] },
  },
  required: ['action', 'response', 'arrival', 'departure', 'days', 'adults', 'children', 'budgetAED', 'accommodation', 'pace', 'party', 'interests', 'regions', 'edit', 'day', 'activityName', 'replacementName', 'searchQuery'],
};

export const interpretConcierge = createServerFn({ method: 'POST' })
  .inputValidator((input) => inputSchema.parse(input))
  .handler(async ({ data }) => {
    const catalogue = [
      ...Object.values(attractions).flat().map((item) => `${item.name} — ${item.location}; ${item.category}; ${item.booking}; ${item.priceNote}`),
      ...businessProfiles.map((item) => `${item.name} — business in ${item.location}; ${item.category}; ${item.description}`),
      ...events.map((item) => `${item.name} — event in ${item.location}; ${item.date}; ${item.description}`),
    ].join('\n');
    const instructions = `You are Dhafra AI, an intelligent travel concierge for Al Dhafra only. Convert the visitor's short natural-language message into a structured planning action. Today is ${new Date().toISOString().slice(0, 10)}.
Extract arrival/departure as ISO dates, inclusive trip days, adults, children, budget in AED, accommodation area, interests, pace and party. Infer the next sensible year when a date omits it. Use null for unknown values; never repeatedly ask for supplied information.
When an itinerary exists, edit it rather than restarting for cheaper days, relaxed pacing, more local businesses, restaurants, activity replacement or less festival time. Identify the relevant day and exact activity where possible. Use action=search for catalogue/business questions such as Khalas Corner, and action=plan for a new trip.
Use only these interest tokens where applicable: festivals, heritage, desert, coast, islands, wildlife, dates, local-businesses, food, water-sports, family, relaxed. Regions must be chosen from: liwa, madinat-zayed, mirfa, sir-bani-yas, delma, ghayathi, ruwais. List only regions the visitor explicitly names; the app adds practical neighbouring areas for multi-day variety. A Liwa Festival mention means the festival is one part of a wider Al Dhafra trip, not the whole trip; add the festivals interest and do not assume Liwa is the only area.
Never invent attractions, operators, prices, opening hours, availability or transport. The application, not you, calculates prices and performs bookings. Keep response to one warm, concise sentence describing the action, written in ${data.lang === 'ar' ? 'natural Modern Standard Arabic' : 'English'}. The visitor may write in Arabic or English; understand both. Do not output an itinerary or markdown.
EXISTING APPLICATION CATALOGUE:\n${catalogue}`;
    try {
      const stream = await streamResponse({
        model: 'openai/gpt-6-astra', instructions,
        input: `Return JSON matching the schema. Visitor message: ${data.message}\nCurrent itinerary (empty when planning a new trip): ${data.planSummary || 'None'}`,
        text: { format: { type: 'json_schema', name: 'dhafra_concierge_intent', schema: responseSchema, strict: true } },
        reasoning: { effort: 'low' },
      });
      let output = '';
      for await (const event of stream) if (event.type === 'response.output_text.delta') output += event.delta;
      return { ok: true as const, intent: conciergeIntentSchema.parse(JSON.parse(output)) };
    } catch (error) {
      console.error('Dhafra AI language service unavailable', error instanceof GatewayError ? error.code : 'application_error');
      return { ok: false as const };
    }
  });
