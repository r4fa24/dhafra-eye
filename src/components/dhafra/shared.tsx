import { createContext, useContext, useState, useEffect, type ReactNode } from "react";
import { t, useLang } from "./i18n";
import { Link, useHydrated } from "@tanstack/react-router";
import {
  ScanEye,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Bookmark,
  CalendarDays,
  Compass,
  Home,
  MapPin,
  Sparkles,
  UserRound,
} from "lucide-react";
import logo from "../../assets/dhafra-eye-complete-logo.png";
import { images, type Listing } from "./data";
import { useUaePassDemo } from "./uae-pass";
import { LanguageSwitcher } from "./i18n";
import {
  addDemoBooking,
  cancelDemoBooking,
  makeOrderBookings,
  demoPoints,
  demoRewardRules,
  emptyDemoData,
  makeDemoBooking,
  readDemoData,
  verifyDemoAttendance,
  type BookingInput,
  type DemoBooking,
  type DemoData,
  type PassTransaction,
} from "./demo";
import type { TripPlan } from "./planner";

type DemoValue = {
  saved: string[];
  toggle: (id: string) => void;
  itinerary: boolean;
  trip: TripPlan | null;
  saveItinerary: (trip: TripPlan) => void;
  bookings: DemoBooking[];
  interests: string[];
  toggleInterest: (id: string) => void;
  transactions: PassTransaction[];
  points: number;
  createBooking: (input: BookingInput) => DemoBooking;
  createOrder: (inputs: BookingInput[]) => { orderReference: string; bookings: DemoBooking[] };
  cancelBooking: (ref: string) => void;
  verifyAttendance: (ref: string) => void;
};
const DemoContext = createContext<DemoValue>({
  saved: [],
  toggle: () => {},
  itinerary: false,
  trip: null,
  saveItinerary: () => {},
  bookings: [],
  interests: [],
  toggleInterest: () => {},
  transactions: [],
  points: demoRewardRules.startingPoints,
  createBooking: () => {
    throw new Error(t("No demo provider"));
  },
  createOrder: () => {
    throw new Error(t("No demo provider"));
  },
  cancelBooking: () => {},
  verifyAttendance: () => {},
});
const STORAGE_KEY = "dhafra-eye-demo-v1";
export function DemoProvider({ children }: { children: ReactNode }) {
  useLang();
  const [data, setData] = useState<DemoData>(emptyDemoData);
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    setData(readDemoData(window.localStorage.getItem(STORAGE_KEY)));
    setLoaded(true);
  }, []);
  useEffect(() => {
    if (loaded) window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }, [data, loaded]);
  const createBooking = (input: BookingInput) => {
    const booking = makeDemoBooking(input, data.bookings, new Date(), Math.random);
    setData((current) => addDemoBooking(current, booking));
    return booking;
  };
  const createOrder = (inputs: BookingInput[]) => {
    const order = makeOrderBookings(inputs, data.bookings, new Date(), Math.random);
    setData((current) =>
      order.bookings.reduceRight((next, booking) => addDemoBooking(next, booking), current),
    );
    return order;
  };
  return (
    <DemoContext.Provider
      value={{
        saved: data.saved,
        toggle: (id) =>
          setData((current) => ({
            ...current,
            saved: current.saved.includes(id)
              ? current.saved.filter((item) => item !== id)
              : [...current.saved, id],
          })),
        itinerary: data.itinerary,
        trip: data.trip,
        saveItinerary: (trip) => setData((current) => ({ ...current, itinerary: true, trip })),
        bookings: data.bookings,
        interests: data.interests,
        toggleInterest: (id) =>
          setData((current) => ({
            ...current,
            interests: current.interests.includes(id)
              ? current.interests.filter((item) => item !== id)
              : [...current.interests, id],
          })),
        transactions: data.transactions,
        points: demoPoints(data),
        createBooking,
        createOrder,
        cancelBooking: (reference) => setData((current) => cancelDemoBooking(current, reference)),
        verifyAttendance: (reference) =>
          setData((current) => verifyDemoAttendance(current, reference)),
      }}
    >
      {children}
    </DemoContext.Provider>
  );
}
export const useDemo = () => useContext(DemoContext);
export function Brand() {
  useLang();
  return (
    <span className="brand">
      <img src={logo} alt={t("DHAFRA EYE desert eye logo")} width="86" height="46" />
      <span>
        <strong>DHAFRA EYE</strong>
        <span lang="ar" dir="rtl">
          عين الظفرة
        </span>
      </span>
    </span>
  );
}
const nav = [
  { to: "/visitor/", label: "Home", icon: Home },
  { to: "/visitor/events", label: "Events", icon: CalendarDays },
  { to: "/visitor/explore", label: "Explore", icon: Compass },
  { to: "/visitor/dhafra-ai", label: "Dhafra AI", icon: Sparkles },
  { to: "/visitor/dhafra-lens", label: "Dhafra Lens", icon: ScanEye },
  { to: "/visitor/my-dhafra", label: "My Dhafra", icon: UserRound },
] as const;
export function Header() {
  useLang();
  const [user, setUser] = useUaePassDemo();
  return (
    <>
      <header className="site-header">
        <Link to="/visitor/" aria-label={t("DHAFRA EYE Visitor Portal home")}>
          <Brand />
        </Link>
        <Link to="/" className="portal-return">
          <ArrowLeft size={15} />
          {t("Back to Portal Selection")}
        </Link>
        <nav aria-label={t("Main navigation")}>
          {nav.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeProps={{ className: "active" }}
              activeOptions={{ exact: item.to === "/visitor/" }}
            >
              {t(item.label)}
            </Link>
          ))}
        </nav>
        <div className="header-actions">
          <LanguageSwitcher />
          {user ? (
            <Link to="/visitor/my-dhafra" className="pass-link account-chip">
              <UserRound size={15} />
              {user}
            </Link>
          ) : null}
        </div>
      </header>
      <div className="mobile-top-actions">
        <LanguageSwitcher />
        <Link to="/" className="portal-return">
          <ArrowLeft size={14} />
          {t("Back to Portal Selection")}
        </Link>
        {user ? (
          <Link to="/visitor/my-dhafra" className="account-chip">
            <UserRound size={14} />
            {user}
          </Link>
        ) : null}
      </div>
      <nav className="mobile-nav" aria-label={t("Mobile navigation")}>
        {nav.map((item) => (
          <Link
            key={item.to}
            to={item.to}
            activeProps={{ className: "active" }}
            activeOptions={{ exact: item.to === "/visitor/" }}
          >
            <item.icon size={20} />
            <span>{t(item.label)}</span>
          </Link>
        ))}
      </nav>
    </>
  );
}
export function Footer() {
  useLang();
  return (
    <footer className="site-footer">
      <div>
        <Brand />
        <p>{t("One region. One platform. Endless discoveries.")}</p>
      </div>
      <div>
        <span>{t("Made for a region like no other.")}</span>
        <small>{t("Al Dhafra · Abu Dhabi · United Arab Emirates")}</small>
        <small>
          {t(
            "Visual demonstration only. No real bookings or financial transactions are processed.",
          )}
        </small>
      </div>
    </footer>
  );
}
export function Arrow({ small = false }: { small?: boolean }) {
  useLang();
  return <ArrowRight size={small ? 16 : 19} />;
}
export function SectionTitle({
  eyebrow,
  title,
  description,
  to,
  action,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  to?:
    | "/visitor/"
    | "/visitor/events"
    | "/visitor/explore"
    | "/visitor/dhafra-ai"
    | "/visitor/my-dhafra";
  action?: string;
}) {
  useLang();
  return (
    <div className="section-heading">
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2>{title}</h2>
        {description && <p className="section-description">{description}</p>}
      </div>
      {to && (
        <Link to={to} className="text-link">
          {action || t("Discover more")} <Arrow small />
        </Link>
      )}
    </div>
  );
}
export function Card({ item, event = false }: { item: Listing; event?: boolean }) {
  useLang();
  const { saved, toggle } = useDemo();
  return (
    <article className="discovery-card">
      <div className="card-image">
        <Link
          to={event ? "/visitor/events/$id" : "/visitor/explore/$id"}
          params={{ id: item.id }}
          aria-label={`Discover ${t(item.name)}`}
        >
          <img src={item.image} alt={t(item.name)} width="600" height="420" loading="lazy" />
        </Link>
        <span className="image-tag">{t(item.category)}</span>
        <button
          className={`save-button ${saved.includes(item.id) ? "is-saved" : ""}`}
          aria-label={`${saved.includes(item.id) ? "Unsave" : "Save"} ${t(item.name)}`}
          onClick={() => toggle(item.id)}
        >
          <Bookmark size={17} fill={saved.includes(item.id) ? "currentColor" : "none"} />
        </button>
      </div>
      <div className="card-body">
        {event && (
          <p className="event-date">
            <CalendarDays size={13} />
            {t(item.date)}
          </p>
        )}
        <Link to={event ? "/visitor/events/$id" : "/visitor/explore/$id"} params={{ id: item.id }}>
          <h3>
            {t(item.name)}
            <ArrowUpRight size={18} />
          </h3>
        </Link>
        <p className="location">
          <MapPin size={13} />
          {t(item.location)}، {t("Al Dhafra")}
        </p>
        {item.demo && <span className="demo-label">{t("Illustrative business")}</span>}
      </div>
    </article>
  );
}
export function PageIntro({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children: ReactNode;
}) {
  useLang();
  return (
    <div className="page-intro">
      <p className="eyebrow">{eyebrow}</p>
      <h1>{title}</h1>
      <p>{children}</p>
    </div>
  );
}
export function PassCard() {
  useLang();
  const [holder] = useUaePassDemo();
  return (
    <div className="membership-card">
      <img
        className="pass-landscape"
        src={images.liwa}
        alt=""
        width="600"
        height="350"
        loading="lazy"
      />
      <div className="pass-top">
        <span>
          {t("DHAFRA PASS")}
          <small>{t("YOUR REGION. YOUR REWARDS.")}</small>
        </span>
        <img src={logo} width="65" height="35" alt={t("DHAFRA EYE")} />
      </div>
      <div className="pass-bottom">
        <span>
          {holder ? holder.toUpperCase() : t("EXPLORER")}
          <small>
            {holder
              ? `${t("EXPLORER")} · ${t("Complimentary basic membership")}`
              : t("Complimentary basic membership")}
          </small>
        </span>
        <span className="pass-chip">{t("FREE")}</span>
      </div>
    </div>
  );
}
export function Detail({ item, event = false }: { item: Listing; event?: boolean }) {
  useLang();
  const { saved, toggle } = useDemo();
  return (
    <main className="detail-page container">
      <Link to={event ? "/visitor/events" : "/visitor/explore"} className="text-link">
        ← Back to {event ? "events" : "explore"}
      </Link>
      <img
        className="detail-photo"
        src={item.image}
        alt={t(item.name)}
        width="1200"
        height="650"
        fetchPriority="high"
      />
      <div className="detail-grid">
        <div>
          <p className="eyebrow">{t(item.category)}</p>
          <h1>{t(item.name)}</h1>
          <p className="location">
            <MapPin size={16} />
            {t(item.location)} · {t("Al Dhafra")}
          </p>
          <p className="detail-description">{t(item.description)}</p>
          <h2>{event ? t("A moment to look forward to") : t("A different kind of discovery")}</h2>
          <p>
            {t(
              "Take your time, respect local customs and leave the landscape as you found it. Confirm travel arrangements, access and opening times directly before visiting.",
            )}
          </p>
        </div>
        <aside className="detail-aside">
          <h3>{event ? t("Event information") : t("Plan your visit")}</h3>
          {event && <p>{t(item.date)}</p>}
          <p>
            {event
              ? t("Admission and booking information are not verified.")
              : t(
                  "Travel times and costs depend on your starting point, season and chosen operators.",
                )}
          </p>
          <button className="button primary" onClick={() => toggle(item.id)}>
            <Bookmark size={17} />
            {saved.includes(item.id) ? "Saved" : t("Save this discovery")}
          </button>
          <Link to="/visitor/dhafra-ai" className="button outline">
            <Sparkles size={17} />
            {t("Plan with Dhafra AI")}
          </Link>
        </aside>
      </div>
    </main>
  );
}
export function ClientReady() {
  useLang();
  const hydrated = useHydrated();
  return hydrated ? (
    <span className="sr-only" data-testid="client-ready">
      {t("Ready to explore")}
    </span>
  ) : null;
}
