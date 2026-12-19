export const DISCOVERY_PROMPT =
  "I bought some lovely Khalas dates at Liwa Festival, but I can’t remember the stall’s name. Can you help me find it?";

export const DISCOVERY_RESPONSE =
  "Of course! I can help you track it down. Since you remember buying Khalas dates at Liwa Festival, I’ll look for a stall specialising in that variety.";

export const KHALAS_LOOKUP_RESULT =
  "Was it Khalas Corner? They specialise in Khalas dates and gift boxes.";

export const KHALAS_BUSINESS = {
  name: "Khalas Corner",
  status: "DEMO BUSINESS",
  category: "Date Producer / Local Business",
  speciality: "Khalas dates and gift boxes",
  location: "Liwa Festival, Liwa, Al Dhafra",
  products: "Khalas dates, assorted date boxes and date gift collections.",
  email: "khalascorner@example.com",
  contact: "Demo contact — no real number.",
} as const;

export const INSPIRATION_PROMPTS = [
  "A quiet two-day escape",
  "A family weekend by the sea",
  "Desert adventure and local culture",
] as const;

export const SIMULATED_PREFILL =
  "Hi! I bought some lovely Khalas dates at Liwa Festival and really enjoyed them. I’d love to know more about your available varieties and gift boxes!";

export const SIMULATED_REPLY =
  "Hello! Thank you so much for your kind words. We’re glad you enjoyed our Khalas dates! We’d be happy to share our varieties and gift collections with you.";

function normalizePrompt(value: string) {
  return value.trim().toLocaleLowerCase().replace(/[’‘]/g, "'").replace(/\s+/g, " ");
}

export function isKhalasDiscoveryPrompt(value: string) {
  return normalizePrompt(value) === normalizePrompt(DISCOVERY_PROMPT);
}

export function getLocalDemoReply(value: string) {
  const prompt = normalizePrompt(value);

  if (prompt === "a quiet two-day escape") {
    return "For a quiet two-day escape, pair a gentle Liwa dunes sunrise with an unhurried heritage stop and a sunset by the coast. This is sample inspiration only — check routes and opening times before travelling.";
  }

  if (prompt === "a family weekend by the sea") {
    return "A family weekend in Al Dhafra could mix relaxed beach time at Al Mirfa with a picnic and an easy local heritage visit. This demo offers inspiration only, not live availability or bookings.";
  }

  if (prompt === "desert adventure and local culture") {
    return "Try combining the golden landscapes around Liwa with a local festival or heritage stop. Take time for the desert rather than rushing between stops, and verify routes and event details before you go.";
  }

  return "I’m a scripted travel companion in this demo. Try one of the three inspiration prompts, or use the festival-stall example to discover our fictional Khalas Corner business.";
}
