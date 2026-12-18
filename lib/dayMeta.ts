import { SkiDay, SnowQuality, Sport, Weather } from '../types';
import { formatDecimal } from './format';

export const SPORT_OPTIONS: { value: Sport; label: string; emoji: string }[] = [
  { value: 'ski', label: 'Ski', emoji: '🎿' },
  { value: 'snowboard', label: 'Snowboard', emoji: '🏂' },
];

export const SNOW_OPTIONS: { value: SnowQuality; label: string; emoji: string }[] = [
  { value: 'pulver', label: 'Pulver', emoji: '❄️' },
  { value: 'normal', label: 'Normal', emoji: '⛷️' },
  { value: 'eis', label: 'Eis', emoji: '🧊' },
];

export const WEATHER_OPTIONS: { value: Weather; label: string; emoji: string }[] = [
  { value: 'sonne', label: 'Sonne', emoji: '☀️' },
  { value: 'wolkig', label: 'Wolkig', emoji: '⛅' },
  { value: 'bedeckt', label: 'Bedeckt', emoji: '☁️' },
  { value: 'schnee', label: 'Schneefall', emoji: '🌨️' },
  { value: 'nebel', label: 'Nebel', emoji: '🌫️' },
];

/** „🎿 Ski“ bzw. „🏂 Snowboard“ */
export const sportText = (v: Sport) => {
  const o = SPORT_OPTIONS.find(s => s.value === v)!;
  return `${o.emoji} ${o.label}`;
};
export const snowLabel = (v?: SnowQuality) => SNOW_OPTIONS.find(o => o.value === v);
export const weatherLabel = (v?: Weather) => WEATHER_OPTIONS.find(o => o.value === v);

/** Kurzzeile für Listen: „☀️ · ❄️ Pulver · 42,5 km · 78 km/h · mit Anna, Ben“ */
export const dayDetailsLine = (day: SkiDay) =>
  [
    weatherLabel(day.weather)?.emoji,
    snowLabel(day.snow) && `${snowLabel(day.snow)!.emoji} ${snowLabel(day.snow)!.label}`,
    day.km && `${formatDecimal(day.km)} km`,
    day.topSpeed && `${formatDecimal(day.topSpeed)} km/h`,
    day.companions?.length && `mit ${day.companions.join(', ')}`,
  ]
    .filter(Boolean)
    .join(' · ');

/** Angaben, die ein vollständig erfasster Skitag hat. Begleiter und Notiz sind bewusst optional. */
const EXPECTED_DETAILS: { key: 'snow' | 'weather' | 'km' | 'topSpeed'; label: string }[] = [
  { key: 'snow', label: 'Schnee' },
  { key: 'weather', label: 'Wetter' },
  { key: 'km', label: 'Kilometer' },
  { key: 'topSpeed', label: 'Höchsttempo' },
];

/** Namen der Angaben, die bei einem Skitag noch fehlen (leer = vollständig). */
export const missingDetails = (day: Pick<SkiDay, 'snow' | 'weather' | 'km' | 'topSpeed'>) =>
  EXPECTED_DETAILS.filter(f => !day[f.key]).map(f => f.label);

/** Häufigkeit der Begleiter, häufigste zuerst. */
export const companionRanking = (days: SkiDay[]) => {
  const counts: Record<string, number> = {};
  days.forEach(d => d.companions?.forEach(n => { counts[n] = (counts[n] || 0) + 1; }));
  return Object.entries(counts).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
};
