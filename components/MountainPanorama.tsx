import React from 'react';
import { motion } from 'motion/react';

type Point = [number, number];

const W = 390;
const H = 168;
const SUMMIT_Y = 44;

// Anstieg vom linken Rand bis zum Gipfel (= Break-even), danach der Abstieg
const CLIMB: Point[] = [[0, 142], [52, 112], [88, 124], [160, 78], [196, 94], [286, SUMMIT_Y]];
const DESCENT: Point[] = [[328, 84], [352, 72], [W, 100]];

const line = (points: Point[]) => `M${points.map(p => p.join(' ')).join('L')}`;
// Links und rechts weit über den Rand hinaus, damit breite Bildschirme gefüllt sind
const RIDGE = `${line([[-900, 130], [-420, 96], [-140, 150], ...CLIMB, ...DESCENT, [560, 60], [900, 130]])}V${H}H-900Z`;
const SNOW = `M-900 150L-160 158L70 146L170 158L300 140L${W} 150L900 146V${H + 20}H-900Z`;

/** Punkt auf dem Anstieg, gemessen an der Weglänge (0 = Start, 1 = Gipfel). */
const pointAt = (progress: number): Point => {
  const lengths = CLIMB.slice(1).map(([x, y], i) => Math.hypot(x - CLIMB[i][0], y - CLIMB[i][1]));
  let rest = lengths.reduce((a, b) => a + b, 0) * progress;
  for (let i = 0; i < lengths.length; i++) {
    if (rest <= lengths[i]) {
      const t = rest / lengths[i];
      const [[x0, y0], [x1, y1]] = [CLIMB[i], CLIMB[i + 1]];
      return [x0 + (x1 - x0) * t, y0 + (y1 - y0) * t];
    }
    rest -= lengths[i];
  }
  return CLIMB[CLIMB.length - 1];
};

/** Bergpanorama der Übersicht: Der Weg zum Gipfel zeigt, wie weit die Snowcard abbezahlt ist. */
export const MountainProgress: React.FC<{ progress: number }> = ({ progress }) => {
  const percent = Math.round(progress * 100);
  const climbed = Math.min(progress, 1);
  const [x, y] = pointAt(climbed);
  const nearStart = x < 60;
  const ease = [0.16, 1, 0.3, 1] as const;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="block w-full max-w-lg mx-auto overflow-visible" role="img" aria-label={`${percent} % bis zum Break-even`}>
      <path d={RIDGE} className="fill-ridge" />
      <path d={line(CLIMB)} fill="none" className="stroke-hero-label/30" strokeWidth={2} strokeDasharray="2 6" strokeLinecap="round" />
      <path d={`M286 ${SUMMIT_Y}V20`} className="stroke-hero-label" strokeWidth={2} strokeLinecap="round" />
      <path d="M287 20L304 26L287 32Z" className={progress >= 1 ? 'fill-trail' : 'fill-hero-label/50'} />
      <motion.path
        d={line(CLIMB)}
        fill="none"
        className="stroke-trail"
        strokeWidth={4}
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: climbed }}
        transition={{ duration: 1.1, ease }}
        style={{ opacity: climbed > 0 ? 1 : 0 }}
      />
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5, duration: 0.4 }}>
        <circle cx={Math.max(x, 8)} cy={y} r={7} className="fill-trail stroke-white" strokeWidth={3} />
        <text x={nearStart ? 16 : x - 10} y={y - (nearStart ? 34 : 14)} textAnchor={nearStart ? 'start' : 'end'} className="fill-hero-label text-[20px] font-bold tabular-nums">
          {percent} %
        </text>
      </motion.g>
      <path d={SNOW} className="fill-bg" />
    </svg>
  );
};

/** Flache Bergkette als Abschluss des Seitenkopfs. */
export const MountainRidge: React.FC = () => (
  <svg viewBox="0 0 390 56" className="block w-full max-w-lg mx-auto overflow-visible" aria-hidden="true">
    <path d="M-900 40L-300 22L-60 44L60 34L110 40L196 18L232 28L306 4L344 24L390 14L560 34L900 20V56H-900Z" className="fill-ridge" />
    <path d="M-900 44L-160 50L90 42L210 50L320 38L390 44L900 40V76H-900Z" className="fill-bg" />
  </svg>
);
