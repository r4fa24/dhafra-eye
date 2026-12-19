import { useCallback, useEffect, useRef, useState } from "react";

import {
  DISCOVERY_RESPONSE,
  KHALAS_LOOKUP_RESULT,
  SIMULATED_PREFILL,
  SIMULATED_REPLY,
  getLocalDemoReply,
  isKhalasDiscoveryPrompt,
} from "@/lib/khalas-demo";
import { readSavedBusiness, writeSavedBusiness } from "@/lib/khalas-demo-storage";

export type DemoPhase = "idle" | "searching" | "suggestion" | "contact" | "alternatives";
export type DemoView = "dhafra" | "simulated";

export interface DemoMessage {
  id: number;
  sender: "assistant" | "visitor";
  text: string;
  timestamp: string;
}

export interface SimulatedMessage {
  id: number;
  sender: "business" | "visitor";
  text: string;
}

const SEARCH_STEPS = [
  "Searching Al Dhafra businesses…",
  "Matching products: Khalas dates",
  "Checking festival vendor listings…",
];

function currentTime() {
  return new Intl.DateTimeFormat("en", {
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date());
}

export function useKhalasDemo() {
  const [messages, setMessages] = useState<DemoMessage[]>([]);
  const [phase, setPhase] = useState<DemoPhase>("idle");
  const [searchStep, setSearchStep] = useState(0);
  const [view, setView] = useState<DemoView>("dhafra");
  const [businessSaved, setBusinessSaved] = useState(false);
  const [simulatedDraft, setSimulatedDraft] = useState(SIMULATED_PREFILL);
  const [simulatedMessages, setSimulatedMessages] = useState<SimulatedMessage[]>([]);
  const [simulatedReplyPending, setSimulatedReplyPending] = useState(false);
  const messageId = useRef(0);
  const simulatedMessageId = useRef(0);
  const replyTimer = useRef<number | null>(null);

  useEffect(() => {
    setBusinessSaved(readSavedBusiness());
    return () => {
      if (replyTimer.current !== null) window.clearTimeout(replyTimer.current);
    };
  }, []);

  const pushMessage = useCallback((sender: DemoMessage["sender"], text: string) => {
    messageId.current += 1;
    const id = messageId.current;
    setMessages((current) => [...current, { id, sender, text, timestamp: currentTime() }]);
  }, []);

  const beginDiscovery = useCallback(() => {
    pushMessage("assistant", DISCOVERY_RESPONSE);
    setSearchStep(0);
    setPhase("searching");
  }, [pushMessage]);

  const sendMessage = useCallback(
    (value: string) => {
      const text = value.trim();
      if (!text || phase === "searching") return false;

      pushMessage("visitor", text);
      if (isKhalasDiscoveryPrompt(text)) {
        beginDiscovery();
      } else {
        pushMessage("assistant", getLocalDemoReply(text));
      }
      return true;
    },
    [beginDiscovery, phase, pushMessage],
  );

  useEffect(() => {
    if (phase !== "searching") return;

    const timer = window.setTimeout(
      () => {
        if (searchStep < SEARCH_STEPS.length - 1) {
          setSearchStep((current) => current + 1);
        } else {
          pushMessage("assistant", KHALAS_LOOKUP_RESULT);
          setPhase("suggestion");
        }
      },
      searchStep === 0 ? 650 : 800,
    );

    return () => window.clearTimeout(timer);
  }, [phase, pushMessage, searchStep]);

  const confirmBusiness = useCallback(() => {
    if (phase !== "suggestion") return;
    pushMessage("visitor", "Yes, that’s the one!");
    pushMessage(
      "assistant",
      "Found it! Here’s what I found about Khalas Corner. Would you like to get in touch with them?",
    );
    setPhase("contact");
  }, [phase, pushMessage]);

  const declineBusiness = useCallback(() => {
    if (phase !== "suggestion") return;
    pushMessage("visitor", "No, show me other options.");
    pushMessage(
      "assistant",
      "No problem. This sample has only one fictional festival stall, so there are no other verified matches to show. You can run the demonstration again or type a different description below.",
    );
    setPhase("alternatives");
  }, [phase, pushMessage]);

  const retryDiscovery = useCallback(() => {
    if (phase === "searching") return;
    pushMessage("visitor", "Let’s try the festival-stall search again.");
    beginDiscovery();
  }, [beginDiscovery, phase, pushMessage]);

  const toggleSavedBusiness = useCallback(() => {
    setBusinessSaved((current) => {
      const next = !current;
      writeSavedBusiness(next);
      return next;
    });
  }, []);

  const sendSimulatedMessage = useCallback(() => {
    const text = simulatedDraft.trim();
    if (!text || simulatedReplyPending) return false;

    simulatedMessageId.current += 1;
    const visitorMessage: SimulatedMessage = {
      id: simulatedMessageId.current,
      sender: "visitor",
      text,
    };
    setSimulatedMessages((current) => [...current, visitorMessage]);
    setSimulatedDraft("");
    setSimulatedReplyPending(true);

    replyTimer.current = window.setTimeout(() => {
      simulatedMessageId.current += 1;
      setSimulatedMessages((current) => [
        ...current,
        {
          id: simulatedMessageId.current,
          sender: "business",
          text: SIMULATED_REPLY,
        },
      ]);
      setSimulatedReplyPending(false);
      replyTimer.current = null;
    }, 1100);
    return true;
  }, [simulatedDraft, simulatedReplyPending]);

  const restart = useCallback(() => {
    if (replyTimer.current !== null) {
      window.clearTimeout(replyTimer.current);
      replyTimer.current = null;
    }
    messageId.current = 0;
    simulatedMessageId.current = 0;
    setMessages([]);
    setPhase("idle");
    setSearchStep(0);
    setView("dhafra");
    setSimulatedDraft(SIMULATED_PREFILL);
    setSimulatedMessages([]);
    setSimulatedReplyPending(false);
  }, []);

  return {
    messages,
    phase,
    searchStep,
    searchSteps: SEARCH_STEPS,
    view,
    businessSaved,
    simulatedDraft,
    simulatedMessages,
    simulatedReplyPending,
    sendMessage,
    confirmBusiness,
    declineBusiness,
    retryDiscovery,
    toggleSavedBusiness,
    setView,
    setSimulatedDraft,
    sendSimulatedMessage,
    restart,
  };
}
