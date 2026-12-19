import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import DashboardOverview from './pages/DashboardOverview';
import PlayerManagement from './pages/PlayerManagement';
import MatchAnalytics from './pages/MatchAnalytics';
import PerformanceEvaluation from './pages/PerformanceEvaluation';
import AiPrediction from './pages/AiPrediction';
import PlayerComparison from './pages/PlayerComparison';
import PerformanceInsights from './pages/PerformanceInsights';
import DataManagement from './pages/DataManagement';
import AboutProject from './pages/AboutProject';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [selectedPlayerId, setSelectedPlayerId] = useState(null);
  const [selectedMatchId, setSelectedMatchId] = useState(null);
  const [refreshKey, setRefreshKey] = useState(0);
  const [isRefreshing, setIsRefreshing] = useState(false);

  function handleRefresh() {
    setIsRefreshing(true);
    setRefreshKey(prev => prev + 1);
    setTimeout(() => setIsRefreshing(false), 600);
  }

  function handleSelectPlayer(id, targetTab = 'evaluation') {
    setSelectedPlayerId(id);
    setActiveTab(targetTab);
  }

  function handleSelectMatch(id) {
    setSelectedMatchId(id);
    setActiveTab('matches');
  }

  return (
    <div className="min-h-screen bg-[#0B0F19] text-gray-100 flex">
      {/* Sidebar Navigation */}
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab}
        isMobileOpen={isMobileOpen}
        setIsMobileOpen={setIsMobileOpen}
      />

      {/* Main Content Area */}
      <div className="flex-1 lg:pl-72 flex flex-col min-w-0">
        <Navbar 
          activeTab={activeTab} 
          setIsMobileOpen={setIsMobileOpen}
          onRefresh={handleRefresh}
          isRefreshing={isRefreshing}
        />

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          {activeTab === 'dashboard' && (
            <DashboardOverview 
              key={refreshKey}
              onSelectPlayer={(id) => handleSelectPlayer(id, 'evaluation')}
              onSelectMatch={handleSelectMatch}
              setActiveTab={setActiveTab}
            />
          )}

          {activeTab === 'players' && (
            <PlayerManagement 
              key={refreshKey}
              onSelectPlayer={(id) => handleSelectPlayer(id, 'evaluation')}
              initialSelectedId={selectedPlayerId}
            />
          )}

          {activeTab === 'matches' && (
            <MatchAnalytics 
              key={refreshKey}
              selectedMatchId={selectedMatchId}
              onSelectPlayer={(id) => handleSelectPlayer(id, 'evaluation')}
            />
          )}

          {activeTab === 'evaluation' && (
            <PerformanceEvaluation 
              key={refreshKey}
              initialPlayerId={selectedPlayerId}
            />
          )}

          {activeTab === 'prediction' && (
            <AiPrediction 
              key={refreshKey}
            />
          )}

          {activeTab === 'comparison' && (
            <PlayerComparison 
              key={refreshKey}
            />
          )}

          {activeTab === 'insights' && (
            <PerformanceInsights 
              key={refreshKey}
              onSelectPlayer={(id) => handleSelectPlayer(id, 'evaluation')}
            />
          )}

          {activeTab === 'data' && (
            <DataManagement 
              key={refreshKey}
              onDataMutated={handleRefresh}
            />
          )}

          {activeTab === 'about' && (
            <AboutProject />
          )}
        </main>
      </div>
    </div>
  );
}
