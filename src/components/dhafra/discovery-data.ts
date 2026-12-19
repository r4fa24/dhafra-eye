import { images, type Listing } from "./data";
import sbySafari from "../../assets/sby-wildlife-safari.jpg";
import sbyKayaking from "../../assets/sby-mangrove-kayaking.jpg";
import sbySnorkelling from "../../assets/sby-snorkelling.jpg";
import sbyBeach from "../../assets/sby-beach.jpg";
import sbyTransfer from "../../assets/sby-jetty-transfer.jpg";
import liwaMoreeb from "../../assets/liwa-tal-moreeb.jpg";
import liwaSouk from "../../assets/liwa-souk.jpg";
import liwaResort from "../../assets/liwa-qasr-al-sarab.jpg";
import liwaOasis from "../../assets/liwa-oasis.jpg";
import liwaHeritage from "../../assets/liwa-desert-heritage.jpg";
import mirfaBeach from "../../assets/mirfa-beach.jpg";
import mirfaMangroves from "../../assets/mirfa-al-mugheirah-bay.jpg";
import mirfaJetSki from "../../assets/mirfa-jet-ski.jpg";
import mirfaPaddling from "../../assets/mirfa-kayak-paddleboard.jpg";
import mzFestival from "../../assets/mz-al-dhafra-festival.jpg";
import mzMarket from "../../assets/mz-traditional-market.jpg";
import mzRacing from "../../assets/mz-camel-racing.jpg";
import mzPark from "../../assets/mz-public-park.jpg";
import delmaMuseum from "../../assets/delma-museum.jpg";
import delmaMosques from "../../assets/delma-mosques.jpg";
import delmaFerry from "../../assets/delma-ferry.jpg";
import delmaDhow from "../../assets/delma-dhow-festival.jpg";
import ghayathiAgriculture from "../../assets/ghayathi-agriculture.jpg";
import ghayathiCommunity from "../../assets/ghayathi-community.jpg";
import ruwaisMall from "../../assets/ruwais-al-dhannah-mall.jpg";
import ruwaisSouq from "../../assets/ruwais-traditional-souq.jpg";
import ruwaisCentralPark from "../../assets/ruwais-central-park-mall.jpg";
import ruwaisCoffee from "../../assets/ruwais-bespoke-coffee.jpg";
import khalasCorner from "../../assets/khalas-corner.jpg";

/** 'place' = a named location; 'concept' = a clearly scoped experience theme, not a specific operator. */
export type BookingKind = "none" | "registration" | "payment" | "unavailable";
export type Attraction = {
  id: string;
  name: string;
  description: string;
  category: string;
  location: string;
  image: string;
  kind: "place" | "concept";
  more: string;
  mapQuery?: string;
  booking: BookingKind;
  priceAED?: number;
  priceEstimated?: boolean;
  priceNote: string;
  family: boolean;
};
export const mapUrl = (query: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
const a = (
  id: string,
  name: string,
  category: string,
  location: string,
  image: string,
  kind: Attraction["kind"],
  description: string,
  more: string,
  booking: BookingKind,
  priceNote: string,
  options: Partial<Pick<Attraction, "mapQuery" | "priceAED" | "priceEstimated" | "family">> = {},
): Attraction => ({
  id,
  name,
  category,
  location,
  image,
  kind,
  description,
  more,
  booking,
  priceNote,
  family: true,
  ...options,
});

export const attractions: Record<string, Attraction[]> = {
  liwa: [
    a(
      "moreeb-dune",
      "Tal Moreeb",
      "Desert & dunes",
      "Tal Moreeb, Liwa",
      liwaMoreeb,
      "place",
      "A major Liwa dune rising approximately 300 metres, known for its scale and desert motorsport setting.",
      "Public desert access is free where accessible. Festival areas and organised activities can have separate conditions; use appropriate vehicles and follow local guidance.",
      "none",
      "Free public desert access where accessible; organised activities are priced separately.",
      { mapQuery: "Tal Moreeb Liwa", priceAED: 0 },
    ),
    a(
      "liwa-souk",
      "Liwa Souk",
      "Heritage & culture",
      "Near Tal Moreeb, Liwa",
      liwaSouk,
      "place",
      "A traditional shopping and craft destination near Tal Moreeb.",
      "Operation is seasonal and opening availability varies. Confirm that the souk is open before making a dedicated journey.",
      "unavailable",
      "Seasonal opening; purchases are not included in trip estimates.",
      { mapQuery: "Liwa Souk Tal Moreeb" },
    ),
    a(
      "qasr-al-sarab",
      "Qasr Al Sarab Desert Resort",
      "Attractions & experiences",
      "Near Liwa",
      liwaResort,
      "place",
      "A desert resort set among the dunes of the Empty Quarter.",
      "Resort facilities, dining and activities are subject to guest access, reservations and the resortâ€™s own rates. Public desert access elsewhere does not include resort facilities.",
      "unavailable",
      "Resort rates and visitor access are set by the resort.",
      { mapQuery: "Qasr Al Sarab Desert Resort" },
    ),
    a(
      "liwa-oasis",
      "Liwa Oasis",
      "Heritage & culture",
      "Liwa",
      liwaOasis,
      "place",
      "A crescent of oasis villages, date-palm groves and traditional farming landscapes at the edge of the Empty Quarter.",
      "Respect private farms, irrigation channels and residential areas. Public access does not imply permission to enter private property.",
      "none",
      "Explore public areas freely; private farm visits are by arrangement.",
      { mapQuery: "Liwa Oasis", priceAED: 0 },
    ),
    a(
      "liwa-desert-heritage",
      "Desert Heritage",
      "Heritage & culture",
      "Liwa",
      liwaHeritage,
      "concept",
      "Discover living traditions associated with falconry, camels, Arabic coffee and desert hospitality.",
      "A cultural theme rather than a specific operator or bookable product. Choose licensed providers and confirm the exact experience directly.",
      "unavailable",
      "Provider and pricing information are not available.",
      { family: true },
    ),
  ],
  "sir-bani-yas": [
    a(
      "sby-arabian-wildlife",
      "Arabian Wildlife Park Safari",
      "Wildlife & nature",
      "Sir Bani Yas Island",
      sbySafari,
      "place",
      "A guided wildlife experience in a conservation landscape home to Arabian oryx, gazelles and other free-roaming species.",
      "Approximately AED 200â€“300 per person, subject to the resort or tour provider. Wildlife sightings are not guaranteed; confirm availability and inclusions before travel.",
      "payment",
      "Estimated AED 250 per person for planning and payment preview; actual provider prices vary.",
      {
        mapQuery: "Arabian Wildlife Park Sir Bani Yas Island",
        priceAED: 250,
        priceEstimated: true,
      },
    ),
    a(
      "sby-mangrove-kayaking",
      "Mangrove Kayaking",
      "Wildlife & nature",
      "Sir Bani Yas Island",
      sbyKayaking,
      "concept",
      "Paddle through mangrove-fringed waters with an approved island operator.",
      "Availability, routes, duration and pricing are operator-dependent. Weather and conservation rules may affect the experience.",
      "unavailable",
      "Operator-dependent pricing; no amount is included in trip estimates.",
    ),
    a(
      "sby-snorkelling",
      "Snorkelling",
      "Islands & beaches",
      "Sir Bani Yas Island",
      sbySnorkelling,
      "concept",
      "Explore suitable island waters through a resort or tour provider.",
      "Snorkelling is subject to operator availability, sea conditions and the exact location offered. No particular reef or marine sighting is promised.",
      "unavailable",
      "Operator-dependent pricing; confirm equipment and inclusions.",
    ),
    a(
      "sby-beaches",
      "Island Beach Experiences",
      "Islands & beaches",
      "Sir Bani Yas Island",
      sbyBeach,
      "concept",
      "Enjoy the islandâ€™s coastal scenery where visitor or guest access is available.",
      "Beach access depends on the specific resort, operator or visitor area. No facilities are implied.",
      "unavailable",
      "Access and any day-visit costs depend on the provider.",
    ),
    a(
      "sby-jetty-transfer",
      "Jebel Dhanna Jetty Transfers",
      "Transport & access",
      "Jebel Dhanna Jetty",
      sbyTransfer,
      "place",
      "The mainland departure point for boat transfers to Sir Bani Yas Island.",
      "Speedboat transfers may be included or arranged through particular resorts or providers. Confirm the departure point, booking and inclusions directly; transport is not promised free to every visitor.",
      "unavailable",
      "Transfer inclusion and price depend on the resort or provider.",
      { mapQuery: "Jebel Dhanna Jetty" },
    ),
  ],
  mirfa: [
    a(
      "mirfa-beach",
      "Al Mirfa Beach",
      "Islands & beaches",
      "Al Mirfa",
      mirfaBeach,
      "place",
      "A public beach for coastal scenery and unhurried walks along the Gulf.",
      "Public access is subject to current local conditions. Follow swimming guidance, signage and local customs; no facilities are implied.",
      "none",
      "Free public beach access where currently accessible.",
      { mapQuery: "Al Mirfa Beach", priceAED: 0 },
    ),
    a(
      "mirfa-al-mugheirah-bay",
      "Al Mugheirah Bay",
      "Wildlife & nature",
      "Near Al Mirfa",
      mirfaMangroves,
      "place",
      "Coastal and mangrove surroundings near Al Mirfa.",
      "Respect sensitive habitats and use established access points. Guided activities and facilities are not implied.",
      "none",
      "Public access where available; guided activities are separate.",
      { mapQuery: "Al Mugheirah Bay", priceAED: 0 },
    ),
    a(
      "mirfa-jet-ski",
      "Jet Ski Experiences",
      "Coastal & water sports",
      "Al Mirfa",
      mirfaJetSki,
      "concept",
      "Jet ski sessions with a local operator when conditions permit.",
      "Subject to operator availability, pricing, safety requirements and sea conditions. No specific operator is endorsed.",
      "unavailable",
      "Operator-dependent pricing; no amount is included in trip estimates.",
    ),
    a(
      "mirfa-kayak-paddleboard",
      "Kayaking & Paddleboarding",
      "Coastal & water sports",
      "Al Mirfa",
      mirfaPaddling,
      "concept",
      "Kayaking and paddleboarding along suitable coastal waters.",
      "Subject to operator availability, equipment, weather and pricing. Confirm the exact launch location with the provider.",
      "unavailable",
      "Operator-dependent pricing; confirm equipment and safety inclusions.",
    ),
  ],
  "madinat-zayed": [
    a(
      "mz-al-dhafra-festival",
      "Al Dhafra Festival",
      "Festivals & heritage",
      "Madinat Zayed",
      mzFestival,
      "place",
      "The Madinat Zayed stages of the 20th Al Dhafra Festival, with camel heritage, crafts and cultural activities.",
      "Madinat Zayed Mazayna ran 3â€“10 December 2026; the finale runs 12â€“19 December 2026. Festival entry is for ages 18 and over. Elite Rounds at Al Romooz run 3â€“12 January 2027.",
      "registration",
      "Ticket information is unavailable; no payment is collected.",
      { mapQuery: "Al Dhafra Festival Madinat Zayed", family: false },
    ),
    a(
      "mz-traditional-market",
      "Al Dhafra Traditional Market",
      "Heritage & culture",
      "Madinat Zayed Â· Festival finale",
      mzMarket,
      "place",
      "A traditional market listed among the festival finale activities.",
      "Included in the 12â€“19 December 2026 finale programme where public access is permitted. Festival entry is for ages 18 and over.",
      "registration",
      "Ticket information is unavailable; purchases are not included.",
      { mapQuery: "Al Dhafra Festival Madinat Zayed", family: false },
    ),
    a(
      "mz-camel-racing",
      "Camel Racing",
      "Events to watch",
      "Madinat Zayed Racetrack",
      mzRacing,
      "place",
      "Camel racing at Madinat Zayed Racetrack, when included in a confirmed event schedule.",
      "Do not assume racing takes place daily. Confirm the schedule, spectator access and arrival time through the relevant organiser.",
      "unavailable",
      "Schedule and spectator pricing are not available.",
      { mapQuery: "Madinat Zayed Camel Race Track" },
    ),
    a(
      "mz-public-park",
      "Madinat Zayed Public Park",
      "Parks & community",
      "Madinat Zayed",
      mzPark,
      "place",
      "A public green space for a quieter break in town.",
      "Access and available facilities are subject to current local conditions. No specific play or sports facilities are implied.",
      "none",
      "Public park access; no organised activity is included.",
      { mapQuery: "Madinat Zayed Public Park", priceAED: 0 },
    ),
  ],
  delma: [
    a(
      "delma-museum",
      "Delma Museum Â· Bait Al Muraikhi",
      "Heritage & culture",
      "Delma Island",
      delmaMuseum,
      "place",
      "A museum in the former home and commercial base of pearl merchant Mohammed bin Jassim Al Muraikhi.",
      "The restored house includes a majlis, wind-tower cooling and date presses. Abu Dhabi Culture lists opening hours and free entry; confirm current hours before travel.",
      "none",
      "Free museum entry; ferry and other transport are separate.",
      { mapQuery: "Delma Museum", priceAED: 0 },
    ),
    a(
      "delma-mosques",
      "Historic Island Mosques",
      "Heritage & culture",
      "Delma Island old town",
      delmaMosques,
      "place",
      "Al Muraikhi Mosque, Al Dossari Mosque and Al Muhannadi Mosque are individually identified with the islandâ€™s restored historic fabric.",
      "These are active religious and heritage places. Confirm visitor access, dress respectfully and do not enter during prayer without permission.",
      "unavailable",
      "Visitor access information varies by site; no tour price is included.",
      { mapQuery: "Al Muraikhi Mosque Delma Island" },
    ),
    a(
      "delma-ferry",
      "Jebel Dhannaâ€“Delma Ferry",
      "Transport & access",
      "Jebel Dhanna Port to Delma Island",
      delmaFerry,
      "place",
      "Public ferry access between Jebel Dhanna Port and Delma Island Community Harbour.",
      "Confirm current sailing times, fares, vehicle rules and booking requirements through official transport channels before travelling.",
      "unavailable",
      "Ferry fares and availability must be confirmed; no fare is estimated here.",
      { mapQuery: "Jebel Dhanna Port" },
    ),
    a(
      "delma-dhow-festival",
      "Historic Dalma Race Festival",
      "Festivals & heritage",
      "Delma Island",
      delmaDhow,
      "place",
      "A seasonal celebration of traditional dhow racing and maritime heritage.",
      "Dates are to be announced. Visitor registration records interest only; do not treat it as competitor entry.",
      "registration",
      "Dates and ticket information are not available; no payment is collected.",
    ),
  ],
  ghayathi: [
    a(
      "ghayathi-agri",
      "Agricultural Landscape",
      "Attractions & experiences",
      "Ghayathi",
      ghayathiAgriculture,
      "concept",
      "Discover the agricultural setting that shapes everyday life around Ghayathi.",
      "This is a regional theme, not a named farm or visitor attraction. Farms are private and visits require prior arrangement.",
      "unavailable",
      "No named visitor operator or price is available.",
    ),
    a(
      "ghayathi-community",
      "Community Life",
      "Parks & community",
      "Ghayathi",
      ghayathiCommunity,
      "concept",
      "A quieter perspective on local gatherings, hospitality and community life.",
      "An informational cultural theme rather than an organised tour. Respect private gatherings and residential areas.",
      "none",
      "No organised activity or charge is included.",
      { priceAED: 0 },
    ),
  ],
  ruwais: [
    a(
      "ruwais-al-dhannah-mall",
      "Al Dhannah Mall",
      "Shopping & community",
      "Al Dhannah City",
      ruwaisMall,
      "place",
      "A community mall serving Al Dhannah City with shops and dining.",
      "Opening hours and individual stores vary. Check current information before a dedicated visit.",
      "none",
      "Free to browse; purchases are not included.",
      { mapQuery: "Al Dhannah Mall", priceAED: 0 },
    ),
    a(
      "ruwais-traditional-souq",
      "Al Dhannah Traditional Souq",
      "Heritage & culture",
      "Al Dhannah City",
      ruwaisSouq,
      "place",
      "A traditional souq listed by Al Dhannahâ€™s official community guide.",
      "Shop availability and opening times vary. Confirm locally and respect working businesses.",
      "none",
      "Free to browse; purchases are not included.",
      { mapQuery: "Al Dhannah Traditional Souq", priceAED: 0 },
    ),
    a(
      "ruwais-central-park-mall",
      "Central Park Mall",
      "Shopping & community",
      "Next to Ruwais Central Park, Al Dhannah City",
      ruwaisCentralPark,
      "place",
      "A neighbourhood shopping centre identified next to Ruwais Central Park.",
      "A small community destination; individual store opening and facilities can change.",
      "none",
      "Free to browse; purchases are not included.",
      { mapQuery: "Central Park Mall Al Dhannah City", priceAED: 0 },
    ),
    a(
      "ruwais-bespoke-coffee",
      "Bespoke Specialty Coffee",
      "Restaurants & cafÃ©s",
      "Al Dhannah City",
      ruwaisCoffee,
      "place",
      "A specialty-coffee stop to include in a relaxed Al Dhannah visit.",
      "Confirm the current location, opening hours and menu directly. Food and drinks are priced separately.",
      "none",
      "Menu prices are not available; purchases are excluded from trip estimates.",
      { mapQuery: "Bespoke Specialty Coffee Al Dhannah" },
    ),
  ],
};

export type Business = Listing & {
  verified: boolean;
  products: string[];
  contactName: string;
  phone: string;
  phoneSimulated: boolean;
  website?: string;
  sourceNote: string;
  featured?: boolean;
  estimatedSpendAED?: number;
  hours?: string;
};
export const businessProfiles: Business[] = [
  {
    id: "ghanayem-farm",
    name: "Ghanayem Farm",
    location: "Liwa",
    category: "Farms & dates",
    image: images.dates,
    verified: true,
    description:
      "A family-driven organic farm in Liwa growing premium figs and dates, recognised at the Liwa Date Festival.",
    products: ["Organic fresh figs", "Dates", "Freeze-dried figs and dates", "UAE delivery"],
    contactName: "Owner name not publicly listed",
    phone: "+971 50 792 0666",
    phoneSimulated: false,
    website: "https://ghanayem.ae",
    sourceNote: "Details from the businessâ€™s own public website. Not a DHAFRA EYE partner.",
  },
  {
    id: "liwa-dates",
    name: "Liwa Dates",
    location: "Liwa City",
    category: "Food producers",
    image: images.dates,
    verified: true,
    description:
      "Established in Liwa City in 2006 as an Emirati-owned factory supporting local date producers.",
    products: [
      "Packed dates",
      "Date spreads and syrups",
      "Date-based snacks",
      "Packing services for farmers",
    ],
    contactName: "Manager name not publicly listed",
    phone: "See official website",
    phoneSimulated: false,
    website: "https://liwadates.com",
    sourceNote: "Details from the companyâ€™s own public website. Not a DHAFRA EYE partner.",
  },
  {
    id: "liwa-date-centre",
    name: "Liwa Date Centre",
    location: "Liwa",
    category: "Farms & dates",
    image: images.dates,
    verified: false,
    demo: true,
    description:
      "An illustrative business profile showcasing locally produced dates, gift boxes and agricultural experiences.",
    products: ["Locally produced dates", "Date gift boxes", "Farm tour concept"],
    contactName: "Fictional manager",
    phone: "+971 50 000 0101",
    phoneSimulated: true,
    sourceNote: "Fictional business profile; not a real or established business.",
  },
  {
    id: "palm-table",
    name: "The Palm Table",
    location: "Madinat Zayed",
    category: "Restaurants & cafÃ©s",
    image: images.heritage,
    verified: false,
    demo: true,
    description: "An illustrative cafÃ© profile celebrating regional flavours and hospitality.",
    products: ["Arabic coffee", "Regional breakfast", "Date desserts"],
    contactName: "Fictional host",
    phone: "+971 50 000 0102",
    phoneSimulated: true,
    sourceNote: "Fictional business profile; not a real or established business.",
    estimatedSpendAED: 45,
  },
  {
    id: "woven-stories",
    name: "Woven Stories Studio",
    location: "Ghayathi",
    category: "Artisans & crafts",
    image: images.heritage,
    verified: false,
    demo: true,
    description: "An illustrative craft-studio profile sharing palm-weaving (khoos) traditions.",
    products: ["Palm-weaving pieces", "Craft workshop concept"],
    contactName: "Fictional artisan",
    phone: "+971 50 000 0103",
    phoneSimulated: true,
    sourceNote: "Fictional business profile; not a real or established business.",
  },
  {
    id: "khalas-corner",
    name: "Khalas Corner",
    location: "Liwa",
    category: "Farms & dates",
    image: khalasCorner,
    verified: false,
    demo: true,
    featured: true,
    description:
      "An illustrative Liwa Festival vendor concept specialising in Khalas dates and thoughtfully packed date gift boxes.",
    products: ["Khalas dates", "Date gift boxes", "Festival gift selection concept"],
    contactName: "Fictional vendor team",
    phone: "+971 50 000 0104",
    phoneSimulated: true,
    sourceNote:
      "Fictional vendor concept; not an officially registered festival vendor and not a real business.",
  },
];

export type YouthProfile = Listing & {
  intro: string;
  skills: string[];
  offers: string[];
  contributions: string[];
  avatar: "compass" | "heart" | "palette" | "camera" | "coffee" | "leaf";
};
export const youthProfiles: YouthProfile[] = [
  {
    id: "youth-guide-hamad",
    name: "Hamad",
    location: "Liwa",
    category: "Young tour guides",
    image: "",
    demo: true,
    description: "A fictional young desert guide interested in dune lore.",
    intro: "Grew up between the dunes and loves sharing the stories of Liwa.",
    skills: ["Desert navigation", "Arabic & English", "Local history"],
    offers: ["Desert storytelling walks Â· concept"],
    contributions: ["Visitor orientation", "Local storytelling"],
    avatar: "compass",
  },
  {
    id: "youth-volunteer-noura",
    name: "Noura",
    location: "Madinat Zayed",
    category: "Festival volunteers",
    image: "",
    demo: true,
    description: "A fictional festival volunteer interested in visitor welcome.",
    intro: "Enjoys welcoming guests and helping families find their way at festivals.",
    skills: ["Visitor welcome", "Event support"],
    offers: ["Volunteer participation Â· concept"],
    contributions: ["Wayfinding", "Family welcome"],
    avatar: "heart",
  },
  {
    id: "youth-artisan-fatima",
    name: "Fatima",
    location: "Ghayathi",
    category: "Young artisans",
    image: "",
    demo: true,
    description: "A fictional young artisan exploring palm weaving.",
    intro: "Learning traditional crafts and giving them a contemporary twist.",
    skills: ["Palm weaving", "Design"],
    offers: ["Handmade pieces Â· concept"],
    contributions: ["Craft demonstrations", "Design research"],
    avatar: "palette",
  },
  {
    id: "youth-photo-khalid",
    name: "Khalid",
    location: "Al Mirfa",
    category: "Local photographers",
    image: "",
    demo: true,
    description: "A fictional coastal and desert photography enthusiast.",
    intro: "Chases golden hour along the coast and across the dunes.",
    skills: ["Landscape photography", "Drone basics"],
    offers: ["Photo walks Â· concept"],
    contributions: ["Community photo stories", "Location scouting"],
    avatar: "camera",
  },
  {
    id: "youth-host-maitha",
    name: "Maitha",
    location: "Delma Island",
    category: "Cultural hosts",
    image: "",
    demo: true,
    description: "A fictional cultural host interested in island traditions.",
    intro: "Shares the islandâ€™s pearling stories over Arabic coffee.",
    skills: ["Hospitality", "Storytelling"],
    offers: ["Cultural sessions Â· concept"],
    contributions: ["Pearling history", "Hospitality welcome"],
    avatar: "coffee",
  },
  {
    id: "youth-entrepreneur-saeed",
    name: "Saeed",
    location: "Ruwais",
    category: "Young entrepreneurs",
    image: "",
    demo: true,
    description: "A fictional young entrepreneur developing a date-snack idea.",
    intro: "Building a small brand concept around local dates.",
    skills: ["Product ideas", "Social media"],
    offers: ["Date snack concept"],
    contributions: ["Youth enterprise", "Local product research"],
    avatar: "leaf",
  },
];
export const defaultWhatsAppMessage =
  "Hi! I discovered your business through Dhafra Eye and would love to learn more about your products and experiences.";
