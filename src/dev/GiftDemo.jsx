import Gift, { GIFT_VARIANTS } from '../components/Gift/Gift.jsx';
import './GiftDemo.scss';

// Page de test (développement uniquement) : /?test=cadeaux
const SIZES = [
  { name: 'Ordinateur (174 px)', size: 174 },
  { name: 'Mobile (82 px)', size: 82 },
  { name: 'Ouverture (440 px)', size: 440 },
];
const DAYS = Array.from({ length: GIFT_VARIANTS }, (_, index) => index + 20);

export default function GiftDemo() {
  return (
    <main className="gift-demo">
      <h1 className="gift-demo__title">Les 5 variantes de cadeaux</h1>
      {SIZES.map(({ name, size }) => (
        <section key={size}>
          <h2>{name}</h2>
          <div className="gift-demo__row">
            {DAYS.map((day) => (
              <figure className="gift-demo__item" key={day}>
                <div className="gift-demo__box" style={{ width: size }}>
                  <Gift day={day} />
                </div>
                <figcaption>variante {day % GIFT_VARIANTS}</figcaption>
              </figure>
            ))}
          </div>
        </section>
      ))}
    </main>
  );
}
