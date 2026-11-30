import { useState } from 'react';
import './Confetti.scss';

const COUNT = 70;
const COLORS = ['#A8322D', '#F5EFE3', '#5F6B33', '#E3D3B3', '#C9493F', '#E2B858', '#C2CBA6'];

function createPiece(index) {
  const angle = Math.random() * Math.PI * 2;
  const distance = 160 + Math.random() * 360;
  const width = 7 + Math.random() * 9;
  return {
    width,
    height: Math.random() < 0.35 ? width : width * 0.5,
    borderRadius: Math.random() < 0.35 ? '50%' : 2,
    background: COLORS[index % COLORS.length],
    animationDelay: `${Math.random() * 120}ms`,
    '--dx': `${Math.cos(angle) * distance}px`,
    '--dy': `${Math.sin(angle) * distance * 0.8 + 140}px`,
    '--r': `${360 + Math.random() * 720}deg`,
  };
}

export default function Confetti() {
  // Tirage unique : un nouveau rendu ne relance pas les confettis.
  const [pieces] = useState(() => Array.from({ length: COUNT }, (_, i) => createPiece(i)));

  return (
    <div className="confetti" aria-hidden="true">
      {pieces.map((style, index) => (
        <span className="confetti__piece" key={index} style={style} />
      ))}
    </div>
  );
}
