import { type ReactNode } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Sidebar from './Sidebar';
import TopBar from './TopBar';
import { useAppContext } from '../../hooks/useAppContext';
import { X } from 'lucide-react';
import DiamondParticles from '../shared/DiamondParticles';

function ToastContainer() {
  const { toasts, removeToast } = useAppContext();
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
  const { displayMode } = useAppContext();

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
