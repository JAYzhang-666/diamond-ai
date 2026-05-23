# 人造钻石精工企业 AI 助手 — 前端实现计划

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 构建纯前端制造业 AI 助手 SPA，含实时监控看板、AI 日报生成、智能问答助手三模块。

**Architecture:** React 18 + TypeScript + Vite 单页应用。侧边栏驱动 Tab 状态切换三模块，全局 AppContext 管理 mock 数据与 UI 状态，Framer Motion 负责模块切换与微交互动效，ECharts 负责所有图表渲染。

**Tech Stack:** React 18, TypeScript 5, Tailwind CSS 3, ECharts 5, Framer Motion 11, Lucide React, Vite 5

---

### Task 1: 项目脚手架搭建

**Files:**
- Create: `package.json`, `tsconfig.json`, `tsconfig.app.json`, `tsconfig.node.json`, `vite.config.ts`, `tailwind.config.js`, `postcss.config.js`, `index.html`

- [ ] **Step 1: 创建 package.json**

```json
{
  "name": "diamond-ai-assistant",
  "private": true,
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc -b && vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "echarts": "^5.5.0",
    "framer-motion": "^11.0.0",
    "lucide-react": "^0.400.0",
    "react": "^18.3.1",
    "react-dom": "^18.3.1",
    "react-markdown": "^9.0.0"
  },
  "devDependencies": {
    "@types/react": "^18.3.0",
    "@types/react-dom": "^18.3.0",
    "@vitejs/plugin-react": "^4.3.0",
    "autoprefixer": "^10.4.19",
    "postcss": "^8.4.38",
    "tailwindcss": "^3.4.4",
    "typescript": "^5.5.0",
    "vite": "^5.4.0"
  }
}
```

- [ ] **Step 2: 创建 vite.config.ts**

```typescript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
})
```

- [ ] **Step 3: 创建 tsconfig.json**

```json
{
  "files": [],
  "references": [
    { "path": "./tsconfig.app.json" },
    { "path": "./tsconfig.node.json" }
  ]
}
```

- [ ] **Step 4: 创建 tsconfig.app.json**

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "useDefineForClassFields": true,
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "skipLibCheck": true,
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "isolatedModules": true,
    "moduleDetection": "force",
    "noEmit": true,
    "jsx": "react-jsx",
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true
  },
  "include": ["src"]
}
```

- [ ] **Step 5: 创建 tsconfig.node.json**

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "lib": ["ES2023"],
    "module": "ESNext",
    "skipLibCheck": true,
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "isolatedModules": true,
    "moduleDetection": "force",
    "noEmit": true,
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true
  },
  "include": ["vite.config.ts"]
}
```

- [ ] **Step 6: 创建 tailwind.config.js**

```javascript
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'diamond-gold': '#D4AF37',
        'diamond-amber': '#FFB347',
        'diamond-ice': '#4FC3F7',
        'status-green': '#00E676',
        'status-red': '#FF5252',
        'surface-dark': '#0A0E14',
        'surface-panel': '#131820',
        'surface-border': '#1E2836',
        'text-primary': '#E0E6ED',
        'text-secondary': '#8B95A5',
      },
      fontFamily: {
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
    },
  },
  plugins: [],
}
```

- [ ] **Step 7: 创建 postcss.config.js**

```javascript
export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
}
```

- [ ] **Step 8: 创建 index.html**

```html
<!DOCTYPE html>
<html lang="zh-CN">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'><polygon points='16,2 30,16 16,30 2,16' fill='%23D4AF37'/></svg>" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>钻石精工 AI 助手</title>
  </head>
  <body class="bg-surface-dark">
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

- [ ] **Step 9: 安装依赖并验证**

```bash
cd /c/AIproject/prooo && npm install
```

Expected: 所有依赖安装成功，无报错。

---

### Task 2: 类型定义

**Files:**
- Create: `src/data/types.ts`

- [ ] **Step 1: 编写完整类型定义**

```typescript
// ========== 机床相关 ==========
export type MachineStatus = 'normal' | 'warning' | 'abnormal';
export type MachineModel = 'HF-2000' | 'HF-3000' | 'HF-5000';

export interface Machine {
  id: string;
  name: string;
  model: MachineModel;
  precision: number;          // μm，精度偏差值
  temperature: number;        // °C
  pressure: number;           // MPa
  vibration: number;          // mm/s
  status: MachineStatus;
  uptime: number;             // 运行小时数
  history: PrecisionPoint[];  // 最近 24h 精度历史（每小时一个点）
}

export interface PrecisionPoint {
  time: string;   // "HH:mm"
  value: number;
}

// ========== 事件相关 ==========
export type EventSeverity = 'info' | 'warning' | 'critical';

export interface MachineEvent {
  id: string;
  timestamp: number;           // Date.now()
  machineId: string;
  machineName: string;
  message: string;
  severity: EventSeverity;
  value?: number;
}

// ========== 日报相关 ==========
export interface DailyReport {
  id: string;
  date: string;                // "YYYY-MM-DD"
  status: 'generated' | 'generating';
  summary: string;
  keyMetrics: {
    complianceRate: number;    // 达标率 %
    avgPrecision: number;      // 平均精度 μm
    yoyChange: number;         // 同比变化 %
    momChange: number;         // 环比变化 %
  };
  abnormalMachines: {
    machineId: string;
    machineName: string;
    deviation: number;         // 偏差值 μm
    suggestion: string;
  }[];
  trendPrediction: {
    time: string;
    value: number;
    lower: number;             // 置信区间下界
    upper: number;             // 置信区间上界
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
```

---

### Task 3: Mock 数据

**Files:**
- Create: `src/data/mockMachines.ts`, `src/data/mockReports.ts`, `src/data/mockEvents.ts`, `src/data/mockChat.ts`, `src/data/index.ts`

- [ ] **Step 1: 创建机床 mock 数据 `src/data/mockMachines.ts`**

```typescript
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
  const delta = +(Math.random() - 0.5) * 1.4;
  const newPrecision = +(machine.precision + delta).toFixed(1);
  const newTemp = +(machine.temperature + (Math.random() - 0.5) * 1.0).toFixed(1);
  const newVib = +(machine.vibration + (Math.random() - 0.5) * 0.3).toFixed(1);

  let newStatus = machine.status;
  if (newPrecision > 8) newStatus = 'abnormal';
  else if (newPrecision > 5) newStatus = 'warning';
  else newStatus = 'normal';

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
```

- [ ] **Step 2: 创建事件 mock `src/data/mockEvents.ts`**

```typescript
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
```

- [ ] **Step 3: 创建日报 mock `src/data/mockReports.ts`**

```typescript
import type { DailyReport } from './types';

const summaries = [
  '今日全厂平均精度 4.2μm，达标率 93.3%，整体运行状态良好。#07 机床精度偏差较大(8.4μm)，已超出安全阈值，建议立即安排维护。#03、#10 处于预警状态，需关注切削液浓度及主轴跳动。未来48小时趋势预测显示整体精度保持稳定，但 #07 若无干预将持续恶化。',
  '全厂设备运行平稳，平均精度 3.9μm，达标率 95.0%。较昨日提升 0.3 个百分点。#07 机床经昨日维护后精度恢复至 5.1μm，仍在预警边缘，建议持续观察。未来48小时趋势乐观。',
  '今日达标率 90.2%，略低于周平均。#03 机床精度波动加大(6.9→7.5μm)，疑似刀具磨损。#10 温度持续偏高。#12 新机 HF-5000 表现优异，精度稳定在 2.5μm。预测显示明后两天 #03 有较大概率进入异常区间。',
  '全厂状态良好，达标率 96.0%，为本周最高。#07 维护后持续恢复，当前精度 4.8μm，已退出预警。#10 预警解除。三台 HF-5000 新机平均精度 3.0μm，显著优于老机型。趋势预测：未来48小时全厂精度稳中有升。',
  '达标率 88.7%，低于正常水平。#07 精度再度恶化至 7.8μm，疑似维护未完全解决问题。#03、#07、#10 三台预警。#14 振动异常增高。建议对 #07 进行深度检修，排查主轴系统。预测趋势下行，需尽快干预。',
  '全厂平均精度 4.5μm，达标率 91.0%。整体平稳。#05 新机 HF-5000 首次出现精度波动(4.1→4.8μm)。其余机床状态正常。趋势预测平稳，无异常预测点。',
  '达标率 94.5%，运行状态优秀。所有预警机床已恢复。#12 HF-5000 精度达本周最优 2.3μm。未来趋势持续向好。建议关注下周 #03、#10 定期保养时间窗。',
];

function generateMachineDetails(date: string): DailyReport['machineDetails'] {
  const names = [
    '机床 #01', '机床 #02', '机床 #03', '机床 #04', '机床 #05',
    '机床 #06', '机床 #07', '机床 #08', '机床 #09', '机床 #10',
    '机床 #11', '机床 #12', '机床 #13', '机床 #14', '机床 #15',
  ];
  const models: ('HF-2000' | 'HF-3000' | 'HF-5000')[] = [
    'HF-2000', 'HF-2000', 'HF-3000', 'HF-2000', 'HF-5000',
    'HF-3000', 'HF-3000', 'HF-2000', 'HF-5000', 'HF-3000',
    'HF-2000', 'HF-5000', 'HF-3000', 'HF-2000', 'HF-5000',
  ];
  const day = parseInt(date.split('-')[2], 10);

  return names.map((name, i) => {
    const base = models[i] === 'HF-5000' ? 2.8 : models[i] === 'HF-3000' ? 4.5 : 3.5;
    const variance = (Math.sin(day * 1.5 + i) * 2 + (Math.random() - 0.5) * 1.5);
    const todayPrecision = +(base + variance).toFixed(1);
    const yesterdayPrecision = +(base + variance + (Math.random() - 0.5) * 0.8).toFixed(1);
    const change = +(todayPrecision - yesterdayPrecision).toFixed(1);
    const status = todayPrecision > 8 ? 'abnormal' as const : todayPrecision > 5 ? 'warning' as const : 'normal' as const;

    return {
      machineId: `m${String(i + 1).padStart(2, '0')}`,
      machineName: name,
      model: models[i],
      todayPrecision,
      yesterdayPrecision,
      change,
      status,
      suggestion: status === 'abnormal'
        ? '立即安排深度检修，排查主轴系统'
        : status === 'warning'
          ? '检查切削液浓度，关注主轴跳动'
          : '按计划执行常规保养',
    };
  });
}

export function createInitialReports(): DailyReport[] {
  const reports: DailyReport[] = [];
  const today = new Date();

  for (let i = 6; i >= 0; i--) {
    const d = new Date(today.getTime() - i * 86400000);
    const dateStr = d.toISOString().split('T')[0];
    const details = generateMachineDetails(dateStr);
    const abnormal = details.filter((d) => d.status === 'abnormal' || d.status === 'warning');

    const predPoints = [];
    for (let h = 0; h <= 48; h += 4) {
      const base = 4.2 + Math.sin(h / 8) * 0.8;
      predPoints.push({
        time: `+${h}h`,
        value: +base.toFixed(1),
        lower: +(base - 0.8 - h * 0.02).toFixed(1),
        upper: +(base + 0.8 + h * 0.02).toFixed(1),
      });
    }

    reports.push({
      id: `report-${dateStr}`,
      date: dateStr,
      status: i === 0 ? 'generated' : 'generated',
      summary: summaries[6 - i],
      keyMetrics: {
        complianceRate: +(88 + Math.random() * 8).toFixed(1),
        avgPrecision: +(3.5 + Math.random() * 1.5).toFixed(1),
        yoyChange: +(-5 + Math.random() * 10).toFixed(1),
        momChange: +(-3 + Math.random() * 6).toFixed(1),
      },
      abnormalMachines: abnormal.map((a) => ({
        machineId: a.machineId,
        machineName: a.machineName,
        deviation: +(a.todayPrecision - 5).toFixed(1),
        suggestion: a.suggestion,
      })),
      trendPrediction: predPoints,
      machineDetails: details,
    });
  }

  return reports;
}
```

- [ ] **Step 4: 创建问答 mock `src/data/mockChat.ts`**

```typescript
import type { QAEntry, Machine, PrecisionPoint } from './types';

export const qaEntries: QAEntry[] = [
  {
    keywords: ['精度最低', '最差', '偏差最大', '哪台'],
    response: (machines: Machine[]) => {
      const sorted = [...machines].sort((a, b) => b.precision - a.precision);
      const worst = sorted[0];
      const second = sorted[1];
      return `今日精度最低的是 **${worst.name}**（${worst.model}），当前精度偏差 **${worst.precision}μm**，超出安全阈值 **${(worst.precision - 5).toFixed(1)}μm**。\n\n排名第二的是 ${second.name}，精度偏差 ${second.precision}μm。\n\n建议立即检查 ${worst.name} 的以下项目：\n- 切削液浓度及清洁度\n- 主轴径向跳动\n- 刀具磨损状态\n- 液压系统压力稳定性`;
    },
    hasChart: true,
  },
  {
    keywords: ['达标率', '合格率', '通过率'],
    response: (machines: Machine[]) => {
      const total = machines.length;
      const normal = machines.filter((m) => m.status === 'normal').length;
      const rate = ((normal / total) * 100).toFixed(1);
      return `今日全厂达标率为 **${rate}%**（${normal}/${total} 台达标）。\n\n| 状态 | 数量 |\n|------|------|\n| 正常 | ${normal} 台 |\n| 预警 | ${machines.filter((m) => m.status === 'warning').length} 台 |\n| 异常 | ${machines.filter((m) => m.status === 'abnormal').length} 台 |\n\n平均精度偏差 **${(machines.reduce((s, m) => s + m.precision, 0) / total).toFixed(1)}μm**。`;
    },
  },
  {
    keywords: ['维护', '保养', '修理', '需要'],
    response: (machines: Machine[]) => {
      const needsMaintenance = machines.filter((m) => m.status === 'abnormal' || m.status === 'warning');
      if (needsMaintenance.length === 0) {
        return '目前所有机床运行正常，暂无紧急维护需求。建议按计划执行常规保养即可。';
      }
      const list = needsMaintenance.map((m) => {
        const level = m.status === 'abnormal' ? '紧急' : '关注';
        return `- **${m.name}**（${m.model}）：精度 ${m.precision}μm | 状态：${level} | ${m.status === 'abnormal' ? '建议立即安排检修' : '建议本周内安排检查'}`;
      }).join('\n');
      return `以下机床需要维护关注：\n\n${list}\n\n共 ${needsMaintenance.length} 台机床需要不同程度的维护。`;
    },
  },
  {
    keywords: ['趋势', '预测', '未来', '走势'],
    response: () => {
      return '根据过去7天数据分析及模型预测，未来 **48 小时**全厂精度趋势如下：\n\n- **整体趋势**：稳中略降，预计平均精度波动在 4.0-4.8μm 之间\n- **需关注**：#07 若无干预，48h 内精度可能恶化至 9.5μm 左右\n- **积极信号**：#12 新机持续稳定，预计维持 2.5μm 以下\n\n置信区间随预测时间扩大，建议 24h 后根据最新数据重新评估。';
    },
  },
  {
    keywords: ['异常', '告警', '报警', '事件'],
    response: (machines: Machine[]) => {
      const abnormal = machines.filter((m) => m.status === 'abnormal' || m.status === 'warning');
      if (abnormal.length === 0) {
        return '最近24小时内无异常事件记录，全厂运行平稳。';
      }
      const list = abnormal.map((m) => {
        const icon = m.status === 'abnormal' ? '🔴' : '🟡';
        const time = new Date(Date.now() - Math.random() * 86400000).toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' });
        return `${icon} **${time}** — ${m.name}：精度偏差 ${m.precision}μm（${m.status === 'abnormal' ? '严重超标' : '预警区间'}）`;
      }).join('\n');
      return `最近24小时异常/预警事件：\n\n${list}`;
    },
  },
  {
    keywords: ['对比', '比较', '型号', '机型'],
    response: (machines: Machine[]) => {
      const hf2000 = machines.filter((m) => m.model === 'HF-2000');
      const hf3000 = machines.filter((m) => m.model === 'HF-3000');
      const hf5000 = machines.filter((m) => m.model === 'HF-5000');

      const avg = (list: Machine[]) => +(list.reduce((s, m) => s + m.precision, 0) / list.length).toFixed(1);

      return `各型号今日平均精度对比：\n\n| 型号 | 数量 | 平均精度 | 状态 |\n|------|------|----------|------|\n| HF-5000 | ${hf5000.length} | ${avg(hf5000)}μm | 优异 |\n| HF-2000 | ${hf2000.length} | ${avg(hf2000)}μm | 良好 |\n| HF-3000 | ${hf3000.length} | ${avg(hf3000)}μm | 一般 |\n\nHF-5000 为最新机型，精度表现显著优于其他型号。HF-3000 平均精度偏高，建议关注该型号的共性因素。`;
    },
  },
  {
    keywords: ['详细', '具体', '号机'],
    response: (machines: Machine[]) => {
      // Will be matched per machine number in logic
      const target = machines.find((m) => m.precision === Math.max(...machines.map((x) => x.precision)));
      if (!target) return '请指定具体机床编号，例如"#07号机床的详细数据"。';
      return `**${target.name}** 详细数据：\n\n| 指标 | 当前值 | 状态 |\n|------|--------|------|\n| 精度偏差 | ${target.precision}μm | ${target.status === 'abnormal' ? '异常' : target.status === 'warning' ? '预警' : '正常'} |\n| 温度 | ${target.temperature}°C | 正常 |\n| 压力 | ${target.pressure}MPa | 正常 |\n| 振动 | ${target.vibration}mm/s | ${target.vibration > 2.5 ? '偏高' : '正常'} |\n| 累计运行 | ${target.uptime}h | — |`;
    },
  },
  {
    keywords: [],
    response: () => {
      const tips = [
        '您可以尝试问我：\n- "今天哪台机床精度最低？"\n- "今天的达标率是多少？"\n- "哪些机床需要维护？"\n- "精度趋势预测如何？"\n- "各型号机床精度对比"',
        '抱歉，我暂时无法理解这个问题。请尝试用更具体的方式提问，例如"哪台机床精度最低"或"今天达标率是多少"。',
        '这个问题超出了我当前的知识范围。作为制造业AI助手，我可以帮您：\n- 查询机床实时精度数据\n- 分析每日达标率\n- 识别需要维护的设备\n- 预测精度趋势\n\n请尝试以上方向的提问。',
      ];
      return tips[Math.floor(Math.random() * tips.length)];
    },
  },
];

export function getInlineChartData(machines: Machine[], machineId?: string): { machineName: string; history: PrecisionPoint[] } | undefined {
  const target = machineId
    ? machines.find((m) => m.id === machineId)
    : [...machines].sort((a, b) => b.precision - a.precision)[0];
  if (!target) return undefined;
  return { machineName: target.name, history: target.history };
}
```

- [ ] **Step 5: 创建数据入口 `src/data/index.ts`**

```typescript
export type * from './types';
export { createInitialMachines, fluctuateMachine } from './mockMachines';
export { createInitialReports } from './mockReports';
export { generateEvent, createInitialEvents } from './mockEvents';
export { qaEntries, getInlineChartData } from './mockChat';
```

---

### Task 4: 工具函数与自定义 Hooks

**Files:**
- Create: `src/utils/formatters.ts`, `src/hooks/useCountUp.ts`, `src/hooks/useTypingEffect.ts`

- [ ] **Step 1: 创建工具函数 `src/utils/formatters.ts`**

```typescript
export function formatPrecision(value: number): string {
  return `${value.toFixed(1)}μm`;
}

export function formatPercent(value: number): string {
  return `${value.toFixed(1)}%`;
}

export function formatTemp(value: number): string {
  return `${value.toFixed(1)}°C`;
}

export function formatTimestamp(ts: number): string {
  const diff = Date.now() - ts;
  if (diff < 60000) return `${Math.floor(diff / 1000)}秒前`;
  if (diff < 3600000) return `${Math.floor(diff / 60000)}分钟前`;
  if (diff < 86400000) return `${Math.floor(diff / 3600000)}小时前`;
  return new Date(ts).toLocaleDateString('zh-CN');
}

export function getStatusColor(status: string): string {
  switch (status) {
    case 'normal': return '#00E676';
    case 'warning': return '#FFB347';
    case 'abnormal': return '#FF5252';
    default: return '#8B95A5';
  }
}

export function getStatusLabel(status: string): string {
  switch (status) {
    case 'normal': return '正常';
    case 'warning': return '预警';
    case 'abnormal': return '异常';
    default: return '未知';
  }
}
```

- [ ] **Step 2: 创建 useCountUp Hook `src/hooks/useCountUp.ts`**

```typescript
import { useState, useEffect, useRef } from 'react';

export function useCountUp(target: number, duration: number = 600) {
  const [value, setValue] = useState(0);
  const frameRef = useRef<number>(0);

  useEffect(() => {
    const startValue = value;
    const startTime = performance.now();

    function animate(now: number) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
      setValue(startValue + (target - startValue) * eased);

      if (progress < 1) {
        frameRef.current = requestAnimationFrame(animate);
      }
    }

    frameRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frameRef.current);
  }, [target, duration]);

  return value;
}
```

- [ ] **Step 3: 创建 useTypingEffect Hook `src/hooks/useTypingEffect.ts`**

```typescript
import { useState, useEffect, useRef } from 'react';

export function useTypingEffect(text: string, speed: number = 30, enabled: boolean = true) {
  const [displayed, setDisplayed] = useState('');
  const indexRef = useRef(0);

  useEffect(() => {
    if (!enabled || !text) {
      setDisplayed(text);
      return;
    }

    indexRef.current = 0;
    setDisplayed('');

    const timer = setInterval(() => {
      indexRef.current++;
      setDisplayed(text.slice(0, indexRef.current));
      if (indexRef.current >= text.length) {
        clearInterval(timer);
      }
    }, speed);

    return () => clearInterval(timer);
  }, [text, speed, enabled]);

  return displayed;
}
```

---

### Task 5: 全局 Context 与状态管理

**Files:**
- Create: `src/context/AppContext.tsx`, `src/hooks/useAppContext.ts`

- [ ] **Step 1: 创建 AppContext `src/context/AppContext.tsx`**

```typescript
import { createContext, useState, useCallback, useRef, useEffect, type ReactNode } from 'react';
import type { Machine, MachineEvent, DailyReport, TabKey, DisplayMode } from '../data/types';
import { createInitialMachines, fluctuateMachine, createInitialReports, generateEvent, createInitialEvents } from '../data';

interface AppState {
  machines: Machine[];
  reports: DailyReport[];
  events: MachineEvent[];
  currentTab: TabKey;
  sidebarCollapsed: boolean;
  displayMode: DisplayMode;
  toasts: Toast[];
}

export interface Toast {
  id: string;
  message: string;
  type: 'info' | 'warning' | 'error';
}

interface AppContextType extends AppState {
  setCurrentTab: (tab: TabKey) => void;
  toggleSidebar: () => void;
  setDisplayMode: (mode: DisplayMode) => void;
  addToast: (message: string, type: Toast['type']) => void;
  removeToast: (id: string) => void;
  regenerateReport: () => void;
}

export const AppContext = createContext<AppContextType | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [machines, setMachines] = useState<Machine[]>(() => createInitialMachines());
  const [reports, setReports] = useState<DailyReport[]>(() => createInitialReports());
  const [events, setEvents] = useState<MachineEvent[]>(() =>
    createInitialEvents(createInitialMachines().map((m) => ({ id: m.id, name: m.name, status: m.status, precision: m.precision })))
  );
  const [currentTab, setCurrentTab] = useState<TabKey>('dashboard');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [displayMode, setDisplayMode] = useState<DisplayMode>('desktop');
  const [toasts, setToasts] = useState<Toast[]>([]);

  const prevStatusRef = useRef<Map<string, string>>(new Map());

  useEffect(() => {
    const interval = setInterval(() => {
      setMachines((prev) => {
        const updated = prev.map((m) => fluctuateMachine(m));
        for (let i = 0; i < updated.length; i++) {
          const newM = updated[i];
          const oldStatus = prevStatusRef.current.get(newM.id) ?? 'normal';
          if (newM.status !== oldStatus) {
            const eventType =
              newM.status === 'abnormal'
                ? 'precision_critical'
                : newM.status === 'warning'
                  ? 'precision_warn'
                  : 'precision_ok';
            const evt = generateEvent(newM.id, newM.name, eventType as Parameters<typeof generateEvent>[2], newM.precision);
            setEvents((evts) => [evt, ...evts].slice(0, 50));
            if (newM.status === 'abnormal') {
              const toastMsg = `${newM.name} 精度异常：${newM.precision}μm`;
              setToasts((ts) => [
                { id: `toast-${Date.now()}`, message: toastMsg, type: 'error' },
                ...ts,
              ].slice(0, 5));
            }
          }
          prevStatusRef.current.set(newM.id, newM.status);
        }
        return updated;
      });
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const toggleSidebar = useCallback(() => setSidebarCollapsed((p) => !p), []);
  const addToast = useCallback((message: string, type: Toast['type']) => {
    const toast: Toast = { id: `toast-${Date.now()}`, message, type };
    setToasts((t) => [toast, ...t].slice(0, 5));
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== toast.id)), 4000);
  }, []);
  const removeToast = useCallback((id: string) => setToasts((t) => t.filter((x) => x.id !== id)), []);
  const regenerateReport = useCallback(() => {
    const today = new Date().toISOString().split('T')[0];
    setReports((prev) =>
      prev.map((r) => (r.date === today ? { ...r, status: 'generating' as const } : r))
    );
    setTimeout(() => {
      setReports((prev) =>
        prev.map((r) =>
          r.date === today ? { ...r, status: 'generated' as const, summary: r.summary + '\n\n[已更新] 基于最新数据重新生成。' } : r
        )
      );
      setToasts((t) => [
        ...t,
        { id: `toast-${Date.now()}`, message: '今日报告已重新生成', type: 'info' },
      ]);
    }, 3000);
  }, []);

  return (
    <AppContext.Provider
      value={{
        machines,
        reports,
        events,
        currentTab,
        sidebarCollapsed,
        displayMode,
        toasts,
        setCurrentTab,
        toggleSidebar,
        setDisplayMode,
        addToast,
        removeToast,
        regenerateReport,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}
```

- [ ] **Step 2: 创建 useAppContext Hook `src/hooks/useAppContext.ts`**

```typescript
import { useContext } from 'react';
import { AppContext } from '../context/AppContext';

export function useAppContext() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useAppContext must be used within AppProvider');
  return ctx;
}
```

---

### Task 6: 全局样式与 Tailwind 入口

**Files:**
- Create: `src/index.css`
- Modify: `tailwind.config.js` (already created in Task 1)

- [ ] **Step 1: 创建 `src/index.css`**

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

@import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600&display=swap');

@layer base {
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  body {
    font-family: -apple-system, BlinkMacSystemFont, 'Microsoft YaHei', 'PingFang SC', sans-serif;
    background-color: #0A0E14;
    color: #E0E6ED;
    overflow: hidden;
  }

  ::-webkit-scrollbar {
    width: 4px;
    height: 4px;
  }
  ::-webkit-scrollbar-track {
    background: transparent;
  }
  ::-webkit-scrollbar-thumb {
    background: #1E2836;
    border-radius: 2px;
  }
  ::-webkit-scrollbar-thumb:hover {
    background: #2E3846;
  }
}

@layer components {
  /* 异常脉冲呼吸灯 */
  .pulse-abnormal {
    animation: pulse-abnormal 2s ease-in-out infinite;
  }
  @keyframes pulse-abnormal {
    0%, 100% { box-shadow: 0 0 0 0 rgba(255, 82, 82, 0.6); }
    50% { box-shadow: 0 0 12px 2px rgba(255, 82, 82, 0.3); }
  }

  /* 预警脉冲 */
  .pulse-warning {
    animation: pulse-warning 2s ease-in-out infinite;
  }
  @keyframes pulse-warning {
    0%, 100% { box-shadow: 0 0 0 0 rgba(255, 179, 71, 0.5); }
    50% { box-shadow: 0 0 8px 1px rgba(255, 179, 71, 0.25); }
  }

  /* 正常状态指示灯 */
  .pulse-ok {
    animation: pulse-ok 3s ease-in-out infinite;
  }
  @keyframes pulse-ok {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.5; }
  }

  /* 骨架屏扫描线 */
  .skeleton-shimmer {
    background: linear-gradient(90deg, #131820 25%, #1E2836 50%, #131820 75%);
    background-size: 200% 100%;
    animation: shimmer 1.5s infinite;
  }
  @keyframes shimmer {
    0% { background-position: 200% 0; }
    100% { background-position: -200% 0; }
  }

  /* 钻石金边框发光 */
  .border-glow-gold {
    box-shadow: 0 0 8px rgba(212, 175, 55, 0.3), inset 0 0 8px rgba(212, 175, 55, 0.05);
  }

  /* 选中选项卡发光 */
  .tab-active-glow {
    box-shadow: 0 0 12px rgba(212, 175, 55, 0.4);
    border-image: linear-gradient(135deg, #D4AF37, #FFB347) 1;
  }
}

@layer utilities {
  .font-tabular {
    font-variant-numeric: tabular-nums;
  }

  /* 钻石切割几何角 */
  .clip-diamond {
    clip-path: polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%);
  }
}
```

---

### Task 7: 布局组件 — Sidebar, TopBar, Layout

**Files:**
- Create: `src/components/layout/Sidebar.tsx`, `src/components/layout/TopBar.tsx`, `src/components/layout/Layout.tsx`

- [ ] **Step 1: 创建 Sidebar `src/components/layout/Sidebar.tsx`**

```typescript
import { motion } from 'framer-motion';
import {
  LayoutDashboard,
  FileText,
  MessageSquare,
  ChevronLeft,
  ChevronRight,
  Diamond,
} from 'lucide-react';
import { useAppContext } from '../../hooks/useAppContext';
import type { TabKey } from '../../data/types';

const tabs: { key: TabKey; label: string; icon: typeof LayoutDashboard }[] = [
  { key: 'dashboard', label: '实时监控', icon: LayoutDashboard },
  { key: 'report', label: 'AI 日报', icon: FileText },
  { key: 'assistant', label: '智能问答', icon: MessageSquare },
];

export default function Sidebar() {
  const { currentTab, setCurrentTab, sidebarCollapsed, toggleSidebar, machines } = useAppContext();

  const abnormalCount = machines.filter((m) => m.status === 'abnormal').length;
  const warningCount = machines.filter((m) => m.status === 'warning').length;

  return (
    <motion.aside
      animate={{ width: sidebarCollapsed ? 72 : 240 }}
      transition={{ duration: 0.3, ease: 'easeInOut' }}
      className="h-screen bg-surface-panel border-r border-surface-border flex flex-col shrink-0 overflow-hidden relative z-20"
    >
      {/* Logo */}
      <div className="flex items-center gap-3 px-4 py-5 border-b border-surface-border">
        <div className="w-10 h-10 bg-diamond-gold/20 rounded-lg flex items-center justify-center shrink-0">
          <Diamond className="w-6 h-6 text-diamond-gold" />
        </div>
        {!sidebarCollapsed && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="overflow-hidden whitespace-nowrap"
          >
            <h1 className="text-sm font-semibold text-text-primary tracking-wide">钻石精工</h1>
            <p className="text-xs text-text-secondary">AI 智能制造助手</p>
          </motion.div>
        )}
      </div>

      {/* Tabs */}
      <nav className="flex-1 py-4 px-2 space-y-1">
        {tabs.map(({ key, label, icon: Icon }) => {
          const isActive = currentTab === key;
          return (
            <button
              key={key}
              onClick={() => setCurrentTab(key)}
              className={`w-full flex items-center gap-3 px-3 py-3 rounded-lg transition-all duration-200 group relative ${
                isActive
                  ? 'bg-diamond-gold/10 text-diamond-gold tab-active-glow'
                  : 'text-text-secondary hover:text-text-primary hover:bg-surface-border/50'
              }`}
            >
              <Icon className="w-5 h-5 shrink-0" />
              {!sidebarCollapsed && (
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-sm font-medium whitespace-nowrap"
                >
                  {label}
                </motion.span>
              )}
              {/* 预警角标 — dashboard tab */}
              {key === 'dashboard' && (abnormalCount > 0 || warningCount > 0) && (
                <span className={`ml-auto w-2 h-2 rounded-full ${abnormalCount > 0 ? 'bg-status-red pulse-abnormal' : 'bg-diamond-amber'}`} />
              )}
            </button>
          );
        })}
      </nav>

      {/* 底部 — 工厂健康度指示 */}
      {!sidebarCollapsed && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="px-4 py-4 border-t border-surface-border"
        >
          <p className="text-xs text-text-secondary mb-2">工厂健康度</p>
          <div className="flex items-center gap-2">
            <div className={`w-2 h-2 rounded-full ${abnormalCount > 0 ? 'bg-status-red pulse-abnormal' : warningCount > 0 ? 'bg-diamond-amber pulse-warning' : 'bg-status-green pulse-ok'}`} />
            <span className={`text-sm font-medium ${abnormalCount > 0 ? 'text-status-red' : warningCount > 0 ? 'text-diamond-amber' : 'text-status-green'}`}>
              {abnormalCount > 0 ? '需关注' : warningCount > 0 ? '轻微预警' : '运行良好'}
            </span>
          </div>
        </motion.div>
      )}

      {/* 折叠按钮 */}
      <button
        onClick={toggleSidebar}
        className="absolute -right-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-surface-border border border-surface-border flex items-center justify-center hover:bg-diamond-gold/20 hover:border-diamond-gold transition-colors"
      >
        {sidebarCollapsed ? <ChevronRight className="w-3 h-3 text-text-secondary" /> : <ChevronLeft className="w-3 h-3 text-text-secondary" />}
      </button>
    </motion.aside>
  );
}
```

- [ ] **Step 2: 创建 TopBar `src/components/layout/TopBar.tsx`**

```typescript
import { Bell, Maximize, Monitor } from 'lucide-react';
import { useAppContext } from '../../hooks/useAppContext';
import { motion, AnimatePresence } from 'framer-motion';

export default function TopBar() {
  const { displayMode, setDisplayMode, events } = useAppContext();
  const unreadCount = events.filter((e) => e.severity !== 'info').length;

  const now = new Date();
  const dateStr = now.toLocaleDateString('zh-CN', {
    year: 'numeric', month: '2-digit', day: '2-digit', weekday: 'short',
  });
  const timeStr = now.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' });

  return (
    <header className="h-14 bg-surface-panel border-b border-surface-border flex items-center justify-between px-6 shrink-0">
      <div className="flex items-center gap-4">
        <span className="text-sm text-text-secondary">{dateStr}</span>
        <span className="text-lg font-mono font-medium text-text-primary font-tabular">{timeStr}</span>
      </div>

      <div className="flex items-center gap-3">
        {/* 显示模式切换 */}
        <div className="flex bg-surface-dark rounded-lg p-0.5">
          <button
            onClick={() => setDisplayMode('desktop')}
            className={`p-1.5 rounded-md transition-colors ${displayMode === 'desktop' ? 'bg-diamond-gold/20 text-diamond-gold' : 'text-text-secondary hover:text-text-primary'}`}
            title="桌面模式"
          >
            <Monitor className="w-4 h-4" />
          </button>
          <button
            onClick={() => setDisplayMode('dashboard')}
            className={`p-1.5 rounded-md transition-colors ${displayMode === 'dashboard' ? 'bg-diamond-gold/20 text-diamond-gold' : 'text-text-secondary hover:text-text-primary'}`}
            title="大屏模式"
          >
            <Maximize className="w-4 h-4" />
          </button>
        </div>

        {/* 通知 */}
        <button className="relative p-2 rounded-lg hover:bg-surface-border transition-colors">
          <Bell className="w-4 h-4 text-text-secondary" />
          <AnimatePresence>
            {unreadCount > 0 && (
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0 }}
                className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-status-red text-white text-[10px] flex items-center justify-center font-mono"
              >
                {unreadCount}
              </motion.span>
            )}
          </AnimatePresence>
        </button>
      </div>
    </header>
  );
}
```

- [ ] **Step 3: 创建 Layout `src/components/layout/Layout.tsx`**

```typescript
import { type ReactNode } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Sidebar from './Sidebar';
import TopBar from './TopBar';
import { useAppContext } from '../../hooks/useAppContext';
import { useAppContext as useAppCtx } from '../../hooks/useAppContext';
import { X } from 'lucide-react';
import DiamondParticles from '../shared/DiamondParticles';

function ToastContainer() {
  const { toasts, removeToast } = useAppCtx();
  return (
    <div className="fixed top-16 right-6 z-50 space-y-2">
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, x: 50, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 50, scale: 0.95 }}
            className={`flex items-center gap-3 px-4 py-3 rounded-lg shadow-lg border min-w-[300px] ${
              toast.type === 'error'
                ? 'bg-status-red/10 border-status-red/30 text-status-red'
                : toast.type === 'warning'
                  ? 'bg-diamond-amber/10 border-diamond-amber/30 text-diamond-amber'
                  : 'bg-diamond-ice/10 border-diamond-ice/30 text-diamond-ice'
            }`}
          >
            <span className="text-sm flex-1">{toast.message}</span>
            <button onClick={() => removeToast(toast.id)} className="opacity-60 hover:opacity-100">
              <X className="w-3.5 h-3.5" />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}

export default function Layout({ children }: { children: ReactNode }) {
  const { displayMode, sidebarCollapsed } = useAppContext();

  return (
    <div className="h-screen w-screen flex overflow-hidden relative">
      <DiamondParticles />
      {displayMode !== 'dashboard' && <Sidebar />}
      <div className="flex-1 flex flex-col overflow-hidden">
        <TopBar />
        <main className="flex-1 overflow-y-auto overflow-x-hidden">
          {children}
        </main>
      </div>
      <ToastContainer />
    </div>
  );
}
```

---

### Task 8: 共享组件 — DiamondParticles 背景

**Files:**
- Create: `src/components/shared/DiamondParticles.tsx`

- [ ] **Step 1: 创建粒子背景组件**

```typescript
import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  size: number;
  opacity: number;
  speed: number;
  delay: number;
  drift: number;
}

export default function DiamondParticles() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const particles: Particle[] = [];
    const count = 20;

    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: 2 + Math.random() * 4,
        opacity: 0.03 + Math.random() * 0.06,
        speed: 20 + Math.random() * 40,
        delay: Math.random() * 5,
        drift: (Math.random() - 0.5) * 30,
      });
    }

    const container = containerRef.current;
    if (!container) return;

    container.innerHTML = '';
    particles.forEach((p) => {
      const el = document.createElement('div');
      el.className = 'absolute';
      el.style.cssText = `
        left: ${p.x}%;
        top: ${p.y}%;
        width: ${p.size}px;
        height: ${p.size}px;
        background: #D4AF37;
        opacity: ${p.opacity};
        transform: rotate(45deg);
        animation: diamond-float ${p.speed}s ${p.delay}s infinite ease-in-out;
        --drift: ${p.drift}px;
      `;
      container.appendChild(el);
    });

    const style = document.createElement('style');
    style.textContent = `
      @keyframes diamond-float {
        0%, 100% { transform: rotate(45deg) translate(0, 0); opacity: 0.03; }
        25% { transform: rotate(45deg) translate(var(--drift), -20px); opacity: 0.07; }
        50% { transform: rotate(45deg) translate(0, -40px); opacity: 0.05; }
        75% { transform: rotate(45deg) translate(calc(var(--drift) * -1), -20px); opacity: 0.06; }
      }
    `;
    container.appendChild(style);

    return () => { container.innerHTML = ''; };
  }, []);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
      aria-hidden="true"
    />
  );
}
```

---

### Task 9: UI 基础组件 — CountUp, MetricCard, Gauge, Toast

**Files:**
- Create: `src/components/ui/CountUp.tsx`, `src/components/ui/MetricCard.tsx`, `src/components/ui/Gauge.tsx`

- [ ] **Step 1: 创建 CountUp 数字组件 `src/components/ui/CountUp.tsx`**

```typescript
import { useCountUp } from '../../hooks/useCountUp';

interface Props {
  value: number;
  suffix?: string;
  decimals?: number;
  className?: string;
}

export default function CountUp({ value, suffix = '', decimals = 1, className = '' }: Props) {
  const display = useCountUp(value);
  return (
    <span className={`font-tabular ${className}`}>
      {display.toFixed(decimals)}{suffix}
    </span>
  );
}
```

- [ ] **Step 2: 创建 MetricCard 指标卡片 `src/components/ui/MetricCard.tsx`**

```typescript
import { motion } from 'framer-motion';
import CountUp from './CountUp';
import type { ReactNode } from 'react';

interface Props {
  label: string;
  value: number;
  suffix?: string;
  icon: ReactNode;
  trend?: 'up' | 'down' | 'neutral';
  trendValue?: string;
  alert?: boolean;
  className?: string;
}

export default function MetricCard({ label, value, suffix = '', icon, trend, trendValue, alert, className = '' }: Props) {
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      className={`bg-surface-panel border rounded-xl p-5 transition-shadow duration-200 ${
        alert
          ? 'border-status-red/40 pulse-abnormal'
          : 'border-surface-border hover:border-diamond-gold/30 hover:border-glow-gold'
      } ${className}`}
    >
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs text-text-secondary uppercase tracking-wider">{label}</span>
        <span className={`${alert ? 'text-status-red' : 'text-diamond-gold'}`}>{icon}</span>
      </div>
      <div className="flex items-baseline gap-1">
        <CountUp value={value} suffix={suffix} className="text-2xl font-semibold text-text-primary" />
      </div>
      {trend && trendValue && (
        <div className="flex items-center gap-1 mt-2">
          <span className={`text-xs ${trend === 'up' ? 'text-status-green' : trend === 'down' ? 'text-status-red' : 'text-text-secondary'}`}>
            {trend === 'up' ? '↑' : trend === 'down' ? '↓' : '→'} {trendValue}
          </span>
        </div>
      )}
    </motion.div>
  );
}
```

- [ ] **Step 3: 创建 SVG 仪表盘组件 `src/components/ui/Gauge.tsx`**

```typescript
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
  const angle = -180 + ratio * 180; // start at -180deg (left), sweep to 0deg (right)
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

  // Arc path: from -180deg to 0deg
  const arcPath = (() => {
    const startRad = Math.PI; // -180deg
    const endRad = 0;          // 0deg
    const x1 = centerX + radius * Math.cos(startRad);
    const y1 = centerY + radius * Math.sin(startRad);
    const x2 = centerX + radius * Math.cos(endRad);
    const y2 = centerY + radius * Math.sin(endRad);
    return `M ${x1} ${y1} A ${radius} ${radius} 0 0 1 ${x2} ${y2}`;
  })();

  return (
    <div className="relative inline-flex flex-col items-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        {/* Background arc */}
        <path
          d={arcPath}
          fill="none"
          stroke="#1E2836"
          strokeWidth="12"
          strokeLinecap="round"
        />
        {/* Colored arc up to value */}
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
        {/* Tick marks */}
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
        {/* Needle */}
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
        {/* Center dot */}
        <circle cx={centerX} cy={centerY} r="5" fill={c.dot} />
        {/* Outer diamond ring */}
        <polygon
          points={`${centerX},${centerY - radius - 8} ${centerX + 6},${centerY - radius - 2} ${centerX},${centerY - radius + 4} ${centerX - 6},${centerY - radius - 2}`}
          fill={c.arc}
          opacity="0.6"
        />
      </svg>
      {/* Center label */}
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
```

---

### Task 10: 监控看板子组件（上）— CentralGauge, MetricCards, PrecisionChart

**Files:**
- Create: `src/modules/dashboard/CentralGaugeSection.tsx`, `src/modules/dashboard/PrecisionChart.tsx`

- [ ] **Step 1: 创建 CentralGaugeSection `src/modules/dashboard/CentralGaugeSection.tsx`**

```typescript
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
      {/* 中央仪表盘 */}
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

      {/* 指标卡片 */}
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

      {/* 右侧装饰 — 钻石几何 */}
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
```

- [ ] **Step 2: 创建 PrecisionChart `src/modules/dashboard/PrecisionChart.tsx`**

```typescript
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
```

---

### Task 11: 监控看板子组件（下）— MachineRanking, EventTimeline, MachineGrid, MachineDrawer

**Files:**
- Create: `src/modules/dashboard/MachineRanking.tsx`, `src/modules/dashboard/EventTimeline.tsx`, `src/modules/dashboard/MachineGrid.tsx`, `src/modules/dashboard/MachineDrawer.tsx`

- [ ] **Step 1: 创建 MachineRanking `src/modules/dashboard/MachineRanking.tsx`**

```typescript
import { motion } from 'framer-motion';
import { useAppContext } from '../../hooks/useAppContext';
import { getStatusColor } from '../../utils/formatters';
import { TrendingUp } from 'lucide-react';

export default function MachineRanking() {
  const { machines } = useAppContext();
  const sorted = [...machines].sort((a, b) => a.precision - b.precision).slice(0, 10);

  return (
    <div className="bg-surface-panel border border-surface-border rounded-xl p-5">
      <h3 className="text-sm font-medium text-text-primary flex items-center gap-2 mb-4">
        <TrendingUp className="w-4 h-4 text-diamond-gold" />
        精度排行 (Top 10)
      </h3>
      <div className="space-y-2">
        {sorted.map((m, i) => {
          const rankColors = ['#D4AF37', '#C0C0C0', '#CD7F32'];
          const barColor = i < 3 ? rankColors[i] : getStatusColor(m.status);
          return (
            <motion.div
              key={m.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              className="flex items-center gap-3"
            >
              <span
                className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold font-mono shrink-0"
                style={{
                  backgroundColor: i < 3 ? `${barColor}20` : 'transparent',
                  color: barColor,
                }}
              >
                {i + 1}
              </span>
              <span className="text-xs text-text-secondary w-16 shrink-0">{m.name}</span>
              <div className="flex-1 h-2 bg-surface-dark rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${Math.min((m.precision / 10) * 100, 100)}%` }}
                  className="h-full rounded-full"
                  style={{ backgroundColor: barColor }}
                  transition={{ duration: 0.6, delay: i * 0.05 }}
                />
              </div>
              <span className="text-xs font-mono font-tabular w-12 text-right" style={{ color: m.status === 'abnormal' ? '#FF5252' : '#E0E6ED' }}>
                {m.precision.toFixed(1)}μm
              </span>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
```

- [ ] **Step 2: 创建 EventTimeline `src/modules/dashboard/EventTimeline.tsx`**

```typescript
import { motion, AnimatePresence } from 'framer-motion';
import { useAppContext } from '../../hooks/useAppContext';
import { formatTimestamp } from '../../utils/formatters';
import { AlertTriangle, Info, AlertCircle } from 'lucide-react';

const severityIcons = {
  info: Info,
  warning: AlertCircle,
  critical: AlertTriangle,
};

const severityStyles = {
  info: 'border-diamond-ice/30 text-diamond-ice',
  warning: 'border-diamond-amber/30 text-diamond-amber',
  critical: 'border-status-red/30 text-status-red',
};

export default function EventTimeline() {
  const { events } = useAppContext();
  const recentEvents = events.slice(0, 6);

  return (
    <div className="bg-surface-panel border border-surface-border rounded-xl p-5">
      <h3 className="text-sm font-medium text-text-primary flex items-center gap-2 mb-4">
        <AlertTriangle className="w-4 h-4 text-diamond-amber" />
        实时事件
      </h3>
      <div className="space-y-0">
        <AnimatePresence initial={false}>
          {recentEvents.map((evt, i) => {
            const Icon = severityIcons[evt.severity];
            return (
              <motion.div
                key={evt.id}
                initial={{ opacity: 0, x: 30, height: 0 }}
                animate={{ opacity: 1, x: 0, height: 'auto' }}
                exit={{ opacity: 0, x: -30 }}
                transition={{ duration: 0.3, delay: i === 0 ? 0 : 0 }}
                className={`flex items-center gap-3 py-2.5 border-l-2 pl-3 ${
                  i < recentEvents.length - 1 ? 'border-b border-surface-border/50' : ''
                } ${severityStyles[evt.severity]}`}
              >
                <Icon className="w-3.5 h-3.5 shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-text-primary truncate">{evt.message}</p>
                  <p className="text-[10px] text-text-secondary">{evt.machineName} · {formatTimestamp(evt.timestamp)}</p>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </div>
  );
}
```

- [ ] **Step 3: 创建 MachineGrid 和 MachineDrawer `src/modules/dashboard/MachineGrid.tsx`**

```typescript
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as echarts from 'echarts';
import { useAppContext } from '../../hooks/useAppContext';
import type { Machine } from '../../data/types';
import { getStatusColor, getStatusLabel, formatTemp, formatPrecision } from '../../utils/formatters';
import { X, Thermometer, Gauge, Vibrate } from 'lucide-react';
import { useEffect, useRef } from 'react';

// ---- MachineGrid ----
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
              {/* Mini sparkline */}
              <div className="mt-2 h-6">
                <MiniSparkline data={m.history.map((p) => p.value)} color={getStatusColor(m.status)} />
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Drawer */}
      <AnimatePresence>
        {selectedMachine && (
          <MachineDrawer machine={selectedMachine} onClose={() => setSelectedMachine(null)} />
        )}
      </AnimatePresence>
    </>
  );
}

// ---- MiniSparkline ----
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

// ---- MachineDrawer ----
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

          {/* 当前值 */}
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

          {/* 状态 */}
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

          {/* 趋势图 */}
          <div className="mb-4">
            <h3 className="text-sm font-medium text-text-primary mb-2">24h 精度趋势</h3>
            <div ref={chartRef} className="w-full h-56" />
          </div>
        </div>
      </motion.div>
    </>
  );
}
```

---

### Task 12: 监控看板模块组装

**Files:**
- Create: `src/modules/dashboard/DashboardModule.tsx`

- [ ] **Step 1: 组装 DashboardModule**

```typescript
import { motion } from 'framer-motion';
import CentralGaugeSection from './CentralGaugeSection';
import PrecisionChart from './PrecisionChart';
import MachineRanking from './MachineRanking';
import EventTimeline from './EventTimeline';
import MachineGrid from './MachineGrid';

export default function DashboardModule() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className="p-6 space-y-6"
    >
      <CentralGaugeSection />
      <div className="grid grid-cols-[2fr_1fr] gap-6">
        <PrecisionChart />
        <MachineRanking />
      </div>
      <div className="grid grid-cols-[1fr_2fr] gap-6">
        <EventTimeline />
        <MachineGrid />
      </div>
    </motion.div>
  );
}
```

---

### Task 13: AI 日报子组件（上）— ReportTimeline, ReportHeader, AISummaryCard

**Files:**
- Create: `src/modules/report/ReportTimeline.tsx`, `src/modules/report/AISummaryCard.tsx`, `src/modules/report/TrendPredictionChart.tsx`

- [ ] **Step 1: 创建 ReportTimeline `src/modules/report/ReportTimeline.tsx`**

```typescript
import { motion } from 'framer-motion';
import { useAppContext } from '../../hooks/useAppContext';
import { Calendar, Sparkles, Loader2 } from 'lucide-react';

interface Props {
  selectedDate: string;
  onSelect: (date: string) => void;
}

export default function ReportTimeline({ selectedDate, onSelect }: Props) {
  const { reports } = useAppContext();

  return (
    <div className="bg-surface-panel border border-surface-border rounded-xl p-5 h-full">
      <h3 className="text-sm font-medium text-text-primary flex items-center gap-2 mb-4">
        <Calendar className="w-4 h-4 text-diamond-gold" />
        报告时间线
      </h3>
      <div className="space-y-0 relative">
        {/* Vertical line */}
        <div className="absolute left-[11px] top-2 bottom-2 w-px bg-surface-border" />
        {[...reports].reverse().map((report, i) => {
          const isSelected = report.date === selectedDate;
          const isToday = report.date === new Date().toISOString().split('T')[0];
          return (
            <motion.button
              key={report.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.06 }}
              onClick={() => onSelect(report.date)}
              className={`w-full flex items-start gap-4 py-3 px-2 rounded-lg text-left transition-colors relative ${
                isSelected
                  ? 'bg-diamond-gold/5'
                  : 'hover:bg-surface-dark'
              }`}
            >
              {/* Dot */}
              <div className="relative z-10 shrink-0 mt-0.5">
                {report.status === 'generating' ? (
                  <Loader2 className="w-3.5 h-3.5 text-diamond-gold animate-spin" />
                ) : (
                  <div
                    className={`w-3.5 h-3.5 rounded-full border-2 ${
                      isSelected ? 'bg-diamond-gold border-diamond-gold' : 'bg-surface-panel border-surface-border'
                    }`}
                  />
                )}
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className={`text-sm font-medium ${isSelected ? 'text-diamond-gold' : 'text-text-primary'}`}>
                    {report.date}
                  </span>
                  {isToday && (
                    <span className="text-[10px] px-1.5 py-0.5 rounded bg-diamond-gold/20 text-diamond-gold">今天</span>
                  )}
                  {report.status === 'generating' && (
                    <span className="text-[10px] px-1.5 py-0.5 rounded bg-diamond-ice/20 text-diamond-ice flex items-center gap-1">
                      <Sparkles className="w-3 h-3" /> 生成中
                    </span>
                  )}
                </div>
                <p className="text-xs text-text-secondary mt-0.5 line-clamp-2">{report.summary.slice(0, 60)}...</p>
              </div>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
```

- [ ] **Step 2: 创建 AISummaryCard `src/modules/report/AISummaryCard.tsx`**

```typescript
import { motion } from 'framer-motion';
import { useTypingEffect } from '../../hooks/useTypingEffect';
import { Sparkles } from 'lucide-react';
import { useState, useEffect } from 'react';

interface Props {
  summary: string;
  status: 'generated' | 'generating';
}

export default function AISummaryCard({ summary, status }: Props) {
  const [hasAnimated, setHasAnimated] = useState(false);
  const typed = useTypingEffect(summary, 20, !hasAnimated && status === 'generated');

  useEffect(() => {
    if (typed === summary) {
      const t = setTimeout(() => setHasAnimated(true), 500);
      return () => clearTimeout(t);
    }
  }, [typed, summary]);

  if (status === 'generating') {
    return (
      <div className="bg-surface-panel border border-diamond-gold/30 rounded-xl p-5">
        <div className="flex items-center gap-2 mb-3">
          <Sparkles className="w-4 h-4 text-diamond-gold animate-pulse" />
          <span className="text-sm text-diamond-gold">AI 正在分析今日数据...</span>
        </div>
        <div className="space-y-2">
          <div className="h-3 skeleton-shimmer rounded w-full" />
          <div className="h-3 skeleton-shimmer rounded w-3/4" />
          <div className="h-3 skeleton-shimmer rounded w-5/6" />
        </div>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="bg-surface-panel border border-diamond-gold/20 rounded-xl p-5 border-glow-gold"
    >
      <div className="flex items-center gap-2 mb-3">
        <Sparkles className="w-4 h-4 text-diamond-gold" />
        <span className="text-sm font-medium text-diamond-gold">AI 综合评估</span>
        <span className="text-[10px] text-text-secondary bg-surface-dark px-2 py-0.5 rounded">自动生成</span>
      </div>
      <p className="text-sm text-text-primary leading-relaxed whitespace-pre-line">
        {hasAnimated ? summary : typed}
        {!hasAnimated && typed !== summary && (
          <span className="inline-block w-0.5 h-4 bg-diamond-gold ml-0.5 animate-pulse" />
        )}
      </p>
    </motion.div>
  );
}
```

- [ ] **Step 3: 创建 TrendPredictionChart `src/modules/report/TrendPredictionChart.tsx`**

```typescript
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
```

---

### Task 14: AI 日报子组件（下）与日报模块组装

**Files:**
- Create: `src/modules/report/KeyMetricsGrid.tsx`, `src/modules/report/AbnormalMachinesList.tsx`, `src/modules/report/MachineAnalysisTable.tsx`, `src/modules/report/ReportModule.tsx`

- [ ] **Step 1: 创建 KeyMetricsGrid `src/modules/report/KeyMetricsGrid.tsx`**

```typescript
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
```

- [ ] **Step 2: 创建 AbnormalMachinesList `src/modules/report/AbnormalMachinesList.tsx`**

```typescript
import { motion } from 'framer-motion';
import { AlertTriangle } from 'lucide-react';

interface Props {
  machines: {
    machineId: string;
    machineName: string;
    deviation: number;
    suggestion: string;
  }[];
}

export default function AbnormalMachinesList({ machines }: Props) {
  if (machines.length === 0) {
    return (
      <div className="bg-surface-panel border border-surface-border rounded-xl p-5 flex items-center justify-center h-full">
        <p className="text-sm text-text-secondary">无异常机床</p>
      </div>
    );
  }

  return (
    <div className="bg-surface-panel border border-surface-border rounded-xl p-5">
      <h3 className="text-sm font-medium text-text-primary flex items-center gap-2 mb-4">
        <AlertTriangle className="w-4 h-4 text-status-red" />
        需关注的机床
      </h3>
      <div className="space-y-3">
        {machines.map((m, i) => (
          <motion.div
            key={m.machineId}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="flex items-start gap-3 p-3 rounded-lg bg-status-red/5 border border-status-red/20"
          >
            <div className="w-8 h-8 rounded-lg bg-status-red/10 flex items-center justify-center shrink-0">
              <span className="text-xs font-mono text-status-red">{m.machineName.replace('机床 #', '')}</span>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium text-text-primary">{m.machineName}</span>
                <span className="text-xs font-mono text-status-red">+{m.deviation.toFixed(1)}μm</span>
              </div>
              <p className="text-xs text-text-secondary mt-0.5">{m.suggestion}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
```

- [ ] **Step 3: 创建 MachineAnalysisTable `src/modules/report/MachineAnalysisTable.tsx`**

```typescript
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { getStatusColor, getStatusLabel } from '../../utils/formatters';
import type { DailyReport } from '../../data/types';

type MachineDetail = DailyReport['machineDetails'][number];

export default function MachineAnalysisTable({ details }: { details: MachineDetail[] }) {
  const [expanded, setExpanded] = useState<string | null>(null);
  const sorted = [...details].sort((a, b) => {
    const statusOrder = { abnormal: 0, warning: 1, normal: 2 };
    return statusOrder[a.status] - statusOrder[b.status] || a.todayPrecision - b.todayPrecision;
  });

  return (
    <div className="bg-surface-panel border border-surface-border rounded-xl overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-surface-border text-left">
              <th className="py-3 px-4 text-xs text-text-secondary font-medium">编号</th>
              <th className="py-3 px-4 text-xs text-text-secondary font-medium">型号</th>
              <th className="py-3 px-4 text-xs text-text-secondary font-medium">今日精度</th>
              <th className="py-3 px-4 text-xs text-text-secondary font-medium">昨日精度</th>
              <th className="py-3 px-4 text-xs text-text-secondary font-medium">变化</th>
              <th className="py-3 px-4 text-xs text-text-secondary font-medium">状态</th>
              <th className="py-3 px-4 text-xs text-text-secondary font-medium">操作</th>
            </tr>
          </thead>
          <tbody>
            {sorted.map((d, i) => {
              const isExpanded = expanded === d.machineId;
              const rowBg = d.status === 'abnormal' ? 'bg-status-red/5' : d.status === 'warning' ? 'bg-diamond-amber/5' : '';
              return (
                <motion.tr
                  key={d.machineId}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: i * 0.03 }}
                >
                  <tr className={`border-b border-surface-border/50 ${rowBg}`}>
                    <td className="py-2.5 px-4 text-sm font-mono text-text-primary">{d.machineName}</td>
                    <td className="py-2.5 px-4 text-xs text-text-secondary">{d.model}</td>
                    <td className="py-2.5 px-4 text-sm font-mono font-tabular text-text-primary">{d.todayPrecision.toFixed(1)}μm</td>
                    <td className="py-2.5 px-4 text-sm font-mono font-tabular text-text-secondary">{d.yesterdayPrecision.toFixed(1)}μm</td>
                    <td className={`py-2.5 px-4 text-sm font-mono font-tabular ${d.change > 0 ? 'text-status-red' : d.change < 0 ? 'text-status-green' : 'text-text-secondary'}`}>
                      {d.change > 0 ? '+' : ''}{d.change.toFixed(1)}μm
                    </td>
                    <td className="py-2.5 px-4">
                      <span className="text-xs px-2 py-1 rounded-full" style={{ backgroundColor: getStatusColor(d.status) + '20', color: getStatusColor(d.status) }}>
                        {getStatusLabel(d.status)}
                      </span>
                    </td>
                    <td className="py-2.5 px-4">
                      <button
                        onClick={() => setExpanded(isExpanded ? null : d.machineId)}
                        className="p-1 rounded hover:bg-surface-border transition-colors"
                      >
                        {isExpanded ? <ChevronUp className="w-4 h-4 text-text-secondary" /> : <ChevronDown className="w-4 h-4 text-text-secondary" />}
                      </button>
                    </td>
                  </tr>
                  <AnimatePresence>
                    {isExpanded && (
                      <motion.tr
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className={`${rowBg}`}
                      >
                        <td colSpan={7} className="px-4 py-3">
                          <div className="text-xs text-text-secondary bg-surface-dark rounded-lg p-3">
                            <span className="text-diamond-gold font-medium">AI 建议：</span>
                            {d.suggestion}
                          </div>
                        </td>
                      </motion.tr>
                    )}
                  </AnimatePresence>
                </motion.tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
```

- [ ] **Step 4: 组装 ReportModule `src/modules/report/ReportModule.tsx`**

```typescript
import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { useAppContext } from '../../hooks/useAppContext';
import ReportTimeline from './ReportTimeline';
import AISummaryCard from './AISummaryCard';
import KeyMetricsGrid from './KeyMetricsGrid';
import AbnormalMachinesList from './AbnormalMachinesList';
import TrendPredictionChart from './TrendPredictionChart';
import MachineAnalysisTable from './MachineAnalysisTable';
import { FileDown, RefreshCw, Share2 } from 'lucide-react';

export default function ReportModule() {
  const { reports, addToast, regenerateReport } = useAppContext();
  const today = new Date().toISOString().split('T')[0];
  const [selectedDate, setSelectedDate] = useState(today);

  const report = useMemo(
    () => reports.find((r) => r.date === selectedDate) ?? reports[reports.length - 1],
    [reports, selectedDate]
  );

  if (!report) return null;

  const isToday = selectedDate === today;

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className="p-6 flex gap-6 h-[calc(100vh-56px)]"
    >
      {/* 左侧时间线 */}
      <div className="w-[260px] shrink-0">
        <ReportTimeline selectedDate={selectedDate} onSelect={setSelectedDate} />
      </div>

      {/* 右侧报告详情 */}
      <div className="flex-1 overflow-y-auto space-y-6">
        {/* 报告头部 */}
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-text-primary">{selectedDate} 日报</h2>
            <p className="text-xs text-text-secondary mt-1">
              AI 模型 v2.4 · {report.status === 'generated' ? '已生成' : '生成中'}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => { addToast('报告导出中...', 'info'); }}
              className="flex items-center gap-2 px-3 py-2 text-xs rounded-lg bg-surface-panel border border-surface-border text-text-secondary hover:text-text-primary hover:border-diamond-gold/30 transition-colors"
            >
              <FileDown className="w-3.5 h-3.5" /> 导出 PDF
            </button>
            <button
              onClick={() => { addToast('链接已复制', 'info'); }}
              className="flex items-center gap-2 px-3 py-2 text-xs rounded-lg bg-surface-panel border border-surface-border text-text-secondary hover:text-text-primary hover:border-diamond-gold/30 transition-colors"
            >
              <Share2 className="w-3.5 h-3.5" /> 分享
            </button>
            {isToday && (
              <button
                onClick={regenerateReport}
                className="flex items-center gap-2 px-3 py-2 text-xs rounded-lg bg-diamond-gold/10 border border-diamond-gold/30 text-diamond-gold hover:bg-diamond-gold/20 transition-colors"
              >
                <RefreshCw className="w-3.5 h-3.5" /> 重新生成
              </button>
            )}
          </div>
        </div>

        {/* AI 摘要 */}
        <AISummaryCard summary={report.summary} status={report.status} />

        {/* 关键指标 + 异常机床 */}
        <div className="grid grid-cols-[3fr_1fr] gap-6">
          <KeyMetricsGrid metrics={report.keyMetrics} />
          <AbnormalMachinesList machines={report.abnormalMachines} />
        </div>

        {/* 趋势预测 */}
        <TrendPredictionChart data={report.trendPrediction} />

        {/* 逐台分析表 */}
        <div>
          <h3 className="text-sm font-medium text-text-primary mb-3">逐台机床分析</h3>
          <MachineAnalysisTable details={report.machineDetails} />
        </div>
      </div>
    </motion.div>
  );
}
```

---

### Task 15: 智能问答子组件与模块组装

**Files:**
- Create: `src/modules/assistant/ChatMessages.tsx`, `src/modules/assistant/QuickQuestions.tsx`, `src/modules/assistant/ChatInput.tsx`, `src/modules/assistant/InlineMiniChart.tsx`, `src/modules/assistant/AssistantModule.tsx`

- [ ] **Step 1: 创建 QuickQuestions `src/modules/assistant/QuickQuestions.tsx`**

```typescript
import { motion } from 'framer-motion';
import { Zap, Target, Wrench, TrendingUp } from 'lucide-react';

const questions = [
  { text: '哪台机床精度最低？', icon: Zap },
  { text: '今天达标率是多少？', icon: Target },
  { text: '哪些机床需要维护？', icon: Wrench },
  { text: '精度趋势预测如何？', icon: TrendingUp },
];

interface Props {
  onAsk: (question: string) => void;
  disabled: boolean;
}

export default function QuickQuestions({ onAsk, disabled }: Props) {
  return (
    <div className="flex gap-2 flex-wrap">
      {questions.map((q) => (
        <motion.button
          key={q.text}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => onAsk(q.text)}
          disabled={disabled}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface-panel border border-surface-border text-xs text-text-secondary hover:text-diamond-gold hover:border-diamond-gold/30 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <q.icon className="w-3 h-3" />
          {q.text}
        </motion.button>
      ))}
    </div>
  );
}
```

- [ ] **Step 2: 创建 InlineMiniChart `src/modules/assistant/InlineMiniChart.tsx`**

```typescript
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
```

- [ ] **Step 3: 创建 ChatMessages + ChatInput + TypingIndicator `src/modules/assistant/ChatMessages.tsx`**

```typescript
import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import type { ChatMessage } from '../../data/types';
import { Sparkles, User } from 'lucide-react';
import InlineMiniChart from './InlineMiniChart';
import ReactMarkdown from 'react-markdown';

function TypingIndicator() {
  return (
    <div className="flex items-start gap-3 py-3">
      <div className="w-8 h-8 rounded-lg bg-diamond-gold/10 flex items-center justify-center shrink-0">
        <Sparkles className="w-4 h-4 text-diamond-gold" />
      </div>
      <div className="bg-surface-panel border border-surface-border rounded-xl px-4 py-3">
        <div className="flex items-center gap-1.5">
          <span className="text-xs text-text-secondary">正在检索数据</span>
          <span className="flex gap-0.5">
            {[0, 1, 2].map((i) => (
              <motion.span
                key={i}
                className="w-1 h-1 rounded-full bg-diamond-gold"
                animate={{ opacity: [0.3, 1, 0.3] }}
                transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }}
              />
            ))}
          </span>
        </div>
      </div>
    </div>
  );
}

export default function ChatMessages({ messages, isTyping }: { messages: ChatMessage[]; isTyping: boolean }) {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  return (
    <div className="flex-1 overflow-y-auto px-6 py-4 space-y-1">
      {messages.length === 0 && (
        <div className="flex items-center justify-center h-full">
          <div className="text-center">
            <Sparkles className="w-10 h-10 text-diamond-gold/30 mx-auto mb-3" />
            <p className="text-text-secondary text-sm">我是钻石精工 AI 助手</p>
            <p className="text-text-secondary text-xs mt-1">可以问我关于机床精度、达标率、维护建议等问题</p>
          </div>
        </div>
      )}
      {messages.map((msg) => (
        <motion.div
          key={msg.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className={`flex items-start gap-3 py-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
        >
          <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
            msg.role === 'assistant' ? 'bg-diamond-gold/10' : 'bg-diamond-ice/10'
          }`}>
            {msg.role === 'assistant' ? (
              <Sparkles className="w-4 h-4 text-diamond-gold" />
            ) : (
              <User className="w-4 h-4 text-diamond-ice" />
            )}
          </div>
          <div className={`max-w-[75%] ${msg.role === 'user' ? 'text-right' : ''}`}>
            <div className={`rounded-xl px-4 py-3 ${
              msg.role === 'user'
                ? 'bg-diamond-ice/10 border border-diamond-ice/20 text-text-primary'
                : 'bg-surface-panel border border-surface-border text-text-primary'
            }`}>
              <div className="text-sm leading-relaxed prose prose-invert prose-sm max-w-none">
                <ReactMarkdown>{msg.content}</ReactMarkdown>
              </div>
            </div>
            {msg.hasChart && msg.chartData && (
              <div className="mt-2 bg-surface-panel border border-surface-border rounded-xl p-3">
                <InlineMiniChart machineName={msg.chartData.machineName} history={msg.chartData.history} />
              </div>
            )}
          </div>
        </motion.div>
      ))}
      {isTyping && <TypingIndicator />}
      <div ref={bottomRef} />
    </div>
  );
}

export { TypingIndicator };
```

- [ ] **Step 4: 创建 ChatInput `src/modules/assistant/ChatInput.tsx`**

```typescript
import { useState, useRef, type KeyboardEvent } from 'react';
import { motion } from 'framer-motion';
import { Send } from 'lucide-react';

interface Props {
  onSend: (text: string) => void;
  disabled: boolean;
}

export default function ChatInput({ onSend, disabled }: Props) {
  const [input, setInput] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  const handleSend = () => {
    const text = input.trim();
    if (!text || disabled) return;
    onSend(text);
    setInput('');
    inputRef.current?.focus();
  };

  const handleKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="px-6 py-4 border-t border-surface-border bg-surface-dark/50">
      <div className="flex items-center gap-3">
        <div className="flex-1 relative">
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="输入你的问题..."
            disabled={disabled}
            className="w-full bg-surface-panel border border-surface-border rounded-xl px-4 py-3 text-sm text-text-primary placeholder-text-secondary focus:outline-none focus:border-diamond-gold/50 transition-colors disabled:opacity-50"
          />
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleSend}
          disabled={!input.trim() || disabled}
          className="p-3 rounded-xl bg-diamond-gold text-surface-dark disabled:opacity-30 disabled:cursor-not-allowed transition-opacity"
        >
          <Send className="w-4 h-4" />
        </motion.button>
      </div>
    </div>
  );
}
```

- [ ] **Step 5: 组装 AssistantModule `src/modules/assistant/AssistantModule.tsx`**

```typescript
import { useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import { useAppContext } from '../../hooks/useAppContext';
import ChatMessages from './ChatMessages';
import QuickQuestions from './QuickQuestions';
import ChatInput from './ChatInput';
import { qaEntries, getInlineChartData } from '../../data';
import type { ChatMessage } from '../../data/types';

export default function AssistantModule() {
  const { machines, addToast } = useAppContext();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isTyping, setIsTyping] = useState(false);

  const findAnswer = useCallback(
    (question: string): { content: string; hasChart: boolean } => {
      const lower = question.toLowerCase();
      // Check for specific machine number
      const machineMatch = question.match(/#(\d{1,2})/);
      if (machineMatch) {
        const num = machineMatch[1].padStart(2, '0');
        const m = machines.find((x) => x.id === `m${num}`);
        if (m) {
          const idx = qaEntries.findIndex((e) => e.keywords.includes('详细'));
          const resp = qaEntries[idx >= 0 ? idx : qaEntries.length - 1].response;
          return { content: resp([m]), hasChart: true };
        }
      }

      for (const entry of qaEntries) {
        if (entry.keywords.length === 0) continue; // skip fallback
        if (entry.keywords.some((kw) => lower.includes(kw))) {
          return { content: entry.response(machines), hasChart: entry.hasChart ?? false };
        }
      }

      const fallback = qaEntries[qaEntries.length - 1];
      return { content: fallback.response(machines), hasChart: false };
    },
    [machines]
  );

  const handleSend = useCallback(
    (text: string) => {
      const userMsg: ChatMessage = {
        id: `msg-${Date.now()}`,
        role: 'user',
        content: text,
        timestamp: Date.now(),
      };
      setMessages((prev) => [...prev, userMsg]);
      setIsTyping(true);

      const delay = 800 + Math.random() * 700;
      setTimeout(() => {
        const { content, hasChart } = findAnswer(text);
        const chartData = hasChart ? getInlineChartData(machines) : undefined;
        const aiMsg: ChatMessage = {
          id: `msg-${Date.now()}-ai`,
          role: 'assistant',
          content,
          timestamp: Date.now(),
          hasChart: !!chartData,
          chartData,
        };
        setMessages((prev) => [...prev, aiMsg]);
        setIsTyping(false);
      }, delay);
    },
    [findAnswer, machines]
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className="flex flex-col h-[calc(100vh-56px)]"
    >
      <ChatMessages messages={messages} isTyping={isTyping} />
      <div className="px-6 pb-3">
        <QuickQuestions onAsk={handleSend} disabled={isTyping} />
      </div>
      <ChatInput onSend={handleSend} disabled={isTyping} />
    </motion.div>
  );
}
```

---

### Task 16: App 入口与 main.tsx

**Files:**
- Create: `src/App.tsx`, `src/main.tsx`

- [ ] **Step 1: 创建 App.tsx**

```typescript
import { AnimatePresence } from 'framer-motion';
import { AppProvider } from './context/AppContext';
import { useAppContext } from './hooks/useAppContext';
import Layout from './components/layout/Layout';
import DashboardModule from './modules/dashboard/DashboardModule';
import ReportModule from './modules/report/ReportModule';
import AssistantModule from './modules/assistant/AssistantModule';

function AppContent() {
  const { currentTab } = useAppContext();

  return (
    <Layout>
      <AnimatePresence mode="wait">
        {currentTab === 'dashboard' && <DashboardModule key="dashboard" />}
        {currentTab === 'report' && <ReportModule key="report" />}
        {currentTab === 'assistant' && <AssistantModule key="assistant" />}
      </AnimatePresence>
    </Layout>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
```

- [ ] **Step 2: 创建 main.tsx**

```typescript
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
```

---

### Task 17: 最终验证与修复

- [ ] **Step 1: TypeScript 编译检查**

```bash
cd /c/AIproject/prooo && npx tsc -b --noEmit 2>&1 | head -50
```

Expected: No errors. Fix any type errors found.

- [ ] **Step 2: Vite 构建检查**

```bash
cd /c/AIproject/prooo && npx vite build 2>&1
```

Expected: Build succeeds with no errors.

- [ ] **Step 3: 启动开发服务器验证**

```bash
cd /c/AIproject/prooo && npx vite --host 0.0.0.0
```

Expected: Dev server starts, open browser to check:
1. Sidebar 三 Tab 切换流畅
2. 监控看板图表渲染正常
3. 日报打字机效果、时间线选择
4. 问答发送消息和回复
5. 5 秒数据刷新不报错

- [ ] **Step 4: 修复发现的问题并提交**

```bash
git add -A
git commit -m "feat: complete diamond AI assistant frontend implementation"
```

---

## Summary

- **16 个 Task**，约 30+ 个源文件
- 预计总耗时：2-3 小时（含调试）
- 无外部依赖接口，所有数据 mock
- 所有组件使用完整 TypeScript 类型
