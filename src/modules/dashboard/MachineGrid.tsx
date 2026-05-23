import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as echarts from 'echarts';
import { useAppContext } from '../../hooks/useAppContext';
import type { Machine } from '../../data/types';
import { getStatusColor, getStatusLabel, formatTemp, formatPrecision } from '../../utils/formatters';
import { X, Thermometer, Gauge, Vibrate } from 'lucide-react';

export default function MachineGrid() {
  const { machines } = useAppContext();
  const [selectedMachine, setSelectedMachine] = useState<Machine | null>(null);

  return (
    <>
      <div className="bg-surface-panel border border-surface-border rounded-xl p-5">
        <h3 className="text-sm font-medium text-text-primary mb-4">机床矩阵</h3>
        <div className="grid grid-cols-5 gap-3">
          {machines.map((m) => (
            <motion.button
              key={m.id}
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setSelectedMachine(m)}
              className={`relative p-4 rounded-xl border text-left transition-colors ${
                m.status === 'abnormal'
                  ? 'border-status-red/50 bg-status-red/5 pulse-abnormal'
                  : m.status === 'warning'
                    ? 'border-diamond-amber/50 bg-diamond-amber/5 pulse-warning'
                    : 'border-surface-border bg-surface-dark hover:border-diamond-gold/30'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-mono text-text-secondary">{m.name}</span>
                <span
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: getStatusColor(m.status) }}
                />
              </div>
              <div className="text-lg font-bold font-mono font-tabular" style={{ color: getStatusColor(m.status) }}>
                {m.precision.toFixed(1)}
              </div>
              <div className="text-[10px] text-text-secondary mt-0.5">μm · {m.model}</div>
              <div className="mt-2 h-6">
                <MiniSparkline data={m.history.map((p) => p.value)} color={getStatusColor(m.status)} />
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedMachine && (
          <MachineDrawer machine={selectedMachine} onClose={() => setSelectedMachine(null)} />
        )}
      </AnimatePresence>
    </>
  );
}

function MiniSparkline({ data, color }: { data: number[]; color: string }) {
  const width = 80;
  const height = 24;
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1;
  const points = data.map((v, i) => `${(i / (data.length - 1)) * width},${height - ((v - min) / range) * (height - 4) - 2}`).join(' ');
  return (
    <svg width={width} height={height} className="w-full">
      <polyline points={points} fill="none" stroke={color} strokeWidth="1.2" opacity="0.6" />
    </svg>
  );
}

function MachineDrawer({ machine, onClose }: { machine: Machine; onClose: () => void }) {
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
        data: machine.history.map((p) => p.time),
        axisLine: { lineStyle: { color: '#1E2836' } },
        axisLabel: { color: '#8B95A5', fontSize: 10 },
      },
      yAxis: {
        type: 'value',
        name: 'μm',
        axisLine: { lineStyle: { color: '#1E2836' } },
        axisLabel: { color: '#8B95A5', fontSize: 10 },
        splitLine: { lineStyle: { color: '#1E2836', type: 'dashed' } },
        markLine: {
          silent: true,
          data: [
            { yAxis: 5, lineStyle: { color: '#FFB347', type: 'dashed' }, label: { formatter: '预警线 5μm', color: '#FFB347', fontSize: 10 } },
            { yAxis: 8, lineStyle: { color: '#FF5252', type: 'dashed' }, label: { formatter: '异常线 8μm', color: '#FF5252', fontSize: 10 } },
          ],
        },
      },
      series: [{
        data: machine.history.map((p) => p.value),
        type: 'line',
        smooth: true,
        symbol: 'none',
        lineStyle: { color: getStatusColor(machine.status), width: 2 },
        areaStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: getStatusColor(machine.status) + '30' },
            { offset: 1, color: 'transparent' },
          ]),
        },
      }],
    });
    const handleResize = () => inst.resize();
    window.addEventListener('resize', handleResize);
    return () => { inst.dispose(); window.removeEventListener('resize', handleResize); };
  }, [machine]);

  return (
    <>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/60 z-40"
        onClick={onClose}
      />
      <motion.div
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        className="fixed right-0 top-0 h-full w-[520px] bg-surface-panel border-l border-surface-border z-50 overflow-y-auto"
      >
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-lg font-semibold text-text-primary">{machine.name}</h2>
              <p className="text-sm text-text-secondary">{machine.model} · 累计运行 {machine.uptime}h</p>
            </div>
            <button onClick={onClose} className="p-2 rounded-lg hover:bg-surface-border transition-colors">
              <X className="w-5 h-5 text-text-secondary" />
            </button>
          </div>

          <div className="grid grid-cols-3 gap-4 mb-6">
            <div className="bg-surface-dark rounded-xl p-4 text-center">
              <Thermometer className="w-4 h-4 text-status-red mx-auto mb-1" />
              <div className="text-lg font-mono font-bold text-text-primary">{formatTemp(machine.temperature)}</div>
              <div className="text-[10px] text-text-secondary">温度</div>
            </div>
            <div className="bg-surface-dark rounded-xl p-4 text-center">
              <Gauge className="w-4 h-4 text-diamond-ice mx-auto mb-1" />
              <div className="text-lg font-mono font-bold text-text-primary">{machine.pressure.toFixed(1)} MPa</div>
              <div className="text-[10px] text-text-secondary">压力</div>
            </div>
            <div className="bg-surface-dark rounded-xl p-4 text-center">
              <Vibrate className="w-4 h-4 text-diamond-amber mx-auto mb-1" />
              <div className="text-lg font-mono font-bold text-text-primary">{machine.vibration.toFixed(1)} mm/s</div>
              <div className="text-[10px] text-text-secondary">振动</div>
            </div>
          </div>

          <div className="mb-6">
            <span className="text-xs text-text-secondary">当前状态</span>
            <div className="flex items-center gap-2 mt-1">
              <span className="w-3 h-3 rounded-full" style={{ backgroundColor: getStatusColor(machine.status) }} />
              <span className="text-sm font-medium" style={{ color: getStatusColor(machine.status) }}>
                {getStatusLabel(machine.status)}
              </span>
              <span className="text-sm text-text-secondary">
                · 精度偏差 {formatPrecision(machine.precision)}
              </span>
            </div>
          </div>

          <div className="mb-4">
            <h3 className="text-sm font-medium text-text-primary mb-2">24h 精度趋势</h3>
            <div ref={chartRef} className="w-full h-56" />
          </div>
        </div>
      </motion.div>
    </>
  );
}
