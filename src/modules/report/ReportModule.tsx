import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { useAppContext } from '../../hooks/useAppContext';
import ReportTimeline from './ReportTimeline';
import AISummaryCard from './AISummaryCard';
import KeyMetricsGrid from './KeyMetricsGrid';
import AbnormalMachinesList from './AbnormalMachinesList';
import TrendPredictionChart from './TrendPredictionChart';
import MachineAnalysisTable from './MachineAnalysisTable';
import { FileDown, RefreshCw, Share2 } from 'lucide-react';

export default function ReportModule() {
  const { reports, addToast, regenerateReport } = useAppContext();
  const today = new Date().toISOString().split('T')[0];
  const [selectedDate, setSelectedDate] = useState(today);

  const report = useMemo(
    () => reports.find((r) => r.date === selectedDate) ?? reports[reports.length - 1],
    [reports, selectedDate]
  );

  if (!report) return null;

  const isToday = selectedDate === today;

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.15, ease: 'easeOut' }}
      className="p-6 flex gap-6 h-[calc(100vh-56px)]"
    >
      <div className="w-[260px] shrink-0">
        <ReportTimeline selectedDate={selectedDate} onSelect={setSelectedDate} />
      </div>

      <div className="flex-1 overflow-y-auto space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-text-primary">{selectedDate} 日报</h2>
            <p className="text-xs text-text-secondary mt-1">
              AI 模型 v2.4 · {report.status === 'generated' ? '已生成' : '生成中'}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => { addToast('报告导出中...', 'info'); }}
              className="flex items-center gap-2 px-3 py-2 text-xs rounded-lg bg-surface-panel border border-surface-border text-text-secondary hover:text-text-primary hover:border-diamond-gold/30 transition-colors"
            >
              <FileDown className="w-3.5 h-3.5" /> 导出 PDF
            </button>
            <button
              onClick={() => { addToast('链接已复制', 'info'); }}
              className="flex items-center gap-2 px-3 py-2 text-xs rounded-lg bg-surface-panel border border-surface-border text-text-secondary hover:text-text-primary hover:border-diamond-gold/30 transition-colors"
            >
              <Share2 className="w-3.5 h-3.5" /> 分享
            </button>
            {isToday && (
              <button
                onClick={regenerateReport}
                className="flex items-center gap-2 px-3 py-2 text-xs rounded-lg bg-diamond-gold/10 border border-diamond-gold/30 text-diamond-gold hover:bg-diamond-gold/20 transition-colors"
              >
                <RefreshCw className="w-3.5 h-3.5" /> 重新生成
              </button>
            )}
          </div>
        </div>

        <AISummaryCard summary={report.summary} status={report.status} />

        <div className="grid grid-cols-[3fr_1fr] gap-6">
          <KeyMetricsGrid metrics={report.keyMetrics} />
          <AbnormalMachinesList machines={report.abnormalMachines} />
        </div>

        <TrendPredictionChart data={report.trendPrediction} />

        <div>
          <h3 className="text-sm font-medium text-text-primary mb-3">逐台机床分析</h3>
          <MachineAnalysisTable details={report.machineDetails} />
        </div>
      </div>
    </motion.div>
  );
}
