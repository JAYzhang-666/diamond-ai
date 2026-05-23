import { useEffect, useRef } from 'react';
import * as echarts from 'echarts';
import { TrendingUp } from 'lucide-react';

interface Props {
  data: { time: string; value: number; lower: number; upper: number }[];
}

export default function TrendPredictionChart({ data }: Props) {
  const chartRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!chartRef.current) return;
    const inst = echarts.init(chartRef.current, 'dark');
    inst.setOption({
      backgroundColor: 'transparent',
      tooltip: { trigger: 'axis', backgroundColor: '#131820', borderColor: '#1E2836' },
      grid: { top: 10, right: 20, bottom: 30, left: 50 },
      xAxis: {
        type: 'category',
        data: data.map((d) => d.time),
        axisLine: { lineStyle: { color: '#1E2836' } },
        axisLabel: { color: '#8B95A5', fontSize: 10 },
      },
      yAxis: {
        type: 'value',
        name: 'μm',
        axisLine: { lineStyle: { color: '#1E2836' } },
        axisLabel: { color: '#8B95A5', fontSize: 10 },
        splitLine: { lineStyle: { color: '#1E2836', type: 'dashed' } },
      },
      series: [
        {
          name: '置信区间',
          type: 'line',
          data: data.map((d) => d.upper),
          lineStyle: { opacity: 0 },
          stack: 'confidence',
          symbol: 'none',
          areaStyle: { color: 'rgba(79, 195, 247, 0.08)' },
        },
        {
          name: '置信区间',
          type: 'line',
          data: data.map((d) => d.lower),
          lineStyle: { opacity: 0 },
          stack: 'confidence',
          symbol: 'none',
          areaStyle: { color: 'transparent' },
        },
        {
          name: '预测精度',
          type: 'line',
          data: data.map((d) => d.value),
          smooth: true,
          symbol: 'none',
          lineStyle: { color: '#D4AF37', width: 2, type: 'dashed' },
        },
      ],
    });
    const handleResize = () => inst.resize();
    window.addEventListener('resize', handleResize);
    return () => { inst.dispose(); window.removeEventListener('resize', handleResize); };
  }, [data]);

  return (
    <div className="bg-surface-panel border border-surface-border rounded-xl p-5">
      <h3 className="text-sm font-medium text-text-primary flex items-center gap-2 mb-3">
        <TrendingUp className="w-4 h-4 text-diamond-ice" />
        趋势预测 (未来48h)
      </h3>
      <div ref={chartRef} className="w-full h-48" />
    </div>
  );
}
