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

// Progression du visiteur : cases réellement ouvertes, et jours passés jamais ouverts.
export function getProgress(currentDay, openedDays) {
  let opened = 0;
  let missed = 0;
  for (let day = FIRST_DAY; day <= Math.min(currentDay, LAST_DAY); day++) {
    if (openedDays.has(day)) opened++;
    else if (day < currentDay) missed++;
  }
  return { opened, missed };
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

// Affichage d'une case selon la date ET ce que le visiteur a déjà ouvert :
// 'seen' (miniature) | 'today' | 'missed' (cadeau à rattraper) | 'locked'
export function getCellState(day, currentDay, isOpened) {
  const status = getDayStatus(day, currentDay);
  if (status === 'locked') return 'locked';
  if (isOpened) return 'seen';
  return status === 'today' ? 'today' : 'missed';
}
