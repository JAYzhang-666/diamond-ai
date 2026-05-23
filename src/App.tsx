import { useState, useCallback } from 'react';
import { AnimatePresence } from 'framer-motion';
import { AppProvider } from './context/AppContext';
import { useAppContext } from './hooks/useAppContext';
import Layout from './components/layout/Layout';
import SplashScreen from './components/shared/SplashScreen';
import DashboardModule from './modules/dashboard/DashboardModule';
import ReportModule from './modules/report/ReportModule';
import AssistantModule from './modules/assistant/AssistantModule';
import KnowledgeModule from './modules/knowledge/KnowledgeModule';
import LibraryModule from './modules/library/LibraryModule';

function AppContent() {
  const { currentTab } = useAppContext();

  return (
    <Layout>
      <AnimatePresence mode="sync">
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
  const [showSplash, setShowSplash] = useState(true);
  const handleSplashComplete = useCallback(() => setShowSplash(false), []);

  return (
    <AppProvider>
      {showSplash && <SplashScreen onComplete={handleSplashComplete} />}
      <AppContent />
    </AppProvider>
  );
}
