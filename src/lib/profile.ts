import { useEffect, useState } from "react";

/**
 * Prototype sign-in: the details people enter are kept in this browser only,
 * so the portals can greet them by name. No verification, no accounts.
 * Swap this module for real authentication when the portals are integrated.
 */

export type VisitorProfile = { name: string; mobile: string };
export type GovernmentProfile = { name: string; department: string; designation?: string };

type ProfileMap = { visitor: VisitorProfile; government: GovernmentProfile };
const key = (kind: keyof ProfileMap) => `dhafra-eye:${kind}`;

export function saveProfile<K extends keyof ProfileMap>(kind: K, profile: ProfileMap[K]) {
  window.localStorage.setItem(key(kind), JSON.stringify(profile));
}

export function clearProfile(kind: keyof ProfileMap) {
  window.localStorage.removeItem(key(kind));
}

/** Reads the saved profile after the page has loaded in the browser. */
export function useProfile<K extends keyof ProfileMap>(kind: K) {
  const [profile, setProfile] = useState<ProfileMap[K] | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(key(kind));
      setProfile(raw ? (JSON.parse(raw) as ProfileMap[K]) : null);
    } catch {
      setProfile(null);
    }
    setReady(true);
  }, [kind]);

  return { profile, ready };
}

export function firstName(name: string | undefined) {
  return name?.trim().split(/\s+/)[0] ?? "";
}
