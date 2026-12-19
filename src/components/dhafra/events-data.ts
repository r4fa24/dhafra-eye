import { isArabic, t } from "./i18n";
import festivalPhoto from "../../assets/liwa-festival.jpg";
import { images } from "./data";

export const eventCategories = [
  "Festivals & Heritage",
  "Motorsport & Sports",
  "Agriculture & Dates",
  "Coastal & Water Sports",
  "Culture & Exhibitions",
  "Family & Community",
] as const;
export const eventStatuses = ["Happening Now", "Upcoming", "Seasonal", "Past"] as const;
export const audienceFilters = [
  "Family-Friendly",
  "Events to Watch",
  "Activities to Participate In",
  "Cultural Experiences",
  "Adult-Only",
  "Visitor Experiences",
] as const;
export type AudienceFilter = (typeof audienceFilters)[number];
export type EventStatus = "happening" | "upcoming" | "seasonal" | "past";
export type Dated = { startDate?: string; endDate?: string; status: EventStatus };
export type EventActivity = {
  id: string;
  name: string;
  date: string;
  startDate: string;
  endDate: string;
  description?: string;
  watch: string;
  participate: string;
  age: string;
  access: string;
  audiences: AudienceFilter[];
  officialUrl?: string;
  demoBookable?: boolean;
  rewardEligible?: boolean;
};
export type FestivalStage = {
  id: string;
  name: string;
  date: string;
  startDate: string;
  endDate: string;
  location: string;
  region: "Al Dhafra" | "Al Ain Region";
};
export type EventItem = {
  id: string;
  name: string;
  location: string;
  category: string[];
  image: string;
  description: string;
  date: string;
  status: EventStatus;
  startDate?: string;
  endDate?: string;
  featured?: boolean;
  organiser?: string;
  attend: string;
  watch: string;
  participate: string;
  age: string;
  ticketing: string;
  audiences: AudienceFilter[];
  audienceLabels: string[];
  activities?: EventActivity[];
  stages?: FestivalStage[];
  officialLinks?: { label: string; url: string }[];
  facts?: string[];
};

const organiserRequirements = "Check organiser requirements.";
const liwaActivity = (
  id: string,
  name: string,
  date: string,
  startDate: string,
  endDate: string,
  extra: Partial<EventActivity> = {},
): EventActivity => ({
  id,
  name,
  date,
  startDate,
  endDate,
  watch: organiserRequirements,
  participate: organiserRequirements,
  age: "No activity-specific age restriction has been supplied. Check organiser requirements.",
  access: "No ticket or registration requirement has been verified for this activity.",
  audiences: ["Events to Watch"],
  ...extra,
});

export const events: EventItem[] = [
  {
    id: "liwa-international-festival-2027",
    name: "Liwa International Festival 2027",
    location: "Liwa desert, near Tal Moreeb",
    category: ["Festivals & Heritage", "Motorsport & Sports", "Family & Community"],
    image: festivalPhoto,
    description:
      "A major winter desert festival celebrating motorsport, Emirati heritage, family experiences and outdoor entertainment. The festival features a new Heritage Village, a reimagined Liwa Village and the debut of Nitro Circus.",
    date: "11 December 2026 – 2 January 2027",
    startDate: "2026-12-11",
    endDate: "2027-01-02",
    status: "happening",
    featured: true,
    attend:
      "Visitors can explore the festival experience. Activity-specific access and ticket conditions vary.",
    watch: "Spectator opportunities vary by activity. Check the relevant activity information.",
    participate:
      "Competition and activity participation is subject to each organiser’s requirements. Spectator access does not confer eligibility.",
    age: "No festival-wide age restriction has been supplied. Check activity-specific conditions.",
    ticketing:
      "Liwa Village has a separate official ticket link. Nitro Circus is an optional, separately ticketed experience; check the official festival website. Do not assume other activities share those tickets.",
    audiences: [
      "Family-Friendly",
      "Events to Watch",
      "Activities to Participate In",
      "Cultural Experiences",
      "Visitor Experiences",
    ],
    audienceLabels: [
      "Families",
      "Spectators / Viewers",
      "Tourists & Visitors",
      "Heritage Enthusiasts",
      "Eligible Participants",
    ],
    officialLinks: [
      { label: "Official festival website", url: "https://liwainternationalfestival.ae" },
      { label: "Liwa Village tickets", url: "https://liwavillage.ae" },
    ],
    activities: [
      liwaActivity(
        "falcon-race",
        "Falcon Race",
        "14–16 December 2026",
        "2026-12-14",
        "2026-12-16",
        {
          watch: "Spectators where public access is permitted.",
          participate: "Eligible competitors under organiser rules.",
          audiences: ["Events to Watch", "Activities to Participate In", "Cultural Experiences"],
        },
      ),
      liwaActivity(
        "nitro-circus",
        "Nitro Circus",
        "19–20 December 2026",
        "2026-12-19",
        "2026-12-20",
        {
          description: "The debut of Nitro Circus at Liwa International Festival.",
          watch: "Spectators.",
          participate:
            "Authorised performers only. Visitor competition or performance registration is not available.",
          age: "Event-specific age restrictions and ticket conditions apply. Check the official ticketing information.",
          access:
            "Nitro Circus is optional and separately ticketed. Check the official festival ticketing information for current conditions.",
          audiences: ["Events to Watch", "Visitor Experiences"],
          demoBookable: true,
          rewardEligible: true,
        },
      ),
      liwaActivity(
        "liwa-sign-climb-challenge",
        "Liwa Sign Climb Challenge",
        "19 December 2026",
        "2026-12-19",
        "2026-12-19",
        { audiences: ["Events to Watch", "Activities to Participate In"] },
      ),
      liwaActivity("cycling-race", "Cycling Race", "21 December 2026", "2026-12-21", "2026-12-21", {
        audiences: ["Events to Watch", "Activities to Participate In"],
      }),
      liwaActivity(
        "traditional-pigeon-race",
        "Traditional Pigeon Race",
        "22–23 December 2026",
        "2026-12-22",
        "2026-12-23",
        {
          watch: "Spectators where public access is permitted.",
          participate: "Eligible competitors under organiser rules.",
          audiences: ["Events to Watch", "Activities to Participate In", "Cultural Experiences"],
        },
      ),
      liwaActivity(
        "community-run",
        "Community Run",
        "23 December 2026",
        "2026-12-23",
        "2026-12-23",
        { audiences: ["Events to Watch", "Activities to Participate In", "Family-Friendly"] },
      ),
      liwaActivity(
        "burnout-challenge",
        "Burnout Challenge",
        "24 December 2026",
        "2026-12-24",
        "2026-12-24",
        { audiences: ["Events to Watch", "Activities to Participate In"] },
      ),
      liwaActivity(
        "padel-tournament",
        "Padel Tournament",
        "24–25 December 2026",
        "2026-12-24",
        "2026-12-25",
        {
          watch: "Spectators.",
          participate:
            "Players meeting the organiser’s registration requirements. No verified registration link has been supplied.",
          audiences: ["Events to Watch", "Activities to Participate In"],
        },
      ),
      liwaActivity("liwa-drift", "Liwa Drift", "25–26 December 2026", "2026-12-25", "2026-12-26", {
        audiences: ["Events to Watch", "Activities to Participate In"],
      }),
      liwaActivity("fitness-tour", "Fitness Tour", "29 December 2026", "2026-12-29", "2026-12-29", {
        audiences: ["Events to Watch", "Activities to Participate In"],
      }),
      liwaActivity(
        "tal-moreeb-car-championship-finale",
        "Tal Moreeb Car Championship Finale",
        "30 December 2026 – 2 January 2027",
        "2026-12-30",
        "2027-01-02",
        { audiences: ["Events to Watch", "Activities to Participate In"] },
      ),
    ],
  },
  {
    id: "20th-al-dhafra-festival",
    name: "20th Al Dhafra Festival",
    location: "Madinat Zayed & Al Romooz",
    category: ["Festivals & Heritage", "Culture & Exhibitions"],
    image: images.heritage,
    description:
      "A major Emirati heritage festival celebrating camel culture, traditional competitions, livestock, falconry, crafts and community heritage.",
    date: "27 October 2026 – 13 January 2027",
    startDate: "2026-10-27",
    endDate: "2027-01-13",
    status: "happening",
    featured: true,
    organiser: "Abu Dhabi Heritage Authority",
    attend:
      "Entry is for ages 18 and over. Visitors can experience the heritage atmosphere where public access is permitted.",
    watch: "Spectators can watch where public access is permitted.",
    participate:
      "Only eligible owners, handlers and registered competitors under organiser rules. Ordinary visitors are not offered competition entry.",
    age: "Entry is for ages 18 and over.",
    ticketing:
      "No verified ticket link is available. Information source: Falak Al Namoos app and official festival guide.",
    audiences: [
      "Events to Watch",
      "Activities to Participate In",
      "Cultural Experiences",
      "Adult-Only",
      "Visitor Experiences",
    ],
    audienceLabels: [
      "Adults 18+",
      "Spectators / Viewers",
      "Tourists & Visitors",
      "Heritage Enthusiasts",
      "Registered Competitors",
    ],
    facts: [
      "383 camel rounds in total",
      "Information source: Falak Al Namoos app and official festival guide",
    ],
    stages: [
      {
        id: "sweihan-mazayna",
        name: "Sweihan Mazayna",
        date: "27 October – 3 November 2026",
        startDate: "2026-10-27",
        endDate: "2026-11-03",
        location: "Sweihan",
        region: "Al Ain Region",
      },
      {
        id: "razeen-mazayna",
        name: "Razeen Mazayna",
        date: "15–22 November 2026",
        startDate: "2026-11-15",
        endDate: "2026-11-22",
        location: "Razeen",
        region: "Al Ain Region",
      },
      {
        id: "madinat-zayed-mazayna",
        name: "Madinat Zayed Mazayna",
        date: "3–10 December 2026",
        startDate: "2026-12-03",
        endDate: "2026-12-10",
        location: "Madinat Zayed",
        region: "Al Dhafra",
      },
      {
        id: "al-dhafra-festival-finale",
        name: "Al Dhafra Festival Finale",
        date: "12–19 December 2026",
        startDate: "2026-12-12",
        endDate: "2026-12-19",
        location: "Madinat Zayed",
        region: "Al Dhafra",
      },
      {
        id: "elite-rounds-al-romooz",
        name: "Elite Rounds (Al Romooz)",
        date: "3–12 January 2027",
        startDate: "2027-01-03",
        endDate: "2027-01-12",
        location: "Al Romooz",
        region: "Al Dhafra",
      },
    ],
    activities: [
      "Falconry",
      "Camel milking",
      "Saktoun rifle shooting",
      "Insaf Al Qa’oud",
      "Purebred Arabian horse racing",
      "Saluki racing",
      "Falcon Mazayna",
      "Saluki Mazayna",
      "Naeem sheep Mazayna",
      "Shillat Al Dhafra",
      "Tea competitions",
      "Al Dhafra Traditional Market",
    ].map((name) => {
      const id = name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/-$/, "");
      const isMarket = name === "Al Dhafra Traditional Market";
      const participation =
        name === "Purebred Arabian horse racing"
          ? "Eligible registered participants. Visitors can discover and watch; they cannot enter the race through DHAFRA EYE."
          : name.includes("Mazayna") || name === "Falconry"
            ? "Eligible owners, handlers and competitors under organiser rules. Visitor competition entry is not available."
            : organiserRequirements;
      return {
        id,
        name,
        date: "12–19 December 2026 · Festival finale",
        startDate: "2026-12-12",
        endDate: "2026-12-19",
        watch: isMarket
          ? "Visitors can explore the traditional market where public access is permitted."
          : "Spectators where public access is permitted.",
        participate: isMarket
          ? "Visitor market exploration is not competition registration. Check organiser requirements for vendors or participants."
          : participation,
        age: "Festival entry is for ages 18 and over.",
        access:
          "No verified ticket link is available. Check the Falak Al Namoos app and official festival guide.",
        audiences: isMarket
          ? ["Cultural Experiences", "Visitor Experiences", "Adult-Only"]
          : [
              "Events to Watch",
              "Activities to Participate In",
              "Cultural Experiences",
              "Adult-Only",
            ],
      } satisfies EventActivity;
    }),
  },
  {
    id: "liwa-dates-festival",
    name: "Liwa Dates Festival",
    location: "Liwa City",
    category: ["Agriculture & Dates", "Festivals & Heritage"],
    image: images.dates,
    description:
      "The 22nd edition of the Liwa Dates Festival celebrated date cultivation and agricultural heritage. It included 23 competitions, 295 prizes, free entry and a Date Market.",
    date: "Last edition: 14–23 July 2026 · Next edition: Dates to be announced",
    startDate: "2026-07-14",
    endDate: "2026-07-23",
    status: "past",
    attend: "Tourists, families and visitors could attend the last edition. Entry was free.",
    watch: "Visitors could explore the Date Market and agricultural heritage experiences.",
    participate:
      "Agricultural competition entrants were subject to individual competition requirements.",
    age: "No age restriction has been supplied.",
    ticketing: "The 2026 edition had free entry. Next edition dates are to be announced.",
    audiences: [
      "Family-Friendly",
      "Events to Watch",
      "Activities to Participate In",
      "Cultural Experiences",
      "Visitor Experiences",
    ],
    audienceLabels: [
      "Families",
      "Tourists & Visitors",
      "Heritage Enthusiasts",
      "Eligible Participants",
    ],
    facts: ["22nd edition", "23 competitions", "295 prizes", "Free entry", "Date Market"],
  },
  {
    id: "al-dhafra-dates-festival",
    name: "Al Dhafra Dates Festival",
    location: "Al Dhafra",
    category: ["Agriculture & Dates"],
    image: images.dates,
    description:
      "5th edition. The event’s existence during this season is confirmed, but exact dates have not been verified.",
    date: "Dates to be announced",
    status: "seasonal",
    attend: organiserRequirements,
    watch: organiserRequirements,
    participate: organiserRequirements,
    age: organiserRequirements,
    ticketing: "Dates and ticketing information have not been verified.",
    audiences: [],
    audienceLabels: ["Check organiser requirements"],
    facts: ["5th edition"],
  },
  {
    id: "al-dhafra-water-sports-festival",
    name: "Al Dhafra Water Sports Festival",
    location: "Al Mirfa",
    category: ["Coastal & Water Sports"],
    image: images.coast,
    description: "Dates to be announced.",
    date: "Dates to be announced",
    status: "seasonal",
    attend: organiserRequirements,
    watch: organiserRequirements,
    participate: organiserRequirements,
    age: organiserRequirements,
    ticketing: "Dates and ticketing information have not been verified.",
    audiences: [],
    audienceLabels: ["Check organiser requirements"],
  },
  {
    id: "historic-dalma-race-festival",
    name: "Historic Dalma Race Festival",
    location: "Dalma Island",
    category: ["Festivals & Heritage", "Coastal & Water Sports"],
    image: images.coast,
    description: "Traditional dhow racing and maritime heritage.",
    date: "Dates to be announced",
    status: "seasonal",
    attend: organiserRequirements,
    watch: organiserRequirements,
    participate: organiserRequirements,
    age: organiserRequirements,
    ticketing: "Dates and ticketing information have not been verified.",
    audiences: ["Cultural Experiences"],
    audienceLabels: ["Heritage Enthusiasts"],
  },
  {
    id: "liwa-agricultural-exhibition",
    name: "Liwa Agricultural Exhibition",
    location: "Liwa",
    category: ["Agriculture & Dates"],
    image: images.dates,
    description: "Dates to be announced.",
    date: "Dates to be announced",
    status: "seasonal",
    attend: organiserRequirements,
    watch: organiserRequirements,
    participate: organiserRequirements,
    age: organiserRequirements,
    ticketing: "Dates and ticketing information have not been verified.",
    audiences: [],
    audienceLabels: ["Check organiser requirements"],
  },
  {
    id: "al-dhafra-classic-cars-exhibition",
    name: "Al Dhafra Classic Cars Exhibition",
    location: "Al Dhafra",
    category: ["Motorsport & Sports", "Culture & Exhibitions"],
    image: images.heritage,
    description: "Dates to be announced.",
    date: "Dates to be announced",
    status: "seasonal",
    attend: organiserRequirements,
    watch: organiserRequirements,
    participate: organiserRequirements,
    age: organiserRequirements,
    ticketing: "Dates and ticketing information have not been verified.",
    audiences: [],
    audienceLabels: ["Check organiser requirements"],
  },
  {
    id: "al-dhafra-cycling-race",
    name: "Al Dhafra Cycling Race",
    location: "Al Dhafra",
    category: ["Motorsport & Sports"],
    image: images.liwa,
    description: "Dates to be announced.",
    date: "Dates to be announced",
    status: "seasonal",
    attend: organiserRequirements,
    watch: organiserRequirements,
    participate: organiserRequirements,
    age: organiserRequirements,
    ticketing: "Dates and registration information have not been verified.",
    audiences: [],
    audienceLabels: ["Check organiser requirements"],
  },
  {
    id: "al-dhafra-photography-competition",
    name: "Al Dhafra Photography Competition",
    location: "Al Dhafra",
    category: ["Culture & Exhibitions"],
    image: images.heritage,
    description: "Dates to be announced.",
    date: "Dates to be announced",
    status: "seasonal",
    attend: organiserRequirements,
    watch: organiserRequirements,
    participate: organiserRequirements,
    age: organiserRequirements,
    ticketing: "Dates and registration information have not been verified.",
    audiences: [],
    audienceLabels: ["Check organiser requirements"],
  },
];

export const getEventById = (id: string) => events.find((event) => event.id === id);
export const getActivityById = (event: EventItem, id: string) =>
  event.activities?.find((activity) => activity.id === id);
export const statusLabel = (status: EventStatus) =>
  ({ happening: "Happening Now", upcoming: "Upcoming", seasonal: "Seasonal", past: "Past" })[
    status
  ];
export function getEventStatus(
  event: Dated,
  onDate = new Date().toISOString().slice(0, 10),
): EventStatus {
  if (event.status === "seasonal" || !event.startDate || !event.endDate) return event.status;
  if (onDate < event.startDate) return "upcoming";
  if (onDate > event.endDate) return "past";
  return "happening";
}
export function getActivityStatus(
  activity: Pick<EventActivity, "startDate" | "endDate">,
  onDate = new Date().toISOString().slice(0, 10),
): EventStatus {
  if (onDate < activity.startDate) return "upcoming";
  if (onDate > activity.endDate) return "past";
  return "happening";
}
export function filterEvents(
  items: EventItem[],
  q: string,
  category: string,
  status: string,
  audience: string,
  onDate?: string,
) {
  const query = q.trim().toLowerCase();
  return items.filter((event) => {
    const searchText =
      `${event.name} ${event.location} ${event.category.join(" ")} ${event.description}`.toLowerCase();
    const categoryMatch = !category || category === "All" || event.category.includes(category);
    const statusMatch =
      !status || status === "All" || statusLabel(getEventStatus(event, onDate)) === status;
    const audienceMatch =
      !audience ||
      audience === "All" ||
      event.audiences.includes(audience as AudienceFilter) ||
      event.activities?.some((activity) => activity.audiences.includes(audience as AudienceFilter));
    return (!query || searchText.includes(query)) && categoryMatch && statusMatch && audienceMatch;
  });
}
export function activityDateOptions(activity: EventActivity) {
  const dates: string[] = [];
  const cursor = new Date(`${activity.startDate}T12:00:00Z`);
  const end = new Date(`${activity.endDate}T12:00:00Z`);
  while (cursor <= end) {
    dates.push(cursor.toISOString().slice(0, 10));
    cursor.setUTCDate(cursor.getUTCDate() + 1);
  }
  return dates;
}
export const TBA_DATE = "tba";
export const formatActivityDate = (iso: string) =>
  iso === TBA_DATE
    ? t("Date to be announced")
    : new Intl.DateTimeFormat(isArabic() ? "ar-AE-u-nu-latn" : "en-GB", {
        day: "numeric",
        month: "long",
        year: "numeric",
        timeZone: "UTC",
      }).format(new Date(`${iso}T12:00:00Z`));

/** Every event and listed activity is demo-bookable: verified dates that have not passed, or a labelled TBA slot for seasonal events. Past editions offer nothing. */
export type BookingOption = { activity: EventActivity; dates: string[]; registration: boolean };
export function bookingOptions(
  event: EventItem,
  onDate = new Date().toISOString().slice(0, 10),
): BookingOption[] {
  if (event.status === "seasonal") {
    const activity: EventActivity = {
      id: "registration",
      name: "Visitor registration",
      date: "Dates to be announced",
      startDate: "",
      endDate: "",
      watch: event.watch,
      participate: event.participate,
      age: event.age,
      access: event.ticketing,
      audiences: event.audiences,
    };
    return [{ activity, dates: [TBA_DATE], registration: true }];
  }
  const list = event.activities?.length
    ? event.activities
    : event.startDate && event.endDate
      ? [
          {
            id: "general-visit",
            name: "General visit",
            date: event.date,
            startDate: event.startDate,
            endDate: event.endDate,
            watch: event.watch,
            participate: event.participate,
            age: event.age,
            access: event.ticketing,
            audiences: event.audiences,
          } as EventActivity,
        ]
      : [];
  return list
    .map((activity) => ({
      activity,
      dates: activityDateOptions(activity).filter((d) => d >= onDate),
      registration: false,
    }))
    .filter((o) => o.dates.length > 0);
}
