import { createServerFn } from '@tanstack/react-start';
import { getCookie } from '@tanstack/react-start/server';

/** Reads the visitor's saved language so the server renders the same language the browser will show. */
export const getLangPreference = createServerFn({ method: 'GET' }).handler(async () => (getCookie('dhafra-lang') === 'ar' ? 'ar' : 'en') as 'ar' | 'en');
