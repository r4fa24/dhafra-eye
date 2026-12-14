import { createFileRoute, Link } from '@tanstack/react-router';
import { useServerFn } from '@tanstack/react-start';
import { useEffect, useRef, useState } from 'react';
import { AlertCircle, Camera, ChevronDown, Landmark as LandmarkIcon, Loader2, MapPin, Pause, Play, RotateCcw, ScanEye, Square, Upload, Volume2, VolumeX } from 'lucide-react';
import { pageHead } from '../components/dhafra/data';
import { isArabic, t, useLang } from '../components/dhafra/i18n';
import { getLandmark, landmarks, type Landmark } from '../components/dhafra/landmarks';
import { trackEvent } from '../components/dhafra/analytics';
import { identifyLandmark } from '../lib/lens.functions';
import narrationEn from '../assets/mezairaa-narration-en.mp3.asset.json';
import narrationAr from '../assets/mezairaa-narration-ar.mp3.asset.json';

export const Route = createFileRoute('/dhafra-lens')({ head: () => pageHead('Dhafra Lens', 'Photograph a historic landmark in Al Dhafra and discover its story, in Arabic or English, read aloud.'), component: DhafraLens });

const narration: Record<string, { en: string; ar: string }> = { 'mezairaa-fort': { en: narrationEn.url, ar: narrationAr.url } };
type Stage = { kind: 'idle' } | { kind: 'analysing'; preview: string } | { kind: 'confirm'; preview: string; landmark: Landmark; observed: string; observedAr: string } | { kind: 'unknown'; preview: string; observed: string; observedAr: string } | { kind: 'error'; preview: string } | { kind: 'result'; preview: string; landmark: Landmark };

async function toDataUrl(source: Blob) {
  const bitmap = await createImageBitmap(source);
  const scale = Math.min(1, 1280 / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(bitmap.width * scale); canvas.height = Math.round(bitmap.height * scale);
  canvas.getContext('2d')?.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  return canvas.toDataURL('image/jpeg', 0.85);
}

function NarrationPlayer({ landmark }: { landmark: Landmark }) {
  const { lang } = useLang();
  const audio = useRef<HTMLAudioElement>(null);
  const [state, setState] = useState<'stopped' | 'loading' | 'playing' | 'paused'>('stopped');
  const [muted, setMuted] = useState(false);
  const [error, setError] = useState(false);
  const src = narration[landmark.id]?.[lang];
  useEffect(() => { const el = audio.current; if (el) { el.pause(); el.currentTime = 0; } setState('stopped'); setError(false); }, [lang]);
  if (!src) return null;
  const play = async () => {
    const el = audio.current; if (!el) return;
    setError(false);
    if (state === 'stopped') setState('loading');
    try { await el.play(); } catch { setError(true); setState('stopped'); }
  };
  const stop = () => { const el = audio.current; if (!el) return; el.pause(); el.currentTime = 0; setState('stopped'); };
  return <div className="lens-audio" role="group" aria-label={t('Audio narration')}>
    <audio ref={audio} src={src} preload="none" muted={muted} onPlaying={() => setState('playing')} onPause={() => setState((current) => current === 'stopped' ? 'stopped' : 'paused')} onEnded={() => setState('stopped')} onError={() => { setError(true); setState('stopped'); }} />
    {state === 'playing' ? <button className="button primary" onClick={() => audio.current?.pause()}><Pause size={16} />{t('Pause')}</button>
      : <button className="button primary" onClick={() => void play()} disabled={state === 'loading'}>{state === 'loading' ? <Loader2 className="spin" size={16} /> : <Play size={16} />}{state === 'paused' ? t('Resume') : t('Play Audio')}</button>}
    <button className="button outline icon-btn" onClick={() => setMuted((value) => !value)} aria-pressed={muted} aria-label={muted ? t('Unmute') : t('Mute')}>{muted ? <VolumeX size={16} /> : <Volume2 size={16} />}<span>{muted ? t('Unmute') : t('Mute')}</span></button>
    <button className="button outline icon-btn" onClick={stop} disabled={state === 'stopped'} aria-label={t('Stop')}><Square size={14} /><span>{t('Stop')}</span></button>
    <span className="lens-audio-status" aria-live="polite">{error ? t('Audio could not be played. You can keep reading below.') : state === 'playing' ? t('Narrating…') : state === 'paused' ? t('Paused') : ''}</span>
  </div>;
}

function LandmarkView({ landmark, preview }: { landmark: Landmark; preview: string }) {
  useLang();
  const ar = isArabic();
  return <article className="lens-result">
    <div className="lens-result-media"><img src={preview} alt={t('Your photo')} width="640" height="480" /><figure><img src={landmark.image} alt={ar ? landmark.nameAr : landmark.name} width="320" height="240" loading="lazy" /><figcaption>{landmark.imageIsIllustrative ? t('Illustrative image, not a photograph of the actual site.') : ''}</figcaption></figure></div>
    <div className="lens-result-body">
      <p className="eyebrow"><LandmarkIcon size={14} />{t('LANDMARK IDENTIFIED')}</p>
      <h2>{ar ? landmark.nameAr : landmark.name}</h2>
      <p className="lens-alt-name" lang={ar ? 'en' : 'ar'} dir={ar ? 'ltr' : 'rtl'}>{ar ? landmark.name : landmark.nameAr}</p>
      <dl className="lens-facts"><div><dt>{t('Location')}</dt><dd><MapPin size={13} />{ar ? landmark.locationAr : landmark.location}</dd></div><div><dt>{t('Period')}</dt><dd>{ar ? landmark.periodAr : landmark.period}</dd></div><div><dt>{t('Structure')}</dt><dd>{ar ? landmark.statusAr : landmark.status}</dd></div></dl>
      <NarrationPlayer landmark={landmark} />
      <p className="lens-intro">{ar ? landmark.introAr : landmark.intro}</p>
      <div className="lens-sections">{landmark.sections.map((section, index) => <details key={section.title} open={index === 0}><summary>{ar ? section.titleAr : section.title}<ChevronDown size={16} /></summary><p>{ar ? section.bodyAr : section.body}</p></details>)}
        <details><summary>{t('Interesting facts')}<ChevronDown size={16} /></summary><ul>{(ar ? landmark.factsAr : landmark.facts).map((fact) => <li key={fact}>{fact}</li>)}</ul></details></div>
      <p className="panel-note">{t('Written records of Liwa’s forts are limited; uncertain details are described as associations rather than established facts.')}</p>
      <Link to="/explore/$id" params={{ id: landmark.destinationId }} className="text-link">{t('Explore Liwa & the Empty Quarter')} →</Link>
    </div>
  </article>;
}

function DhafraLens() {
  useLang();
  const identify = useServerFn(identifyLandmark);
  const [stage, setStage] = useState<Stage>({ kind: 'idle' });
  const ar = isArabic();
  const analyse = async (blob: Blob) => {
    const preview = await toDataUrl(blob);
    setStage({ kind: 'analysing', preview });
    trackEvent('lens_scan', 'landmark', null);
    const result = await identify({ data: { image: preview } }).catch(() => ({ ok: false as const }));
    if (!result.ok) { setStage({ kind: 'error', preview }); return; }
    const landmark = result.landmarkId ? getLandmark(result.landmarkId) : undefined;
    if (landmark && result.confidence === 'high') setStage({ kind: 'result', preview, landmark });
    else if (landmark && result.confidence === 'medium') setStage({ kind: 'confirm', preview, landmark, observed: result.observed, observedAr: result.observedAr });
    else setStage({ kind: 'unknown', preview, observed: result.observed, observedAr: result.observedAr });
  };
  const runDemo = async () => { const landmark = landmarks[0]; if (!landmark) return; const blob = await fetch(landmark.image).then((response) => response.blob()); await analyse(blob); };
  return <main className="container inner-page lens-page">
    <div className="page-intro"><p className="eyebrow"><ScanEye size={15} /> {t('DHAFRA LENS')}</p><h1>{t('Point. Discover. Listen.')}</h1><p>{t('Photograph or upload a historic fort or heritage landmark in Al Dhafra, and hear its story in Arabic or English.')}</p></div>
    {stage.kind === 'idle' && <section className="lens-capture">
      <div className="lens-frame"><ScanEye size={46} /><p>{t('Frame the whole landmark in good light.')}</p></div>
      <div className="lens-actions">
        <label className="button primary"><Camera size={17} />{t('Take a photo')}<input type="file" accept="image/*" capture="environment" hidden onChange={(event) => { const file = event.target.files?.[0]; if (file) void analyse(file); }} /></label>
        <label className="button outline"><Upload size={17} />{t('Upload an image')}<input type="file" accept="image/*" hidden onChange={(event) => { const file = event.target.files?.[0]; if (file) void analyse(file); }} /></label>
        <button className="button outline" onClick={() => void runDemo()}><LandmarkIcon size={17} />{t('Try the Mezairaa Fort demo')}</button>
      </div>
      <p className="panel-note">{t('Dhafra Lens recognises landmarks from its verified heritage list. Photos are analysed by AI and are not stored.')}</p>
    </section>}
    {stage.kind === 'analysing' && <section className="lens-status" aria-live="polite"><img src={stage.preview} alt={t('Your photo')} width="480" height="360" /><p><Loader2 className="spin" size={18} />{t('Analysing your photo…')}</p></section>}
    {stage.kind === 'confirm' && <section className="lens-status"><img src={stage.preview} alt={t('Your photo')} width="480" height="360" /><h2>{t('Is this {name}?', { name: ar ? stage.landmark.nameAr : stage.landmark.name })}</h2><p>{ar ? stage.observedAr : stage.observed}</p><p className="panel-note">{t('The match is not certain. Please confirm before we show its history.')}</p><div className="lens-actions"><button className="button primary" onClick={() => setStage({ kind: 'result', preview: stage.preview, landmark: stage.landmark })}>{t('Yes, show its history')}</button><button className="button outline" onClick={() => setStage({ kind: 'unknown', preview: stage.preview, observed: stage.observed, observedAr: stage.observedAr })}>{t('No, it’s something else')}</button></div></section>}
    {stage.kind === 'unknown' && <section className="lens-status"><img src={stage.preview} alt={t('Your photo')} width="480" height="360" /><AlertCircle size={28} /><h2>{t('We couldn’t confidently recognise this landmark.')}</h2>{(stage.observed || stage.observedAr) && <p>{ar ? stage.observedAr : stage.observed}</p>}<p className="panel-note">{t('Dhafra Lens only tells the history of landmarks in its verified list, so it won’t guess. Try another angle, or explore Al Dhafra’s heritage sites.')}</p></section>}
    {stage.kind === 'error' && <section className="lens-status"><AlertCircle size={28} /><h2>{t('Recognition is unavailable right now.')}</h2><p>{t('Please try again in a moment.')}</p></section>}
    {stage.kind === 'result' && <LandmarkView landmark={stage.landmark} preview={stage.preview} />}
    {stage.kind !== 'idle' && stage.kind !== 'analysing' && <button className="text-link lens-reset" onClick={() => setStage({ kind: 'idle' })}><RotateCcw size={14} />{t('Scan another landmark')}</button>}
  </main>;
}
