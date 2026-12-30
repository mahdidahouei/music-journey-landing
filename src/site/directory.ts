import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import type { Locale } from '@/i18n/locales';

/** One school of the API's website export (`GET /directory/schools`). */
export type DirectorySchool = {
  id: string;
  slug: string;
  name: string;
  description: string | null;
  is_claimed: boolean;
  website: string | null;
  phone_e164: string | null;
  email: string | null;
  accepts_trials: boolean;
  listing_status: 'claimed' | 'unclaimed';
  rating: { avg: number | null; count: number };
  is_hiring: boolean;
  instruments: { key: string; name: Partial<Record<Locale, string>> | string }[];
  branches: DirectoryBranch[];
  reviews: DirectoryReview[];
  updated_at: string;
  /** The latest change of the school, its reviews or their answers (older exports lack it). */
  last_changed?: string | null;
};

export type DirectoryBranch = {
  id: string;
  name: string | null;
  address_line: string | null;
  city: string | null;
  city_slug: string | null;
  postal_code: string | null;
  country: string;
  phone_e164: string | null;
  lat: number | null;
  lng: number | null;
};

export type DirectoryReview = {
  id: string;
  rating: number;
  body: string | null;
  author_label: string;
  author_kind: 'parent' | 'student';
  created_at: string;
  reply: { body: string; replied_at: string } | null;
};

/** A school with the branch its page lives under (its first branch with a city). */
export type School = DirectorySchool & { home: DirectoryBranch & { city_slug: string } };

export type City = { country: string; citySlug: string; city: string; schools: School[] };

const safe = (s: string) => /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(s);

/** Only absolute http(s) links are published (no javascript: or relative links from seeded data). */
export function safeWebsite(url: string | null | undefined): string | null {
  if (!url) return null;
  try {
    const u = new URL(url);
    return (u.protocol === 'https:' || u.protocol === 'http:') && u.hostname ? u.href : null;
  } catch {
    return null;
  }
}

function load(): DirectorySchool[] {
  const file = join(process.cwd(), '.directory/schools.json');
  if (!existsSync(file)) return [];
  try {
    const data = JSON.parse(readFileSync(file, 'utf8')) as { items?: DirectorySchool[] };
    return Array.isArray(data.items) ? data.items : [];
  } catch {
    return [];
  }
}

function build() {
  const schools: School[] = [];
  const seen = new Set<string>();
  for (const s of load()) {
    const home = s.branches.find((b) => b.city_slug && safe(b.city_slug) && /^[A-Z]{2}$/.test(b.country));
    if (!home || !safe(s.slug) || seen.has(s.slug)) continue;
    seen.add(s.slug);
    schools.push({ ...s, website: safeWebsite(s.website), home: home as School['home'] });
  }
  schools.sort((a, b) => a.name.localeCompare(b.name));
  const cities = new Map<string, City>();
  for (const s of schools) {
    // A school with branches in several cities is listed in each city; its page stays in one.
    for (const b of s.branches) {
      if (!b.city_slug || !safe(b.city_slug) || !/^[A-Z]{2}$/.test(b.country)) continue;
      const key = `${b.country}/${b.city_slug}`;
      const city = cities.get(key) ?? { country: b.country, citySlug: b.city_slug, city: b.city ?? b.city_slug, schools: [] };
      if (!city.schools.includes(s)) city.schools.push(s);
      cities.set(key, city);
    }
  }
  return { schools, cities: [...cities.values()].sort((a, b) => a.country.localeCompare(b.country) || a.city.localeCompare(b.city)) };
}

/** Read once per build. */
export const directory = build();

/** Site paths without the language: schools, schools/tr/istanbul, schools/tr/istanbul/piano-house. */
export const directoryPaths = {
  index: 'schools',
  city: (c: { country: string; citySlug: string }) => `schools/${c.country.toLowerCase()}/${c.citySlug}`,
  school: (s: School) => `schools/${s.home.country.toLowerCase()}/${s.home.city_slug}/${s.slug}`,
};

/** An instrument's name in the page language (English when missing). */
export function instrumentName(i: DirectorySchool['instruments'][number], locale: Locale): string {
  if (typeof i.name === 'string') return i.name;
  return i.name[locale] ?? i.name.en ?? i.key;
}

/** The country's name in the page language, from the browser's own list. */
export function countryName(code: string, locale: Locale): string {
  try {
    return new Intl.DisplayNames([locale], { type: 'region' }).of(code) ?? code;
  } catch {
    return code;
  }
}
