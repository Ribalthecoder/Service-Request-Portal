import type { ReactNode } from 'react';

interface StatCardProps {
  icon: ReactNode;
  iconClassName: string;
  dotClassName: string;
  value: number;
  label: string;
}

export default function StatCard({ icon, iconClassName, dotClassName, value, label }: StatCardProps) {
  return (
    <div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xl p-4 flex-1 min-w-[140px]">
      <div className="flex items-center justify-between mb-3">
        <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${iconClassName}`}>
          {icon}
        </div>
        <span className={`w-2 h-2 rounded-full ${dotClassName}`} />
      </div>
      <div className="text-2xl font-semibold text-[var(--color-text)]">{value}</div>
      <div className="text-xs text-[var(--color-text-muted)] mt-1">{label}</div>
    </div>
  );
}