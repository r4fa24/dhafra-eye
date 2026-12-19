import { ClientOnly, createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";

import fortPhoto from "@/assets/mezairaa-fort-lens.jpeg";
import { useLang } from "@/components/dhafra/i18n";
import { LandmarkResults } from "@/components/lens/LandmarkResults";
import { ScanningPanel } from "@/components/lens/ScanningPanel";
import { UploadPanel, type SelectedImage } from "@/components/lens/UploadPanel";
import { landmarkContent, uiCopy, type Language } from "@/lib/landmark-content";
import { isSupportedImage } from "@/lib/lens-utils";

export const Route = createFileRoute("/visitor/dhafra-lens")({
  head: () => ({
    meta: [
      { title: "Dhafra Lens | DHAFRA EYE" },
      {
        name: "description",
        content:
          "Discover Mezaira’a Fort through a prepared bilingual heritage guide, with English and Arabic audio narration on your device.",
      },
      { property: "og:title", content: "Dhafra Lens | DHAFRA EYE" },
      {
        property: "og:description",
        content:
          "Point. Discover. Listen. Explore the story of Mezaira’a Fort in English or Arabic.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: DhafraLens,
});

type LensStage = "upload" | "scanning" | "results";

function DhafraLens() {
  const { lang: language, setLang } = useLang();
  const [stage, setStage] = useState<LensStage>("upload");
  const [selectedImage, setSelectedImage] = useState<SelectedImage | null>(null);
  const [scanStep, setScanStep] = useState(0);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);
  const objectUrlRef = useRef<string | null>(null);

  const copy = uiCopy[language];
  const content = landmarkContent[language];

  useEffect(() => {
    return () => {
      if (objectUrlRef.current) URL.revokeObjectURL(objectUrlRef.current);
    };
  }, []);

  useEffect(() => {
    if (stage !== "scanning") return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const frame = window.requestAnimationFrame(() => setStage("results"));
      return () => window.cancelAnimationFrame(frame);
    }

    const timers = [
      window.setTimeout(() => setScanStep(1), 900),
      window.setTimeout(() => setScanStep(2), 1800),
      window.setTimeout(() => setStage("results"), 2900),
    ];
    return () => timers.forEach((timer) => window.clearTimeout(timer));
  }, [stage]);

  function releaseObjectUrl() {
    if (objectUrlRef.current) {
      URL.revokeObjectURL(objectUrlRef.current);
      objectUrlRef.current = null;
    }
  }

  function selectFile(file: File) {
    if (!isSupportedImage(file)) {
      setError(copy.invalidImage);
      setNotice("");
      return;
    }

    releaseObjectUrl();
    const url = URL.createObjectURL(file);
    objectUrlRef.current = url;
    setSelectedImage({ url, name: file.name, demonstration: false });
    setError("");
    setNotice("");
    setStage("upload");
  }

  function openUploadPicker() {
    fileInputRef.current?.click();
  }

  function showDemo() {
    releaseObjectUrl();
    setSelectedImage({ url: fortPhoto, name: copy.demoName, demonstration: true });
    setError("");
    setNotice("");
    setStage("upload");
  }

  function startDiscovery() {
    if (!selectedImage) return;
    setNotice("");
    setError("");
    setScanStep(0);
    setStage("scanning");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function resetExperience() {
    releaseObjectUrl();
    setSelectedImage(null);
    setScanStep(0);
    setError("");
    setNotice("");
    setStage("upload");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function uploadAnother() {
    resetExperience();
    openUploadPicker();
  }

  function changeLanguage(nextLanguage: Language) {
    setLang(nextLanguage);
    setError("");
    setNotice("");
  }

  return (
    <div dir={language === "ar" ? "rtl" : "ltr"} className="dhafra-lens-page text-foreground">
      <ClientOnly fallback={null}>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp,.jpg,.jpeg,.png,.webp"
          aria-label={copy.uploadImage}
          tabIndex={-1}
          className="sr-only"
          onChange={(event) => {
            const file = event.target.files?.[0];
            if (file) selectFile(file);
            event.target.value = "";
          }}
        />
      </ClientOnly>

      <main className="mx-auto max-w-[1600px] px-5 pb-16 sm:px-8 lg:px-14 lg:pb-20 xl:px-20">
        {stage !== "results" ? (
          <div className="pt-12 lg:pt-16">
            <p className="flex items-center gap-2 text-xs font-medium tracking-[0.2em] text-terracotta uppercase">
              <span className="inline-flex size-5 items-center justify-center" aria-hidden="true">
                ◉
              </span>
              {copy.eyebrow}
            </p>
            <h1 className="mt-5 max-w-5xl font-display text-6xl leading-[0.98] font-medium tracking-[-0.035em] text-foreground sm:text-7xl lg:text-[5.25rem]">
              {copy.heading}
            </h1>
            <p className="mt-6 max-w-4xl text-sm leading-7 text-muted-foreground sm:text-base">
              {copy.description}
            </p>
          </div>
        ) : null}

        {stage === "upload" ? (
          <UploadPanel
            copy={copy}
            selectedImage={selectedImage}
            error={error}
            notice={notice}
            onTakePhoto={() => setNotice(copy.cameraNotice)}
            onUpload={openUploadPicker}
            onDemo={showDemo}
            onDiscover={startDiscovery}
          />
        ) : null}

        {stage === "scanning" && selectedImage ? (
          <ScanningPanel
            copy={copy}
            imageUrl={selectedImage.url}
            step={scanStep}
            onSkip={() => setStage("results")}
          />
        ) : null}

        {stage === "results" && selectedImage ? (
          <LandmarkResults
            language={language}
            copy={copy}
            content={content}
            image={selectedImage}
            onLanguageChange={changeLanguage}
            onRestart={resetExperience}
            onUploadAnother={uploadAnother}
          />
        ) : null}
      </main>
    </div>
  );
}
