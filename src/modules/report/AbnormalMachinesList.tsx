import { motion } from 'framer-motion';
import { AlertTriangle } from 'lucide-react';

interface Props {
  machines: {
    machineId: string;
    machineName: string;
    deviation: number;
    suggestion: string;
  }[];
}

export default function AbnormalMachinesList({ machines }: Props) {
  if (machines.length === 0) {
    return (
      <div className="bg-surface-panel border border-surface-border rounded-xl p-5 flex items-center justify-center h-full">
        <p className="text-sm text-text-secondary">无异常机床</p>
      </div>
    );
  }

  return (
    <div className="bg-surface-panel border border-surface-border rounded-xl p-5">
      <h3 className="text-sm font-medium text-text-primary flex items-center gap-2 mb-4">
        <AlertTriangle className="w-4 h-4 text-status-red" />
        需关注的机床
      </h3>
      <div className="space-y-3">
        {machines.map((m, i) => (
          <motion.div
            key={m.machineId}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="flex items-start gap-3 p-3 rounded-lg bg-status-red/5 border border-status-red/20"
          >
            <div className="w-8 h-8 rounded-lg bg-status-red/10 flex items-center justify-center shrink-0">
              <span className="text-xs font-mono text-status-red">{m.machineName.replace('机床 #', '')}</span>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium text-text-primary">{m.machineName}</span>
                <span className="text-xs font-mono text-status-red">+{m.deviation.toFixed(1)}μm</span>
              </div>
              <p className="text-xs text-text-secondary mt-0.5">{m.suggestion}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
