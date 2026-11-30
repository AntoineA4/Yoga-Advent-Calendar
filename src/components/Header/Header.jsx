import './Header.scss';

const SIZES = '(max-width: 760px) 100vw, 64vw';

export default function Header({ name }) {
  return (
    <header className="header">
      <picture>
        <source
          type="image/webp"
          srcSet="/images/marine-800.webp 800w, /images/marine-1600.webp 1600w"
          sizes={SIZES}
        />
        <img
          className="header__photo"
          src="/images/marine-1600.jpg"
          srcSet="/images/marine-800.jpg 800w, /images/marine-1600.jpg 1600w"
          sizes={SIZES}
          width="1600"
          height="900"
          alt={`${name} en posture d'étirement latéral sur son tapis de yoga`}
          fetchPriority="high"
        />
      </picture>
      <div className="header__fade" aria-hidden="true" />
      <div className="header__text">
        <p className="header__hello">
          <span className="header__line">Yoga</span>{' '}
          <span className="header__line header__line--name">Avec {name}&nbsp;!</span>
        </p>
        <p className="header__intro">
          Une case par jour pendant 24 jours,
          pour pratiquer le yoga, respirer, méditer et
          prendre un moment pour soi pendant les fêtes.
        </p>
      </div>
    </header>
  );
}
