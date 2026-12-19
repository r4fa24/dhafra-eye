import { act, renderHook } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { fallbackIntent } from "../components/dhafra/planner";
import { useKhalasDemo } from "../hooks/use-khalas-demo";
import {
  DISCOVERY_PROMPT,
  KHALAS_LOOKUP_RESULT,
  SIMULATED_REPLY,
  isKhalasDiscoveryPrompt,
} from "../lib/khalas-demo";

const REPORTED_QUESTION =
  "I bought some lovely Khalas dates at Liwa Festival, but I can't remember the stall's name. Can you help me find it?";

afterEach(() => vi.useRealTimers());

describe("Dhafra AI Khalas vendor demo routing", () => {
  it("runs the original staged vendor discovery interaction for the reported question", async () => {
    vi.useFakeTimers();
    const { result } = renderHook(() => useKhalasDemo());

    expect(isKhalasDiscoveryPrompt(REPORTED_QUESTION)).toBe(true);
    expect(isKhalasDiscoveryPrompt(DISCOVERY_PROMPT)).toBe(true);
    act(() => {
      result.current.sendMessage(REPORTED_QUESTION);
    });
    expect(result.current.phase).toBe("searching");
    expect(result.current.messages[0]?.text).toBe(REPORTED_QUESTION);
    expect(result.current.messages[1]?.text).toContain(
      "I’ll look for a stall specialising in that variety.",
    );

    await act(async () => {
      await vi.advanceTimersByTimeAsync(650);
    });
    await act(async () => {
      await vi.advanceTimersByTimeAsync(800);
    });
    await act(async () => {
      await vi.advanceTimersByTimeAsync(800);
    });
    expect(result.current.phase).toBe("suggestion");
    expect(result.current.messages.at(-1)?.text).toBe(KHALAS_LOOKUP_RESULT);

    act(() => {
      result.current.confirmBusiness();
    });
    expect(result.current.phase).toBe("contact");
    expect(result.current.messages.at(-1)?.text).toContain("Khalas Corner");

    act(() => {
      result.current.setView("simulated");
      result.current.sendSimulatedMessage();
    });
    await act(async () => {
      await vi.advanceTimersByTimeAsync(1100);
    });
    expect(result.current.simulatedMessages.at(-1)?.text).toBe(SIMULATED_REPLY);
  });

  it("leaves a normal itinerary question on the existing planner path", () => {
    const message = "Plan a 2-day Liwa trip for 2 adults and 1 child, budget AED 1200.";

    expect(isKhalasDiscoveryPrompt(message)).toBe(false);
    expect(fallbackIntent(message, false).action).toBe("plan");
  });
});
