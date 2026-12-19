import { Pause, Play, RotateCcw, Square, Volume2 } from "lucide-react";

import { useNarration } from "@/hooks/use-narration";
import type { Language, UiCopy } from "@/lib/landmark-content";
import { LanguageToggle } from "./LanguageToggle";

interface AudioGuideProps {
  text: string;
  language: Language;
  copy: UiCopy;
  onLanguageChange: (language: Language) => void;
}

export function AudioGuide({ text, language, copy, onLanguageChange }: AudioGuideProps) {
  const audio = copy.audio;
  const { status, progress, error, play, pause, resume, stop } = useNarration(text, language, {
    unsupported: audio.unsupported,
    arabicUnavailable: audio.arabicUnavailable,
    playbackError: audio.playbackError,
  });

  const primaryAction = status === "playing" ? pause : status === "paused" ? resume : play;
  const primaryLabel =
    status === "playing"
      ? audio.pause
      : status === "paused"
        ? audio.resume
        : status === "complete"
          ? audio.replay
          : audio.listen;
  const statusLabel =
    status === "playing"
      ? audio.playing
      : status === "paused"
        ? audio.paused
        : status === "complete"
          ? audio.complete
          : audio.ready;

  return (
    <section
      aria-labelledby="audio-guide-title"
      className="rounded-xl border border-border bg-card p-5 sm:p-6"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <p className="text-[0.65rem] font-semibold tracking-[0.18em] text-terracotta uppercase">
            {audio.eyebrow}
          </p>
          <h2
            id="audio-guide-title"
            className="mt-2 font-display text-3xl font-semibold text-foreground"
          >
            {audio.title}
          </h2>
        </div>
        <LanguageToggle
          compact
          language={language}
          label={copy.languageLabel}
          onChange={onLanguageChange}
        />
      </div>
      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{audio.description}</p>

      <div className="mt-5 flex flex-col gap-3 sm:flex-row">
        <button
          type="button"
          onClick={primaryAction}
          className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-md bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          {status === "playing" ? (
            <Pause className="size-5 fill-current" aria-hidden="true" />
          ) : status === "complete" ? (
            <RotateCcw className="size-5" aria-hidden="true" />
          ) : (
            <Play className="size-5 fill-current" aria-hidden="true" />
          )}
          {primaryLabel}
        </button>
        <button
          type="button"
          onClick={stop}
          disabled={status === "idle"}
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md border border-border px-5 py-3 text-sm font-medium text-foreground transition-colors hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-40"
        >
          <Square className="size-4" aria-hidden="true" />
          {audio.stop}
        </button>
      </div>

      <div className="mt-5">
        <div className="flex items-center justify-between gap-4 text-xs text-muted-foreground">
          <span aria-live="polite" className="inline-flex min-w-0 items-center gap-2">
            <Volume2
              className={`size-4 shrink-0 ${status === "playing" ? "text-terracotta" : ""}`}
              aria-hidden="true"
            />
            <span className="truncate">{statusLabel}</span>
          </span>
          <span className="shrink-0 tabular-nums" dir="ltr">
            {Math.round(progress)}%
          </span>
        </div>
        <div
          role="progressbar"
          aria-label={audio.progress}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(progress)}
          className="mt-2 h-1.5 overflow-hidden rounded-full bg-secondary"
        >
          <div
            className="h-full rounded-full bg-terracotta transition-[width] duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
        <p className="mt-3 text-[0.7rem] text-muted-foreground">{audio.deviceVoices}</p>
      </div>

      {error ? (
        <p
          role="alert"
          className="mt-4 rounded-md bg-secondary px-4 py-3 text-sm leading-relaxed text-foreground"
        >
          {error}
        </p>
      ) : null}
    </section>
  );
}
