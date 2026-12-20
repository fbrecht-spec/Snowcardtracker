import React from 'react';
import { motion } from 'motion/react';

const TRACK = 'M8 5C30 3 34 13 22 17S22 27 38 25S52 31 56 35';

/** Kleine Piste als Gegenstück zum Tacho: Die Spur zieht sich beim Anzeigen den Hang hinunter. */
export const SlopeTrack: React.FC<{ active: boolean }> = ({ active }) => (
  <svg width={64} height={40} viewBox="0 0 64 40" className="shrink-0 text-tertiary" fill="none" strokeLinecap="round" aria-hidden="true">
    <path d={TRACK} stroke="currentColor" strokeWidth={3} opacity={active ? 0.35 : 1} />
    {active && (
      <motion.path
        d={TRACK}
        className="stroke-danger"
        strokeWidth={3}
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
      />
    )}
    <circle cx={8} cy={5} r={4} className="fill-label" />
  </svg>
);
