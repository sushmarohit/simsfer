import type { ReactNode } from 'react';

interface FeeRowProps {
  label: string;
  value: string | ReactNode;
  subdued?: boolean;
}

export function FeeRow({ label, value, subdued }: FeeRowProps) {
  return (
    <div
      className={`flex items-center justify-between py-2 text-sm ${
        subdued ? 'text-slate-500' : 'text-slate-700'
      }`}
    >
      <span>{label}</span>
      <span className="font-medium tabular-nums">{value}</span>
    </div>
  );
}
