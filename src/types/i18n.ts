import type { translations } from '../i18n/translations';
import type { routes } from '../i18n/config';

export type Lang_code = keyof typeof translations;
export type Route_key = keyof (typeof routes)['fr'];