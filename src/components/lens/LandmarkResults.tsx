import {
  Check,
  ImagePlus,
  Lightbulb,
  MapPin,
  Navigation,
  RotateCcw,
  Shield,
  Sparkles,
} from "lucide-react";

import {
  createNarration,
  type LandmarkContent,
  type Language,
  type UiCopy,
} from "@/lib/landmark-content";
import { AudioGuide } from "./AudioGuide";
import type { SelectedImage } from "./UploadPanel";

interface LandmarkResultsProps {
  language: Language;
  copy: UiCopy;
  content: LandmarkContent;
  image: SelectedImage;
  onLanguageChange: (language: Language) => void;
  onRestart: () => void;
  onUploadAnother: () => void;
}

function LocationIllustration({ caption, note }: { caption: string; note: string }) {
  return (
    <div className="relative min-h-64 overflow-hidden rounded-lg border border-border bg-secondary p-6">
      <svg
        viewBox="0 0 520 260"
        className="absolute inset-0 size-full text-sand-strong"
        aria-hidden="true"
        preserveAspectRatio="xMidYMid slice"
      >
        <path
          d="M-20 200 C100 160 170 225 280 185 S440 100 550 130"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        />
        <path
          d="M-30 70 C90 100 120 30 230 62 S390 145 550 80"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <path
          d="M60 -20 C100 70 90 150 155 290"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
        />
        <path
          d="M420 -20 C390 70 430 155 380 290"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
        />
        <g fill="currentColor" opacity="0.7">
          <circle cx="90" cy="170" r="5" />
          <circle cx="112" cy="155" r="4" />
          <circle cx="135" cy="175" r="6" />
          <circle cx="165" cy="155" r="4" />
          <circle cx="380" cy="95" r="5" />
          <circle cx="400" cy="115" r="4" />
          <circle cx="425" cy="92" r="6" />
        </g>
      </svg>
      <div className="relative flex min-h-52 flex-col items-center justify-center text-center">
        <div className="relative">
          <span className="absolute inset-0 animate-ping rounded-full bg-terracotta/20" />
          <span className="relative flex size-14 items-center justify-center rounded-full border-4 border-card bg-primary text-primary-foreground shadow-md">
            <MapPin className="size-6" aria-hidden="true" />
          </span>
        </div>
        <p className="mt-5 font-display text-2xl font-semibold text-foreground">{caption}</p>
        <p className="mt-2 text-xs tracking-wide text-muted-foreground uppercase">{note}</p>
      </div>
    </div>
  );
}

export function LandmarkResults({
  language,
  copy,
  content,
  image,
  onLanguageChange,
  onRestart,
  onUploadAnother,
}: LandmarkResultsProps) {
  const narration = createNarration(content, language);

  return (
    <div className="mt-10 sm:mt-14">
      <div className="grid items-start gap-7 lg:grid-cols-[minmax(0,1.2fr)_minmax(360px,0.8fr)] lg:gap-10">
        <div className="relative overflow-hidden rounded-xl border border-border bg-secondary">
          <img
            src={image.url}
            alt={image.demonstration ? copy.fortAlt : copy.uploadedAlt}
            width={1176}
            height={882}
            fetchPriority="high"
            className="aspect-[4/3] size-full object-cover"
          />
          <div className="absolute start-4 top-4 inline-flex items-center gap-2 rounded-full bg-card/95 px-4 py-2 text-xs font-medium text-primary shadow-sm backdrop-blur-sm">
            <Sparkles className="size-4 text-terracotta" aria-hidden="true" />
            {copy.preparedGuide}
          </div>
        </div>

        <div className="min-w-0">
          <p className="flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-terracotta uppercase">
            <Check className="size-4" aria-hidden="true" />
            {copy.discovered}
          </p>
          <h1 className="mt-4 font-display text-5xl leading-[1.02] font-semibold text-foreground sm:text-6xl">
            {content.name}
          </h1>
          <p className="mt-5 flex items-start gap-2 text-sm leading-relaxed text-muted-foreground">
            <MapPin className="mt-0.5 size-4 shrink-0 text-terracotta" aria-hidden="true" />
            {content.location}
          </p>
          <div className="mt-7">
            <AudioGuide
              key={language}
              text={narration}
              language={language}
              copy={copy}
              onLanguageChange={onLanguageChange}
            />
          </div>
        </div>
      </div>

      <div className="mt-16 grid gap-12 lg:grid-cols-[minmax(0,1.45fr)_minmax(300px,0.75fr)] lg:gap-16">
        <div className="min-w-0 space-y-14">
          <section aria-labelledby="fort-story">
            <p className="text-xs font-semibold tracking-[0.2em] text-terracotta uppercase">01</p>
            <h2
              id="fort-story"
              className="mt-3 font-display text-4xl font-semibold text-foreground sm:text-5xl"
            >
              {content.storyTitle}
            </h2>
            <div className="mt-6 space-y-5">
              {content.story.map((paragraph) => (
                <p key={paragraph} className="text-base leading-8 text-muted-foreground">
                  {paragraph}
                </p>
              ))}
            </div>
          </section>

          <section aria-labelledby="fort-architecture" className="border-t border-border pt-12">
            <p className="text-xs font-semibold tracking-[0.2em] text-terracotta uppercase">02</p>
            <h2
              id="fort-architecture"
              className="mt-3 font-display text-4xl font-semibold text-foreground sm:text-5xl"
            >
              {content.architectureTitle}
            </h2>
            <p className="mt-6 text-base leading-8 text-muted-foreground">
              {content.architectureIntro}
            </p>
            <ul className="mt-7 grid gap-3 sm:grid-cols-2">
              {content.architecture.map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-3 rounded-lg border border-border bg-card p-4"
                >
                  <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-secondary text-terracotta">
                    <Shield className="size-3.5" aria-hidden="true" />
                  </span>
                  <span className="text-sm leading-6 text-foreground">{feature}</span>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="fort-culture" className="border-t border-border pt-12">
            <p className="text-xs font-semibold tracking-[0.2em] text-terracotta uppercase">03</p>
            <h2
              id="fort-culture"
              className="mt-3 font-display text-4xl font-semibold text-foreground sm:text-5xl"
            >
              {content.cultureTitle}
            </h2>
            <div className="mt-6 space-y-5">
              {content.culture.map((paragraph) => (
                <p key={paragraph} className="text-base leading-8 text-muted-foreground">
                  {paragraph}
                </p>
              ))}
            </div>
          </section>
        </div>

        <aside className="min-w-0 space-y-8 lg:pt-16">
          <section
            aria-labelledby="fort-facts"
            className="rounded-xl border border-terracotta/25 bg-accent-soft p-6 sm:p-7"
          >
            <div className="flex items-center gap-3">
              <Lightbulb className="size-5 text-terracotta" aria-hidden="true" />
              <h2 id="fort-facts" className="font-display text-3xl font-semibold text-foreground">
                {content.factsTitle}
              </h2>
            </div>
            <div className="mt-6 space-y-6">
              {content.facts.map((fact, index) => (
                <div
                  key={fact}
                  className="flex gap-4 border-t border-terracotta/20 pt-5 first:border-t-0 first:pt-0"
                >
                  <span className="font-display text-2xl leading-none text-terracotta" dir="ltr">
                    0{index + 1}
                  </span>
                  <p className="text-sm leading-7 text-foreground">{fact}</p>
                </div>
              ))}
            </div>
          </section>

          <section aria-labelledby="fort-location">
            <div className="mb-5 flex items-center gap-3">
              <Navigation className="size-5 text-terracotta" aria-hidden="true" />
              <h2
                id="fort-location"
                className="font-display text-3xl font-semibold text-foreground"
              >
                {content.exploreTitle}
              </h2>
            </div>
            <p className="mb-5 text-sm leading-7 text-muted-foreground">{content.exploreIntro}</p>
            <LocationIllustration caption={content.shortLocation} note={copy.mapNote} />
            <ul className="mt-5 space-y-3">
              {content.places.map((place) => (
                <li
                  key={place}
                  className="flex items-start gap-3 text-sm leading-6 text-muted-foreground"
                >
                  <MapPin className="mt-1 size-4 shrink-0 text-terracotta" aria-hidden="true" />
                  {place}
                </li>
              ))}
            </ul>
          </section>
        </aside>
      </div>

      <div className="mt-16 flex flex-col items-center justify-between gap-5 border-t border-border pt-8 sm:flex-row">
        <p className="text-center text-sm text-muted-foreground sm:text-start">{copy.mapCaption}</p>
        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <button
            type="button"
            onClick={onRestart}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-border px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            <RotateCcw className="size-4 rtl:-scale-x-100" aria-hidden="true" />
            {copy.another}
          </button>
          <button
            type="button"
            onClick={onUploadAnother}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            <ImagePlus className="size-4" aria-hidden="true" />
            {copy.uploadAnother}
          </button>
        </div>
      </div>
    </div>
  );
}
