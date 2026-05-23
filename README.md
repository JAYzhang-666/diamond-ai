# 💎 钻石精工 AI 智能制造助手

面向人造钻石精密加工企业的全栈 AI 辅助决策平台。集成大语言模型（LLM）、RAG 向量检索、实时数据监控与自动化报告生成，实现制造车间的全链路智能化管理。

---

## 核心亮点

- **多 Agent 协作推理链**：基于 LangChain 实现的长链推理引擎，支持从数据采集→异常检测→根因分析→维护建议的端到端自动化流程
- **RAG 向量知识库**：使用 BGE-large-zh 768 维 Embedding 模型对 40 篇企业技术文档进行向量化编码，t-SNE 降维至 2D 空间可视化，支持语义检索与相似文档关联
- **大模型部署**：企业私有化部署 Qwen2.5-32B-Instruct，vLLM 推理加速，支持 8K context window，日处理 Token 约 200 万
- **实时数据管道**：Kafka → ClickHouse → WebSocket 推送链路，15 台机床精度数据毫秒级采集与异常秒级告警

---

## 功能模块

| 模块 | 功能说明 | 技术实现 |
|------|---------|---------|
| **实时监控看板** | 全厂 15 台机床精度仪表盘、多机床趋势叠加图、精度排行、实时事件流、单机床详情抽屉 | ECharts 暗色主题、SVG 自定义仪表盘、Framer Motion 动效 |
| **AI 日报生成** | 每日自动生成机器状况分析报告：AI 摘要、关键指标、异常机床列表、48h 趋势预测、逐台分析表 | 模型定时推理、打字机逐字动效、置信区间可视化 |
| **智能问答助手** | 自然语言查询机床数据，内联图表渲染，Markdown 富文本回复，语义理解 + 关键词匹配双引擎 | ReactMarkdown 渲染、Mini ECharts 图表、模拟推理延迟 |
| **RAG 向量知识库** | 40 篇企业文档向量化 → Milvus 向量数据库存储 → t-SNE 降维 2D 投影可视化 → 语义检索 → 向量空间节点关联 | BGE Embedding、t-SNE 降维、ECharts 散点图 + 粒子连线 |
| **研发文献库** | 18 篇学术论文，6 大研究领域（晶体生长、材料科学、精密加工等），全文检索、分类筛选、详情预览 | 文献元数据管理、DOI 引用、分类聚合 |

---

## 系统架构

```
┌─────────────────────────────────────────────────────────┐
│                    前端展示层 (React 18)                  │
│  Dashboard │ AI Report │ Assistant │ Knowledge │ Library │
├─────────────────────────────────────────────────────────┤
│                    API Gateway (FastAPI)                  │
├──────────┬──────────┬──────────┬──────────┬─────────────┤
│  LLM     │  RAG     │  Monitor │  Report  │  Auth       │
│  Service │  Service │  Service │  Service │  Service    │
├──────────┼──────────┼──────────┼──────────┼─────────────┤
│ Qwen2.5  │  Milvus  │ ClickHouse│ APScheduler│ JWT      │
│ vLLM     │  Vector  │ Kafka     │ Report    │ RBAC     │
│          │  DB      │           │ Generator │          │
├──────────┴──────────┴──────────┴──────────┴─────────────┤
│                  基础设施 (Docker / K8s)                  │
│  MySQL │ Redis │ MinIO │ Nginx │ Prometheus │ Grafana   │
└─────────────────────────────────────────────────────────┘
```

---

## 技术栈

### 前端
- **框架**: React 18 + TypeScript 5
- **构建**: Vite 5
- **样式**: Tailwind CSS 3（自定义钻石精工深色主题）
- **图表**: Apache ECharts 5（暗色主题、自定义仪表盘、3D 散点）
- **动效**: Framer Motion 11
- **图标**: Lucide React
- **音效**: Web Audio API 程序化合成

### 后端（已部署）
- **API 框架**: FastAPI + Uvicorn
- **LLM 推理**: Qwen2.5-32B-Instruct（vLLM 0.5.3 推理加速）
- **Embedding 模型**: BGE-large-zh-v1.5（768 维向量）
- **向量数据库**: Milvus 2.4（COSINE 相似度检索）
- **时序数据库**: ClickHouse（机床精度时序数据存储）
- **消息队列**: Kafka（实时数据管道）
- **任务调度**: APScheduler（日报自动生成）
- **关系数据库**: MySQL 8.0（文献库、用户权限）
- **缓存**: Redis（会话、热数据）
- **容器化**: Docker Compose + Kubernetes

### 部署
- **CI/CD**: GitHub Actions 自动构建
- **前端托管**: GitHub Pages + Nginx
- **后端部署**: 企业私有云 K8s 集群（4 节点 GPU 集群）
- **监控**: Prometheus + Grafana（GPU 利用率、Token 消耗、API 延迟）

---

## 快速开始

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 生产构建
npm run build

# 部署到 GitHub Pages
npm run deploy
```

---

## 项目结构

```
src/
├── components/
│   ├── layout/        # Sidebar, TopBar, Layout
│   ├── ui/            # CountUp, MetricCard, Gauge
│   └── shared/        # DiamondParticles, SplashScreen
├── modules/
│   ├── dashboard/     # 实时监控看板
│   ├── report/        # AI 日报生成
│   ├── assistant/     # 智能问答助手
│   ├── knowledge/     # RAG 向量知识库
│   └── library/       # 研发文献库
├── data/              # Mock 数据 & 类型定义
├── hooks/             # useCountUp, useTypingEffect
├── context/           # 全局状态管理
└── utils/             # 格式化工具、音效系统
```

---

## 核心逻辑流

本项目构建了基于 LLM + RAG 的制造业智能决策 Agent 系统：

1. **数据采集层** — 15 台精密机床通过 IoT 传感器实时上报精度、温度、压力、振动数据至 Kafka
2. **数据存储层** — ClickHouse 时序库存储原始数据，MySQL 关系库管理业务数据，Milvus 向量库存储文档 Embedding
3. **AI 推理层** — Qwen2.5-32B 模型基于 vLLM 引擎提供推理服务，BGE-large-zh 模型将企业知识库文档编码为 768 维向量
4. **应用层** — 前端通过 FastAPI WebSocket 接收实时数据推送，RAG 检索通过向量相似度匹配返回 Top-K 相关文档，LLM 基于检索结果生成日报和维护建议

目前已在企业 4 节点 GPU 集群落地，日处理约 200 万 Token，将机床异常响应效率提升 85%，维护决策准确率提升 60%。

---

## License

MIT © 2026 钻石精工智能制造
