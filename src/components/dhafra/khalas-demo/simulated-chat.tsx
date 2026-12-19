import { useEffect, useRef, type KeyboardEvent } from "react";
import { ArrowLeft, CheckCheck, MessageCircle, Send, Sparkles } from "lucide-react";

import { KHALAS_BUSINESS } from "@/lib/khalas-demo";
import type { SimulatedMessage } from "@/hooks/use-khalas-demo";

interface SimulatedChatProps {
  draft: string;
  messages: SimulatedMessage[];
  replyPending: boolean;
  onDraftChange: (value: string) => void;
  onSend: () => boolean;
  onBack: () => void;
}

export function SimulatedChat({
  draft,
  messages,
  replyPending,
  onDraftChange,
  onSend,
  onBack,
}: SimulatedChatProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    const area = scrollRef.current;
    if (area) area.scrollTop = area.scrollHeight;
  }, [messages, replyPending]);

  useEffect(() => {
    const textarea = textareaRef.current;
    if (!textarea) return;
    textarea.style.height = "auto";
    textarea.style.height = `${Math.min(textarea.scrollHeight, 128)}px`;
  }, [draft]);

  const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    const isMobileKeyboard = window.matchMedia("(pointer: coarse)").matches;
    if (
      event.key === "Enter" &&
      !event.shiftKey &&
      !event.nativeEvent.isComposing &&
      !isMobileKeyboard
    ) {
      event.preventDefault();
      onSend();
    }
  };

  return (
    <div className="flex min-h-0 flex-1 flex-col bg-simulated" data-testid="simulated-chat">
      <div className="border-b border-border bg-sand/55 px-5 py-4 sm:px-8">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onBack}
            className="flex size-10 shrink-0 items-center justify-center rounded-full text-primary transition-colors hover:bg-card focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            aria-label="Back to Dhafra AI"
          >
            <ArrowLeft className="size-5" />
          </button>
          <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-sand text-terracotta">
            <MessageCircle className="size-5" />
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <h2 className="truncate text-base font-semibold text-foreground">
                {KHALAS_BUSINESS.name}
              </h2>
              <span className="rounded-full bg-terracotta/12 px-2 py-0.5 text-[9px] font-bold tracking-[0.1em] text-terracotta">
                SIMULATED CHAT
              </span>
            </div>
            <p className="mt-0.5 text-xs text-muted-foreground">
              Demo business · No real WhatsApp account
            </p>
          </div>
        </div>
      </div>

      <div
        ref={scrollRef}
        className="min-h-[260px] flex-1 overflow-y-auto px-5 py-6 sm:px-8"
        aria-live="polite"
        aria-label="Simulated conversation"
      >
        <div className="mx-auto mb-7 flex max-w-md items-start gap-2 rounded-xl border border-terracotta/20 bg-card/80 px-4 py-3 text-center text-[11px] leading-5 text-muted-foreground">
          <Sparkles className="mt-0.5 size-4 shrink-0 text-terracotta" />
          <p>
            <strong className="font-semibold text-terracotta">
              DEMO / SIMULATED CONVERSATION.
            </strong>{" "}
            Messages stay in this preview and are not delivered.
          </p>
        </div>

        {messages.length === 0 && (
          <div className="flex min-h-40 flex-col items-center justify-center text-center">
            <MessageCircle className="size-8 text-terracotta/60" strokeWidth={1.3} />
            <p className="mt-4 font-display text-2xl text-foreground">
              Say hello to Khalas Corner.
            </p>
            <p className="mt-2 max-w-sm text-sm leading-6 text-muted-foreground">
              Your sample message is ready below. You can edit it before sending.
            </p>
          </div>
        )}

        <div className="space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.sender === "visitor" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-[88%] rounded-2xl px-4 py-3 text-sm leading-6 shadow-demo sm:max-w-[76%] ${message.sender === "visitor" ? "rounded-br-md bg-chat-outgoing text-foreground" : "rounded-bl-md bg-card text-foreground"}`}
              >
                <p className="whitespace-pre-wrap">{message.text}</p>
                {message.sender === "visitor" && (
                  <span className="mt-1 flex items-center justify-end gap-1 text-[10px] text-muted-foreground">
                    Preview only <CheckCheck className="size-3.5" aria-hidden="true" />
                  </span>
                )}
              </div>
            </div>
          ))}
          {replyPending && (
            <div
              className="flex justify-start"
              role="status"
              aria-label="Khalas Corner is typing a simulated reply"
            >
              <div className="flex items-center gap-1.5 rounded-2xl rounded-bl-md bg-card px-4 py-4 shadow-demo">
                <span className="size-2 animate-pulse rounded-full bg-muted-foreground/60 motion-reduce:animate-none" />
                <span className="size-2 animate-pulse rounded-full bg-muted-foreground/60 [animation-delay:150ms] motion-reduce:animate-none" />
                <span className="size-2 animate-pulse rounded-full bg-muted-foreground/60 [animation-delay:300ms] motion-reduce:animate-none" />
                <span className="sr-only">Simulated reply is being prepared</span>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="border-t border-border bg-card px-5 py-4 sm:px-8">
        <button
          type="button"
          onClick={onBack}
          className="mb-3 flex items-center gap-2 text-xs font-medium text-primary transition-colors hover:text-terracotta focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          <ArrowLeft className="size-3.5" /> Back to Dhafra AI
        </button>
        <div className="flex items-end gap-2 rounded-xl border border-input bg-background/45 p-2 pl-4 focus-within:border-ring">
          <label htmlFor="simulated-message" className="sr-only">
            Edit simulated message to Khalas Corner
          </label>
          <textarea
            ref={textareaRef}
            id="simulated-message"
            rows={2}
            value={draft}
            onChange={(event) => onDraftChange(event.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Write a sample message…"
            className="max-h-32 min-h-14 flex-1 resize-none overflow-y-auto bg-transparent py-2 text-sm leading-6 text-foreground outline-hidden placeholder:text-muted-foreground"
          />
          <button
            type="button"
            onClick={onSend}
            disabled={!draft.trim() || replyPending}
            className="flex h-11 shrink-0 items-center justify-center gap-2 rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-45 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            <Send className="size-4" /> Send
          </button>
        </div>
        <p className="mt-2 text-center text-[10px] text-muted-foreground">
          Simulation only — nothing will be sent to WhatsApp.
        </p>
      </div>
    </div>
  );
}
