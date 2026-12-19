import { Check, LoaderCircle } from "lucide-react";

interface SearchProgressProps {
  steps: string[];
  activeStep: number;
}

export function SearchProgress({ steps, activeStep }: SearchProgressProps) {
  return (
    <div
      className="ml-0 rounded-xl border border-border bg-sand/35 p-5 sm:ml-12"
      role="status"
      aria-live="polite"
      aria-label="Searching for the festival stall"
    >
      <div className="space-y-4">
        {steps.map((step, index) => {
          const complete = index < activeStep;
          const active = index === activeStep;
          return (
            <div
              key={step}
              className={`flex items-center gap-3 text-sm ${index > activeStep ? "text-muted-foreground/55" : "text-foreground"}`}
            >
              <span
                className={`flex size-6 items-center justify-center rounded-full ${complete ? "bg-primary text-primary-foreground" : active ? "bg-terracotta/12 text-terracotta" : "border border-border"}`}
              >
                {complete ? (
                  <Check className="size-3.5" />
                ) : active ? (
                  <LoaderCircle className="size-3.5 animate-spin motion-reduce:animate-none" />
                ) : (
                  <span className="size-1.5 rounded-full bg-border" />
                )}
              </span>
              <span>{step}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
