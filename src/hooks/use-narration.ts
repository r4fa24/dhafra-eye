import { useCallback, useEffect, useRef, useState } from "react";

import type { Language } from "@/lib/landmark-content";
import { selectNarrationVoice } from "@/lib/lens-utils";

export type NarrationStatus = "idle" | "playing" | "paused" | "complete";

interface NarrationMessages {
  unsupported: string;
  arabicUnavailable: string;
  playbackError: string;
}

export function useNarration(text: string, language: Language, messages: NarrationMessages) {
  const [status, setStatus] = useState<NarrationStatus>("idle");
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState("");
  const timerRef = useRef<number | null>(null);
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

  const clearProgressTimer = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => {
      clearProgressTimer();
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
      utteranceRef.current = null;
    };
  }, [clearProgressTimer]);

  const beginProgressTimer = useCallback(() => {
    clearProgressTimer();
    const words = text.trim().split(/\s+/).length;
    const estimatedDuration = Math.max(10_000, (words / 145) * 60_000);
    const startedAt = Date.now();

    timerRef.current = window.setInterval(() => {
      const elapsed = Date.now() - startedAt;
      setProgress((current) =>
        Math.max(current, Math.min(95, (elapsed / estimatedDuration) * 100)),
      );
    }, 500);
  }, [clearProgressTimer, text]);

  const stop = useCallback(() => {
    clearProgressTimer();
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    utteranceRef.current = null;
    setStatus("idle");
    setProgress(0);
    setError("");
  }, [clearProgressTimer]);

  const pause = useCallback(() => {
    if (status !== "playing" || !("speechSynthesis" in window)) return;
    window.speechSynthesis.pause();
    clearProgressTimer();
    setStatus("paused");
  }, [clearProgressTimer, status]);

  const resume = useCallback(() => {
    if (status !== "paused" || !("speechSynthesis" in window)) return;
    window.speechSynthesis.resume();
    setStatus("playing");
    beginProgressTimer();
  }, [beginProgressTimer, status]);

  const play = useCallback(() => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      setError(messages.unsupported);
      return;
    }

    const synthesis = window.speechSynthesis;
    const voice = selectNarrationVoice(synthesis.getVoices(), language);
    if (language === "ar" && !voice) {
      setError(messages.arabicUnavailable);
      setStatus("idle");
      setProgress(0);
      return;
    }

    clearProgressTimer();
    synthesis.cancel();
    setError("");
    setProgress(0);

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = language === "ar" ? "ar-AE" : "en-AE";
    utterance.rate = 0.92;
    utterance.pitch = 1;
    if (voice) utterance.voice = voice;
    utteranceRef.current = utterance;

    utterance.onboundary = (event) => {
      if (utteranceRef.current !== utterance || event.charIndex < 0) return;
      setProgress(Math.min(99, (event.charIndex / Math.max(text.length, 1)) * 100));
    };
    utterance.onend = () => {
      if (utteranceRef.current !== utterance) return;
      clearProgressTimer();
      utteranceRef.current = null;
      setProgress(100);
      setStatus("complete");
    };
    utterance.onerror = (event) => {
      if (event.error === "interrupted" || event.error === "canceled") return;
      if (utteranceRef.current !== utterance) return;
      clearProgressTimer();
      utteranceRef.current = null;
      setStatus("idle");
      setError(messages.playbackError);
    };

    try {
      setStatus("playing");
      synthesis.speak(utterance);
      beginProgressTimer();
    } catch {
      clearProgressTimer();
      utteranceRef.current = null;
      setStatus("idle");
      setError(messages.playbackError);
    }
  }, [beginProgressTimer, clearProgressTimer, language, messages, text]);

  return { status, progress, error, play, pause, resume, stop };
}
