import React, { useState } from 'react';
import { Page } from './types.ts';
import Header from './components/Header.tsx';
import Footer from './components/Footer.tsx';
import Home from './pages/Home.tsx';
import EligibilityCheck from './pages/EligibilityCheck.tsx';
import Schemes from './pages/Schemes.tsx';
import Portals from './pages/Portals.tsx';
import ChatInterface from './pages/ChatInterface.tsx';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>(Page.HOME);

  const renderPage = () => {
    switch (currentPage) {
      case Page.HOME:
        return <Home onNavigate={setCurrentPage} />;
      case Page.ELIGIBILITY:
        return <EligibilityCheck />;
      case Page.SCHEMES:
        return <Schemes />;
      case Page.PORTALS:
        return <Portals />;
      case Page.CHAT:
        return <ChatInterface />;
      default:
        return <Home onNavigate={setCurrentPage} />;
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#f8fafc]">
      <Header currentPage={currentPage} onNavigate={setCurrentPage} />
      <main className="flex-grow">
        <div className="max-w-[1600px] mx-auto">
          {renderPage()}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default App;