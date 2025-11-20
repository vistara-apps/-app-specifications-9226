import { useState } from 'react';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import SignalAlerts from './components/SignalAlerts';
import CrashRadar from './components/CrashRadar';
import PositionCalculator from './components/PositionCalculator';
import { PaymentProvider } from './contexts/PaymentContext';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');

  return (
    <PaymentProvider>
      <div className="min-h-screen bg-bg">
        <Header />
        
        <main className="max-w-6xl mx-auto px-4 md:px-6 py-6 md:py-8">
          {/* Tab Navigation */}
          <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
            <TabButton 
              active={activeTab === 'dashboard'} 
              onClick={() => setActiveTab('dashboard')}
            >
              Dashboard
            </TabButton>
            <TabButton 
              active={activeTab === 'signals'} 
              onClick={() => setActiveTab('signals')}
            >
              Signals
            </TabButton>
            <TabButton 
              active={activeTab === 'radar'} 
              onClick={() => setActiveTab('radar')}
            >
              Crash Radar
            </TabButton>
            <TabButton 
              active={activeTab === 'calculator'} 
              onClick={() => setActiveTab('calculator')}
            >
              Calculator
            </TabButton>
          </div>

          {/* Tab Content */}
          <div className="animate-fadeIn">
            {activeTab === 'dashboard' && <Dashboard />}
            {activeTab === 'signals' && <SignalAlerts />}
            {activeTab === 'radar' && <CrashRadar />}
            {activeTab === 'calculator' && <PositionCalculator />}
          </div>
        </main>
      </div>
    </PaymentProvider>
  );
}

function TabButton({ active, onClick, children }) {
  return (
    <button
      onClick={onClick}
      className={`px-4 py-2 rounded-lg font-medium text-sm whitespace-nowrap transition-all duration-200 ${
        active
          ? 'bg-primary text-bg shadow-glow'
          : 'bg-surface text-text-secondary hover:bg-surface-elevated'
      }`}
    >
      {children}
    </button>
  );
}

export default App;