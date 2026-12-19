import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { ArrowUp, Mic } from "lucide-react";

interface ChatComposerProps {
  disabled: boolean;
  onSend: (value: string) => boolean;
}

export function ChatComposer({ disabled, onSend }: ChatComposerProps) {
  const [value, setValue] = useState("");
  const [voiceMessage, setVoiceMessage] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    const textarea = textareaRef.current;
    if (!textarea) return;
    textarea.style.height = "auto";
    textarea.style.height = `${Math.min(textarea.scrollHeight, 144)}px`;
  }, [value]);

  const submit = () => {
    if (onSend(value)) {
      setValue("");
      setVoiceMessage(false);
    }
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    const isMobileKeyboard = window.matchMedia("(pointer: coarse)").matches;
    if (
      event.key === "Enter" &&
      !event.shiftKey &&
      !event.nativeEvent.isComposing &&
      !isMobileKeyboard
    ) {
      event.preventDefault();
      submit();
    }
  };

  return (
    <div className="border-t border-border bg-card px-5 pb-5 pt-4 sm:px-8 sm:pb-6">
      {voiceMessage && (
        <p className="mb-2 text-xs text-terracotta" role="status">
          Voice input coming soon.
        </p>
      )}
      <div className="flex items-end gap-2 rounded-xl border border-input bg-background/35 p-2 pl-4 transition-colors focus-within:border-ring">
        <label htmlFor="dhafra-message" className="sr-only">
          Message Dhafra AI
        </label>
        <textarea
          ref={textareaRef}
          id="dhafra-message"
          rows={1}
          value={value}
          disabled={disabled}
          onChange={(event) => setValue(event.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="A desert escape? A family adventure? Tell me more…"
          className="max-h-36 min-h-11 flex-1 resize-none overflow-y-auto bg-transparent py-3 text-[15px] leading-6 text-foreground outline-hidden placeholder:text-muted-foreground/75 disabled:cursor-not-allowed disabled:opacity-60"
        />
        <button
          type="button"
          aria-label="Voice input coming soon"
          onClick={() => setVoiceMessage(true)}
          className="flex size-11 shrink-0 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          <Mic className="size-[19px]" strokeWidth={1.6} />
        </button>
        <button
          type="button"
          aria-label="Send message"
          disabled={disabled || !value.trim()}
          onClick={submit}
          className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-sage text-primary-foreground transition-all hover:bg-primary disabled:cursor-not-allowed disabled:opacity-45 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          <ArrowUp className="size-5" strokeWidth={1.7} />
        </button>
      </div>
      <p className="mt-3 text-center text-[10px] leading-4 tracking-wide text-muted-foreground sm:text-[11px]">
        Interactive demonstration · No booking integrations
      </p>
    </div>
  );
}
