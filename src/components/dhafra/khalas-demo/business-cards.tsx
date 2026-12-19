import { Bookmark, Check, Mail, MapPin, MessageCircle, Package, Sparkles } from "lucide-react";

import datesImage from "@/assets/khalas-dates-demo.webp";
import { KHALAS_BUSINESS } from "@/lib/khalas-demo";

interface SuggestionCardProps {
  confirmed: boolean;
  onConfirm: () => void;
  onDecline: () => void;
}

export function BusinessSuggestionCard({ confirmed, onConfirm, onDecline }: SuggestionCardProps) {
  return (
    <article
      className="ml-0 overflow-hidden rounded-2xl border border-border bg-card sm:ml-12"
      aria-label="Suggested business: Khalas Corner"
    >
      <div className="relative">
        <img
          src={datesImage}
          alt="Khalas dates in a ceramic bowl beside a gift box"
          width={1536}
          height={1024}
          loading="lazy"
          className="aspect-[2.35/1] w-full object-cover"
        />
        <span className="absolute left-4 top-4 rounded-full bg-card/95 px-3 py-1.5 text-[10px] font-semibold tracking-[0.13em] text-terracotta shadow-demo">
          DEMO BUSINESS
        </span>
      </div>
      <div className="p-5 sm:p-6">
        <h3 className="font-display text-3xl font-semibold text-foreground">
          {KHALAS_BUSINESS.name}
        </h3>
        <dl className="mt-4 space-y-3 text-sm leading-6">
          <div className="flex gap-3">
            <Sparkles className="mt-1 size-4 shrink-0 text-terracotta" />
            <div>
              <dt className="inline font-medium">Speciality: </dt>
              <dd className="inline text-muted-foreground">{KHALAS_BUSINESS.speciality}</dd>
            </div>
          </div>
          <div className="flex gap-3">
            <MapPin className="mt-1 size-4 shrink-0 text-terracotta" />
            <div>
              <dt className="inline font-medium">Location: </dt>
              <dd className="inline text-muted-foreground">{KHALAS_BUSINESS.location}</dd>
            </div>
          </div>
        </dl>
        <p className="mt-4 border-t border-border pt-4 text-xs leading-5 text-muted-foreground">
          Fictional demonstration data — not a verified Liwa Festival vendor.
        </p>
        {confirmed ? (
          <p
            className="mt-5 flex items-center gap-2 rounded-lg bg-secondary px-4 py-3 text-sm font-medium text-primary"
            role="status"
          >
            <Check className="size-4" /> Match confirmed
          </p>
        ) : (
          <div className="mt-5">
            <p className="text-sm font-medium text-foreground">
              Is this the stall you’re looking for?
            </p>
            <div className="mt-3 flex flex-col gap-2 sm:flex-row">
              <button
                type="button"
                onClick={onConfirm}
                className="rounded-lg bg-primary px-4 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                Yes, that’s the one!
              </button>
              <button
                type="button"
                onClick={onDecline}
                className="rounded-lg border border-border bg-card px-4 py-3 text-sm font-medium text-foreground transition-colors hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                No, show me other options.
              </button>
            </div>
          </div>
        )}
      </div>
    </article>
  );
}

interface ContactCardProps {
  saved: boolean;
  onToggleSaved: () => void;
  onWhatsApp: () => void;
}

export function BusinessContactCard({ saved, onToggleSaved, onWhatsApp }: ContactCardProps) {
  return (
    <article
      className="ml-0 rounded-2xl border border-terracotta/30 bg-sand/45 p-5 sm:ml-12 sm:p-6"
      aria-label="Khalas Corner contact details"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-[10px] font-semibold tracking-[0.14em] text-terracotta">
            {KHALAS_BUSINESS.status}
          </p>
          <h3 className="mt-1 font-display text-3xl font-semibold text-foreground">
            {KHALAS_BUSINESS.name}
          </h3>
          <p className="mt-1 text-sm text-muted-foreground">{KHALAS_BUSINESS.category}</p>
        </div>
        <span className="rounded-full border border-terracotta/30 px-3 py-1 text-[10px] text-terracotta">
          FICTIONAL DEMO
        </span>
      </div>

      <dl className="mt-5 grid gap-4 text-sm leading-6 sm:grid-cols-2">
        <div className="flex gap-3">
          <Sparkles className="mt-1 size-4 shrink-0 text-terracotta" />
          <div>
            <dt className="font-medium">Speciality</dt>
            <dd className="text-muted-foreground">{KHALAS_BUSINESS.speciality}</dd>
          </div>
        </div>
        <div className="flex gap-3">
          <MapPin className="mt-1 size-4 shrink-0 text-terracotta" />
          <div>
            <dt className="font-medium">Location</dt>
            <dd className="text-muted-foreground">{KHALAS_BUSINESS.location}</dd>
          </div>
        </div>
        <div className="flex gap-3 sm:col-span-2">
          <Package className="mt-1 size-4 shrink-0 text-terracotta" />
          <div>
            <dt className="font-medium">Products</dt>
            <dd className="text-muted-foreground">{KHALAS_BUSINESS.products}</dd>
          </div>
        </div>
        <div className="flex gap-3">
          <Mail className="mt-1 size-4 shrink-0 text-terracotta" />
          <div>
            <dt className="font-medium">Email</dt>
            <dd className="break-all text-muted-foreground">{KHALAS_BUSINESS.email}</dd>
          </div>
        </div>
        <div className="flex gap-3">
          <MessageCircle className="mt-1 size-4 shrink-0 text-terracotta" />
          <div>
            <dt className="font-medium">Contact</dt>
            <dd className="text-muted-foreground">{KHALAS_BUSINESS.contact}</dd>
          </div>
        </div>
      </dl>

      <div className="mt-6 flex flex-col gap-2 border-t border-terracotta/20 pt-5 sm:flex-row">
        <button
          type="button"
          onClick={onWhatsApp}
          className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          <MessageCircle className="size-4" /> WhatsApp
        </button>
        <button
          type="button"
          onClick={onToggleSaved}
          aria-pressed={saved}
          className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-border bg-card px-5 py-3 text-sm font-medium text-foreground transition-colors hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          {saved ? <Check className="size-4 text-primary" /> : <Bookmark className="size-4" />}
          {saved ? "Saved" : "Save Business"}
        </button>
      </div>
      <p className="mt-3 text-center text-[11px] leading-5 text-muted-foreground" role="status">
        {saved ? "Saved in this browser. " : ""}WhatsApp opens a simulated chat, not a real account.
      </p>
    </article>
  );
}
