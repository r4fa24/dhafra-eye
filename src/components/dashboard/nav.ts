import {
  CalendarDays,
  Compass,
  LayoutDashboard,
  MapPinned,
  Sparkles,
  Store,
  Ticket,
  UsersRound,
} from "lucide-react";

/** Sidebar sections of the government dashboard, in display order. */
export const DASHBOARD_NAV = [
  { to: "/government", label: "Overview", icon: LayoutDashboard },
  { to: "/government/visitors", label: "Visitor Insights", icon: Compass },
  { to: "/government/destinations", label: "Destination Performance", icon: MapPinned },
  { to: "/government/events", label: "Events & Festivals", icon: CalendarDays },
  { to: "/government/business", label: "Local Business Impact", icon: Store },
  { to: "/government/community", label: "Youth & Community", icon: UsersRound },
  { to: "/government/pass", label: "Dhafra Pass Insights", icon: Ticket },
  { to: "/government/insights", label: "AI Regional Insights", icon: Sparkles },
] as const;

export const DISCLAIMER =
  "Demonstration platform. Analytics and figures are illustrative and do not represent official government data.";
