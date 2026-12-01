import DayCell from '../DayCell/DayCell.jsx';
import { FIRST_DAY, LAST_DAY, getDayStatus } from '../../utils/dates.js';
import './CalendarGrid.scss';

const DAYS = Array.from({ length: LAST_DAY }, (_, index) => index + FIRST_DAY);

export default function CalendarGrid({ currentDay, todayOpened, findEntry, onOpen }) {
  return (
    <div className="calendar-grid">
      {DAYS.map((day) => (
        <DayCell
          key={day}
          entry={findEntry(day)}
          status={getDayStatus(day, currentDay)}
          opened={todayOpened && day === currentDay}
          onOpen={onOpen}
        />
      ))}
    </div>
  );
}
