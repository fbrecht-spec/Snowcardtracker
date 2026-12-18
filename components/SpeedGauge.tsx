import React from 'react';
import { motion } from 'motion/react';

const MAX_KMH = 120;
const W = 64;
const H = 40;
const CX = 32;
const CY = 34;

// Skalenstriche alle 30° auf dem Halbkreis (links = 0 km/h, rechts = 120 km/h)
const TICKS = Array.from({ length: 7 }, (_, i) => {
  const a = Math.PI - (i * Math.PI) / 6;
  const at = (r: number) => ({ x: CX + r * Math.cos(a), y: CY - r * Math.sin(a) });
  return { from: at(20), to: at(24) };
});

/** Kleiner Tacho: Die Nadel schwingt beim Anzeigen mit leichtem Überschwingen auf den Wert (Skala 0–120 km/h). */
export const SpeedGauge: React.FC<{ value?: number }> = ({ value }) => {
  const fraction = value ? Math.min(value / MAX_KMH, 1) : 0;
  const angle = -90 + fraction * 180;

  return (
    <div className="relative shrink-0" style={{ width: W, height: H }} aria-hidden="true">
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 text-tertiary" fill="none">
        <path d={`M${CX - 26} ${CY} A26 26 0 0 1 ${CX + 26} ${CY}`} stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
        {TICKS.map((t, i) => (
          <line key={i} x1={t.from.x} y1={t.from.y} x2={t.to.x} y2={t.to.y} stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        ))}
      </svg>
      <motion.div
        className={`absolute rounded-full bg-danger ${value ? '' : 'opacity-40'}`}
        style={{ left: CX - 1.5, bottom: H - CY, width: 3, height: 22, originX: 0.5, originY: 1 }}
        initial={{ rotate: -90 }}
        animate={{ rotate: angle }}
        transition={{ type: 'spring', stiffness: 55, damping: 7, delay: 0.2 }}
      />
      <div className="absolute rounded-full bg-label" style={{ left: CX - 4.5, bottom: H - CY - 4.5, width: 9, height: 9 }} />
    </div>
  );
};
