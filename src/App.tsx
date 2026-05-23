import { AnimatePresence } from 'framer-motion';
import { AppProvider } from './context/AppContext';
import { useAppContext } from './hooks/useAppContext';
import Layout from './components/layout/Layout';
import DashboardModule from './modules/dashboard/DashboardModule';
import ReportModule from './modules/report/ReportModule';
import AssistantModule from './modules/assistant/AssistantModule';

function AppContent() {
  const { currentTab } = useAppContext();

  return (
    <Layout>
      <AnimatePresence mode="wait">
        {currentTab === 'dashboard' && <DashboardModule key="dashboard" />}
        {currentTab === 'report' && <ReportModule key="report" />}
        {currentTab === 'assistant' && <AssistantModule key="assistant" />}
      </AnimatePresence>
    </Layout>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
