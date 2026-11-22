import { translations } from './translations';
import { routes, default_lang } from './config';
import type { Lang_code, Route_key } from '../types/i18n';

// "/en/goal" -> "en", "/objectif" -> "fr"
export function get_lang_from_url(url: URL): Lang_code {
  const first_segment = url.pathname.split('/')[1];
  return first_segment in translations ? (first_segment as Lang_code) : default_lang;
}

// Renvoie tous les textes d'une langue : menu, présentation, etc.
export function get_translations(lang: Lang_code) {
  return translations[lang];
}

// "/en/" -> "/en", "/objectif/" -> "/objectif", "/" reste "/"
export function normalize_path(path: string): string {
  return path.length > 1 && path.endsWith('/') ? path.slice(0, -1) : path;
}

// "/en/goal" -> "goal" (pour retrouver la même page dans l'autre langue)
export function get_route_key(path: string, lang: Lang_code): Route_key | undefined {
  const normalized_path = normalize_path(path);
  const route_keys = Object.keys(routes[lang]) as Route_key[];

  return route_keys.find(
    (route_key) => normalize_path(routes[lang][route_key]) === normalized_path
  );
}