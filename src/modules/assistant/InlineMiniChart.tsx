import { useEffect, useRef } from 'react';
import * as echarts from 'echarts';
import type { PrecisionPoint } from '../../data/types';

interface Props {
  machineName: string;
  history: PrecisionPoint[];
}

export default function InlineMiniChart({ machineName, history }: Props) {
  const chartRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!chartRef.current) return;
    const inst = echarts.init(chartRef.current, 'dark');
    inst.setOption({
      backgroundColor: 'transparent',
      title: {
        text: `${machineName} 今日精度趋势`,
        textStyle: { color: '#8B95A5', fontSize: 11, fontWeight: 'normal' },
        left: 'center',
      },
      grid: { top: 25, right: 10, bottom: 20, left: 40 },
      xAxis: {
        type: 'category',
        data: history.map((p) => p.time),
        axisLabel: { color: '#8B95A5', fontSize: 9 },
        axisLine: { lineStyle: { color: '#1E2836' } },
      },
      yAxis: {
        type: 'value',
        name: 'μm',
        axisLabel: { color: '#8B95A5', fontSize: 9 },
        splitLine: { lineStyle: { color: '#1E2836', type: 'dashed' } },
      },
      series: [{
        data: history.map((p) => p.value),
        type: 'line',
        smooth: true,
        symbol: 'none',
        lineStyle: { color: '#4FC3F7', width: 2 },
        areaStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: 'rgba(79, 195, 247, 0.25)' },
            { offset: 1, color: 'transparent' },
          ]),
        },
      }],
    });
    const handleResize = () => inst.resize();
    window.addEventListener('resize', handleResize);
    return () => { inst.dispose(); window.removeEventListener('resize', handleResize); };
  }, [machineName, history]);

  return <div ref={chartRef} className="w-full h-40 mt-2 rounded-lg overflow-hidden" />;
}
