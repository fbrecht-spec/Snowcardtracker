import { motion } from 'motion/react';
import { LucideIcon } from 'lucide-react';
import { haptic } from '../../lib/feedback';

export interface TabItem<T extends string> {
  id: T;
  label: string;
  icon: LucideIcon;
}

interface TabBarProps<T extends string> {
  tabs: TabItem<T>[];
  active: T;
  onChange: (id: NoInfer<T>) => void;
}

export const TabBar = <T extends string>({ tabs, active, onChange }: TabBarProps<T>) => (
  <nav className="fixed inset-x-0 bottom-0 z-40 px-3 pb-[max(env(safe-area-inset-bottom),12px)] pointer-events-none">
    <div className="mx-auto max-w-md flex p-1 rounded-[28px] bg-bar/90 backdrop-blur-xl backdrop-saturate-150 shadow-[0_8px_28px_rgb(var(--hero)/0.22)] dark:ring-1 dark:ring-separator pointer-events-auto">
      {tabs.map(tab => {
        const isActive = tab.id === active;
        return (
          <button
            key={tab.id}
            onClick={() => {
              if (!isActive) haptic();
              onChange(tab.id);
            }}
            aria-current={isActive ? 'page' : undefined}
            className={`relative flex-1 h-[52px] flex flex-col items-center justify-center gap-0.5 transition-colors ${isActive ? 'text-accent' : 'text-secondary'}`}
          >
            {isActive && (
              <motion.span layoutId="tab" className="absolute inset-0 rounded-[24px] bg-accent/10" transition={{ type: 'spring', damping: 30, stiffness: 400 }} />
            )}
            <tab.icon size={22} strokeWidth={isActive ? 2.2 : 1.8} />
            <span className="text-[10px] font-medium ">{tab.label}</span>
          </button>
        );
      })}
    </div>
  </nav>
);
