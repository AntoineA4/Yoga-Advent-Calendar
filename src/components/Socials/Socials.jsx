import './Socials.scss';

// Icônes dessinées au trait (pas de logos officiels).
const ICONS = {
  Instagram: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
    </>
  ),
  YouTube: (
    <>
      <rect x="2.5" y="5" width="19" height="14" rx="4" />
      <path d="M10 9.5l5 2.5-5 2.5z" />
    </>
  ),
  Facebook: <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z" />,
};

export default function Socials({ links = [] }) {
  // Une pilule sans url reste affichée, mais n'est pas cliquable.
  const visible = links.filter(({ name }) => ICONS[name]);

  return (
    <section className="socials">
      <div className="socials__inner">
        <h2 className="socials__title">On continue ensemble ?</h2>
        <p className="socials__text">
          Retrouvez toutes les infos à ne pas manquer sur mes réseaux.
        </p>
        <div className="socials__links">
          {visible.map(({ name, url }) => (
            <a
              className="socials__link"
              key={name}
              href={url?.trim() || undefined}
              target="_blank"
              rel="noopener noreferrer"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                {ICONS[name]}
              </svg>
              {name}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
