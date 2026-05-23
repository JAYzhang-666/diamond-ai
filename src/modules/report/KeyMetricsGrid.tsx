import { motion } from 'framer-motion';
import MetricCard from '../../components/ui/MetricCard';
import { CheckCircle2, TrendingUp, TrendingDown, BarChart3 } from 'lucide-react';

interface Props {
  metrics: {
    complianceRate: number;
    avgPrecision: number;
    yoyChange: number;
    momChange: number;
  };
}

export default function KeyMetricsGrid({ metrics }: Props) {
  return (
    <div className="grid grid-cols-4 gap-4">
      <MetricCard
        label="达标率"
        value={metrics.complianceRate}
        suffix="%"
        icon={<CheckCircle2 className="w-4 h-4" />}
      />
      <MetricCard
        label="平均精度"
        value={metrics.avgPrecision}
        suffix="μm"
        icon={<BarChart3 className="w-4 h-4" />}
      />
      <MetricCard
        label="同比变化"
        value={Math.abs(metrics.yoyChange)}
        suffix="%"
        icon={<TrendingUp className="w-4 h-4" />}
        trend={metrics.yoyChange >= 0 ? 'down' : 'up'}
        trendValue={`${metrics.yoyChange >= 0 ? '+' : ''}${metrics.yoyChange}%`}
      />
      <MetricCard
        label="环比变化"
        value={Math.abs(metrics.momChange)}
        suffix="%"
        icon={<TrendingDown className="w-4 h-4" />}
        trend={metrics.momChange >= 0 ? 'down' : 'up'}
        trendValue={`${metrics.momChange >= 0 ? '+' : ''}${metrics.momChange}%`}
      />
    </div>
  );
}
