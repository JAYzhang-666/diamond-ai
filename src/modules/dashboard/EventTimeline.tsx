import { motion, AnimatePresence } from 'framer-motion';
import { useAppContext } from '../../hooks/useAppContext';
import { formatTimestamp } from '../../utils/formatters';
import { AlertTriangle, Info, AlertCircle } from 'lucide-react';

const severityIcons = {
  info: Info,
  warning: AlertCircle,
  critical: AlertTriangle,
};

const severityStyles = {
  info: 'border-diamond-ice/30 text-diamond-ice',
  warning: 'border-diamond-amber/30 text-diamond-amber',
  critical: 'border-status-red/30 text-status-red',
};

export default function EventTimeline() {
  const { events } = useAppContext();
  const recentEvents = events.slice(0, 6);

  return (
    <div className="bg-surface-panel border border-surface-border rounded-xl p-5">
      <h3 className="text-sm font-medium text-text-primary flex items-center gap-2 mb-4">
        <AlertTriangle className="w-4 h-4 text-diamond-amber" />
        实时事件
      </h3>
      <div className="space-y-0">
        <AnimatePresence initial={false}>
          {recentEvents.map((evt, i) => {
            const Icon = severityIcons[evt.severity];
            return (
              <motion.div
                key={evt.id}
                initial={{ opacity: 0, x: 30, height: 0 }}
                animate={{ opacity: 1, x: 0, height: 'auto' }}
                exit={{ opacity: 0, x: -30 }}
                transition={{ duration: 0.12 }}
                className={`flex items-center gap-3 py-2.5 border-l-2 pl-3 ${
                  i < recentEvents.length - 1 ? 'border-b border-surface-border/50' : ''
                } ${severityStyles[evt.severity]}`}
              >
                <Icon className="w-3.5 h-3.5 shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-text-primary truncate">{evt.message}</p>
                  <p className="text-[10px] text-text-secondary">{evt.machineName} · {formatTimestamp(evt.timestamp)}</p>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </div>
  );
}
