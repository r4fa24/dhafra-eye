import { beforeEach, describe, expect, it } from "vitest";

import { DISCOVERY_PROMPT, getLocalDemoReply, isKhalasDiscoveryPrompt } from "@/lib/khalas-demo";
import { readSavedBusiness, writeSavedBusiness } from "@/lib/khalas-demo-storage";

describe("Khalas dates business discovery demo", () => {
  it("recognises the supplied discovery prompt with straight or curly apostrophes", () => {
    expect(isKhalasDiscoveryPrompt(DISCOVERY_PROMPT)).toBe(true);
    expect(isKhalasDiscoveryPrompt(DISCOVERY_PROMPT.replace("can’t", "can't"))).toBe(true);
  });

  it("keeps unrelated messages in the scripted demo flow", () => {
    expect(isKhalasDiscoveryPrompt("Where can I buy dates?")).toBe(false);
    expect(getLocalDemoReply("Where can I buy dates?")).toContain("scripted travel companion");
  });
});

describe("Khalas Corner browser-local save state", () => {
  beforeEach(() => window.localStorage.clear());

  it("saves and removes the demo business", () => {
    expect(readSavedBusiness()).toBe(false);
    writeSavedBusiness(true);
    expect(readSavedBusiness()).toBe(true);
    writeSavedBusiness(false);
    expect(readSavedBusiness()).toBe(false);
  });
});
