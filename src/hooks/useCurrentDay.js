import { useEffect, useState } from 'react';
import { getCurrentDay, getForcedDay } from '../utils/dates.js';

function readDay(year, timeZone) {
  const forcedDay = import.meta.env.DEV ? getForcedDay(window.location.search) : null;
  return forcedDay ?? getCurrentDay({ year, timeZone });
}

// Recalcule le jour quand le visiteur revient sur l'onglet (page restée ouverte la nuit).
export function useCurrentDay(year, timeZone) {
  const [day, setDay] = useState(() => readDay(year, timeZone));

  useEffect(() => {
    const refresh = () => setDay(readDay(year, timeZone));
    document.addEventListener('visibilitychange', refresh);
    return () => document.removeEventListener('visibilitychange', refresh);
  }, [year, timeZone]);

  return day;
}
