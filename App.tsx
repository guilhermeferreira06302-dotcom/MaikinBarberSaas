
import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import Home from './pages/Home';
import Services from './pages/Services';
import Schedule from './pages/Schedule';
import Payments from './pages/Payments';
import MaikinBio from './pages/MaikinBio';
import Espaco from './pages/Espaco';
import { AppTab, Service } from './types';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<AppTab>(AppTab.HOME);
  const [selectedService, setSelectedService] = useState<Service | null>(null);

  // Garante que a página comece no topo ao mudar de aba
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [activeTab]);

  const handleServiceSelect = (service: Service) => {
    setSelectedService(service);
    setActiveTab(AppTab.SCHEDULE);
  };

  const renderContent = () => {
    switch (activeTab) {
      case AppTab.HOME:
        return (
          <Home 
            onBookNow={() => setActiveTab(AppTab.SERVICES)} 
            onNavigateTo={setActiveTab}
          />
        );
      case AppTab.SERVICES:
        return <Services onSelectService={handleServiceSelect} />;
      case AppTab.SCHEDULE:
        return (
          <Schedule 
            selectedService={selectedService} 
            onGoToServices={() => setActiveTab(AppTab.SERVICES)}
          />
        );
      case AppTab.PAYMENTS:
        return <Payments onBack={() => setActiveTab(AppTab.HOME)} />;
      case AppTab.MAIKIN_BIO:
        return (
          <MaikinBio 
            onBack={() => setActiveTab(AppTab.HOME)} 
            onBookNow={() => setActiveTab(AppTab.SERVICES)} 
          />
        );
      case AppTab.ESPACO:
        return <Espaco onBack={() => setActiveTab(AppTab.HOME)} />;
      default:
        return <Home onBookNow={() => setActiveTab(AppTab.SERVICES)} onNavigateTo={setActiveTab} />;
    }
  };

  return (
    <Layout activeTab={activeTab} onTabChange={setActiveTab}>
      <div key={activeTab} className="animate-in fade-in slide-in-from-bottom-2 duration-500 ease-out">
        {renderContent()}
      </div>
    </Layout>
  );
};

export default App;
