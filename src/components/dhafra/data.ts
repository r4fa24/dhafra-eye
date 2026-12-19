import liwa from "../../assets/liwa.jpg";
import wildlife from "../../assets/wildlife.jpg";
import coast from "../../assets/coast.jpg";
import dates from "../../assets/dates.jpg";
import heritage from "../../assets/heritage.jpg";
export const images = { liwa, wildlife, coast, dates, heritage };
export type Listing = {
  id: string;
  name: string;
  location: string;
  category: string;
  image: string;
  description: string;
  date?: string;
  demo?: boolean;
};
export const destinations: Listing[] = [
  {
    id: "liwa",
    name: "Liwa & the Empty Quarter",
    location: "Liwa",
    category: "Desert & dunes",
    image: images.liwa,
    description:
      "Endless dunes, quiet oases and a horizon that stays with you. Discover the desert heart of Al Dhafra.",
  },
  {
    id: "sir-bani-yas",
    name: "Sir Bani Yas Island",
    location: "Sir Bani Yas Island",
    category: "Wildlife & nature",
    image: images.wildlife,
    description:
      "An island of wild beauty. Explore Arabian wildlife and natural landscapes, with activities subject to operator availability.",
  },
  {
    id: "mirfa",
    name: "Al Mirfa Coast",
    location: "Al Mirfa",
    category: "Islands & beaches",
    image: images.coast,
    description:
      "Slow down beside the Arabian Gulf. A coastal escape for sea breezes, sunset walks and unhurried moments.",
  },
  {
    id: "madinat-zayed",
    name: "Madinat Zayed",
    location: "Madinat Zayed",
    category: "Heritage & culture",
    image: images.heritage,
    description:
      "Meet the living heart of Al Dhafra, where local communities, heritage and everyday hospitality come together.",
  },
  {
    id: "delma",
    name: "Delma Island",
    location: "Delma Island",
    category: "Islands & beaches",
    image: images.coast,
    description:
      "Discover an island shaped by the sea and a rich pearling history. Confirm ferry schedules before travelling.",
  },
  {
    id: "ghayathi",
    name: "Ghayathi Oasis",
    location: "Ghayathi",
    category: "Attractions & experiences",
    image: images.dates,
    description:
      "A quieter side of the region, with agricultural landscapes and local community life.",
  },
  {
    id: "ruwais",
    name: "Ruwais & Al Dhannah",
    location: "Ruwais / Al Dhannah City",
    category: "Attractions & experiences",
    image: images.coast,
    description:
      "Discover community shopping, traditional souq culture and local cafés across Ruwais and Al Dhannah City.",
  },
];
export function filterListings(items: Listing[], q: string, category: string) {
  return items.filter(
    (item) =>
      (!category || category === "All" || item.category === category) &&
      `${item.name} ${item.location} ${item.category}`.toLowerCase().includes(q.toLowerCase()),
  );
}
export const pageHead = (title: string, description: string) => ({
  meta: [
    { title: `${title} | DHAFRA EYE` },
    { name: "description", content: description },
    { property: "og:title", content: `${title} | DHAFRA EYE` },
    { property: "og:description", content: description },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ],
});
