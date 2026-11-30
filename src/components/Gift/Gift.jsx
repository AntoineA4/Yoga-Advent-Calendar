import './Gift.scss';

export const GIFT_VARIANTS = 5;

// Cadeau purement décoratif : c'est le bouton parent qui porte le label accessible.
// `variant` permet de forcer une couleur (la case du jour est toujours rouge/crème).
export default function Gift({ day, variant = day % GIFT_VARIANTS }) {
  return (
    <span className={`gift gift--${variant}`} aria-hidden="true">
      <span className="gift__shadow" />
      <span className="gift__body" />
      <span className="gift__ribbon" />
      {/* Couvercle et nœud groupés : ils s'envolent ensemble à l'ouverture. */}
      <span className="gift__top">
        <span className="gift__lid" />
        <span className="gift__lid-ribbon" />
        <svg className="gift__bow" viewBox="0 0 60 40">
          <path d="M30 30C20 10 3 12 7 24c3 9 15 9 23 6z" />
          <path d="M30 30C40 10 57 12 53 24c-3 9-15 9-23 6z" />
          <path d="M12 19c5-3 11-1 15 6M48 19c-5-3-11-1-15 6" fill="none" strokeOpacity=".5" />
          <circle cx="30" cy="30" r="5" />
        </svg>
      </span>
      <span className="gift__label">{day}</span>
    </span>
  );
}
