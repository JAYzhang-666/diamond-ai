import { motion } from 'framer-motion';
import CountUp from './CountUp';
import type { ReactNode } from 'react';

interface Props {
  label: string;
  value: number;
  suffix?: string;
  icon: ReactNode;
  trend?: 'up' | 'down' | 'neutral';
  trendValue?: string;
  alert?: boolean;
  className?: string;
}

export default function MetricCard({ label, value, suffix = '', icon, trend, trendValue, alert, className = '' }: Props) {
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      className={`bg-surface-panel border rounded-xl p-5 transition-shadow duration-200 ${
        alert
          ? 'border-status-red/40 pulse-abnormal'
          : 'border-surface-border hover:border-diamond-gold/30 hover:border-glow-gold'
      } ${className}`}
    >
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs text-text-secondary uppercase tracking-wider">{label}</span>
        <span className={`${alert ? 'text-status-red' : 'text-diamond-gold'}`}>{icon}</span>
      </div>
      <div className="flex items-baseline gap-1">
        <CountUp value={value} suffix={suffix} className="text-2xl font-semibold text-text-primary" />
      </div>
      {trend && trendValue && (
        <div className="flex items-center gap-1 mt-2">
          <span className={`text-xs ${trend === 'up' ? 'text-status-green' : trend === 'down' ? 'text-status-red' : 'text-text-secondary'}`}>
            {trend === 'up' ? '↑' : trend === 'down' ? '↓' : '→'} {trendValue}
          </span>
        </div>
      )}
    </motion.div>
  );
}
