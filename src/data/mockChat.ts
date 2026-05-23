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
