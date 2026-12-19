import { useSearch } from "@tanstack/react-router";
import { useMemo } from "react";

import { getDashboard, parseOrigin, parseRange } from "@/data/dashboard";
import { useLang } from "@/components/dhafra/i18n";

/** The dashboard figures for the period and visitor group chosen in the top bar. */
export function useDashboard() {
  useLang();
  const search = useSearch({ from: "/government" });
  const range = parseRange(search.range);
  const origin = parseOrigin(search.origin);
  return useMemo(() => getDashboard(range, origin), [range, origin]);
}
