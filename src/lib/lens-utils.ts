import type { Language } from "./landmark-content";

const supportedTypes = new Set(["image/jpeg", "image/png", "image/webp"]);
const supportedExtension = /\.(jpe?g|png|webp)$/i;

export function isSupportedImage(file: Pick<File, "name" | "type">): boolean {
  return supportedTypes.has(file.type) || supportedExtension.test(file.name);
}

export function selectNarrationVoice(
  voices: SpeechSynthesisVoice[],
  language: Language,
): SpeechSynthesisVoice | undefined {
  const prefix = language === "ar" ? "ar" : "en";
  return voices.find((voice) => voice.lang.toLowerCase().replace("_", "-").startsWith(prefix));
}
