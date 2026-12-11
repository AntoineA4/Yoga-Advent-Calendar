import { useState } from 'react';
import Gift from '../Gift/Gift.jsx';
import Pose from '../Pose/Pose.jsx';
import { formatDate, getTitle } from '../../utils/format.js';
import { getYoutubeId } from '../../utils/youtube.js';
import './DayCell.scss';

// state : 'seen' | 'today' | 'missed' | 'locked' (voir getCellState)
export default function DayCell({ entry, state, onOpen }) {
  if (state === 'locked') return <LockedCell day={entry.day} />;
  return <UnlockedCell entry={entry} state={state} onOpen={onOpen} />;
}

function getLabel(state, entry) {
  const date = formatDate(entry.day);
  if (state === 'today') return `Ouvrir le cadeau du ${date}`;
  if (state === 'missed') return `Séance à rattraper : ouvrir le cadeau du ${date}`;
  return `Revoir la séance du ${date} : ${getTitle(entry)}`;
}

// Un seul <button> pour le cadeau et la case à revoir : il reste en place quand
// le contenu change, ce qui permet de lui rendre le focus à la fermeture de la fenêtre.
function UnlockedCell({ entry, state, onOpen }) {
  const { day } = entry;
  const isGift = state !== 'seen';

  return (
    <button
      type="button"
      className={`day-cell day-cell--${isGift ? 'gift' : 'past'}`}
      aria-label={getLabel(state, entry)}
      onClick={(event) => onOpen(day, isGift, event.currentTarget)}
    >
      {(state === 'today' || state === 'missed') && <GiftContent day={day} />}
      {state === 'seen' && <PastContent entry={entry} />}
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

// Cadeau du jour et jours passés jamais ouverts : même présentation.
function GiftContent({ day }) {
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
