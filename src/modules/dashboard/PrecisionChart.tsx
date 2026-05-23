import { useMemo, useRef, useEffect, useState } from 'react';
import * as echarts from 'echarts';
import { useAppContext } from '../../hooks/useAppContext';
import { Clock } from 'lucide-react';

type RangeKey = '1h' | '6h' | '24h' | '7d';

export default function PrecisionChart() {
  const { machines } = useAppContext();
  const chartRef = useRef<HTMLDivElement>(null);
  const instanceRef = useRef<echarts.ECharts | null>(null);
  const [range, setRange] = useState<RangeKey>('24h');

  const ranges: { key: RangeKey; label: string }[] = [
    { key: '1h', label: '1h' },
    { key: '6h', label: '6h' },
    { key: '24h', label: '24h' },
    { key: '7d', label: '7d' },
  ];

  const topMachines = useMemo(
    () => [...machines]
      .sort((a, b) => b.precision - a.precision)
      .slice(0, 5)
      .map((m) => ({ name: m.name, precision: m.precision, status: m.status })),
    [machines]
  );

  useEffect(() => {
    if (!chartRef.current) return;
    if (!instanceRef.current) {
      instanceRef.current = echarts.init(chartRef.current, 'dark');
    }

    const hours = range === '1h' ? 1 : range === '6h' ? 6 : range === '24h' ? 24 : 168;
    const now = new Date();
    const times: string[] = [];
    for (let i = hours; i >= 0; i--) {
      const t = new Date(now.getTime() - i * 3600000);
      times.push(`${t.getHours().toString().padStart(2, '0')}:${t.getMinutes().toString().padStart(2, '0')}`);
    }

    const series = topMachines.map((m) => ({
      name: m.name,
      type: 'line' as const,
      smooth: true,
      symbol: 'none' as const,
      lineStyle: { width: 2 },
      data: times.map(() => +(m.precision + (Math.random() - 0.5) * 1.5).toFixed(1)),
    }));

    instanceRef.current.setOption({
      backgroundColor: 'transparent',
      tooltip: {
        trigger: 'axis',
        backgroundColor: '#131820',
        borderColor: '#1E2836',
        textStyle: { color: '#E0E6ED', fontSize: 12 },
      },
      legend: {
        bottom: 0,
        textStyle: { color: '#8B95A5', fontSize: 11 },
        data: topMachines.map((m) => m.name),
      },
      grid: { top: 10, right: 20, bottom: 40, left: 50 },
      xAxis: {
        type: 'category',
        data: times,
        axisLine: { lineStyle: { color: '#1E2836' } },
        axisLabel: { color: '#8B95A5', fontSize: 10 },
        splitLine: { show: false },
      },
      yAxis: {
        type: 'value',
        name: 'μm',
        axisLine: { lineStyle: { color: '#1E2836' } },
        axisLabel: { color: '#8B95A5', fontSize: 10 },
        splitLine: { lineStyle: { color: '#1E2836', type: 'dashed' } },
      },
      series,
      color: ['#4FC3F7', '#D4AF37', '#00E676', '#FFB347', '#FF5252'],
    }, true);

    const handleResize = () => instanceRef.current?.resize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [topMachines, range]);

  return (
    <div className="bg-surface-panel border border-surface-border rounded-xl p-5">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-medium text-text-primary flex items-center gap-2">
          <Clock className="w-4 h-4 text-diamond-ice" />
          精度趋势图
        </h3>
        <div className="flex gap-1">
          {ranges.map((r) => (
            <button
              key={r.key}
              onClick={() => setRange(r.key)}
              className={`px-3 py-1 text-xs rounded-md transition-colors ${
                range === r.key
                  ? 'bg-diamond-gold/20 text-diamond-gold'
                  : 'text-text-secondary hover:text-text-primary hover:bg-surface-border'
              }`}
            >
              {r.label}
            </button>
          ))}
        </div>
      </div>
      <div ref={chartRef} className="w-full h-64" />
    </div>
  );
}
