import React from 'react';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

interface MetricCardProps {
  title: string;
  value: string | number;
  change?: string;
  trend?: 'up' | 'down' | 'neutral';
  subtitle?: string;
  icon?: React.ReactNode;
  accentColor?: string;
}

export const MetricCard: React.FC<MetricCardProps> = ({
  title,
  value,
  change,
  trend = 'neutral',
  subtitle,
  icon,
  accentColor,
}) => {
  return (
    <div
      className="surface-card surface-card-hover p-5 flex flex-col justify-between relative overflow-hidden"
      style={{
        backgroundColor: 'var(--color-surface)',
        borderColor: 'var(--color-border)',
        borderRadius: 'var(--radius-card)',
      }}
    >
      {accentColor && (
        <div
          className="absolute top-0 left-0 right-0 h-1"
          style={{ backgroundColor: accentColor }}
        />
      )}
      <div className="flex items-center justify-between mb-3">
        <span className="text-label-md text-text-secondary">{title}</span>
        {icon && <div className="p-2 rounded-lg bg-surface-hover text-accent">{icon}</div>}
      </div>

      <div className="flex items-baseline justify-between gap-2">
        <span className="font-mono text-2xl md:text-3xl font-semibold text-text-primary tracking-tight">
          {value}
        </span>

        {change && (
          <div
            className={`inline-flex items-center gap-1 text-xs font-mono font-medium px-2 py-0.5 rounded-full ${
              trend === 'up'
                ? 'text-emerald-400 bg-emerald-500/10'
                : trend === 'down'
                ? 'text-rose-400 bg-rose-500/10'
                : 'text-zinc-400 bg-zinc-800'
            }`}
          >
            {trend === 'up' && <TrendingUp className="w-3 h-3" />}
            {trend === 'down' && <TrendingDown className="w-3 h-3" />}
            {trend === 'neutral' && <Minus className="w-3 h-3" />}
            <span>{change}</span>
          </div>
        )}
      </div>

      {subtitle && <p className="text-xs text-text-secondary mt-2">{subtitle}</p>}
    </div>
  );
};
