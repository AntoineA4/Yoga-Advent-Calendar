// « 1er décembre », « 2 décembre »…
export function formatDate(day) {
  return `${day === 1 ? '1er' : day} décembre`;
}

export function getTitle({ day, title }) {
  return title?.trim() || `Séance du jour ${day}`;
}
