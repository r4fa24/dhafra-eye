import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { t, useLang, isArabic } from "../components/dhafra/i18n";
import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { ArrowUp, Compass, Mic, MicOff, RotateCcw, Sparkles } from "lucide-react";
import { pageHead } from "../components/dhafra/data";
import { useDemo, PageIntro } from "../components/dhafra/shared";
import {
  applyItineraryEdit,
  buildItinerary,
  moveActivity,
  removeActivity,
  fallbackIntent,
  reconcileIntent,
  searchCatalog,
  type CatalogItem,
  type ConciergeIntent,
  type TripPlan,
} from "../components/dhafra/planner";
import { interpretConcierge } from "../components/dhafra/planner.functions";
import { CatalogSearchResults, ItineraryView } from "../components/dhafra/planner-view";
import { trackEvent } from "../components/dhafra/analytics";
import { CheckoutView } from "../components/dhafra/checkout";
import {
  BusinessContactCard,
  BusinessSuggestionCard,
} from "../components/dhafra/khalas-demo/business-cards";
import { SearchProgress } from "../components/dhafra/khalas-demo/search-progress";
import { SimulatedChat } from "../components/dhafra/khalas-demo/simulated-chat";
import { useKhalasDemo } from "../hooks/use-khalas-demo";
import { isKhalasDiscoveryPrompt } from "../lib/khalas-demo";

export const Route = createFileRoute("/visitor/dhafra-ai")({
  head: () =>
    pageHead(
      t("Dhafra AI"),
      t(
        "Build and personalise an Al Dhafra itinerary with catalogue-grounded AI planning, bookings and trip costs.",
      ),
    ),
  component: DhafraAI,
});
type Message = { id: number; role: "user" | "assistant"; text: string };
const AI_CHAT_RESET_KEY = "dhafra-eye-ai-chat-reset-v1";
type SpeechResultLike = ArrayLike<{ transcript: string }> & { isFinal: boolean };
type SpeechResultEventLike = { results: ArrayLike<SpeechResultLike> };
type SpeechRecognitionLike = {
  lang: string;
  interimResults: boolean;
  continuous: boolean;
  onresult: ((event: SpeechResultEventLike) => void) | null;
  onerror: ((event: { error: string }) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
  abort: () => void;
};
type SpeechRecognitionConstructor = new () => SpeechRecognitionLike;
declare global {
  interface Window {
    SpeechRecognition?: SpeechRecognitionConstructor;
    webkitSpeechRecognition?: SpeechRecognitionConstructor;
  }
}
const asDraft = ({ confirmedAt: _c, orderReference: _o, ...rest }: TripPlan): TripPlan => rest;
const stayQuestion = (plan: TripPlan) =>
  plan.accommodation
    ? ""
    : ` ${t("Where will you be staying? Tell me and I’ll tighten the travel times.")}`;
const planSummary = (plan: TripPlan | null) =>
  plan
    ? JSON.stringify({
        arrival: plan.arrival,
        departure: plan.departure,
        adults: plan.adults,
        children: plan.children,
        budgetAED: plan.budgetAED,
        accommodation: plan.accommodation,
        pace: plan.pace,
        party: plan.party,
        interests: plan.interests,
        days: plan.days.map((day, index) => ({
          day: index + 1,
          date: day.date,
          destination: day.destinationId,
          activities: day.activities.map((item) => item.name),
        })),
      })
    : "";

function DhafraAI() {
  useLang();
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [plan, setPlan] = useState<TripPlan | null>(null);
  const [results, setResults] = useState<CatalogItem[] | null>(null);
  const [busy, setBusy] = useState(false);
  const [checkout, setCheckout] = useState(false);
  const [recording, setRecording] = useState(false);
  const [voiceError, setVoiceError] = useState("");
  const chatWasResetRef = useRef(false);
  const requestSequenceRef = useRef(0);
  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);
  const voicePrefixRef = useRef("");
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const khalasDemo = useKhalasDemo();
  const { trip: savedTrip, saveItinerary } = useDemo();
  const interpret = useServerFn(interpretConcierge);
  useEffect(() => {
    chatWasResetRef.current = window.localStorage.getItem(AI_CHAT_RESET_KEY) === "true";
    if (!plan && savedTrip && !chatWasResetRef.current) setPlan(savedTrip);
  }, [plan, savedTrip]);
  useEffect(
    () => () => {
      recognitionRef.current?.abort();
    },
    [],
  );
  useEffect(() => {
    const textarea = inputRef.current;
    if (!textarea) return;
    textarea.style.height = "auto";
    textarea.style.height = `${Math.min(textarea.scrollHeight, 144)}px`;
  }, [input]);
  const startVoiceInput = () => {
    if (recording) {
      recognitionRef.current?.stop();
      return;
    }
    setVoiceError("");
    const Recognition = window.SpeechRecognition ?? window.webkitSpeechRecognition;
    if (!Recognition) {
      setVoiceError(
        isArabic()
          ? "التعرّف على الكلام غير مدعوم في هذا المتصفح."
          : "Speech recognition is not supported in this browser.",
      );
      return;
    }
    voicePrefixRef.current = input.trim();
    const recognition = new Recognition();
    recognition.lang = isArabic() ? "ar-AE" : "en-AE";
    recognition.interimResults = true;
    recognition.continuous = true;
    recognition.onresult = (event) => {
      const transcript = Array.from(event.results, (result) => result[0]?.transcript.trim() ?? "")
        .filter(Boolean)
        .join(" ");
      setInput([voicePrefixRef.current, transcript].filter(Boolean).join(" "));
    };
    recognition.onerror = (event) => {
      if (event.error === "aborted") return;
      const errorText =
        event.error === "not-allowed" || event.error === "service-not-allowed"
          ? isArabic()
            ? "تم رفض إذن الميكروفون. اسمح بالوصول إلى الميكروفون في إعدادات المتصفح."
            : "Microphone permission was denied. Allow microphone access in your browser settings."
          : event.error === "audio-capture"
            ? isArabic()
              ? "لم يتم العثور على ميكروفون."
              : "No microphone was found."
            : event.error === "no-speech"
              ? isArabic()
                ? "لم يتم رصد أي كلام. حاول مرة أخرى."
                : "No speech was detected. Please try again."
              : isArabic()
                ? "تعذّر بدء التعرّف على الكلام. حاول مرة أخرى."
                : "Speech recognition could not start. Please try again.";
      setVoiceError(errorText);
      setRecording(false);
    };
    recognition.onend = () => {
      if (recognitionRef.current === recognition) recognitionRef.current = null;
      setRecording(false);
    };
    recognitionRef.current = recognition;
    try {
      setRecording(true);
      recognition.start();
    } catch {
      recognitionRef.current = null;
      setRecording(false);
      setVoiceError(
        isArabic()
          ? "تعذّر بدء التعرّف على الكلام. تحقق من إذن الميكروفون وحاول مرة أخرى."
          : "Speech recognition could not start. Check microphone permission and try again.",
      );
    }
  };
  const submit = async (rawValue: string) => {
    const value = rawValue.trim();
    if (!value || busy) return;
    const requestSequence = ++requestSequenceRef.current;
    const stamp = Date.now();
    if (isKhalasDiscoveryPrompt(value)) {
      setInput("");
      setCheckout(false);
      setResults(null);
      if (khalasDemo.view !== "dhafra") khalasDemo.setView("dhafra");
      khalasDemo.sendMessage(value);
      return;
    }

    setMessages((current) => [...current, { id: stamp, role: "user", text: value }]);
    setInput("");
    setBusy(true);
    const detected = fallbackIntent(value, Boolean(plan));
    setCheckout(false);
    if (plan && detected.edit !== "none") {
      setPlan(asDraft(applyItineraryEdit(plan, detected)));
      setResults(null);
      setMessages((current) => [
        ...current,
        { id: stamp + 1, role: "assistant", text: t(detected.response) },
      ]);
      setBusy(false);
      return;
    }
    const response = await interpret({
      data: { message: value, planSummary: planSummary(plan), lang: isArabic() ? "ar" : "en" },
    }).catch(() => ({ ok: false as const }));
    if (requestSequence !== requestSequenceRef.current) return;
    const intent: ConciergeIntent = response.ok
      ? reconcileIntent(response.intent, detected, Boolean(plan))
      : detected;
    const fallbackNote = response.ok
      ? ""
      : ` ${t("The language service is unavailable, so the built-in planner handled this request.")}`;
    if (intent.action === "search") {
      setResults(searchCatalog(intent.searchQuery ?? value));
    } else if (intent.action === "edit" && plan) {
      setPlan(asDraft(applyItineraryEdit(plan, intent)));
      setResults(null);
    } else if (intent.action === "plan" || (intent.action === "edit" && !plan)) {
      const next = buildItinerary(intent);
      setPlan(next);
      trackEvent("itinerary_generated", "destination", next.days[0]?.destinationId ?? null);
      setResults(null);
      setMessages((current) => [
        ...current,
        {
          id: stamp + 1,
          role: "assistant",
          text: `${t(intent.response)}${fallbackNote}${stayQuestion(next)}`,
        },
      ]);
      setBusy(false);
      return;
    }
    setMessages((current) => [
      ...current,
      { id: stamp + 1, role: "assistant", text: `${t(intent.response)}${fallbackNote}` },
    ]);
    setBusy(false);
  };
  const resetChat = () => {
    if (
      !window.confirm(
        t(
          "Reset this Dhafra AI conversation? Its messages and active demo or itinerary will be cleared.",
        ),
      )
    ) {
      return;
    }
    requestSequenceRef.current += 1;
    chatWasResetRef.current = true;
    window.localStorage.setItem(AI_CHAT_RESET_KEY, "true");
    recognitionRef.current?.abort();
    recognitionRef.current = null;
    setInput("");
    setMessages([]);
    setPlan(null);
    setResults(null);
    setBusy(false);
    setCheckout(false);
    setRecording(false);
    setVoiceError("");
    khalasDemo.restart();
  };
  const saveCurrentItinerary = () => {
    if (!plan) return;
    saveItinerary(plan);
    chatWasResetRef.current = false;
    window.localStorage.removeItem(AI_CHAT_RESET_KEY);
  };
  const handleInputKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing) {
      event.preventDefault();
      void submit(input);
    }
  };
  const saved = Boolean(plan && savedTrip === plan);
  return (
    <main className="container ai-page">
      <PageIntro
        eyebrow={t("A LITTLE LOCAL WISDOM")}
        title={t("Every great journey starts with curiosity.")}
      >
        {t(
          "Meet your Al Dhafra travel companion. Tell me your dates, party, budget and interests in your own words.",
        )}
      </PageIntro>
      <div className="chat-layout">
        <aside className="chat-sidebar">
          <Sparkles size={28} />
          <h3>
            {t("Your journey,")}
            <br />
            {t("not just an itinerary.")}
          </h3>
          <p>
            {t("Built from the same places, events and businesses you can explore across the app.")}
          </p>
          <span className="demo-label">{t("AI concierge · Catalogue connected")}</span>
          <hr />
          <h4>{t("Start with a short message")}</h4>
          {[
            "3-day family trip for the Liwa Festival, 18 to 20 December 2026, 2 adults and 1 child, budget AED 1500. Heritage, nature and local businesses too.",
            t("2-day Sir Bani Yas wildlife and coast trip for 2 adults, budget AED 1200."),
            t("Find Khalas Corner"),
            "I bought some lovely Khalas dates at Liwa Festival, but I can't remember the stall's name. Can you help me find it?",
          ].map((suggestion) => (
            <button key={suggestion} onClick={() => void submit(suggestion)}>
              <Compass size={16} />
              {suggestion}
            </button>
          ))}
          <p className="sidebar-note">
            {t(
              "After planning, ask for a cheaper day, a slower pace, a restaurant, more local businesses or a replacement activity.",
            )}
          </p>
        </aside>
        <section className="chat-panel">
          <div className="chat-header">
            <Sparkles size={21} />
            <strong>{t("Dhafra AI")}</strong>
            <span>{t("Personal travel concierge")}</span>
            <button type="button" className="chat-reset-button" onClick={resetChat}>
              <RotateCcw size={15} />
              {t("Reset Chat")}
            </button>
          </div>
          <div
            className={`chat-body${khalasDemo.view === "simulated" ? " chat-body-simulated" : ""}`}
          >
            <div className="assistant-message">
              <span className="chat-avatar">
                <Sparkles size={19} />
              </span>
              <div>
                <h3>{t("Ahlan. Where shall we go?")}</h3>
                <p>
                  {t(
                    "Try “Two days in Liwa for two adults and a child, relaxed pace, AED 1,000 budget.” I’ll plan the days, calculate known costs and identify what needs booking.",
                  )}
                </p>
              </div>
            </div>
            {messages.map((message) =>
              message.role === "user" ? (
                <div className="user-message" key={message.id}>
                  {t(message.text)}
                </div>
              ) : (
                <div className="assistant-message" key={message.id}>
                  <span className="chat-avatar">
                    <Sparkles size={17} />
                  </span>
                  <div>
                    <p>{t(message.text)}</p>
                  </div>
                </div>
              ),
            )}
            {busy && (
              <div className="assistant-message">
                <span className="chat-avatar">
                  <Sparkles size={17} />
                </span>
                <div>
                  <p className="planning-status">
                    {t("Searching the catalogue and shaping your journey…")}
                  </p>
                </div>
              </div>
            )}
            {!busy && results && <CatalogSearchResults results={results} />}
            {!busy && !results && plan && checkout && (
              <CheckoutView plan={plan} onBack={() => setCheckout(false)} onComplete={setPlan} />
            )}
            {!busy && !results && plan && !checkout && (
              <>
                <ItineraryView
                  plan={plan}
                  saved={saved}
                  onSave={saveCurrentItinerary}
                  onConfirm={() => setCheckout(true)}
                  onRemove={(day, index) => setPlan(asDraft(removeActivity(plan, day, index)))}
                  onMove={(day, index, direction) =>
                    setPlan(asDraft(moveActivity(plan, day, index, direction)))
                  }
                  onReplace={(name) =>
                    void submit(`Replace ${name} with another suitable activity`)
                  }
                />
                <div className="edit-suggestions">
                  <span>{t("Does this work? Ask for a change:")}</span>
                  {[
                    "Make the second day cheaper",
                    t("Add a restaurant"),
                    t("More local businesses"),
                    t("A more relaxed itinerary"),
                    t("Less time at the festival"),
                  ].map((suggestion) => (
                    <button key={suggestion} onClick={() => void submit(suggestion)}>
                      {suggestion}
                    </button>
                  ))}
                </div>
              </>
            )}
            {khalasDemo.view === "simulated" ? (
              <SimulatedChat
                draft={khalasDemo.simulatedDraft}
                messages={khalasDemo.simulatedMessages}
                replyPending={khalasDemo.simulatedReplyPending}
                onDraftChange={khalasDemo.setSimulatedDraft}
                onSend={khalasDemo.sendSimulatedMessage}
                onBack={() => khalasDemo.setView("dhafra")}
              />
            ) : (
              <>
                {khalasDemo.messages.map((message) => (
                  <div
                    className={`khalas-chat-message${message.sender === "visitor" ? " khalas-chat-message-visitor" : ""}`}
                    key={`khalas-${message.id}`}
                  >
                    {message.sender === "assistant" && (
                      <span className="chat-avatar">
                        <Sparkles size={17} />
                      </span>
                    )}
                    <div className="khalas-chat-message-content">
                      <p>{message.text}</p>
                      <time>{message.timestamp}</time>
                    </div>
                  </div>
                ))}
                {khalasDemo.phase === "searching" && (
                  <SearchProgress
                    steps={khalasDemo.searchSteps}
                    activeStep={khalasDemo.searchStep}
                  />
                )}
                {(khalasDemo.phase === "suggestion" || khalasDemo.phase === "contact") && (
                  <BusinessSuggestionCard
                    confirmed={khalasDemo.phase === "contact"}
                    onConfirm={khalasDemo.confirmBusiness}
                    onDecline={khalasDemo.declineBusiness}
                  />
                )}
                {khalasDemo.phase === "alternatives" && (
                  <div className="khalas-chat-actions">
                    <button type="button" onClick={khalasDemo.retryDiscovery}>
                      Try the business search again
                    </button>
                  </div>
                )}
                {khalasDemo.phase === "contact" && (
                  <BusinessContactCard
                    saved={khalasDemo.businessSaved}
                    onToggleSaved={khalasDemo.toggleSavedBusiness}
                    onWhatsApp={() => khalasDemo.setView("simulated")}
                  />
                )}
              </>
            )}
          </div>
          {khalasDemo.view !== "simulated" && (
            <form
              className="chat-form"
              onSubmit={(event) => {
                event.preventDefault();
                void submit(input);
              }}
            >
              <textarea
                ref={inputRef}
                aria-label={t("Tell Dhafra AI about your trip")}
                rows={1}
                value={input}
                onChange={(event) => setInput(event.target.value)}
                onKeyDown={handleInputKeyDown}
                placeholder={t("Dates, visitors, budget, interests—or a change to your trip…")}
              />
              <button
                type="button"
                className="voice-input-button"
                onClick={startVoiceInput}
                aria-label={
                  recording
                    ? isArabic()
                      ? "إيقاف التسجيل"
                      : "Stop recording"
                    : isArabic()
                      ? "بدء الإدخال الصوتي"
                      : "Start voice input"
                }
                aria-pressed={recording}
                title={
                  recording
                    ? isArabic()
                      ? "إيقاف التسجيل"
                      : "Stop recording"
                    : isArabic()
                      ? "بدء الإدخال الصوتي"
                      : "Start voice input"
                }
              >
                {recording ? <MicOff size={18} /> : <Mic size={18} />}
              </button>
              <button type="submit" disabled={!input.trim() || busy} aria-label={t("Send message")}>
                <ArrowUp size={20} />
              </button>
            </form>
          )}
          {khalasDemo.view !== "simulated" && recording && (
            <p className="chat-voice-status" role="status" aria-live="polite">
              {isArabic()
                ? "جارٍ الاستماع… اضغط على الميكروفون للإيقاف."
                : "Listening… Press the microphone to stop."}
            </p>
          )}
          {khalasDemo.view !== "simulated" && voiceError && (
            <p className="chat-voice-error" role="alert">
              {voiceError}
            </p>
          )}
          {khalasDemo.view !== "simulated" && (
            <p className="chat-disclaimer">
              {t(
                "Recommendations use the existing Al Dhafra catalogue. Estimated and confirmed prices are labelled separately.",
              )}
            </p>
          )}
        </section>
      </div>
    </main>
  );
}
