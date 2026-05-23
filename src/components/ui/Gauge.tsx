import { motion } from 'framer-motion';

interface Props {
  value: number;
  max: number;
  label: string;
  unit: string;
  size?: number;
  alert?: boolean;
  colorLevel?: 'normal' | 'warning' | 'abnormal';
}

export default function Gauge({ value, max, label, unit, size = 220, alert, colorLevel = 'normal' }: Props) {
  const ratio = Math.min(value / max, 1);
  const angle = -180 + ratio * 180;
  const centerX = size / 2;
  const centerY = size * 0.75;
  const radius = size * 0.55;

  const needleRad = (angle * Math.PI) / 180;
  const needleLen = radius * 0.75;
  const nx = centerX + needleLen * Math.cos(needleRad);
  const ny = centerY + needleLen * Math.sin(needleRad);

  const colors = {
    normal: { arc: '#D4AF37', dot: '#00E676' },
    warning: { arc: '#FFB347', dot: '#FFB347' },
    abnormal: { arc: '#FF5252', dot: '#FF5252' },
  };
  const c = colors[colorLevel];

  const arcPath = (() => {
    const startRad = Math.PI;
    const endRad = 0;
    const x1 = centerX + radius * Math.cos(startRad);
    const y1 = centerY + radius * Math.sin(startRad);
    const x2 = centerX + radius * Math.cos(endRad);
    const y2 = centerY + radius * Math.sin(endRad);
    return `M ${x1} ${y1} A ${radius} ${radius} 0 0 1 ${x2} ${y2}`;
  })();

  return (
    <div className="relative inline-flex flex-col items-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <path
          d={arcPath}
          fill="none"
          stroke="#1E2836"
          strokeWidth="12"
          strokeLinecap="round"
        />
        <motion.path
          d={arcPath}
          fill="none"
          stroke={c.arc}
          strokeWidth="12"
          strokeLinecap="round"
          strokeDasharray={`${ratio * 283} 283`}
          initial={{ strokeDashoffset: 283 }}
          animate={{ strokeDashoffset: 283 - ratio * 283 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          style={{ filter: alert ? `drop-shadow(0 0 6px ${c.arc})` : undefined }}
        />
        {[0, 0.25, 0.5, 0.75, 1].map((r) => {
          const a = -180 + r * 180;
          const rad = (a * Math.PI) / 180;
          const tx = centerX + (radius - 16) * Math.cos(rad);
          const ty = centerY + (radius - 16) * Math.sin(rad);
          return (
            <text key={r} x={tx} y={ty} textAnchor="middle" dominantBaseline="middle" className="text-[10px] fill-text-secondary font-mono">
              {(max * r).toFixed(0)}
            </text>
          );
        })}
        <motion.line
          x1={centerX}
          y1={centerY}
          x2={nx}
          y2={ny}
          stroke={c.dot}
          strokeWidth="2.5"
          strokeLinecap="round"
          initial={{ x2: centerX, y2: centerY }}
          animate={{ x2: nx, y2: ny }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          style={{ filter: `drop-shadow(0 0 4px ${c.dot})` }}
        />
        <circle cx={centerX} cy={centerY} r="5" fill={c.dot} />
        <polygon
          points={`${centerX},${centerY - radius - 8} ${centerX + 6},${centerY - radius - 2} ${centerX},${centerY - radius + 4} ${centerX - 6},${centerY - radius - 2}`}
          fill={c.arc}
          opacity="0.6"
        />
      </svg>
      <div className="absolute text-center" style={{ top: '55%' }}>
        <motion.span
          key={value.toFixed(1)}
          initial={{ scale: 1.2, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="text-2xl font-bold font-mono font-tabular block"
          style={{ color: c.dot }}
        >
          {value.toFixed(1)}
        </motion.span>
        <span className="text-xs text-text-secondary">{unit}</span>
      </div>
      <span className="text-xs text-text-secondary mt-1">{label}</span>
    </div>
  );
}
