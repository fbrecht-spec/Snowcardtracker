import React from 'react';
import { Card } from './ui/Feedback';
import { SkiDay } from '../types';
import { SPORT_OPTIONS, sportText } from '../lib/dayMeta';
import { computeSeasonTotals } from '../lib/stats';
import { formatDecimal } from '../lib/format';

/** Kilometer der Saison und Aufteilung auf Ski und Snowboard. */
export const SeasonTotalsCard: React.FC<{ days: SkiDay[] }> = ({ days }) => {
  const totals = computeSeasonTotals(days);
  const figures = [
    { label: 'Kilometer gesamt', km: totals.km },
    { label: 'Ø pro Tag', km: totals.avgKm },
  ];

  return (
    <Card title="Deine Saison">
      <div className="grid grid-cols-2 gap-2">
        {figures.map(f => (
          <div key={f.label}>
            <div className="text-[13px] text-secondary">{f.label}</div>
            <div className="mt-0.5 flex items-baseline gap-1">
              <span className="text-[28px] leading-tight font-bold tabular-nums">{f.km ? formatDecimal(f.km) : '–'}</span>
              {f.km > 0 && <span className="text-[13px] text-secondary">km</span>}
            </div>
          </div>
        ))}
      </div>
      <div className="mt-4 flex gap-[3px] h-2.5 rounded-full overflow-hidden" aria-hidden="true">
        {totals.ski > 0 && <div className="bg-accent" style={{ flex: totals.ski }} />}
        {totals.snowboard > 0 && <div className="bg-sun" style={{ flex: totals.snowboard }} />}
      </div>
      <div className="mt-2 flex justify-between text-[13px]">
        {SPORT_OPTIONS.map(o => (
          <span key={o.value} className="flex items-center gap-1.5">
            <span className={`w-2.5 h-2.5 rounded-full ${o.value === 'ski' ? 'bg-accent' : 'bg-sun'}`} />
            {sportText(o.value)} <span className="text-secondary tabular-nums">{totals[o.value]} {totals[o.value] === 1 ? 'Tag' : 'Tage'}</span>
          </span>
        ))}
      </div>
    </Card>
  );
};
