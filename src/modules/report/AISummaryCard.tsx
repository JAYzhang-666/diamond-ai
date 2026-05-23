import { motion } from 'framer-motion';
import { useTypingEffect } from '../../hooks/useTypingEffect';
import { Sparkles } from 'lucide-react';
import { useState, useEffect } from 'react';

interface Props {
  summary: string;
  status: 'generated' | 'generating';
}

export default function AISummaryCard({ summary, status }: Props) {
  const [hasAnimated, setHasAnimated] = useState(false);
  const typed = useTypingEffect(summary, 20, !hasAnimated && status === 'generated');

  useEffect(() => {
    if (typed === summary) {
      const t = setTimeout(() => setHasAnimated(true), 500);
      return () => clearTimeout(t);
    }
  }, [typed, summary]);

  if (status === 'generating') {
    return (
      <div className="bg-surface-panel border border-diamond-gold/30 rounded-xl p-5">
        <div className="flex items-center gap-2 mb-3">
          <Sparkles className="w-4 h-4 text-diamond-gold animate-pulse" />
          <span className="text-sm text-diamond-gold">AI 正在分析今日数据...</span>
        </div>
        <div className="space-y-2">
          <div className="h-3 skeleton-shimmer rounded w-full" />
          <div className="h-3 skeleton-shimmer rounded w-3/4" />
          <div className="h-3 skeleton-shimmer rounded w-5/6" />
        </div>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="bg-surface-panel border border-diamond-gold/20 rounded-xl p-5 border-glow-gold"
    >
      <div className="flex items-center gap-2 mb-3">
        <Sparkles className="w-4 h-4 text-diamond-gold" />
        <span className="text-sm font-medium text-diamond-gold">AI 综合评估</span>
        <span className="text-[10px] text-text-secondary bg-surface-dark px-2 py-0.5 rounded">自动生成</span>
      </div>
      <p className="text-sm text-text-primary leading-relaxed whitespace-pre-line">
        {hasAnimated ? summary : typed}
        {!hasAnimated && typed !== summary && (
          <span className="inline-block w-0.5 h-4 bg-diamond-gold ml-0.5 animate-pulse" />
        )}
      </p>
    </motion.div>
  );
}
