import type { ReactNode } from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';
import { cn } from '@/lib/utils';
import AnimatedNumber from './AnimatedNumber';

interface StatCardProps {
  icon: ReactNode;
  label: string;
  value: number;
  change: number;
  gradient?: string;
  iconGradient?: string;
  formatter?: (value: number) => string;
}

export default function StatCard({
  icon,
  label,
  value,
  change,
  gradient = 'bg-gradient-primary',
  iconGradient = 'from-violet-500/20 to-indigo-500/20',
  formatter,
}: StatCardProps) {
  const isPositive = change >= 0;

  return (
    <div className="glass-card p-6">
      <div className="flex items-start justify-between">
        <div
          className={cn(
            'flex items-center justify-center w-12 h-12 rounded-2xl bg-gradient-to-br',
            iconGradient
          )}
        >
          <div className="text-primary">{icon}</div>
        </div>
        <div
          className={cn(
            'flex items-center gap-1 text-sm font-medium',
            isPositive ? 'text-accent-success' : 'text-accent-danger'
          )}
        >
          {isPositive ? (
            <TrendingUp className="w-4 h-4" />
          ) : (
            <TrendingDown className="w-4 h-4" />
          )}
          <span>{isPositive ? '+' : ''}{change}%</span>
        </div>
      </div>
      <div className="mt-4">
        <p className="text-sm text-foreground-muted mb-1">{label}</p>
        <p className={cn('font-display text-3xl font-bold bg-clip-text text-transparent', gradient)}>
          <AnimatedNumber value={value} formatter={formatter} />
        </p>
      </div>
    </div>
  );
}
