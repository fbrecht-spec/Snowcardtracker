import React from 'react';
import { Gauge, LucideIcon, Route } from 'lucide-react';
import { Card } from './ui/Feedback';
import { SkiDay } from '../types';
import { computeSeasonBests } from '../lib/stats';
import { formatDayLong, formatDecimal } from '../lib/format';
import { haptic } from '../lib/feedback';

interface SeasonBestsCardProps {
  days: SkiDay[];
  resortNameOf: (day: SkiDay) => string;
  onOpenDay: (day: SkiDay) => void;
}

interface TileProps {
  icon: LucideIcon;
  label: string;
  value?: string;
  unit: string;
  day?: SkiDay;
  resortNameOf: (day: SkiDay) => string;
  onOpenDay: (day: SkiDay) => void;
}

const Tile: React.FC<TileProps> = ({ icon: Icon, label, value, unit, day, resortNameOf, onOpenDay }) => {
  const body = (
    <>
      <div className="flex items-center gap-1.5 text-[12px] text-secondary">
        <Icon size={14} /> {label}
      </div>
      <div className="mt-1.5 flex items-baseline gap-1">
        <span className="text-[28px] leading-none font-bold tabular-nums">{value ?? '–'}</span>
        {value && <span className="text-[13px] text-secondary">{unit}</span>}
      </div>
      <div className="mt-1.5 text-[12px] leading-snug text-secondary truncate">
        {day ? `${formatDayLong(day.date)} · ${resortNameOf(day)}` : 'Noch nichts eingetragen'}
      </div>
    </>
  );
  const base = 'rounded-[12px] px-3 py-3 text-left bg-fill/[0.08] dark:bg-fill/[0.2] min-w-0';
  return day ? (
    <button
      onClick={() => {
        haptic();
        onOpenDay(day);
      }}
      className={`${base} pressable`}
      aria-label={`${label}: ${value} ${unit} am ${formatDayLong(day.date)} in ${resortNameOf(day)}. Skitag anzeigen`}
    >
      {body}
    </button>
  ) : (
    <div className={`${base} opacity-50`}>{body}</div>
  );
};

/** Höchste Geschwindigkeit und längster Skitag (km) der Saison. Antippen öffnet den Skitag. */
export const SeasonBestsCard: React.FC<SeasonBestsCardProps> = ({ days, resortNameOf, onOpenDay }) => {
  const bests = computeSeasonBests(days);
  const hasAny = bests.topSpeed || bests.km;

  return (
    <Card title="Bestwerte der Saison" trailing={hasAny && <span className="text-[13px] text-secondary">Antippen für den Skitag</span>}>
      <div className="grid grid-cols-2 gap-2">
        <Tile
          icon={Gauge}
          label="Höchstgeschwindigkeit"
          value={bests.topSpeed ? formatDecimal(bests.topSpeed.topSpeed!) : undefined}
          unit="km/h"
          day={bests.topSpeed}
          resortNameOf={resortNameOf}
          onOpenDay={onOpenDay}
        />
        <Tile
          icon={Route}
          label="Meiste Kilometer"
          value={bests.km ? formatDecimal(bests.km.km!) : undefined}
          unit="km"
          day={bests.km}
          resortNameOf={resortNameOf}
          onOpenDay={onOpenDay}
        />
      </div>
      {!hasAny && <p className="text-[13px] text-secondary mt-3">Trag beim Skitag Höchstgeschwindigkeit und gefahrene Kilometer ein – hier siehst du dann deine Bestwerte.</p>}
    </Card>
  );
};
