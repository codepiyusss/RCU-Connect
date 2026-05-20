import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import MainBoard from './components/MainBoard';
import Footer from './components/Footer';
import NoticeModal from './components/NoticeModal';
import ContactModal from './components/ContactModal';
import CalendarPanel from './components/CalendarPanel';
import { ToastProvider, useToast } from './context/ToastContext';
import { sampleNotices } from './data/sampleData';

const AppContent = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [activeNotice, setActiveNotice] = useState(null);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [savedDates, setSavedDates] = useState([]);
  const { showToast } = useToast();

  const handleShare = (notice) => {
    navigator.clipboard.writeText(`RCU Connect: ${notice.title} - ${window.location.href}`);
    showToast('Link copied to clipboard!', 'success');
  };

  const toggleSavedDate = (dateStr) => {
    setSavedDates(prev => {
      if (prev.includes(dateStr)) return prev.filter(d => d !== dateStr);
      return [...prev, dateStr];
    });
  };

  const handleSaveToCalendar = (notice) => {
    if (!savedDates.includes(notice.date)) {
      setSavedDates(prev => [...prev, notice.date]);
      showToast(`Saved "${notice.title}" to calendar`, 'success');
    } else {
      showToast('Already saved in calendar', 'info');
    }
  };

  return (
    <div className="app-container">
      <Navbar 
        toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} 
        onOpenContact={() => setIsContactOpen(true)}
      />
      
      <div style={{ display: 'flex', marginTop: '70px', minHeight: 'calc(100vh - 70px)' }}>
        <Sidebar 
          isOpen={isSidebarOpen} 
          onNoticeClick={setActiveNotice}
          toggleSidebar={() => setIsSidebarOpen(false)}
        />
        
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
          <MainBoard 
            notices={sampleNotices} 
            isSidebarOpen={isSidebarOpen}
            onNoticeClick={setActiveNotice}
            onSaveToCalendar={handleSaveToCalendar}
            onShare={handleShare}
          />
          <Footer />
        </div>
      </div>

      <CalendarPanel 
        savedDates={savedDates} 
        toggleSavedDate={toggleSavedDate} 
      />

      <NoticeModal 
        notice={activeNotice} 
        onClose={() => setActiveNotice(null)} 
      />

      <ContactModal 
        isOpen={isContactOpen} 
        onClose={() => setIsContactOpen(false)} 
      />
    </div>
  );
};

function App() {
  return (
    <ToastProvider>
      <AppContent />
    </ToastProvider>
  );
}

export default App;
