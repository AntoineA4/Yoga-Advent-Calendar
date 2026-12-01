import { Analytics } from '@vercel/analytics/react';
import { useCallback, useRef, useState } from 'react';
import calendar from './data/calendar.json';
import { useCurrentDay } from './hooks/useCurrentDay.js';
import { useOpenedToday } from './hooks/useOpenedToday.js';
import Header from './components/Header/Header.jsx';
import CalendarTitle from './components/CalendarTitle/CalendarTitle.jsx';
import CalendarGrid from './components/CalendarGrid/CalendarGrid.jsx';
import Opening from './components/Opening/Opening.jsx';
import Socials from './components/Socials/Socials.jsx';
import Footer from './components/Footer/Footer.jsx';
import './App.scss';

const findEntry = (day) => calendar.days.find((entry) => entry.day === day) ?? { day };

export default function App() {
  const currentDay = useCurrentDay(calendar.year, calendar.timezone);
  const [openedToday, markOpened] = useOpenedToday(calendar.year, currentDay);
  const [opened, setOpened] = useState(null);
  const openerRef = useRef(null);

  // Le cadeau ne devient une miniature qu'à la fermeture, pas sous l'animation d'ouverture.
  const showTodayOpened = openedToday && !opened?.animated;

  function open(day, animated, button) {
    openerRef.current = button;
    setOpened({ day, animated });
    if (day === currentDay) markOpened(day);
  }

  const close = useCallback(() => setOpened(null), []);

  return (
    <div className="app">
      <Header name={calendar.teacherName} />
      <main className="app__main">
        <CalendarTitle currentDay={currentDay} openedToday={openedToday} />
        <CalendarGrid
          currentDay={currentDay}
          todayOpened={showTodayOpened}
          findEntry={findEntry}
          onOpen={open}
        />
      </main>
      <Socials links={calendar.socials} />
      <Footer
        name={calendar.teacherName}
        legalUrl={calendar.legalUrl}
        contactUrl={calendar.contactUrl}
      />
      {opened && (
        <Opening
          key={opened.day}
          entry={findEntry(opened.day)}
          animated={opened.animated}
          openerRef={openerRef}
          onClose={close}
        />
      )}
      <Analytics />
    </div>
  );
}
