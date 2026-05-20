import React, { useState, useMemo } from 'react';
import { Search, Filter } from 'lucide-react';
import StickyNote from './StickyNote';

const MainBoard = ({ notices, onNoticeClick, onSaveToCalendar, onShare, isSidebarOpen }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', ...new Set(notices.map(n => n.category))];

  const filteredNotices = useMemo(() => {
    return notices.filter(notice => {
      const matchesSearch = notice.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            notice.snippet.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = activeCategory === 'All' || notice.category === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [notices, searchQuery, activeCategory]);

  return (
    <main style={{
      marginLeft: isSidebarOpen ? '260px' : '32px',
      padding: '24px 28px',
      transition: 'margin-left 0.3s ease-in-out',
      minHeight: 'calc(100vh - 70px)',
      display: 'flex',
      flexDirection: 'column'
    }}>
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: '24px',
        flexDirection: 'column',
        gap: '16px'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
          <h1 className="heading" style={{ fontSize: '2.5rem', margin: 0, textShadow: '0 2px 10px rgba(0,0,0,0.5)' }}>Notice Board</h1>
          <div style={{
            background: 'var(--glass-bg)',
            backdropFilter: 'var(--glass-blur)',
            padding: '8px 16px',
            borderRadius: '20px',
            border: '1px solid var(--glass-border)',
            fontSize: '0.9rem',
            fontWeight: 500
          }}>
            Showing: <span style={{ color: 'var(--primary-sky)', fontWeight: 700 }}>{filteredNotices.length}</span>
          </div>
        </div>

        {/* Search and Filter Bar */}
        <div className="filter-bar" style={{
          display: 'flex',
          width: '100%',
          gap: '16px',
          alignItems: 'center',
          flexWrap: 'wrap',
          paddingBottom: '16px',
          borderBottom: '1px solid var(--glass-border)'
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            background: 'rgba(0,0,0,0.2)',
            border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: '999px',
            padding: '8px 16px',
            flex: '1 1 300px',
            minWidth: '250px'
          }}>
            <Search size={18} style={{ color: 'var(--text-secondary)', marginRight: '8px' }} />
            <input 
              type="text" 
              placeholder="Search notices..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                background: 'transparent',
                border: 'none',
                color: 'white',
                width: '100%',
                outline: 'none',
                fontFamily: 'inherit'
              }}
            />
          </div>

          <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: '4px' }} className="category-scroll">
            <div style={{ display: 'flex', alignItems: 'center', color: 'var(--text-secondary)', marginRight: '4px' }}>
              <Filter size={16} />
            </div>
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`category-pill ${activeCategory === cat ? 'active' : ''}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid-layout">
        {filteredNotices.length > 0 ? filteredNotices.map(notice => (
          <StickyNote 
            key={notice.id} 
            notice={notice} 
            onClick={onNoticeClick}
            onSaveToCalendar={onSaveToCalendar}
            onShare={onShare}
          />
        )) : (
          <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '60px 20px', color: 'var(--text-secondary)' }}>
            No notices found matching your criteria.
          </div>
        )}
      </div>

      <style>{`
        .grid-layout {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(210px, 1fr));
          gap: 22px;
          padding-bottom: 40px;
        }
        .category-pill {
          padding: 6px 16px;
          border-radius: 999px;
          border: 1px solid rgba(255,255,255,0.1);
          background: rgba(255,255,255,0.05);
          color: var(--text-secondary);
          white-space: nowrap;
          transition: all 0.2s;
          font-size: 0.85rem;
        }
        .category-pill:hover {
          background: rgba(255,255,255,0.1);
          color: white;
        }
        .category-pill.active {
          background: var(--primary-purple);
          border-color: var(--primary-purple);
          color: white;
          box-shadow: 0 0 10px rgba(124, 58, 237, 0.4);
        }
        .category-scroll::-webkit-scrollbar {
          height: 4px;
        }
        @media (max-width: 640px) {
          main {
            margin-left: 0 !important;
            padding: 20px 16px !important;
          }
          .grid-layout {
            grid-template-columns: repeat(2, 1fr) !important;
            gap: 16px;
          }
          .filter-bar {
            flex-direction: column;
            align-items: stretch !important;
          }
        }
      `}</style>
    </main>
  );
};

export default MainBoard;
