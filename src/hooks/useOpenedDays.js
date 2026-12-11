import { useState } from 'react';

// Mémorise dans le navigateur toutes les cases ouvertes par le visiteur,
// pour distinguer les séances vues de celles à rattraper.
// Le stockage peut être bloqué (navigation privée) : le site doit fonctionner sans.
export function useOpenedDays(year) {
  const key = `avent-${year}-cases-ouvertes`;
  // Ancienne version : seule la dernière case du jour ouverte était mémorisée.
  const legacyKey = `avent-${year}-derniere-case-ouverte`;

  const [days, setDays] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(key) ?? '[]');
      const legacy = Number(localStorage.getItem(legacyKey));
      return new Set([...(Array.isArray(saved) ? saved : []), ...(legacy ? [legacy] : [])]);
    } catch {
      return new Set();
    }
  });

  function markOpened(day) {
    if (days.has(day)) return;
    const next = new Set(days).add(day);
    setDays(next);
    try {
      localStorage.setItem(key, JSON.stringify([...next]));
    } catch {
      // Sans stockage, les cases restent ouvertes jusqu'au rechargement de la page.
    }
  }

  return [days, markOpened];
}
