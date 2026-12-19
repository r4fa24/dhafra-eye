import { Focus } from "lucide-react";

import type { UiCopy } from "@/lib/landmark-content";

interface ScanningPanelProps {
  copy: UiCopy;
  imageUrl: string;
  step: number;
  onSkip: () => void;
}

export function ScanningPanel({ copy, imageUrl, step, onSkip }: ScanningPanelProps) {
  return (
    <section
      aria-label={copy.scanLabel}
      className="mt-10 overflow-hidden rounded-xl border border-border bg-card sm:mt-12"
    >
      <div className="relative h-[430px] sm:h-[500px]">
        <img
          src={imageUrl}
          alt=""
          width={1176}
          height={882}
          className="size-full object-cover opacity-70"
        />
        <div className="absolute inset-0 bg-foreground/25" />
        <div className="scan-line absolute inset-x-0 top-0 h-px bg-accent shadow-[0_0_28px_8px_var(--accent)]" />
        <div className="absolute inset-0 flex items-center justify-center p-6">
          <div className="w-full max-w-md rounded-xl border border-background/40 bg-card/95 p-8 text-center shadow-lg backdrop-blur-sm">
            <Focus className="scan-focus mx-auto size-12 text-terracotta" aria-hidden="true" />
            <p
              role="status"
              aria-live="polite"
              className="mt-6 font-display text-3xl font-medium text-foreground"
            >
              {copy.scanMessages[step] ?? copy.scanMessages[0]}
            </p>
            <div className="mt-6 flex justify-center gap-2" aria-hidden="true">
              {copy.scanMessages.map((message, index) => (
                <span
                  key={message}
                  className={`h-1.5 rounded-full transition-all duration-500 ${
                    index === step ? "w-8 bg-terracotta" : "w-1.5 bg-border"
                  }`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={onSkip}
              className="mt-6 text-xs font-medium text-muted-foreground underline decoration-border underline-offset-4 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
            >
              {copy.skipScan}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
