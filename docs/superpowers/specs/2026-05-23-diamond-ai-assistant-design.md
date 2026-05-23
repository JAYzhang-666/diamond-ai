# 人造钻石精工企业 AI 助手前端设计文档

**日期**: 2026-05-23
**状态**: 已确认

---

## 一、项目概述

为人造钻石精工企业构建制造业 AI 助手前端界面。纯前端项目，所有数据均通过 Mock 模拟。核心目标是展示视觉冲击力与丝滑交互体验。

### 核心痛点解决

- **精度监控滞后**：实时看板让异常秒级感知，替代人工巡检
- **日报依赖人工**：AI 每日自动生成分析报告，零人工触发
- **数据查询门槛高**：自然语言问答，维护人员无需学习复杂查询系统

---

## 二、技术栈

| 类别 | 选择 | 理由 |
|------|------|------|
| 框架 | React 18 + TypeScript | 生态丰富，类型安全 |
| 样式 | Tailwind CSS | 原子化 CSS，快速构建 |
| 图表 | ECharts 5 | 工业数据可视化首选，大数据量性能好 |
| 动效 | Framer Motion 11 | React 原生动画库，声明式 API |
| 图标 | Lucide React | 轻量，图标选择丰富 |
| 构建 | Vite | 快速开发体验 |

---

## 三、架构设计

### 3.1 整体架构

单页应用（SPA），侧边栏 + Tab 状态驱动模块切换，不使用 React Router。所有模块共享全局 Mock 数据上下文。

```
项目结构：
src/
├── components/          # 通用组件
│   ├── layout/          # Sidebar, TopBar, Layout
│   ├── ui/              # 基础 UI（仪表盘、卡片、按钮等）
│   └── shared/          # 可复用业务组件
├── modules/             # 三大业务模块
│   ├── dashboard/       # 模块一：实时监控看板
│   ├── report/          # 模块二：AI 日报
│   └── assistant/       # 模块三：智能问答助手
├── data/                # Mock 数据 & 类型定义
├── hooks/               # 自定义 Hooks
├── context/             # React Context（全局状态）
├── utils/               # 工具函数
├── App.tsx
└── main.tsx
```

### 3.2 数据流

```
MockDataContext (全局)
├── machines: Machine[]       # 15台机床实时数据
├── reports: DailyReport[]    # 历史日报数据
├── events: Event[]           # 实时事件流
├── currentTab: Tab           # 当前激活模块
└── displayMode: Mode         # dashboard / desktop
        │
        ├── DashboardModule
        ├── ReportModule
        └── AssistantModule
```

### 3.3 页面布局

```
┌──────────────────────────────────────────────────────┐
│  ┌──────────┐  ┌──────────────────────────────────┐  │
│  │          │  │         顶部状态栏               │  │
│  │  侧边栏  │  ├──────────────────────────────────┤  │
│  │  (可折叠)│  │                                  │  │
│  │          │  │      主内容区                    │  │
│  │  Tab1    │  │    Framer Motion 切换过渡        │  │
│  │  Tab2    │  │                                  │  │
│  │  Tab3    │  │                                  │  │
│  └──────────┘  └──────────────────────────────────┘  │
└──────────────────────────────────────────────────────┘
```

---

## 四、全局设计语言

### 4.1 配色方案

| 角色 | 色值 | 用途 |
|------|------|------|
| 底色 | `#0A0E14` | 全局深色背景 |
| 面板色 | `#131820` | 卡片/面板背景 |
| 边框色 | `#1E2836` | 分割线/边框 |
| 钻石金 | `#D4AF37` | 主强调色、品牌元素 |
| 琥珀 | `#FFB347` | 预警色、次要强调 |
| 冰蓝 | `#4FC3F7` | 数据高亮、链接、趋势线 |
| 绿色 | `#00E676` | 正常状态、达标 |
| 黄色 | `#FFB347` | 预警状态 |
| 红色 | `#FF5252` | 异常状态、告警 |
| 文字主 | `#E0E6ED` | 主要文字 |
| 文字次 | `#8B95A5` | 次要文字 |

### 4.2 几何元素

- 六边形 / 菱形切割线装饰
- 钻石折射光效粒子（CSS animation，微弱浮动）
- 边框偶尔使用 45° 斜切角
- 选中态使用渐变发光边框

### 4.3 动效规范

| 场景 | 动效 | 时长 |
|------|------|------|
| 模块切换 | fade + translateY(8px) | 300ms ease-out |
| 数字变化 | count-up 滚动 | 600ms |
| 异常告警 | 红色脉冲呼吸灯 | 2s 循环 |
| 列表项入场 | stagger children, fade + slide up | 各 50ms 延迟 |
| 图表渲染 | ECharts 渐进动画 | 默认 |
| 悬停卡片 | scale(1.02) + glow shadow | 200ms |

### 4.4 字体

- 数字/数据：Tabular Nums（等宽数字），使用 `font-variant-numeric: tabular-nums`
- 中文：系统默认（PingFang SC / Microsoft YaHei）
- 标题使用 `font-light` + `tracking-wide`

---

## 五、模块详细设计

### 5.1 模块一：实时监控看板

**功能**：一眼看清全厂 15 台机床精度状态，异常即时感知。

**子组件**：

| 组件 | 描述 | 关键动效 |
|------|------|----------|
| `CentralGauge` | SVG 大型仪表盘，钻石切割造型外框，指针平滑缓动 | 精度变化时指针微震(200ms) |
| `MetricCards` | 达标率 / 运行中 / 异常数 三指标卡 | 数字 count-up，异常卡红色脉冲 |
| `PrecisionChart` | ECharts 折线图，多机床精度趋势叠加 | 异常区间红色半透明标注 |
| `MachineRanking` | 横向精度排行条，Top 10 | 前三名金色渐变条，末位红色 |
| `EventTimeline` | 实时事件流，最新事件从右滑入 | 异常事件红色光效 |
| `MachineGrid` | 15 台机床卡片网格（3x5 或 auto-fit） | 卡片呼吸灯、悬停放大 |
| `MachineDrawer` | 侧边抽屉，展示单台机床详情 | from-right slide + overlay |

**Mock 数据规则**：
- 15 台机床，包含型号（HF-2000、HF-3000、HF-5000）
- 精度范围正常 ≤5μm，预警 5-8μm，异常 >8μm
- 初始状态：12 台正常 + 2 台预警 + 1 台异常
- 每 5 秒随机微调数值，跨阈值时触发事件

### 5.2 模块二：AI 日报生成

**功能**：AI 基于历史数据每日自动生成分析报告，人无需手动操作。

**子组件**：

| 组件 | 描述 | 关键动效 |
|------|------|----------|
| `ReportTimeline` | 左侧纵向时间线，报告节点列表 | 节点 hover 发光，滚动加载 |
| `ReportHeader` | 日期、模型版本、操作按钮 | — |
| `AISummaryCard` | AI 生成的摘要，逐字出现 | 打字机效果（首次加载） |
| `KeyMetricsGrid` | 达标率/平均精度/同环比 卡片 | 数字 count-up |
| `AbnormalMachinesList` | 异常机床列表 + 偏差值 | stagger 列表动效 |
| `TrendPredictionChart` | ECharts 未来 48h 预测 + 置信区间 | 渐变填充动画 |
| `MachineAnalysisTable` | 逐台机床分析表格，可展开详情 | 行展开折叠动画 |

**Mock 数据规则**：
- 预置 7 天历史报告
- 当天默认为"已生成"状态，可手动触发"重新生成"
- 每份报告含：摘要、关键指标、异常列表、预测数据

### 5.3 模块三：智能问答助手

**功能**：维护人员使用自然语言查询数据、获取建议。

**子组件**：

| 组件 | 描述 | 关键动效 |
|------|------|----------|
| `ChatMessages` | 对话消息列表，支持 Markdown 渲染 | 新消息从下滑入，自动滚动 |
| `TypingIndicator` | AI 思考中指示器 | 三点跳动 + 状态文字 |
| `QuickQuestions` | 4 个预设问题按钮 | hover 微缩放 |
| `InlineChart` | AI 回复中嵌入的 mini 图表 | — |
| `ChatInput` | 输入框 + 发送按钮 | 发送按钮 disable/enable 过渡 |

**模拟对话逻辑**：
- 预设 ~8 组 Q&A，基于关键词匹配
- 命中：返回对应 mock 答案（含随机插入的当日数据）
- 未命中：返回通用 fallback 回答
- 响应延迟：0.8-1.5s 随机，模拟真实推理

**预设 Q&A 覆盖**：
- "哪台机床精度最低"
- "今天的达标率"
- "需要维护的机床"
- "精度趋势预测"
- "XX号机床的详细数据"
- "最近24小时的异常事件"
- "各型号机床精度对比"
- 通用 fallback

---

## 六、状态管理

### 6.1 Context 结构

```typescript
// MockDataContext
interface AppState {
  machines: Machine[];
  reports: DailyReport[];
  events: Event[];
  currentTab: 'dashboard' | 'report' | 'assistant';
  sidebarCollapsed: boolean;
  displayMode: 'dashboard' | 'desktop'; // 大屏模式 vs 桌面模式
}

// 数据刷新：setInterval 每 5 秒更新 machines 数据
// 事件推送：精度跨阈值时 push 新 event 到 events[]
```

### 6.2 组件状态

- 各模块内部状态（选中的报告日期、对话历史、展开的抽屉等）由组件自行管理
- 不引入 Zustand/Redux — 项目规模不需要

---

## 七、特殊视觉效果清单

| 效果 | 实现方式 | 位置 |
|------|----------|------|
| 钻石粒子背景 | CSS animation + 多个绝对定位的小菱形 div，透明度浮动 | 全局背景层 |
| 侧边栏选中的发光边框 | `box-shadow` + `border-image` 渐变 | Sidebar Tab |
| 异常脉冲呼吸灯 | `@keyframes pulse-red`，scale + opacity 循环 | 机床异常卡片 |
| 数字翻牌效果 | CSS `transform: rotateX` 半程翻转 | 指标卡片数字 |
| AI 打字机效果 | JS `setInterval` 逐字追加 | 日报摘要、AI 回复 |
| 骨架屏扫描线 | 伪元素 + `background: linear-gradient` 从左到右移动 | 加载中占位 |
| 图表暗色主题 | ECharts `dark` 主题 + 自定义配色 | 所有图表 |
| 页面切换粒子过渡 | Framer Motion `AnimatePresence` + 自定义变体 | 模块切换 |
| Toast 通知 | 右上角滑入，自动消失 | 异常告警、操作反馈 |

---

## 八、响应式说明

- 主要适配 1920x1080（大屏）和 1440x900（桌面）
- 低于 1280px 不做适配（企业内部工具，不面向移动端）
- 大屏模式下侧边栏自动折叠，主内容区最大化

---

## 九、不做的范围

- 不做真实后端接口对接
- 不做用户登录/权限系统
- 不做移动端适配
- 不做国际化（i18n）
- 不做 PDF 真实导出
- 不做 WebSocket 真实连接（用 setInterval 模拟实时推送）
