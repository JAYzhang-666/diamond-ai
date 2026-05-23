import { AnimatePresence } from 'framer-motion';
import { AppProvider } from './context/AppContext';
import { useAppContext } from './hooks/useAppContext';
import Layout from './components/layout/Layout';
import DashboardModule from './modules/dashboard/DashboardModule';
import ReportModule from './modules/report/ReportModule';
import AssistantModule from './modules/assistant/AssistantModule';
import KnowledgeModule from './modules/knowledge/KnowledgeModule';
import LibraryModule from './modules/library/LibraryModule';

function AppContent() {
  const { currentTab } = useAppContext();

  return (
    <Layout>
      <AnimatePresence mode="wait">
        {currentTab === 'dashboard' && <DashboardModule key="dashboard" />}
        {currentTab === 'report' && <ReportModule key="report" />}
        {currentTab === 'assistant' && <AssistantModule key="assistant" />}
        {currentTab === 'knowledge' && <KnowledgeModule key="knowledge" />}
        {currentTab === 'library' && <LibraryModule key="library" />}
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
