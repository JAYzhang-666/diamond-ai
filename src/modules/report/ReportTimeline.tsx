import { motion } from 'framer-motion';
import { useAppContext } from '../../hooks/useAppContext';
import { Calendar, Sparkles, Loader2 } from 'lucide-react';

interface Props {
  selectedDate: string;
  onSelect: (date: string) => void;
}

export default function ReportTimeline({ selectedDate, onSelect }: Props) {
  const { reports } = useAppContext();

  return (
    <div className="bg-surface-panel border border-surface-border rounded-xl p-5 h-full">
      <h3 className="text-sm font-medium text-text-primary flex items-center gap-2 mb-4">
        <Calendar className="w-4 h-4 text-diamond-gold" />
        报告时间线
      </h3>
      <div className="space-y-0 relative">
        <div className="absolute left-[11px] top-2 bottom-2 w-px bg-surface-border" />
        {[...reports].reverse().map((report, i) => {
          const isSelected = report.date === selectedDate;
          const isToday = report.date === new Date().toISOString().split('T')[0];
          return (
            <motion.button
              key={report.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.06 }}
              onClick={() => onSelect(report.date)}
              className={`w-full flex items-start gap-4 py-3 px-2 rounded-lg text-left transition-colors relative ${
                isSelected
                  ? 'bg-diamond-gold/5'
                  : 'hover:bg-surface-dark'
              }`}
            >
              <div className="relative z-10 shrink-0 mt-0.5">
                {report.status === 'generating' ? (
                  <Loader2 className="w-3.5 h-3.5 text-diamond-gold animate-spin" />
                ) : (
                  <div
                    className={`w-3.5 h-3.5 rounded-full border-2 ${
                      isSelected ? 'bg-diamond-gold border-diamond-gold' : 'bg-surface-panel border-surface-border'
                    }`}
                  />
                )}
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className={`text-sm font-medium ${isSelected ? 'text-diamond-gold' : 'text-text-primary'}`}>
                    {report.date}
                  </span>
                  {isToday && (
                    <span className="text-[10px] px-1.5 py-0.5 rounded bg-diamond-gold/20 text-diamond-gold">今天</span>
                  )}
                  {report.status === 'generating' && (
                    <span className="text-[10px] px-1.5 py-0.5 rounded bg-diamond-ice/20 text-diamond-ice flex items-center gap-1">
                      <Sparkles className="w-3 h-3" /> 生成中
                    </span>
                  )}
                </div>
                <p className="text-xs text-text-secondary mt-0.5 line-clamp-2">{report.summary.slice(0, 60)}...</p>
              </div>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
