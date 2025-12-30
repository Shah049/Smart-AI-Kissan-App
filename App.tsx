
import React, { useState } from 'react';
import { AppView } from './types';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import DiseaseDetector from './components/DiseaseDetector';
import IrrigationPlanner from './components/IrrigationPlanner';
import VoiceChatbot from './components/VoiceChatbot';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<AppView>(AppView.DASHBOARD);

  const renderView = () => {
    switch (currentView) {
      case AppView.DASHBOARD:
        return <Dashboard />;
      case AppView.DISEASE_DETECTION:
        return <DiseaseDetector />;
      case AppView.IRRIGATION:
        return <IrrigationPlanner />;
      case AppView.CHATBOT:
        return <VoiceChatbot />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col pb-20 md:pb-0">
      <Header currentView={currentView} setView={setCurrentView} />
      
      <main className="flex-1 overflow-x-hidden">
        {renderView()}
      </main>

      {/* Footer Branding */}
      <footer className="bg-white border-t py-8 px-4 text-center mt-auto hidden md:block">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between">
          <div className="flex items-center space-x-2 text-emerald-700 font-bold text-lg mb-4 md:mb-0">
            <i className="fa-solid fa-seedling"></i>
            <span>KissanDost AI</span>
          </div>
          <p className="text-slate-500 text-sm">
            Empowering Pakistani farmers with AI-driven insights for Wheat, Rice, Cotton, and Maize.
          </p>
          <div className="flex space-x-4 mt-4 md:mt-0">
            <a href="#" className="text-slate-400 hover:text-emerald-600"><i className="fa-brands fa-facebook"></i></a>
            <a href="#" className="text-slate-400 hover:text-emerald-600"><i className="fa-brands fa-whatsapp"></i></a>
            <a href="#" className="text-slate-400 hover:text-emerald-600"><i className="fa-brands fa-twitter"></i></a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
