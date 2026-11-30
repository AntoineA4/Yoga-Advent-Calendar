import { useState } from 'react';
import Gift from '../Gift/Gift.jsx';
import Pose from '../Pose/Pose.jsx';
import { formatDate, getTitle } from '../../utils/format.js';
import { getYoutubeId } from '../../utils/youtube.js';
import './DayCell.scss';

// Variante rouge / crème, toujours utilisée pour la case du jour.
export const TODAY_VARIANT = 1;

export default function DayCell({ entry, status, onOpen }) {
  if (status === 'past') return <PastCell entry={entry} onOpen={onOpen} />;
  if (status === 'today') return <TodayCell day={entry.day} onOpen={onOpen} />;
  return <LockedCell day={entry.day} />;
}

function PastCell({ entry, onOpen }) {
  const { day, duration } = entry;
  const videoId = getYoutubeId(entry.video);
  const [brokenId, setBrokenId] = useState(null);
  const hasThumbnail = videoId && videoId !== brokenId;

  // Vidéo introuvable : YouTube renvoie une image grise de 120 px de large.
  function checkThumbnail({ currentTarget }) {
    if (currentTarget.naturalWidth <= 120) setBrokenId(videoId);
  }

  return (
    <button
      type="button"
      className="day-cell day-cell--past"
      aria-label={`Revoir la séance du ${formatDate(day)} : ${getTitle(entry)}`}
      onClick={(event) => onOpen(day, false, event.currentTarget)}
    >
      {hasThumbnail ? (
        <img
          className="day-cell__thumbnail"
          src={`https://img.youtube.com/vi/${videoId}/hqdefault.jpg`}
          alt=""
          width="480"
          height="360"
          loading="lazy"
          onLoad={checkThumbnail}
          onError={() => setBrokenId(videoId)}
        />
      ) : (
        <Pose day={day} />
      )}
      <span className="day-cell__number">{day}</span>
      <span className="day-cell__bar">
        {duration && <span className="day-cell__duration">{duration}</span>}
        <span className="day-cell__play">
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M7 4l14 8-14 8z" />
          </svg>
        </span>
      </span>
    </button>
  );
}

function TodayCell({ day, onOpen }) {
  return (
    <button
      type="button"
      className="day-cell day-cell--gift"
      aria-label={`Ouvrir le cadeau du ${formatDate(day)}`}
      onClick={(event) => onOpen(day, true, event.currentTarget)}
    >
      <span className="day-cell__halo" aria-hidden="true" />
      <span className="day-cell__hop">
        <Gift day={day} variant={TODAY_VARIANT} />
      </span>
      <span className="day-cell__open">Ouvrir !</span>
    </button>
  );
}

function LockedCell({ day }) {
  const [refused, setRefused] = useState(false);

  return (
    <button
      type="button"
      className={`day-cell day-cell--gift${refused ? ' day-cell--refused' : ''}`}
      aria-disabled="true"
      aria-label={`Cadeau fermé, s'ouvre le ${formatDate(day)}`}
      onClick={() => setRefused(true)}
      onAnimationEnd={(event) => {
        if (event.target === event.currentTarget) setRefused(false);
      }}
    >
      <span
        className="day-cell__wiggle"
        style={{ animationDelay: `${((day * 0.73) % 6).toFixed(2)}s` }}
      >
        <Gift day={day} />
      </span>
    </button>
  );
}
