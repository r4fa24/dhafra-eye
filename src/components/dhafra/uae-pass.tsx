import { useEffect, useState } from 'react';
import { LogIn, LogOut, ShieldCheck, X } from 'lucide-react';

const KEY = 'dhafra-eye-uae-pass-demo';
/** Local display-name session for the visual product experience. */
export function useUaePassDemo() {
  const [user, setUser] = useState('');
  useEffect(() => { setUser(window.localStorage.getItem(KEY) ?? ''); }, []);
  const update = (name: string) => { setUser(name); if (name) window.localStorage.setItem(KEY, name); else window.localStorage.removeItem(KEY); };
  return [user, update] as const;
}

export function UaePassMock({ user, onChange }: { user: string; onChange: (name: string) => void }) {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState('');
  if (user) return <button className="button outline uae-pass-button" onClick={() => onChange('')}><LogOut size={16} />Sign out</button>;
  return <><button className="button primary uae-pass-button" onClick={() => setOpen(true)}><ShieldCheck size={16} />Sign in with UAE Pass</button>{open && <div className="modal-backdrop" onClick={() => setOpen(false)}><section className="reward-dialog" role="dialog" aria-modal="true" aria-labelledby="uae-title" onClick={(event) => event.stopPropagation()}><button className="modal-close" aria-label="Close UAE Pass sign-in" onClick={() => setOpen(false)}><X size={22} /></button><ShieldCheck size={32} /><p className="eyebrow">UAE PASS</p><h2 id="uae-title">Welcome to My Dhafra</h2><p>Choose the display name for your visitor profile.</p><label className="wa-label">Display name<input value={name} onChange={(event) => setName(event.target.value)} placeholder="Your name" /></label><button className="button primary" disabled={name.trim().length < 2} onClick={() => { onChange(name.trim()); setOpen(false); }}><LogIn size={16} />Continue</button></section></div>}</>;
}
