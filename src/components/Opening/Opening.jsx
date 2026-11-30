import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import Gift from '../Gift/Gift.jsx';
import Confetti from '../Confetti/Confetti.jsx';
import { TODAY_VARIANT } from '../DayCell/DayCell.jsx';
import { getTitle } from '../../utils/format.js';
import { getYoutubeId } from '../../utils/youtube.js';
import './Opening.scss';

const BURST_AT = 1600;
const VIDEO_AT = 2050;

const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Phases : grow → burst → video. Sans animation, on commence directement à video.
export default function Opening({ entry, animated, openerRef, onClose }) {
  const [withAnimation] = useState(() => animated && !prefersReducedMotion());
  const [phase, setPhase] = useState(withAnimation ? 'grow' : 'video');
  const dialogRef = useRef(null);
  const closeRef = useRef(null);

  // <dialog> natif : focus piégé, Échap et reste de la page inerte, sans librairie.
  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    const opener = openerRef.current;
    dialog.showModal();
    return () => {
      dialog.close();
      opener?.focus();
    };
  }, [openerRef]);

  useEffect(() => {
    if (!withAnimation) return undefined;
    const timers = [
      setTimeout(() => setPhase('burst'), BURST_AT),
      setTimeout(() => setPhase('video'), VIDEO_AT),
    ];
    return () => timers.forEach(clearTimeout);
  }, [withAnimation]);

  useEffect(() => {
    if (phase === 'video') closeRef.current.focus();
  }, [phase]);

  // Fond cliquable seulement une fois la vidéo affichée :
  // un double-clic sur le cadeau ne doit pas refermer la fenêtre.
  function handleBackdropClick(event) {
    if (phase === 'video' && event.target === event.currentTarget) onClose();
  }

  return (
    <dialog
      ref={dialogRef}
      className="opening"
      aria-label={getTitle(entry)}
      onClick={handleBackdropClick}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
    >
      {phase !== 'video' && (
        <div className="opening__stage">
          <div className={`opening__gift opening__gift--${phase}`}>
            <Gift day={entry.day} variant={TODAY_VARIANT} />
          </div>
        </div>
      )}
      {withAnimation && phase !== 'grow' && <Confetti />}
      {phase === 'video' && (
        <VideoCard entry={entry} closeRef={closeRef} onClose={onClose} />
      )}
    </dialog>
  );
}

function VideoCard({ entry, closeRef, onClose }) {
  const title = getTitle(entry);
  const videoId = getYoutubeId(entry.video);

  return (
    <div className="opening__card">
      <div className="opening__head">
        <div>
          <p className="opening__day">Jour {entry.day} · décembre</p>
          <h2 className="opening__title">{title}</h2>
        </div>
        <button
          ref={closeRef}
          type="button"
          className="opening__close"
          aria-label="Fermer"
          onClick={onClose}
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
      </div>
      <div className="opening__video">
        {videoId ? (
          <iframe
            className="opening__iframe"
            src={`https://www.youtube-nocookie.com/embed/${videoId}`}
            title={title}
            allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        ) : (
          <p className="opening__soon">La vidéo arrive très vite</p>
        )}
      </div>
    </div>
  );
}
