import { useState } from 'react';
import Gift from '../Gift/Gift.jsx';
import Pose from '../Pose/Pose.jsx';
import { formatDate, getTitle } from '../../utils/format.js';
import { getYoutubeId } from '../../utils/youtube.js';
import './DayCell.scss';

export default function DayCell({ entry, status, opened, onOpen }) {
  if (status !== 'past' && status !== 'today') return <LockedCell day={entry.day} />;
  return (
    <UnlockedCell entry={entry} isGift={status === 'today' && !opened} onOpen={onOpen} />
  );
}

// Un seul <button> pour le cadeau du jour et la case à revoir : il reste en place quand
// le contenu change, ce qui permet de lui rendre le focus à la fermeture de la fenêtre.
function UnlockedCell({ entry, isGift, onOpen }) {
  const { day } = entry;

  return (
    <button
      type="button"
      className={`day-cell day-cell--${isGift ? 'gift' : 'past'}`}
      aria-label={
        isGift
          ? `Ouvrir le cadeau du ${formatDate(day)}`
          : `Revoir la séance du ${formatDate(day)} : ${getTitle(entry)}`
      }
      onClick={(event) => onOpen(day, isGift, event.currentTarget)}
    >
      {isGift ? <TodayContent day={day} /> : <PastContent entry={entry} />}
    </button>
  );
}

function PastContent({ entry }) {
  const { day, duration } = entry;
  const videoId = getYoutubeId(entry.video);
  const [brokenId, setBrokenId] = useState(null);
  const hasThumbnail = videoId && videoId !== brokenId;

  // Vidéo introuvable : YouTube renvoie une image grise de 120 px de large.
  function checkThumbnail({ currentTarget }) {
    if (currentTarget.naturalWidth <= 120) setBrokenId(videoId);
  }

  return (
    <>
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
    </>
  );
}

function TodayContent({ day }) {
  return (
    <>
      <span className="day-cell__halo" aria-hidden="true" />
      <span className="day-cell__hop">
        <Gift day={day} />
      </span>
      <span className="day-cell__open">Ouvrir !</span>
    </>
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
