import { describe, expect, it } from "vitest";

import { createNarration, landmarkContent } from "@/lib/landmark-content";
import { isSupportedImage, selectNarrationVoice } from "@/lib/lens-utils";

describe("Dhafra Lens image selection", () => {
  it.each(["image/jpeg", "image/png", "image/webp"])("accepts %s", (type) => {
    expect(isSupportedImage({ name: "fort", type })).toBe(true);
  });

  it("rejects unsupported image formats", () => {
    expect(isSupportedImage({ name: "fort.gif", type: "image/gif" })).toBe(false);
  });
});

describe("Dhafra Lens narration", () => {
  const voice = (lang: string) => ({ lang }) as SpeechSynthesisVoice;

  it("requires an Arabic voice for Arabic narration", () => {
    expect(selectNarrationVoice([voice("en-US")], "ar")).toBeUndefined();
    expect(selectNarrationVoice([voice("ar-AE")], "ar")?.lang).toBe("ar-AE");
  });

  it("reads the displayed English landmark information", () => {
    const narration = createNarration(landmarkContent.en, "en");
    for (const paragraph of landmarkContent.en.story) expect(narration).toContain(paragraph);
    for (const feature of landmarkContent.en.architecture) expect(narration).toContain(feature);
    for (const fact of landmarkContent.en.facts) expect(narration).toContain(fact);
  });

  it("reads the displayed Arabic landmark information", () => {
    const narration = createNarration(landmarkContent.ar, "ar");
    for (const paragraph of landmarkContent.ar.story) expect(narration).toContain(paragraph);
    for (const feature of landmarkContent.ar.architecture) expect(narration).toContain(feature);
    for (const fact of landmarkContent.ar.facts) expect(narration).toContain(fact);
  });
});
