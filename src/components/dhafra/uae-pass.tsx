import { useEffect, useState } from 'react';
import { LogIn, LogOut, ShieldCheck, X, Loader2 } from 'lucide-react';
import { t, useLang } from './i18n';
import { trackEvent } from './analytics';

const KEY = 'dhafra-eye-uae-pass-demo';
const EVENT = 'dhafra-uae-pass-change';
/** Prototype identity: the simulated UAE Pass sign-in always returns this account name. */
export const DEMO_ACCOUNT_NAME = 'Rafa';
export const countryCodes = ['+971', '+966', '+965', '+968', '+973', '+974', '+44', '+1', '+91'] as const;
/** Mobile numbers are digits only, 7–12 long, after the country code. */
export const isValidMobile = (value: string) => /^\d{7,12}$/.test(value.replace(/[\s-]/g, ''));

/** Local display-name session for the prototype. Not a real identity verification. Synced across components. */
export function useUaePassDemo() {
  const [user, setUser] = useState('');
  useEffect(() => {
    const read = () => setUser(window.localStorage.getItem(KEY) ?? '');
    read();
    window.addEventListener(EVENT, read);
    return () => window.removeEventListener(EVENT, read);
  }, []);
  const update = (name: string) => {
    if (name) window.localStorage.setItem(KEY, name); else window.localStorage.removeItem(KEY);
    window.dispatchEvent(new Event(EVENT));
  };
  return [user, update] as const;
}

/** UAE Pass-style mobile sign-in dialog. `onSuccess` receives the simulated account name. */
export function UaePassDialog({ onClose, onSuccess, title }: { onClose: () => void; onSuccess: (name: string, mobile: string) => void | Promise<void>; title?: string }) {
  useLang();
  const [code, setCode] = useState<string>('+971');
  const [mobile, setMobile] = useState('');
  const [busy, setBusy] = useState(false);
  const valid = isValidMobile(mobile);
  const submit = async () => {
    if (!valid || busy) return;
    setBusy(true);
    await new Promise((resolve) => window.setTimeout(resolve, 900));
    await onSuccess(DEMO_ACCOUNT_NAME, `${code}${mobile.replace(/[\s-]/g, '')}`);
    setBusy(false);
  };
  return <div className="modal-backdrop" onClick={onClose}><section className="reward-dialog uae-dialog" role="dialog" aria-modal="true" aria-labelledby="uae-title" onClick={(event) => event.stopPropagation()}>
    <button className="modal-close" aria-label={t('Close UAE Pass sign-in')} onClick={onClose}><X size={22} /></button>
    <span className="uae-pass-mark"><ShieldCheck size={26} /> UAE PASS</span>
    <h2 id="uae-title">{title ?? t('Sign in with UAE Pass')}</h2>
    <p>{t('Enter your mobile number to continue.')}</p>
    <form className="uae-form" onSubmit={(event) => { event.preventDefault(); void submit(); }}>
      <label>{t('Country code')}<select value={code} onChange={(event) => setCode(event.target.value)} dir="ltr">{countryCodes.map((item) => <option key={item} value={item}>{t(item)}</option>)}</select></label>
      <label>{t('Mobile number')}<input inputMode="numeric" autoComplete="tel-national" dir="ltr" value={mobile} onChange={(event) => setMobile(event.target.value)} placeholder="50 123 4567" /></label>
      {mobile && !valid && <small className="form-error">{t('Enter a mobile number of 7 to 12 digits.')}</small>}
      <button className="button primary" type="submit" disabled={!valid || busy}>{busy ? <Loader2 className="spin" size={16} /> : <LogIn size={16} />}{busy ? t('Signing in…') : t('Continue')}</button>
    </form>
    <small className="uae-note">{t('Prototype sign-in: no code is sent and no real UAE Pass verification takes place.')}</small>
  </section></div>;
}

export function UaePassMock({ user, onChange }: { user: string; onChange: (name: string) => void }) {
  useLang();
  const [open, setOpen] = useState(false);
  if (user) return <button className="button outline uae-pass-button" onClick={() => onChange('')}><LogOut size={16} />{t('Sign out')}</button>;
  return <><button className="button primary uae-pass-button" onClick={() => setOpen(true)}><ShieldCheck size={16} />{t('Sign in with UAE Pass')}</button>{open && <UaePassDialog onClose={() => setOpen(false)} onSuccess={(name) => { onChange(name); trackEvent('sign_in', 'visitor', null); setOpen(false); }} />}</>;
}
