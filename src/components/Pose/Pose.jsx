import './Pose.scss';

// Illustrations affichées à la place de la miniature quand il n'y a pas de vidéo.
const POSES = [
  { headY: 24, path: 'M50 30v30M50 38L41 16M50 38l9-22M50 60v26M50 60l-12 8 12 4M20 88h60' },
  { headY: 26, path: 'M50 32v26M24 42h52M50 58L30 86M50 58l20 14v14M20 88h60' },
  {
    headY: 32,
    path: 'M50 38v26M50 46L36 62M50 46l14 16M28 72c8-6 36-6 44 0M30 76c10 5 30 5 40 0M20 82h60',
  },
];

export default function Pose({ day }) {
  const { headY, path } = POSES[day % POSES.length];
  return (
    <svg className={`pose pose--${day % 4}`} viewBox="0 0 100 100" aria-hidden="true">
      <circle cx="50" cy={headY} r="6" />
      <path d={path} />
    </svg>
  );
}
