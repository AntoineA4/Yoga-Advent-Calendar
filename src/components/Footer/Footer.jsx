import './Footer.scss';

// Les liens non renseignés dans calendar.json ne sont pas affichés.
export default function Footer({ name, legalUrl, contactUrl }) {
  return (
    <footer className="footer">
      <span>
        © {new Date().getFullYear()} {name} Yoga
      </span>
      <span className="footer__links">
        {legalUrl && (
          <a className="footer__link" href={legalUrl}>
            Mentions légales
          </a>
        )}
        {contactUrl && (
          <a className="footer__link" href={contactUrl}>
            Contact
          </a>
        )}
      </span>
    </footer>
  );
}
