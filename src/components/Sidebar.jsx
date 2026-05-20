import React from 'react';
import { sampleNotices } from '../data/sampleData';

import { X } from 'lucide-react';

const Sidebar = ({ isOpen, onNoticeClick, toggleSidebar }) => {
  if (!isOpen) {
    const latestNotice = sampleNotices[0];
    
    return (
      <div 
        className="glass-panel"
        style={{
          position: 'fixed',
          left: 0,
          top: '70px',
          bottom: 0,
          width: '32px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'flex-start',
          zIndex: 40,
          borderLeft: 'none',
          borderTop: 'none',
          borderBottom: 'none',
          overflow: 'hidden'
        }}
      >
        <div style={{
          writingMode: 'vertical-rl',
          textOrientation: 'mixed',
          padding: '24px 0',
          color: 'var(--primary-sky)',
          fontWeight: 600,
          letterSpacing: '2px',
          animation: 'pulse-vertical 3s infinite',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          gap: '12px'
        }} onClick={() => onNoticeClick(latestNotice)}>
          <span style={{ fontSize: '10px', opacity: 0.7 }}>LATEST</span>
          <span style={{ whiteSpace: 'nowrap' }}>{latestNotice.title}</span>
        </div>
        <style>{`
          @keyframes pulse-vertical {
            0% { transform: translateY(0); opacity: 0.8; }
            50% { transform: translateY(10px); opacity: 1; text-shadow: 0 0 8px var(--primary-sky); }
            100% { transform: translateY(0); opacity: 0.8; }
          }
        `}</style>
      </div>
    );
  }

  const getColors = (index) => {
    const colors = [
      { bg: 'rgba(250, 204, 21, 0.15)', border: 'rgba(250, 204, 21, 0.3)' }, // Yellow
      { bg: 'rgba(236, 72, 153, 0.15)', border: 'rgba(236, 72, 153, 0.3)' }, // Pink
      { bg: 'rgba(6, 182, 212, 0.15)', border: 'rgba(6, 182, 212, 0.3)' },  // Cyan
      { bg: 'rgba(168, 85, 247, 0.15)', border: 'rgba(168, 85, 247, 0.3)' }, // Lavender
      { bg: 'rgba(52, 211, 153, 0.15)', border: 'rgba(52, 211, 153, 0.3)' }, // Mint
      { bg: 'rgba(251, 146, 60, 0.15)', border: 'rgba(251, 146, 60, 0.3)' }, // Peach
    ];
    return colors[index % colors.length];
  };

  return (
      <div 
        className="glass-panel sidebar-container"
        style={{
          position: 'fixed',
          left: 0,
          top: '70px',
          bottom: 0,
          width: '260px',
          overflowY: 'auto',
          zIndex: 40,
          padding: '20px',
          borderLeft: 'none',
          borderTop: 'none',
          borderBottom: 'none',
          transition: 'transform 0.3s ease-in-out'
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', borderBottom: '1px solid var(--glass-border)', paddingBottom: '10px' }}>
          <h2 className="heading" style={{ fontSize: '1.2rem', margin: 0 }}>
            Board History
          </h2>
          <button className="mobile-close-btn" onClick={toggleSidebar} style={{ color: 'var(--text-secondary)' }}>
             <X size={20} />
          </button>
        </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {sampleNotices.map((notice, i) => {
          const color = getColors(i);
          const rotation = i % 2 === 0 ? '-1deg' : '1deg';
          
          return (
            <div 
              key={notice.id}
              onClick={() => onNoticeClick(notice)}
              style={{
                background: color.bg,
                border: `1px solid ${color.border}`,
                padding: '12px',
                borderRadius: '8px',
                cursor: 'pointer',
                transform: `rotate(${rotation})`,
                transition: 'transform 0.2s',
              }}
              className="history-card"
            >
              <div style={{ fontSize: '0.75rem', opacity: 0.7, marginBottom: '4px' }}>{notice.date}</div>
              <div className="handwritten" style={{ fontSize: '1.1rem', lineHeight: 1.2 }}>{notice.title}</div>
            </div>
          );
        })}
      </div>
      <style>{`
        .history-card:hover {
          transform: translateY(-2px) rotate(0deg) !important;
          box-shadow: 0 4px 12px rgba(0,0,0,0.2);
        }
        .mobile-close-btn { display: none; }
        @media (max-width: 640px) {
          .sidebar-container {
            width: 100% !important;
            background: rgba(13, 6, 24, 0.95) !important;
            backdrop-filter: blur(20px) !important;
          }
          .mobile-close-btn { display: block; }
        }
      `}</style>
    </div>
  );
};

export default Sidebar;
