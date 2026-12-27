import React, { useState } from 'react';
import { Header } from './components/Header';
import { BottomNav } from './components/BottomNav';
import { Dashboard } from './pages/Dashboard';
import { OrderTracking } from './pages/OrderTracking';
import { RouteOptimization } from './pages/RouteOptimization';
import { Alerts } from './pages/Alerts';
import { Prediction } from './pages/Prediction';

export default function App() {
  const [currentTab, setCurrentTab] = useState('dashboard');
  const [selectedOrder, setSelectedOrder] = useState<string | null>(null);
  const [viewPrediction, setViewPrediction] = useState(false);

  const handleTabChange = (tab: string) => {
    setCurrentTab(tab);
    // Reset specific states when changing main tabs
    if (tab !== 'tracking') {
      setViewPrediction(false);
    }
  };

  const renderContent = () => {
    switch (currentTab) {
      case 'dashboard':
        return (
          <Dashboard 
            setTab={handleTabChange} 
            setSelectedOrder={setSelectedOrder} 
          />
        );
      case 'tracking':
        if (viewPrediction) {
          return (
            <Prediction 
              orderId={selectedOrder} 
              goBack={() => setViewPrediction(false)} 
            />
          );
        }
        return (
          <OrderTracking 
            orderId={selectedOrder} 
            goBack={() => handleTabChange('dashboard')} 
            goToPrediction={() => setViewPrediction(true)}
          />
        );
      case 'optimize':
        return <RouteOptimization />;
      case 'alerts':
        return <Alerts />;
      default:
        return <Dashboard setTab={handleTabChange} setSelectedOrder={setSelectedOrder} />;
    }
  };

  // Determine header title
  const getTitle = () => {
    if (currentTab === 'dashboard') return 'Logistics Dashboard';
    if (currentTab === 'tracking') return viewPrediction ? 'Prediction Analysis' : 'Track Order';
    if (currentTab === 'optimize') return 'Route Optimization';
    if (currentTab === 'alerts') return 'Notifications';
    return 'Logistics App';
  };

  return (
    <div className="min-h-screen bg-gray-50 flex justify-center">
      <div className="w-full max-w-md bg-white min-h-screen shadow-2xl relative overflow-hidden flex flex-col">
        {/* Only show header if not in map view (Tracking/Optimization) to maximize space? 
            Actually, let's keep header but maybe transparent on map? 
            For simplicity, standard header everywhere except maybe tracking map if styled that way. 
            Let's keep it simple and consistent. */}
        <Header title={getTitle()} />
        
        <main className="flex-1 overflow-y-auto scrollbar-hide">
          {renderContent()}
        </main>

        <BottomNav currentTab={currentTab} setTab={handleTabChange} />
      </div>
    </div>
  );
}
