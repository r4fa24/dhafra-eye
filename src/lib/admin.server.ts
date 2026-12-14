import { useSession } from '@tanstack/react-start/server';

export type AdminSession = { admin?: boolean; mobile?: string; name?: string };
/** Built per call: process.env is injected per request on Workers. */
export function adminSessionConfig() {
  return {
    password: process.env['SESSION_SECRET']!,
    name: 'dhafra-admin',
    maxAge: 60 * 60 * 8,
    cookie: { sameSite: 'none' as const, secure: true, httpOnly: true, path: '/' },
  };
}
export async function readAdmin() {
  const session = await useSession<AdminSession>(adminSessionConfig());
  return session.data.admin === true ? session.data : null;
}
/** Throws unless the caller holds a server-issued administrator session. */
export async function requireAdmin() {
  const admin = await readAdmin();
  if (!admin) throw new Error('Unauthorized');
  return admin;
}
/** Constant-time comparison so the access code cannot be guessed by timing. */
export function safeEqual(a: string, b: string) {
  const left = new TextEncoder().encode(a);
  const right = new TextEncoder().encode(b);
  let diff = left.length ^ right.length;
  for (let index = 0; index < Math.max(left.length, right.length); index += 1) diff |= (left[index] ?? 0) ^ (right[index] ?? 0);
  return diff === 0;
}
