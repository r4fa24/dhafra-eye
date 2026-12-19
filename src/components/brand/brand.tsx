import logo from "@/assets/dhafra-eye-complete-logo.png";
import { cn } from "@/lib/utils";

export const TAGLINE = "One region. One platform. Endless discoveries.";

/** The DHAFRA EYE desert-eye mark, exactly as supplied in the brand identity. */
export function BrandMark({
  className,
  priority = false,
}: {
  className?: string;
  priority?: boolean;
}) {
  return (
    <img
      src={logo}
      alt="DHAFRA EYE logo"
      width={654}
      height={350}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      className={cn("h-auto select-none", className)}
    />
  );
}

/** Mark + bilingual wordmark, for headers and sidebars. */
export function BrandLockup({
  className,
  tone = "dark",
}: {
  className?: string;
  tone?: "dark" | "light";
}) {
  return (
    <span className={cn("inline-flex items-center gap-3", className)}>
      <BrandMark className="w-14 shrink-0" priority />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-display text-xl font-semibold tracking-[0.08em]",
            tone === "light" ? "text-ivory" : "text-foreground",
          )}
        >
          DHAFRA EYE
        </span>
        <span
          lang="ar"
          dir="rtl"
          className={cn(
            "mt-1 font-portal-arabic text-sm",
            tone === "light" ? "text-sand" : "text-muted-foreground",
          )}
        >
          عين الظفرة
        </span>
      </span>
    </span>
  );
}
