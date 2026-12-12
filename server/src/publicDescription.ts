// Conservative heuristics: no automatic filter detects every personal detail.
export function containsContactDetails(text: string): boolean {
  const value = text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  if (/(?:https?:\/\/|www\.|\b[\w-]+\.(?:com|ec|net|org|me)\b|@|\barroba\b)/i.test(value)) return true;
  if (/\b(?:whats\s*app|telegram|facebook|instagram|tiktok)\b/i.test(value)) return true;
  if (/(?:\+?\d[\s.()\-/]*){7,}/.test(value)) return true;
  if (/\b(?:calle|avenida|direccion|urbanizacion|barrio|sector|manzana|edificio)\s+[^\n,.]{2,}/i.test(value)) return true;
  return (value.match(/\b(?:cero|uno|una|dos|tres|cuatro|cinco|seis|siete|ocho|nueve)\b/g)?.length || 0) >= 7;
}

export function publicDescription(text: string, approved: boolean): string | null {
  return approved && !containsContactDetails(text) ? text : null;
}
