import React, { useEffect, useId, useRef } from 'react';
import { animate, motion, useReducedMotion } from 'motion/react';
import { haptic } from '../../lib/feedback';

interface SegmentedControlProps<T extends string> {
  options: { value: NoInfer<T>; label: string }[];
  value: T;
  onChange: (value: NoInfer<T>) => void;
  large?: boolean;
}

export const SegmentedControl = <T extends string>({ options, value, onChange, large }: SegmentedControlProps<T>) => {
  const id = useId();
  return (
    <div className="flex p-[3px] rounded-[14px] bg-fill/[0.12] dark:bg-fill/[0.24]">
      {options.map(o => (
        <button
          key={o.value}
          onClick={() => {
            if (o.value !== value) haptic();
            onChange(o.value);
          }}
          aria-pressed={o.value === value}
          className={`relative flex-1 ${large ? 'h-11 text-[17px] font-semibold' : 'h-8 text-[14px] font-medium'}`}
        >
          {o.value === value && (
            <motion.span
              layoutId={`seg-${id}`}
              className="absolute inset-0 rounded-[11px] bg-card dark:bg-thumb shadow-[0_3px_8px_rgba(0,0,0,0.12),0_3px_1px_rgba(0,0,0,0.04)]"
              transition={{ type: 'spring', damping: 30, stiffness: 400 }}
            />
          )}
          <span className="relative">{o.label}</span>
        </button>
      ))}
    </div>
  );
};

/** iOS-Schalter */
export const Switch: React.FC<{ checked: boolean; onChange: (v: boolean) => void; label: string }> = ({ checked, onChange, label }) => (
  <button
    role="switch"
    aria-checked={checked}
    aria-label={label}
    onClick={() => {
      haptic();
      onChange(!checked);
    }}
    className={`relative shrink-0 w-[51px] h-[31px] rounded-full transition-colors duration-200 ${checked ? 'bg-success' : 'bg-fill/[0.16] dark:bg-fill/[0.32]'}`}
  >
    <motion.span
      className="absolute top-[2px] left-[2px] w-[27px] h-[27px] rounded-full bg-white shadow-[0_3px_8px_rgba(0,0,0,0.15),0_3px_1px_rgba(0,0,0,0.06)]"
      animate={{ x: checked ? 20 : 0 }}
      transition={{ type: 'spring', damping: 26, stiffness: 500 }}
    />
  </button>
);

/** Zahl, die beim Ändern sanft hoch- bzw. runterzählt. */
export const AnimatedNumber: React.FC<{ value: number; format: (n: number) => string; className?: string }> = ({ value, format, className }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const previous = useRef(0);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (reduceMotion) {
      el.textContent = format(value);
      previous.current = value;
      return;
    }
    const controls = animate(previous.current, value, {
      duration: 0.8,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: v => { el.textContent = format(v); },
    });
    previous.current = value;
    return () => controls.stop();
  }, [value, format, reduceMotion]);

  return <span ref={ref} className={`tabular-nums ${className ?? ''}`}>{format(0)}</span>;
};
