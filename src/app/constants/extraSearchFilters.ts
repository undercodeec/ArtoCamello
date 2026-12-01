export function matchesMinimum(value: number, minimum: string): boolean {
  return minimum === '' || (Number.isFinite(Number(minimum)) && value >= Number(minimum));
}

export function matchesBudgetRange(budget: number, minimum: string, maximum: string): boolean {
  return matchesMinimum(budget, minimum) && (maximum === '' || (Number.isFinite(Number(maximum)) && budget <= Number(maximum)));
}

export function matchesRecentDays(createdAt: string, days: string, now = Date.now()): boolean {
  if (!days) return true;
  const date = new Date(createdAt).getTime();
  const count = Number(days);
  return Number.isFinite(date) && Number.isFinite(count) && count > 0 && date >= now - count * 86400000 && date <= now;
}
