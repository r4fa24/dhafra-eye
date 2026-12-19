import delma from "@/assets/delma-ferry.jpg";
import emptyQuarter from "@/assets/liwa-qasr-al-sarab.jpg";
import ghayathi from "@/assets/ghayathi-agriculture.jpg";
import hero from "@/assets/liwa.jpg";
import liwa from "@/assets/liwa-oasis.jpg";
import madinatZayed from "@/assets/mz-al-dhafra-festival.jpg";
import mirfa from "@/assets/mirfa-al-mugheirah-bay.jpg";
import sirBaniYas from "@/assets/sby-wildlife-safari.jpg";
import type { DestinationId } from "@/data/dashboard";

export const HERO_IMAGE = hero;

export const DESTINATION_IMAGES: Record<DestinationId, string> = {
  liwa,
  "empty-quarter": emptyQuarter,
  "sir-bani-yas": sirBaniYas,
  mirfa,
  "madinat-zayed": madinatZayed,
  delma,
  ghayathi,
};
