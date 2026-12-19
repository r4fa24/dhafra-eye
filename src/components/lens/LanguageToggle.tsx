import type { Language } from "@/lib/landmark-content";

interface LanguageToggleProps {
  language: Language;
  label: string;
  onChange: (language: Language) => void;
  compact?: boolean;
}

export function LanguageToggle({
  language,
  label,
  onChange,
  compact = false,
}: LanguageToggleProps) {
  return (
    <div
      className={`inline-flex shrink-0 items-center rounded-full border border-border bg-card p-0.5 ${compact ? "text-xs" : "text-sm"}`}
      role="group"
      aria-label={label}
      dir="ltr"
    >
      {(["en", "ar"] as const).map((item) => {
        const active = language === item;
        return (
          <button
            key={item}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(item)}
            className={`${compact ? "min-w-11 px-3 py-1.5" : "min-w-13 px-4 py-2"} rounded-full font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${
              active
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:bg-secondary hover:text-foreground"
            }`}
          >
            {item === "en" ? "EN" : "عربي"}
          </button>
        );
      })}
    </div>
  );
}
