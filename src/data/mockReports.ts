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
