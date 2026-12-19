import { useEffect, useRef } from "react";
import { Link } from "@tanstack/react-router";
import { RotateCcw, Sparkles } from "lucide-react";

import { useKhalasDemo } from "@/hooks/use-khalas-demo";
import { DISCOVERY_PROMPT } from "@/lib/khalas-demo";
import { BusinessContactCard, BusinessSuggestionCard } from "./business-cards";
import { ChatComposer } from "./chat-composer";
import { SearchProgress } from "./search-progress";
import { SimulatedChat } from "./simulated-chat";

export function KhalasDiscoveryDemo() {
  const demo = useKhalasDemo();
  const conversationRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const conversation = conversationRef.current;
    if (conversation) conversation.scrollTop = conversation.scrollHeight;
  }, [demo.messages, demo.phase, demo.searchStep, demo.view]);

  const runDiscoveryExample = () => {
    if (demo.view !== "dhafra") demo.setView("dhafra");
    demo.sendMessage(DISCOVERY_PROMPT);
  };

  return (
    <main className="khalas-demo-page">
      <div className="khalas-demo-intro">
        <p className="text-[11px] font-medium tracking-[0.2em] text-terracotta sm:text-xs">
          DHAFRA AI · BUSINESS DISCOVERY DEMONSTRATION
        </p>
        <h1 className="mt-4 font-display text-4xl leading-tight font-medium text-foreground sm:text-5xl">
          Find the Liwa Festival dates stall
        </h1>
        <p className="mt-4 max-w-3xl text-sm leading-6 text-muted-foreground sm:text-base">
          Try a prepared example of how Dhafra AI could help reconnect a visitor with a local
          business.
        </p>
        <Link to="/visitor/dhafra-ai" className="khalas-demo-back">
          Back to Dhafra AI itinerary planner
        </Link>
      </div>

      <div className="khalas-demo-layout">
        <aside className="khalas-demo-prompt">
          <Sparkles className="size-8 text-terracotta" strokeWidth={1.4} />
          <h2 className="mt-7 font-display text-3xl font-medium text-foreground">
            A little local wisdom.
          </h2>
          <p className="mt-4 text-sm leading-6 text-muted-foreground">
            Start the prepared conversation about Khalas dates from Liwa Festival.
          </p>
          <button
            type="button"
            onClick={runDiscoveryExample}
            disabled={demo.phase === "searching"}
            className="mt-6 rounded-xl border border-terracotta/35 bg-card/60 p-4 text-left text-sm leading-6 text-foreground transition-colors hover:bg-card disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            “{DISCOVERY_PROMPT}”
          </button>
          <p className="mt-auto pt-8 text-xs leading-5 text-muted-foreground">
            Fictional demonstration only. No real vendor, bookings, or messages are connected.
          </p>
        </aside>

        <section
          className="khalas-demo-chat"
          aria-label="Khalas Corner business discovery demonstration"
        >
          <header className="khalas-demo-chat-header">
            <div className="flex min-w-0 items-center gap-3">
              <Sparkles className="size-6 shrink-0 text-primary" strokeWidth={1.4} />
              <div>
                <h2 className="text-base font-semibold text-foreground">Dhafra AI</h2>
                <p className="text-xs text-muted-foreground">Business discovery · scripted demo</p>
              </div>
            </div>
            <button
              type="button"
              onClick={demo.restart}
              className="flex items-center gap-2 rounded-lg border border-border px-3 py-2 text-xs font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              aria-label="Restart business discovery demo"
            >
              <RotateCcw className="size-3.5" />
              <span className="hidden sm:inline">Restart demo</span>
            </button>
          </header>

          {demo.view === "simulated" ? (
            <SimulatedChat
              draft={demo.simulatedDraft}
              messages={demo.simulatedMessages}
              replyPending={demo.simulatedReplyPending}
              onDraftChange={demo.setSimulatedDraft}
              onSend={demo.sendSimulatedMessage}
              onBack={() => demo.setView("dhafra")}
            />
          ) : (
            <>
              <div
                ref={conversationRef}
                className="min-h-[420px] flex-1 overflow-y-auto px-5 py-7 sm:px-8"
                aria-live="polite"
                aria-label="Conversation messages"
              >
                <div className="flex items-start gap-4">
                  <div className="mt-1 flex size-11 shrink-0 items-center justify-center rounded-full bg-sand text-terracotta">
                    <Sparkles className="size-5" strokeWidth={1.4} />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-display text-2xl leading-tight font-medium text-foreground sm:text-3xl">
                      Ahlan. How can I help?
                    </h3>
                    <p className="mt-3 max-w-3xl text-sm leading-6 text-muted-foreground">
                      Tell me what you remember about a place, product, or local business.
                    </p>
                  </div>
                </div>

                {demo.messages.length === 0 && (
                  <button
                    type="button"
                    onClick={runDiscoveryExample}
                    className="mt-6 rounded-full border border-terracotta/35 bg-sand/45 px-4 py-2 text-left text-xs font-medium text-terracotta transition-colors hover:bg-sand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                  >
                    Run the Khalas dates example
                  </button>
                )}

                <div className="mt-7 space-y-5">
                  {demo.messages.map((message) => (
                    <div
                      key={message.id}
                      className={`flex ${message.sender === "visitor" ? "justify-end" : "items-start gap-3"}`}
                    >
                      {message.sender === "assistant" && (
                        <div className="mt-1 flex size-8 shrink-0 items-center justify-center rounded-full bg-sand text-terracotta">
                          <Sparkles className="size-3.5" />
                        </div>
                      )}
                      <div
                        className={`max-w-[88%] sm:max-w-[80%] ${message.sender === "visitor" ? "rounded-2xl rounded-br-md bg-primary px-4 py-3 text-primary-foreground" : "rounded-2xl rounded-tl-md bg-secondary/75 px-4 py-3 text-foreground"}`}
                      >
                        <p className="whitespace-pre-wrap text-sm leading-6">{message.text}</p>
                        <p
                          className={`mt-1.5 text-[10px] ${message.sender === "visitor" ? "text-primary-foreground/65" : "text-muted-foreground"}`}
                        >
                          {message.timestamp}
                        </p>
                      </div>
                    </div>
                  ))}

                  {demo.phase === "searching" && (
                    <SearchProgress steps={demo.searchSteps} activeStep={demo.searchStep} />
                  )}
                  {(demo.phase === "suggestion" || demo.phase === "contact") && (
                    <BusinessSuggestionCard
                      confirmed={demo.phase === "contact"}
                      onConfirm={demo.confirmBusiness}
                      onDecline={demo.declineBusiness}
                    />
                  )}
                  {demo.phase === "alternatives" && (
                    <div className="sm:ml-12">
                      <button
                        type="button"
                        onClick={demo.retryDiscovery}
                        className="rounded-lg border border-terracotta/40 bg-sand/35 px-4 py-3 text-sm font-medium text-terracotta transition-colors hover:bg-sand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                      >
                        Try the business search again
                      </button>
                    </div>
                  )}
                  {demo.phase === "contact" && (
                    <BusinessContactCard
                      saved={demo.businessSaved}
                      onToggleSaved={demo.toggleSavedBusiness}
                      onWhatsApp={() => demo.setView("simulated")}
                    />
                  )}
                </div>
              </div>
              <ChatComposer disabled={demo.phase === "searching"} onSend={demo.sendMessage} />
            </>
          )}
        </section>
      </div>
    </main>
  );
}
