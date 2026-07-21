import React, { useState, useEffect } from 'react';
import Navigation, { Footer } from './components/Navigation';
import LandingPage from './components/LandingPage';
import AcademicsPage from './components/AcademicsPage';
import AdmissionsPage from './components/AdmissionsPage';
import FacultyPage from './components/FacultyPage';
import AlumniPage from './components/AlumniPage';
import PortalPage from './components/PortalPage';
import { NOTICES_DATA } from './data';
import { Notice } from './types';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('home');
  const [globalNotices, setGlobalNotices] = useState<Notice[]>([]);

  // Load and sync notices
  useEffect(() => {
    const savedNotices = localStorage.getItem('lmg_notices');
    if (savedNotices) {
      try {
        setGlobalNotices(JSON.parse(savedNotices));
      } catch (e) {
        setGlobalNotices(NOTICES_DATA);
      }
    } else {
      setGlobalNotices(NOTICES_DATA);
      localStorage.setItem('lmg_notices', JSON.stringify(NOTICES_DATA));
    }
  }, []);

  // Handler to post a notice from Teacher Portal
  const handleAddNotice = (newNotice: Notice) => {
    const updated = [newNotice, ...globalNotices];
    setGlobalNotices(updated);
    localStorage.setItem('lmg_notices', JSON.stringify(updated));
  };

  // Helper to trigger portal login directly
  const handleOpenPortal = () => {
    setActiveTab('portal');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderPage = () => {
    switch (activeTab) {
      case 'home':
        return <LandingPage onNavigate={(tabId) => setActiveTab(tabId)} />;
      case 'academics':
        return <AcademicsPage />;
      case 'admissions':
        return <AdmissionsPage />;
      case 'faculty':
        return <FacultyPage />;
      case 'alumni':
        return <AlumniPage />;
      case 'portal':
        return <PortalPage onAddNotice={handleAddNotice} />;
      default:
        return <LandingPage onNavigate={(tabId) => setActiveTab(tabId)} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-between font-sans selection:bg-yellow-200 selection:text-blue-900">
      <div>
        {/* Navigation bar */}
        <Navigation 
          activeTab={activeTab} 
          setActiveTab={setActiveTab} 
          onOpenPortal={handleOpenPortal} 
        />

        {/* Dynamic Main Stage */}
        <main className="animate-fade-in">
          {renderPage()}
        </main>
      </div>

      {/* Footer info links */}
      <Footer setActiveTab={setActiveTab} />
    </div>
  );
}
