import { useState } from 'react';

// Mémorise dans le navigateur la dernière case du jour ouverte.
// Le stockage peut être bloqué (navigation privée) : le site doit fonctionner sans.
export function useOpenedToday(year, currentDay) {
  const key = `avent-${year}-derniere-case-ouverte`;

  const [lastOpened, setLastOpened] = useState(() => {
    try {
      return Number(localStorage.getItem(key));
    } catch {
      return 0;
    }
  });

  function markOpened(day) {
    setLastOpened(day);
    try {
      localStorage.setItem(key, String(day));
    } catch {
      // Sans stockage, le compteur reste juste jusqu'au rechargement de la page.
    }
  }

  return [lastOpened === currentDay, markOpened];
}
