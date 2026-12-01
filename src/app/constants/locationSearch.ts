import { normalizeServiceText } from './serviceSearch.ts';

/** Match only locations explicitly present in the public response. */
export function matchesLocation(locations: Array<string | null | undefined>, query: string): boolean {
  const normalized = normalizeServiceText(query);
  return !normalized || locations.some(location => normalizeServiceText(location || '').includes(normalized));
}
