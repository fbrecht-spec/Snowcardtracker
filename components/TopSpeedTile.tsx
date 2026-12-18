import React from 'react';
import { ChevronRight } from 'lucide-react';
import { SpeedGauge } from './SpeedGauge';
import { AnimatedNumber } from './ui/Controls';
import { SkiDay } from '../types';
import { formatDayLong, formatDecimal } from '../lib/format';
import { haptic } from '../lib/feedback';

const speedFormat = (n: number) => formatDecimal(Math.round(n * 10) / 10);

interface TopSpeedTileProps {
  day?: SkiDay; // Skitag mit dem Höchsttempo der Saison
  resortNameOf: (day: SkiDay) => string;
  onOpenDay: (day: SkiDay) => void;
}

/** Höchsttempo der Saison mit Tacho-Animation. Antippen öffnet den Skitag. */
export const TopSpeedTile: React.FC<TopSpeedTileProps> = ({ day, resortNameOf, onOpenDay }) => {
  const speed = day?.topSpeed;
  const body = (
    <>
      <SpeedGauge value={speed} />
      <div className="flex-1 min-w-0">
        <div className="text-[13px] font-semibold text-accent">Höchsttempo</div>
        {speed ? (
          <div className="flex items-baseline gap-1">
            <AnimatedNumber value={speed} format={speedFormat} className="text-[28px] font-bold leading-tight" />
            <span className="text-[15px] text-secondary">km/h</span>
          </div>
        ) : (
          <div className="text-[17px] text-secondary leading-tight mt-0.5">Noch nichts eingetragen</div>
        )}
        {day && speed && <div className="text-[12px] text-secondary truncate">{formatDayLong(day.date)} · {resortNameOf(day)}</div>}
      </div>
      {day && speed && <ChevronRight size={16} className="text-tertiary shrink-0" />}
    </>
  );
  const base = 'w-full bg-card rounded-[20px] p-4 flex items-center gap-4 text-left';
  return day && speed ? (
    <button
      onClick={() => {
        haptic();
        onOpenDay(day);
      }}
      className={`${base} pressable`}
      aria-label={`Höchsttempo der Saison: ${speedFormat(speed)} km/h am ${formatDayLong(day.date)} in ${resortNameOf(day)}. Skitag anzeigen`}
    >
      {body}
    </button>
  ) : (
    <section className={base}>{body}</section>
  );
};
