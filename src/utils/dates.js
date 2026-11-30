// Numéro du jour courant dans le calendrier :
//   0      → avant le 1er décembre (tout est fermé)
//   1 à 24 → jour du calendrier
//   25     → après le 24 décembre (tout est à revoir)
export const FIRST_DAY = 1;
export const LAST_DAY = 24;
const BEFORE = FIRST_DAY - 1;
const AFTER = LAST_DAY + 1;

export function getCurrentDay({ year, timeZone = 'Europe/Paris', now = new Date() }) {
  const parts = new Intl.DateTimeFormat('en', {
    timeZone,
    year: 'numeric',
    month: 'numeric',
    day: 'numeric',
  }).formatToParts(now);
  const get = (type) => Number(parts.find((part) => part.type === type).value);

  const currentYear = get('year');
  if (currentYear < year) return BEFORE;
  if (currentYear > year) return AFTER;
  if (get('month') < 12) return BEFORE;
  return Math.min(get('day'), AFTER);
}

// Cases ouvertes : toutes les cases passées, plus celle du jour si elle a été ouverte.
export function getOpenedCount(currentDay, openedToday) {
  const past = Math.max(0, currentDay - FIRST_DAY);
  const hasToday = currentDay >= FIRST_DAY && currentDay <= LAST_DAY;
  return past + (hasToday && openedToday ? 1 : 0);
}

// Lit `?jour=8`. À n'appeler qu'en développement (import.meta.env.DEV).
export function getForcedDay(search) {
  const value = new URLSearchParams(search).get('jour');
  if (value === null || !/^\d{1,2}$/.test(value)) return null;
  return Math.min(Number(value), AFTER);
}

// 'past' | 'today' | 'locked'
export function getDayStatus(day, currentDay) {
  if (day < currentDay) return 'past';
  if (day === currentDay) return 'today';
  return 'locked';
}
