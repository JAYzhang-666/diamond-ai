import type { Machine, PrecisionPoint } from './types';

function generateHistory(
  basePrecision: number,
  variance: number,
  hours: number = 24
): PrecisionPoint[] {
  const points: PrecisionPoint[] = [];
  const now = new Date();
  for (let i = hours; i >= 0; i--) {
    const t = new Date(now.getTime() - i * 3600000);
    const h = t.getHours().toString().padStart(2, '0');
    const m = t.getMinutes().toString().padStart(2, '0');
    points.push({
      time: `${h}:${m}`,
      value: +(basePrecision + (Math.random() - 0.5) * variance).toFixed(1),
    });
  }
  return points;
}

const machineDefs: Omit<Machine, 'history'>[] = [
  { id: 'm01', name: '机床 #01', model: 'HF-2000', precision: 3.2, temperature: 42.1, pressure: 6.8, vibration: 1.2, status: 'normal', uptime: 8723 },
  { id: 'm02', name: '机床 #02', model: 'HF-2000', precision: 3.8, temperature: 43.5, pressure: 7.0, vibration: 1.4, status: 'normal', uptime: 9102 },
  { id: 'm03', name: '机床 #03', model: 'HF-3000', precision: 6.7, temperature: 51.2, pressure: 8.4, vibration: 2.8, status: 'warning', uptime: 6541 },
  { id: 'm04', name: '机床 #04', model: 'HF-2000', precision: 2.9, temperature: 40.8, pressure: 6.5, vibration: 1.1, status: 'normal', uptime: 12045 },
  { id: 'm05', name: '机床 #05', model: 'HF-5000', precision: 4.1, temperature: 45.0, pressure: 7.2, vibration: 1.6, status: 'normal', uptime: 3456 },
  { id: 'm06', name: '机床 #06', model: 'HF-3000', precision: 3.5, temperature: 44.2, pressure: 7.5, vibration: 1.8, status: 'normal', uptime: 7890 },
  { id: 'm07', name: '机床 #07', model: 'HF-3000', precision: 8.4, temperature: 55.8, pressure: 9.2, vibration: 3.5, status: 'abnormal', uptime: 11234 },
  { id: 'm08', name: '机床 #08', model: 'HF-2000', precision: 4.5, temperature: 43.9, pressure: 6.9, vibration: 1.5, status: 'normal', uptime: 5678 },
  { id: 'm09', name: '机床 #09', model: 'HF-5000', precision: 3.0, temperature: 41.5, pressure: 6.3, vibration: 1.0, status: 'normal', uptime: 2345 },
  { id: 'm10', name: '机床 #10', model: 'HF-3000', precision: 5.8, temperature: 48.7, pressure: 7.8, vibration: 2.3, status: 'warning', uptime: 9876 },
  { id: 'm11', name: '机床 #11', model: 'HF-2000', precision: 3.6, temperature: 42.8, pressure: 6.7, vibration: 1.3, status: 'normal', uptime: 15000 },
  { id: 'm12', name: '机床 #12', model: 'HF-5000', precision: 2.5, temperature: 39.8, pressure: 6.1, vibration: 0.9, status: 'normal', uptime: 1200 },
  { id: 'm13', name: '机床 #13', model: 'HF-3000', precision: 4.2, temperature: 44.5, pressure: 7.1, vibration: 1.7, status: 'normal', uptime: 7654 },
  { id: 'm14', name: '机床 #14', model: 'HF-2000', precision: 3.9, temperature: 43.1, pressure: 6.6, vibration: 1.4, status: 'normal', uptime: 10987 },
  { id: 'm15', name: '机床 #15', model: 'HF-5000', precision: 3.3, temperature: 41.2, pressure: 6.4, vibration: 1.1, status: 'normal', uptime: 5432 },
];

export function createInitialMachines(): Machine[] {
  return machineDefs.map((def) => ({
    ...def,
    history: generateHistory(def.precision, 2.0),
  }));
}

export function fluctuateMachine(machine: Machine): Machine {
  // Much smaller delta — status changes are rare, demo-friendly
  const delta = +(Math.random() - 0.5) * 0.6;
  const newPrecision = +(machine.precision + delta).toFixed(1);
  const newTemp = +(machine.temperature + (Math.random() - 0.5) * 0.4).toFixed(1);
  const newVib = +(machine.vibration + (Math.random() - 0.5) * 0.12).toFixed(1);

  // Hysteresis: require stronger evidence to change status
  let newStatus: Machine['status'] = machine.status;
  if (newPrecision > 8.2) newStatus = 'abnormal';
  else if (newPrecision > 5.2 && machine.status === 'normal') newStatus = 'warning';
  else if (newPrecision > 8.5 && machine.status === 'warning') newStatus = 'abnormal';
  else if (newPrecision < 4.8 && machine.status === 'warning') newStatus = 'normal';
  else if (newPrecision < 7.5 && machine.status === 'abnormal') newStatus = 'warning';
  else newStatus = machine.status;

  const newHistory = [
    ...machine.history.slice(1),
    {
      time: new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' }),
      value: newPrecision,
    },
  ];

  return {
    ...machine,
    precision: newPrecision,
    temperature: newTemp,
    vibration: newVib,
    status: newStatus,
    history: newHistory,
  };
}
