import type { KBDocument } from './types';

export interface KBDocumentExt extends KBDocument {
  content: string;
  author: string;
  fileSize: string;
  vector: [number, number];
  cluster: string;
}

const categories = [
  { name: '技术规范', cluster: 'technical', color: '#4FC3F7' },
  { name: '操作手册', cluster: 'operation', color: '#D4AF37' },
  { name: '维护记录', cluster: 'maintenance', color: '#00E676' },
  { name: '研发资料', cluster: 'research', color: '#FFB347' },
  { name: '质量标准', cluster: 'quality', color: '#FF5252' },
];

const docTemplates: Omit<KBDocumentExt, 'id' | 'title' | 'content' | 'updatedAt'>[] = [
  { category: '技术规范', author: '张工', fileSize: '2.4 MB', vector: [0.12, 0.78], cluster: 'technical' },
  { category: '技术规范', author: '李工', fileSize: '1.8 MB', vector: [0.15, 0.82], cluster: 'technical' },
  { category: '技术规范', author: '张工', fileSize: '3.1 MB', vector: [0.09, 0.75], cluster: 'technical' },
  { category: '技术规范', author: '王工', fileSize: '0.9 MB', vector: [0.18, 0.80], cluster: 'technical' },
  { category: '技术规范', author: '李工', fileSize: '4.2 MB', vector: [0.11, 0.73], cluster: 'technical' },
  { category: '技术规范', author: '张工', fileSize: '1.5 MB', vector: [0.20, 0.85], cluster: 'technical' },
  { category: '技术规范', author: '赵工', fileSize: '2.7 MB', vector: [0.08, 0.77], cluster: 'technical' },
  { category: '操作手册', author: '王工', fileSize: '5.1 MB', vector: [0.45, 0.55], cluster: 'operation' },
  { category: '操作手册', author: '张工', fileSize: '3.3 MB', vector: [0.48, 0.58], cluster: 'operation' },
  { category: '操作手册', author: '李工', fileSize: '2.0 MB', vector: [0.42, 0.52], cluster: 'operation' },
  { category: '操作手册', author: '王工', fileSize: '6.4 MB', vector: [0.50, 0.60], cluster: 'operation' },
  { category: '操作手册', author: '赵工', fileSize: '1.2 MB', vector: [0.44, 0.50], cluster: 'operation' },
  { category: '操作手册', author: '张工', fileSize: '3.8 MB', vector: [0.47, 0.57], cluster: 'operation' },
  { category: '维护记录', author: '赵工', fileSize: '1.1 MB', vector: [0.75, 0.30], cluster: 'maintenance' },
  { category: '维护记录', author: '李工', fileSize: '0.8 MB', vector: [0.78, 0.33], cluster: 'maintenance' },
  { category: '维护记录', author: '王工', fileSize: '1.5 MB', vector: [0.72, 0.28], cluster: 'maintenance' },
  { category: '维护记录', author: '张工', fileSize: '2.2 MB', vector: [0.80, 0.35], cluster: 'maintenance' },
  { category: '维护记录', author: '赵工', fileSize: '0.6 MB', vector: [0.76, 0.25], cluster: 'maintenance' },
  { category: '研发资料', author: '张工', fileSize: '8.2 MB', vector: [0.30, 0.15], cluster: 'research' },
  { category: '研发资料', author: '李工', fileSize: '12.4 MB', vector: [0.33, 0.18], cluster: 'research' },
  { category: '研发资料', author: '王工', fileSize: '5.7 MB', vector: [0.28, 0.12], cluster: 'research' },
  { category: '研发资料', author: '赵工', fileSize: '9.1 MB', vector: [0.35, 0.20], cluster: 'research' },
  { category: '研发资料', author: '张工', fileSize: '3.5 MB', vector: [0.25, 0.10], cluster: 'research' },
  { category: '研发资料', author: '李工', fileSize: '7.8 MB', vector: [0.32, 0.16], cluster: 'research' },
  { category: '质量标准', author: '王工', fileSize: '1.9 MB', vector: [0.60, 0.90], cluster: 'quality' },
  { category: '质量标准', author: '赵工', fileSize: '3.2 MB', vector: [0.63, 0.93], cluster: 'quality' },
  { category: '质量标准', author: '张工', fileSize: '2.5 MB', vector: [0.58, 0.88], cluster: 'quality' },
  { category: '质量标准', author: '李工', fileSize: '4.0 MB', vector: [0.65, 0.95], cluster: 'quality' },
  { category: '质量标准', author: '王工', fileSize: '1.3 MB', vector: [0.55, 0.87], cluster: 'quality' },
  // Diamond-specific documents
  { category: '技术规范', author: '张工', fileSize: '5.2 MB', vector: [0.13, 0.79], cluster: 'technical' },
  { category: '技术规范', author: '陈工', fileSize: '3.7 MB', vector: [0.16, 0.81], cluster: 'technical' },
  { category: '操作手册', author: '刘工', fileSize: '2.8 MB', vector: [0.46, 0.56], cluster: 'operation' },
  { category: '操作手册', author: '陈工', fileSize: '4.5 MB', vector: [0.49, 0.59], cluster: 'operation' },
  { category: '维护记录', author: '刘工', fileSize: '1.7 MB', vector: [0.77, 0.31], cluster: 'maintenance' },
  { category: '维护记录', author: '陈工', fileSize: '2.1 MB', vector: [0.79, 0.34], cluster: 'maintenance' },
  { category: '研发资料', author: '陈工', fileSize: '11.3 MB', vector: [0.31, 0.17], cluster: 'research' },
  { category: '研发资料', author: '刘工', fileSize: '6.8 MB', vector: [0.34, 0.19], cluster: 'research' },
  { category: '研发资料', author: '周工', fileSize: '8.5 MB', vector: [0.29, 0.13], cluster: 'research' },
  { category: '质量标准', author: '陈工', fileSize: '2.3 MB', vector: [0.61, 0.91], cluster: 'quality' },
  { category: '质量标准', author: '刘工', fileSize: '3.6 MB', vector: [0.64, 0.94], cluster: 'quality' },
];

const titles: Record<string, string[]> = {
  technical: [
    'HF-2000 精密加工技术规范 v3.2',
    '金刚石微粉制备工艺标准',
    'CVD 沉积腔体参数规格书',
    '主轴系统装配精度要求',
    '液压系统调试技术规范',
    '冷却液循环系统设计标准',
    '超精密磨削工艺参数表',
    'HPHT 六面顶压机操作技术规范',
    '金刚石晶体定向切割精度标准',
    '激光刻蚀金刚石微槽工艺规范',
  ],
  operation: [
    'HF-3000 型机床操作手册',
    '金刚石切割机日常操作指南',
    '激光加工工作站安全规程',
    '精密研磨工序标准操作流程',
    '设备启停标准作业程序',
    '紧急停机与故障处理预案',
    '人造钻石抛光工序作业指导书',
    '金刚石分选与分级操作规范',
  ],
  maintenance: [
    '#07 机床主轴检修报告 2026-05',
    '#03 机床季度保养记录',
    '切削液更换与系统清洗记录',
    'HF-2000 系列振动异常分析',
    '月度精度校准汇总表',
    '金刚石合成腔体维护手册',
    'CVD 设备等离子体炬更换记录',
  ],
  research: [
    '人造钻石晶种定向生长研究',
    'MPCVD 工艺参数优化实验报告',
    '金刚石薄膜掺杂改性研究进展',
    '高温高压合成工艺改进方案',
    '大尺寸单晶生长速率分析',
    '新型触媒材料应用研究报告',
    'IIa 型无色钻石生长条件探索',
    '金刚石氮空位色心量子特性研究',
    '纳米金刚石在生物医学中的应用前景',
  ],
  quality: [
    '金刚石微粉粒度检测标准',
    '光学级金刚石透过率测试规范',
    '工业金刚石强度检验规程',
    '产品出货质量检验报告模板',
    'ISO 9001 质量管理体系文件',
    '宝石级钻石 4C 分级内部标准',
    '金刚石拉曼光谱纯度检测方法',
  ],
};

export const clusterColors: Record<string, string> = {
  technical: '#4FC3F7',
  operation: '#D4AF37',
  maintenance: '#00E676',
  research: '#FFB347',
  quality: '#FF5252',
};

export const clusterLabels: Record<string, string> = {
  technical: '技术规范',
  operation: '操作手册',
  maintenance: '维护记录',
  research: '研发资料',
  quality: '质量标准',
};

export function createKBDocuments(): KBDocumentExt[] {
  const docs: KBDocumentExt[] = [];
  let id = 0;

  for (const tmpl of docTemplates) {
    const titlePool = titles[tmpl.cluster] || titles.technical;
    const title = titlePool[id % titlePool.length];
    const date = new Date(2026, 4, 23 - Math.floor(Math.random() * 90));

    docs.push({
      ...tmpl,
      id: `kb-${String(++id).padStart(3, '0')}`,
      title,
      content: `${title}\n\n本文档为钻石精工企业内部${tmpl.category}文件。\n\n涉及内容涵盖：机床精度控制、金刚石加工工艺、设备维护保养等相关技术领域。\n\n版本：v${(Math.random() * 3 + 1).toFixed(1)}\n更新日期：${date.toISOString().split('T')[0]}\n作者：${tmpl.author}\n审核状态：已审核`,
      updatedAt: date.toISOString().split('T')[0],
    });
  }

  return docs;
}

export function computeSimilarity(query: string, doc: KBDocumentExt): number {
  const q = query.toLowerCase();
  const text = (doc.title + ' ' + doc.category + ' ' + doc.cluster).toLowerCase();
  const qWords = q.split(/\s+/).filter(Boolean);
  if (qWords.length === 0) return 0;

  let score = 0;
  for (const word of qWords) {
    if (text.includes(word)) score += 0.4;
    // Partial match bonus
    for (const tWord of text.split(/\s+/)) {
      if (tWord.includes(word) || word.includes(tWord)) score += 0.1;
    }
  }
  return Math.min(score, 1);
}

export interface ScoredDoc {
  doc: KBDocumentExt;
  score: number;
}

export function searchDocuments(query: string, docs: KBDocumentExt[], topK: number = 5): KBDocumentExt[] {
  if (!query.trim()) return [];
  const scored = docs.map((doc) => ({
    doc,
    score: computeSimilarity(query, doc),
  }));
  return scored
    .filter((s) => s.score > 0.05)
    .sort((a, b) => b.score - a.score)
    .slice(0, topK)
    .map((s) => s.doc);
}

export function searchDocumentsWithScores(query: string, docs: KBDocumentExt[], topK: number = 8): ScoredDoc[] {
  if (!query.trim()) return [];
  return docs
    .map((doc) => ({ doc, score: computeSimilarity(query, doc) }))
    .filter((s) => s.score > 0.03)
    .sort((a, b) => b.score - a.score)
    .slice(0, topK);
}

export { categories };
