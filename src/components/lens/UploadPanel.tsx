import { Camera, Focus, ImagePlus, Landmark, Upload } from "lucide-react";

import type { UiCopy } from "@/lib/landmark-content";

export interface SelectedImage {
  url: string;
  name: string;
  demonstration: boolean;
}

interface UploadPanelProps {
  copy: UiCopy;
  selectedImage: SelectedImage | null;
  error: string;
  notice: string;
  onTakePhoto: () => void;
  onUpload: () => void;
  onDemo: () => void;
  onDiscover: () => void;
}

export function UploadPanel({
  copy,
  selectedImage,
  error,
  notice,
  onTakePhoto,
  onUpload,
  onDemo,
  onDiscover,
}: UploadPanelProps) {
  return (
    <section
      aria-label={copy.eyebrow}
      className="mt-10 rounded-xl border border-border bg-card p-4 sm:mt-12 sm:p-7 lg:p-9"
    >
      <div
        className={`relative flex min-h-64 items-center justify-center overflow-hidden rounded-lg border-2 border-dashed border-sand-strong sm:min-h-56 ${
          selectedImage ? "bg-secondary" : "bg-card"
        }`}
      >
        {selectedImage ? (
          <>
            <img
              src={selectedImage.url}
              alt={selectedImage.demonstration ? copy.fortAlt : copy.uploadedAlt}
              width={1176}
              height={882}
              fetchPriority="high"
              className="h-64 w-full object-contain sm:h-80"
            />
            <div className="absolute inset-x-0 bottom-0 flex items-center gap-2 bg-background/90 px-4 py-3 text-xs text-muted-foreground backdrop-blur-sm">
              <ImagePlus className="size-4 shrink-0 text-terracotta" aria-hidden="true" />
              <span className="min-w-0 truncate">
                <span className="font-medium text-foreground">{copy.selectedPhoto}: </span>
                {selectedImage.name}
              </span>
            </div>
          </>
        ) : (
          <div className="px-6 py-14 text-center">
            <Focus className="mx-auto size-12 stroke-[1.35] text-terracotta" aria-hidden="true" />
            <p className="mt-5 text-sm text-muted-foreground sm:text-base">{copy.framePrompt}</p>
          </div>
        )}
      </div>

      <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap">
        <button
          type="button"
          onClick={onTakePhoto}
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          <Camera className="size-5" aria-hidden="true" />
          {copy.takePhoto}
        </button>
        <button
          type="button"
          onClick={onUpload}
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md border border-foreground/70 bg-transparent px-6 py-3 text-sm font-medium text-foreground transition-colors hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          <Upload className="size-5" aria-hidden="true" />
          {selectedImage ? copy.replaceImage : copy.uploadImage}
        </button>
        <button
          type="button"
          onClick={onDemo}
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md border border-foreground/70 bg-transparent px-6 py-3 text-sm font-medium text-foreground transition-colors hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          <Landmark className="size-5" aria-hidden="true" />
          {copy.tryDemo}
        </button>
      </div>

      {selectedImage ? (
        <button
          type="button"
          onClick={onDiscover}
          className="mx-auto mt-5 flex min-h-12 w-full max-w-md items-center justify-center gap-2 rounded-md bg-primary px-7 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          <Focus className="size-5" aria-hidden="true" />
          {copy.discover}
        </button>
      ) : null}

      <p className="mx-auto mt-5 max-w-3xl text-center text-xs leading-relaxed text-muted-foreground">
        {copy.privacy}
      </p>
      {error ? (
        <p role="alert" className="mt-4 text-center text-sm font-medium text-destructive">
          {error}
        </p>
      ) : null}
      {notice ? (
        <p role="status" className="mt-4 text-center text-sm text-terracotta">
          {notice}
        </p>
      ) : null}
    </section>
  );
}
