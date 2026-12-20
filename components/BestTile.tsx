import React from 'react';
import { ChevronRight } from 'lucide-react';
import { AnimatedNumber } from './ui/Controls';
import { SkiDay } from '../types';
import { formatDayLong, formatDecimal } from '../lib/format';
import { haptic } from '../lib/feedback';

const oneDecimal = (n: number) => formatDecimal(Math.round(n * 10) / 10);

interface BestTileProps {
  label: string;
  unit: string;
  value?: number;
  day?: SkiDay; // Skitag, an dem der Bestwert erreicht wurde
  visual: React.ReactNode;
  resortNameOf: (day: SkiDay) => string;
  onOpenDay: (day: SkiDay) => void;
}

/** Bestwert der Saison mit kleiner Animation links. Antippen öffnet den Skitag. */
export const BestTile: React.FC<BestTileProps> = ({ label, unit, value, day, visual, resortNameOf, onOpenDay }) => {
  const body = (
    <>
      {visual}
      <div className="flex-1 min-w-0">
        <div className="text-[13px] font-semibold text-accent">{label}</div>
        {value ? (
          <div className="flex items-baseline gap-1">
            <AnimatedNumber value={value} format={oneDecimal} className="text-[28px] font-bold leading-tight" />
            <span className="text-[15px] text-secondary">{unit}</span>
          </div>
        ) : (
          <div className="text-[17px] text-secondary leading-tight mt-0.5">Noch nichts eingetragen</div>
        )}
        {day && value && <div className="text-[12px] text-secondary truncate">{formatDayLong(day.date)} · {resortNameOf(day)}</div>}
      </div>
      {day && value && <ChevronRight size={16} className="text-tertiary shrink-0" />}
    </>
  );
  const base = 'w-full bg-card rounded-[20px] p-4 flex items-center gap-4 text-left';
  return day && value ? (
    <button
      onClick={() => {
        haptic();
        onOpenDay(day);
      }}
      className={`${base} pressable`}
      aria-label={`${label} der Saison: ${oneDecimal(value)} ${unit} am ${formatDayLong(day.date)} in ${resortNameOf(day)}. Skitag anzeigen`}
    >
      {body}
    </button>
  ) : (
    <section className={base}>{body}</section>
  );
};
