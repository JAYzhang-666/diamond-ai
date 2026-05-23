import { useMemo } from 'react';
import { motion } from 'framer-motion';
import Gauge from '../../components/ui/Gauge';
import MetricCard from '../../components/ui/MetricCard';
import { useAppContext } from '../../hooks/useAppContext';
import { Activity, CheckCircle2, AlertTriangle } from 'lucide-react';

export default function CentralGaugeSection() {
  const { machines } = useAppContext();

  const stats = useMemo(() => {
    const total = machines.length;
    const normal = machines.filter((m) => m.status === 'normal').length;
    const warning = machines.filter((m) => m.status === 'warning').length;
    const abnormal = machines.filter((m) => m.status === 'abnormal').length;
    const avgPrecision = machines.reduce((s, m) => s + m.precision, 0) / total;
    return { total, normal, warning, abnormal, avgPrecision };
  }, [machines]);

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="grid grid-cols-[1fr_2fr_1fr] gap-6 mb-6"
    >
      <div className="flex justify-center items-center">
        <Gauge
          value={stats.avgPrecision}
          max={10}
          label="全厂平均精度"
          unit="μm"
          size={200}
          colorLevel={stats.abnormal > 0 ? 'abnormal' : stats.warning > 0 ? 'warning' : 'normal'}
          alert={stats.abnormal > 0}
        />
      </div>

      <div className="grid grid-cols-3 gap-4 content-center">
        <MetricCard
          label="达标率"
          value={(stats.normal / stats.total) * 100}
          suffix="%"
          icon={<CheckCircle2 className="w-4 h-4" />}
          trend="up"
          trendValue="1.2%"
        />
        <MetricCard
          label="运行中"
          value={stats.total}
          suffix=" 台"
          icon={<Activity className="w-4 h-4" />}
        />
        <MetricCard
          label="异常"
          value={stats.abnormal + stats.warning}
          suffix=" 台"
          icon={<AlertTriangle className="w-4 h-4" />}
          alert={stats.abnormal > 0}
          trend={stats.abnormal > 0 ? 'down' : 'neutral'}
          trendValue={stats.abnormal > 0 ? '需关注' : undefined}
        />
      </div>

      <div className="flex items-center justify-center">
        <div className="w-20 h-20 border border-diamond-gold/20 rotate-45 flex items-center justify-center">
          <div className="w-12 h-12 border border-diamond-gold/30 rotate-0 flex items-center justify-center">
            <DiamondLogo />
          </div>
        </div>
      </div>
    </motion.section>
  );
}

function DiamondLogo() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24">
      <polygon points="12,2 22,12 12,22 2,12" fill="none" stroke="#D4AF37" strokeWidth="1" opacity="0.6" />
      <polygon points="12,6 17,12 12,18 7,12" fill="none" stroke="#D4AF37" strokeWidth="0.8" opacity="0.4" />
    </svg>
  );
}
