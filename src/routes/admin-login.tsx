import { createFileRoute, Link, useNavigate } from '@tanstack/react-router';
import { useServerFn } from '@tanstack/react-start';
import { useState } from 'react';
import { KeyRound, Loader2, ShieldCheck } from 'lucide-react';
import { pageHead } from '../components/dhafra/data';
import { LanguageSwitcher, t, useLang } from '../components/dhafra/i18n';
import { countryCodes, isValidMobile } from '../components/dhafra/uae-pass';
import { adminSignIn } from '../lib/admin.functions';

export const Route = createFileRoute('/admin-login')({ head: () => ({ ...pageHead('Administration sign-in', 'Authorised access to the DHAFRA EYE administration portal.'), meta: [...pageHead('Administration sign-in', 'Authorised access to the DHAFRA EYE administration portal.').meta, { name: 'robots', content: 'noindex' }] }), component: AdminLogin });

function AdminLogin() {
  useLang();
  const signIn = useServerFn(adminSignIn);
  const navigate = useNavigate();
  const [code, setCode] = useState<string>('+971');
  const [mobile, setMobile] = useState('');
  const [access, setAccess] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const valid = isValidMobile(mobile) && access.length > 0;
  const submit = async () => {
    if (!valid || busy) return;
    setBusy(true); setError('');
    const result = await signIn({ data: { mobile: `${code}${mobile.replace(/[\s-]/g, '')}`, code: access } }).catch(() => ({ ok: false as const }));
    setBusy(false);
    if (result.ok) await navigate({ to: '/admin' }); else setError(t('Sign-in failed. Check the administrator access code.'));
  };
  return <main className="admin-login">
    <div className="admin-login-top"><LanguageSwitcher /><Link to="/" className="text-link">{t('Back to visitor site')}</Link></div>
    <section className="admin-login-card" aria-labelledby="admin-login-title">
      <span className="uae-pass-mark"><ShieldCheck size={24} /> UAE PASS</span>
      <p className="eyebrow">{t('GOVERNMENT & ADMINISTRATION')}</p>
      <h1 id="admin-login-title">{t('Administrator sign-in')}</h1>
      <p>{t('For authorised government representatives, tourism administrators and platform managers.')}</p>
      <form className="uae-form" onSubmit={(event) => { event.preventDefault(); void submit(); }}>
        <label>{t('Country code')}<select dir="ltr" value={code} onChange={(event) => setCode(event.target.value)}>{countryCodes.map((item) => <option key={item}>{item}</option>)}</select></label>
        <label>{t('Mobile number')}<input dir="ltr" inputMode="numeric" value={mobile} onChange={(event) => setMobile(event.target.value)} placeholder="50 123 4567" /></label>
        <label>{t('Administrator access code')}<input type="password" autoComplete="current-password" value={access} onChange={(event) => setAccess(event.target.value)} /></label>
        {error && <p className="form-error" role="alert">{error}</p>}
        <button className="button primary" type="submit" disabled={!valid || busy}>{busy ? <Loader2 className="spin" size={16} /> : <KeyRound size={16} />}{t('Sign in to administration')}</button>
      </form>
      <small className="uae-note">{t('Prototype sign-in: the UAE Pass step is simulated. Access is granted only with the administrator access code, checked on the server.')}</small>
    </section>
  </main>;
}
