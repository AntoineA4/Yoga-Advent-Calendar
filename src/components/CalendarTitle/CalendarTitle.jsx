import { LAST_DAY, getProgress } from '../../utils/dates.js';
import './CalendarTitle.scss';

export default function CalendarTitle({ currentDay, openedDays }) {
  const { opened, missed } = getProgress(currentDay, openedDays);
  const plural = opened > 1 ? 's' : '';

  return (
    <div className="calendar-title">
      <h1 className="calendar-title__heading">
        <span className="calendar-title__part">Calendrier</span>{' '}
        <span className="calendar-title__part">de l'Avent</span>{' '}
        <span className="calendar-title__yoga">
          Yoga <span className="calendar-title__pill">1 → 24 déc.</span>
        </span>
      </h1>

      <div className="calendar-title__infos">
        <p className="calendar-title__count">
          {opened} case{plural} ouverte{plural} sur {LAST_DAY}
          {missed > 0 && (
            <span className="calendar-title__missed">
              {' · '}
              {missed} à rattraper
            </span>
          )}
        </p>
        <ul className="calendar-title__legend">
          <li className="calendar-title__item">
            <span className="calendar-title__swatch calendar-title__swatch--today" />À
            ouvrir
          </li>
          <li className="calendar-title__item">
            <span className="calendar-title__swatch calendar-title__swatch--past" />À revoir
          </li>
          <li className="calendar-title__item">
            <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
              <rect y="5" width="16" height="11" rx="3" fill="#5F6B33" />
              <rect x="6.5" y="5" width="3" height="11" fill="#F5EFE3" />
              <path
                d="M8 5C6 1 3 2 4 4.5M8 5c2-4 5-3 4-.5"
                stroke="#5F6B33"
                strokeWidth="1.6"
                fill="none"
              />
            </svg>
            Bientôt
          </li>
        </ul>
      </div>
    </div>
  );
}
