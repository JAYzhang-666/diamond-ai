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
