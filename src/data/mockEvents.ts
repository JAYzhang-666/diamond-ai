import type { MachineEvent } from './types';

const eventTemplates: Omit<MachineEvent, 'id' | 'timestamp' | 'machineId' | 'machineName'>[] = [
  { message: '精度值恢复正常范围', severity: 'info', value: undefined },
  { message: '精度偏差 +{val}μm，进入预警区间', severity: 'warning', value: undefined },
  { message: '精度偏差 +{val}μm，超出安全阈值！', severity: 'critical', value: undefined },
  { message: '温度异常升高至 {val}°C', severity: 'warning', value: undefined },
  { message: '振动幅度增至 {val}mm/s', severity: 'warning', value: undefined },
  { message: '系统自检完成，状态正常', severity: 'info', value: undefined },
];

let eventCounter = 0;

export function generateEvent(
  machineId: string,
  machineName: string,
  type: 'precision_ok' | 'precision_warn' | 'precision_critical' | 'temp_warn' | 'vib_warn' | 'check_ok',
  value?: number
): MachineEvent {
  const templates: Record<string, number> = {
    precision_ok: 0,
    precision_warn: 1,
    precision_critical: 2,
    temp_warn: 3,
    vib_warn: 4,
    check_ok: 5,
  };
  const tmpl = eventTemplates[templates[type]];
  let msg = tmpl.message.replace('{val}', value?.toFixed(1) ?? '?');
  return {
    id: `evt-${++eventCounter}-${Date.now()}`,
    timestamp: Date.now(),
    machineId,
    machineName,
    message: msg,
    severity: tmpl.severity,
    value,
  };
}

export function createInitialEvents(machines: { id: string; name: string; status: string; precision: number }[]): MachineEvent[] {
  const events: MachineEvent[] = [];
  for (const m of machines) {
    if (m.status === 'abnormal') {
      events.push(generateEvent(m.id, m.name, 'precision_critical', m.precision));
    } else if (m.status === 'warning') {
      events.push(generateEvent(m.id, m.name, 'precision_warn', m.precision));
    }
  }
  events.push(generateEvent('', '系统', 'check_ok'));
  return events.sort((a, b) => b.timestamp - a.timestamp);
}
