// ========== 机床相关 ==========
export type MachineStatus = 'normal' | 'warning' | 'abnormal';
export type MachineModel = 'HF-2000' | 'HF-3000' | 'HF-5000';

export interface Machine {
  id: string;
  name: string;
  model: MachineModel;
  precision: number;
  temperature: number;
  pressure: number;
  vibration: number;
  status: MachineStatus;
  uptime: number;
  history: PrecisionPoint[];
}

export interface PrecisionPoint {
  time: string;
  value: number;
}

// ========== 事件相关 ==========
export type EventSeverity = 'info' | 'warning' | 'critical';

export interface MachineEvent {
  id: string;
  timestamp: number;
  machineId: string;
  machineName: string;
  message: string;
  severity: EventSeverity;
  value?: number;
}

// ========== 日报相关 ==========
export interface DailyReport {
  id: string;
  date: string;
  status: 'generated' | 'generating';
  summary: string;
  keyMetrics: {
    complianceRate: number;
    avgPrecision: number;
    yoyChange: number;
    momChange: number;
  };
  abnormalMachines: {
    machineId: string;
    machineName: string;
    deviation: number;
    suggestion: string;
  }[];
  trendPrediction: {
    time: string;
    value: number;
    lower: number;
    upper: number;
  }[];
  machineDetails: {
    machineId: string;
    machineName: string;
    model: MachineModel;
    todayPrecision: number;
    yesterdayPrecision: number;
    change: number;
    status: MachineStatus;
    suggestion: string;
  }[];
}

// ========== 问答相关 ==========
export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: number;
  hasChart?: boolean;
  chartData?: {
    machineName: string;
    history: PrecisionPoint[];
  };
}

export interface QAEntry {
  keywords: string[];
  response: (machines: Machine[]) => string;
  hasChart?: boolean;
}

// ========== 全局状态 ==========
export type TabKey = 'dashboard' | 'report' | 'assistant';
export type DisplayMode = 'dashboard' | 'desktop';
