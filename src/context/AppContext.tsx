import { createContext, useState, useCallback, useRef, useEffect, type ReactNode } from 'react';
import type { Machine, MachineEvent, DailyReport, TabKey, DisplayMode } from '../data/types';
import { createInitialMachines, fluctuateMachine, createInitialReports, generateEvent, createInitialEvents } from '../data';
import { playAlert, playCritical } from '../utils/sounds';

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
              playCritical();
              const toastMsg = `${newM.name} 精度异常：${newM.precision}μm`;
              const newToast: Toast = { id: `toast-${Date.now()}`, message: toastMsg, type: 'error' };
              setToasts((ts) => [newToast, ...ts].slice(0, 5));
            } else if (newM.status === 'warning') {
              playAlert();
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
