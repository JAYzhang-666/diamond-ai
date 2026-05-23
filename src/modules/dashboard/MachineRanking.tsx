import { motion } from 'framer-motion';
import { useAppContext } from '../../hooks/useAppContext';
import { getStatusColor } from '../../utils/formatters';
import { TrendingUp } from 'lucide-react';

export default function MachineRanking() {
  const { machines } = useAppContext();
  const sorted = [...machines].sort((a, b) => a.precision - b.precision).slice(0, 10);

  return (
    <div className="bg-surface-panel border border-surface-border rounded-xl p-5">
      <h3 className="text-sm font-medium text-text-primary flex items-center gap-2 mb-4">
        <TrendingUp className="w-4 h-4 text-diamond-gold" />
        精度排行 (Top 10)
      </h3>
      <div className="space-y-2">
        {sorted.map((m, i) => {
          const rankColors = ['#D4AF37', '#C0C0C0', '#CD7F32'];
          const barColor = i < 3 ? rankColors[i] : getStatusColor(m.status);
          return (
            <motion.div
              key={m.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              className="flex items-center gap-3"
            >
              <span
                className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold font-mono shrink-0"
                style={{
                  backgroundColor: i < 3 ? `${barColor}20` : 'transparent',
                  color: barColor,
                }}
              >
                {i + 1}
              </span>
              <span className="text-xs text-text-secondary w-16 shrink-0">{m.name}</span>
              <div className="flex-1 h-2 bg-surface-dark rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${Math.min((m.precision / 10) * 100, 100)}%` }}
                  className="h-full rounded-full"
                  style={{ backgroundColor: barColor }}
                  transition={{ duration: 0.6, delay: i * 0.05 }}
                />
              </div>
              <span className="text-xs font-mono font-tabular w-12 text-right" style={{ color: m.status === 'abnormal' ? '#FF5252' : '#E0E6ED' }}>
                {m.precision.toFixed(1)}μm
              </span>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
