import React, { useEffect, useState } from 'react';
import { Plus, X } from 'lucide-react';
import { ListGroup, ListRow } from './ui/List';
import { DayDetails } from '../lib/useSnowcard';
import { SNOW_OPTIONS, WEATHER_OPTIONS } from '../lib/dayMeta';
import { haptic } from '../lib/feedback';

interface DayDetailsEditorProps {
  value: DayDetails;
  onChange: (value: DayDetails) => void;
  suggestions: string[]; // bekannte Begleiter
}

/** „12,5“ oder „12.5“ → 12.5; leer, ungültig, ≤ 0 oder über dem Maximum → undefined. Eine Nachkommastelle. */
const parseNumber = (text: string, max: number): number | undefined => {
  const n = Number(text.trim().replace(',', '.'));
  return Number.isFinite(n) && n > 0 && n <= max ? Math.round(n * 10) / 10 : undefined;
};
const numberText = (n?: number) => (n === undefined ? '' : String(n).replace('.', ','));

interface NumberRowProps {
  title: string;
  unit: string;
  max: number;
  value?: number;
  onChange: (value?: number) => void;
}

/** Zahlenfeld mit Dezimalkomma. Hält den Tipptext getrennt, damit „12,“ beim Tippen stehen bleibt. */
const NumberRow: React.FC<NumberRowProps> = ({ title, unit, max, value, onChange }) => {
  const [text, setText] = useState(numberText(value));
  // Von außen geänderter Wert (z. B. beim Öffnen eines anderen Skitags) überschreibt den Text
  useEffect(() => {
    if (parseNumber(text, max) !== value) setText(numberText(value));
  }, [value]);
  const invalid = text.trim() !== '' && parseNumber(text, max) === undefined;

  return (
    <ListRow
      title={title}
      stretchTrailing
      trailing={
        <span className="flex items-center gap-2">
          <input
            type="text"
            inputMode="decimal"
            value={text}
            onChange={e => {
              const next = e.target.value.replace(/[^0-9.,]/g, '');
              setText(next);
              onChange(parseNumber(next, max));
            }}
            placeholder="–"
            aria-label={`${title} in ${unit}`}
            aria-invalid={invalid}
            className={`w-24 text-right bg-fill/[0.12] dark:bg-fill/[0.24] rounded-md px-2 py-1 text-[17px] outline-none tabular-nums placeholder:text-tertiary ${invalid ? 'text-danger' : 'text-label'}`}
          />
          <span className="w-10 text-[15px] text-secondary">{unit}</span>
        </span>
      }
    />
  );
};

const chip = (active: boolean) =>
  `h-9 px-3 rounded-full text-[15px] flex items-center gap-1.5 transition-colors active:scale-95 ${
    active ? 'bg-accent text-on-accent' : 'bg-fill/[0.12] dark:bg-fill/[0.24] text-label'
  }`;

/** Schnee, Wetter, Fahrdaten, Begleiter und Notiz – alles optional, nochmal tippen hebt die Auswahl auf. */
export const DayDetailsEditor: React.FC<DayDetailsEditorProps> = ({ value, onChange, suggestions }) => {
  const [name, setName] = useState('');
  const set = (patch: Partial<DayDetails>) => {
    haptic();
    onChange({ ...value, ...patch });
  };
  const companions = value.companions ?? [];
  const addCompanion = (raw: string) => {
    const n = raw.trim();
    if (n && !companions.some(c => c.toLowerCase() === n.toLowerCase())) set({ companions: [...companions, n] });
    setName('');
  };
  const openSuggestions = suggestions.filter(s => !companions.includes(s)).slice(0, 8);

  return (
    <>
      <ListGroup header="Schnee">
        <div className="p-3 flex flex-wrap gap-2">
          {SNOW_OPTIONS.map(o => (
            <button key={o.value} onClick={() => set({ snow: value.snow === o.value ? undefined : o.value })} className={chip(value.snow === o.value)} aria-pressed={value.snow === o.value}>
              <span>{o.emoji}</span> {o.label}
            </button>
          ))}
        </div>
      </ListGroup>

      <ListGroup header="Wetter">
        <div className="p-3 grid grid-cols-5 gap-2">
          {WEATHER_OPTIONS.map(o => (
            <button
              key={o.value}
              onClick={() => set({ weather: value.weather === o.value ? undefined : o.value })}
              aria-pressed={value.weather === o.value}
              aria-label={o.label}
              className={`h-14 rounded-[12px] flex flex-col items-center justify-center gap-0.5 transition-colors active:scale-95 ${
                value.weather === o.value ? 'bg-accent/15 ring-2 ring-accent' : 'bg-fill/[0.08] dark:bg-fill/[0.2]'
              }`}
            >
              <span className="text-[22px] leading-none">{o.emoji}</span>
              <span className="text-[10px] text-secondary">{o.label}</span>
            </button>
          ))}
        </div>
      </ListGroup>

      <ListGroup header="Fahrdaten" footer="Optional, zum Beispiel aus deiner Tracking-App. Dezimalzahlen mit Komma.">
        <NumberRow title="Höchstgeschwindigkeit" unit="km/h" max={200} value={value.topSpeed} onChange={topSpeed => onChange({ ...value, topSpeed })} />
        <NumberRow title="Gefahrene Kilometer" unit="km" max={500} value={value.km} onChange={km => onChange({ ...value, km })} />
      </ListGroup>

      <ListGroup header="Unterwegs mit">
        <div className="p-3 space-y-3">
          {companions.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {companions.map(c => (
                <button key={c} onClick={() => set({ companions: companions.filter(x => x !== c) })} className={chip(true)} aria-label={`${c} entfernen`}>
                  {c} <X size={14} />
                </button>
              ))}
            </div>
          )}
          <form
            className="flex gap-2"
            onSubmit={e => {
              e.preventDefault();
              addCompanion(name);
            }}
          >
            <input
              value={name}
              onChange={e => setName(e.target.value)}
              placeholder="Name hinzufügen"
              enterKeyHint="done"
              autoCapitalize="words"
              className="flex-1 min-w-0 h-9 px-3 rounded-[10px] bg-fill/[0.12] dark:bg-fill/[0.24] outline-none placeholder:text-secondary"
              aria-label="Begleiter hinzufügen"
            />
            <button type="submit" disabled={!name.trim()} className="w-9 h-9 rounded-full bg-accent text-on-accent flex items-center justify-center disabled:opacity-30" aria-label="Name übernehmen">
              <Plus size={18} />
            </button>
          </form>
          {openSuggestions.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {openSuggestions.map(s => (
                <button key={s} onClick={() => addCompanion(s)} className="h-8 px-3 rounded-full border border-separator text-[13px] text-secondary active:bg-fill/20">
                  + {s}
                </button>
              ))}
            </div>
          )}
        </div>
      </ListGroup>

      <ListGroup header="Notiz">
        <textarea
          value={value.note ?? ''}
          onChange={e => onChange({ ...value, note: e.target.value })}
          placeholder="Pistenzustand, Hütte, Highlights …"
          rows={3}
          className="w-full block bg-transparent px-4 py-3 outline-none resize-none placeholder:text-tertiary"
          aria-label="Notiz"
        />
      </ListGroup>
    </>
  );
};
