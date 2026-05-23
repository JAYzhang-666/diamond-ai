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
