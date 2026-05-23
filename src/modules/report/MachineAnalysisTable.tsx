import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { getStatusColor, getStatusLabel } from '../../utils/formatters';
import type { DailyReport } from '../../data/types';

type MachineDetail = DailyReport['machineDetails'][number];

export default function MachineAnalysisTable({ details }: { details: MachineDetail[] }) {
  const [expanded, setExpanded] = useState<string | null>(null);
  const sorted = [...details].sort((a, b) => {
    const statusOrder = { abnormal: 0, warning: 1, normal: 2 };
    return statusOrder[a.status] - statusOrder[b.status] || a.todayPrecision - b.todayPrecision;
  });

  return (
    <div className="bg-surface-panel border border-surface-border rounded-xl overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-surface-border text-left">
              <th className="py-3 px-4 text-xs text-text-secondary font-medium">编号</th>
              <th className="py-3 px-4 text-xs text-text-secondary font-medium">型号</th>
              <th className="py-3 px-4 text-xs text-text-secondary font-medium">今日精度</th>
              <th className="py-3 px-4 text-xs text-text-secondary font-medium">昨日精度</th>
              <th className="py-3 px-4 text-xs text-text-secondary font-medium">变化</th>
              <th className="py-3 px-4 text-xs text-text-secondary font-medium">状态</th>
              <th className="py-3 px-4 text-xs text-text-secondary font-medium">操作</th>
            </tr>
          </thead>
          <tbody>
            {sorted.map((d, i) => {
              const isExpanded = expanded === d.machineId;
              const rowBg = d.status === 'abnormal' ? 'bg-status-red/5' : d.status === 'warning' ? 'bg-diamond-amber/5' : '';
              return (
                <motion.tr
                  key={d.machineId}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: i * 0.03 }}
                >
                  <tr className={`border-b border-surface-border/50 ${rowBg}`}>
                    <td className="py-2.5 px-4 text-sm font-mono text-text-primary">{d.machineName}</td>
                    <td className="py-2.5 px-4 text-xs text-text-secondary">{d.model}</td>
                    <td className="py-2.5 px-4 text-sm font-mono font-tabular text-text-primary">{d.todayPrecision.toFixed(1)}μm</td>
                    <td className="py-2.5 px-4 text-sm font-mono font-tabular text-text-secondary">{d.yesterdayPrecision.toFixed(1)}μm</td>
                    <td className={`py-2.5 px-4 text-sm font-mono font-tabular ${d.change > 0 ? 'text-status-red' : d.change < 0 ? 'text-status-green' : 'text-text-secondary'}`}>
                      {d.change > 0 ? '+' : ''}{d.change.toFixed(1)}μm
                    </td>
                    <td className="py-2.5 px-4">
                      <span className="text-xs px-2 py-1 rounded-full" style={{ backgroundColor: getStatusColor(d.status) + '20', color: getStatusColor(d.status) }}>
                        {getStatusLabel(d.status)}
                      </span>
                    </td>
                    <td className="py-2.5 px-4">
                      <button
                        onClick={() => setExpanded(isExpanded ? null : d.machineId)}
                        className="p-1 rounded hover:bg-surface-border transition-colors"
                      >
                        {isExpanded ? <ChevronUp className="w-4 h-4 text-text-secondary" /> : <ChevronDown className="w-4 h-4 text-text-secondary" />}
                      </button>
                    </td>
                  </tr>
                  <AnimatePresence>
                    {isExpanded && (
                      <motion.tr
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className={`${rowBg}`}
                      >
                        <td colSpan={7} className="px-4 py-3">
                          <div className="text-xs text-text-secondary bg-surface-dark rounded-lg p-3">
                            <span className="text-diamond-gold font-medium">AI 建议：</span>
                            {d.suggestion}
                          </div>
                        </td>
                      </motion.tr>
                    )}
                  </AnimatePresence>
                </motion.tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
