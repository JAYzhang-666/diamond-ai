import { motion } from 'framer-motion';
import {
  LayoutDashboard,
  FileText,
  MessageSquare,
  Database,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Diamond,
} from 'lucide-react';
import { useAppContext } from '../../hooks/useAppContext';
import type { TabKey } from '../../data/types';
import { playTabSwitch } from '../../utils/sounds';

const tabs: { key: TabKey; label: string; icon: typeof LayoutDashboard }[] = [
  { key: 'dashboard', label: '实时监控', icon: LayoutDashboard },
  { key: 'report', label: 'AI 日报', icon: FileText },
  { key: 'assistant', label: '智能问答', icon: MessageSquare },
  { key: 'knowledge', label: '知识库', icon: Database },
  { key: 'library', label: '文献库', icon: BookOpen },
];

export default function Sidebar() {
  const { currentTab, setCurrentTab, sidebarCollapsed, toggleSidebar, machines } = useAppContext();

  const abnormalCount = machines.filter((m) => m.status === 'abnormal').length;
  const warningCount = machines.filter((m) => m.status === 'warning').length;

  return (
    <motion.aside
      animate={{ width: sidebarCollapsed ? 72 : 240 }}
      transition={{ duration: 0.2, ease: 'easeInOut' }}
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
              onClick={() => { setCurrentTab(key); playTabSwitch(); }}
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
