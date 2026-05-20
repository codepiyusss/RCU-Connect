import React, { useState } from 'react';
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useToast } from '../context/ToastContext';

const CalendarPanel = ({ savedDates, toggleSavedDate }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [currentDate, setCurrentDate] = useState(new Date(2026, 2, 1)); // March 2026 to match sample data
  const { showToast } = useToast();

  const getDaysInMonth = (year, month) => new Date(year, month + 1, 0).getDate();
  const getFirstDayOfMonth = (year, month) => new Date(year, month, 1).getDay();

  const handlePrevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
  };

  const daysInMonth = getDaysInMonth(currentDate.getFullYear(), currentDate.getMonth());
  const firstDay = getFirstDayOfMonth(currentDate.getFullYear(), currentDate.getMonth());
  
  const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  
  // Create blank days for alignment
  const blanks = Array(firstDay).fill(null);
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);

  const handleDayClick = (dayStr) => {
    const isSaved = savedDates.includes(dayStr);
    toggleSavedDate(dayStr);
    if (!isSaved) {
      showToast(`Date ${dayStr} saved to calendar`, 'success');
    } else {
      showToast(`Date ${dayStr} removed from calendar`, 'info');
    }
  };

  const todayStr = '2026-03-09'; // Simulated today for the given data context

  return (
    <>
      <button 
        className="cal-fab"
        onClick={() => setIsOpen(!isOpen)}
        style={{
          position: 'fixed',
          bottom: '24px',
          left: '24px',
          width: '56px',
          height: '56px',
          borderRadius: '50%',
          background: 'var(--primary-purple)',
          color: 'white',
          boxShadow: '0 4px 15px rgba(124, 58, 237, 0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 90,
          transition: 'all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
          transform: isOpen ? 'scale(0)' : 'scale(1)'
        }}
        title="Open Calendar"
      >
        <CalendarIcon size={24} />
      </button>

      <div 
        className="calendar-panel glass-panel"
        style={{
          position: 'fixed',
          bottom: '24px',
          left: '24px',
          width: '320px',
          background: 'rgba(13, 6, 24, 0.95)',
          borderRadius: '16px',
          boxShadow: '0 20px 40px rgba(0,0,0,0.6)',
          zIndex: 90,
          transform: isOpen ? 'translateY(0) scale(1)' : 'translateY(100px) scale(0.9)',
          opacity: isOpen ? 1 : 0,
          pointerEvents: isOpen ? 'auto' : 'none',
          transition: 'all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
          transformOrigin: 'bottom left'
        }}
      >
        <div style={{
          padding: '16px',
          borderBottom: '1px solid var(--glass-border)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <h3 style={{ margin: 0, fontSize: '1.2rem', color: 'var(--primary-sky)' }}>Your Calendar</h3>
          <button onClick={() => setIsOpen(false)} style={{ color: 'var(--text-secondary)' }}>
            <X size={20} />
          </button>
        </div>

        <div style={{ padding: '20px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <button onClick={handlePrevMonth} className="cal-nav-btn"><ChevronLeft size={20} /></button>
            <div style={{ fontWeight: 600, fontSize: '1.1rem' }}>
              {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
            </div>
            <button onClick={handleNextMonth} className="cal-nav-btn"><ChevronRight size={20} /></button>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '8px', marginBottom: '8px' }}>
            {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map(day => (
              <div key={day} style={{ textAlign: 'center', fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 600 }}>{day}</div>
            ))}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '8px' }}>
            {blanks.map((_, i) => <div key={`blank-${i}`} />)}
            {days.map(day => {
              const monthStr = String(currentDate.getMonth() + 1).padStart(2, '0');
              const dayStr = String(day).padStart(2, '0');
              const fullDateStr = `${currentDate.getFullYear()}-${monthStr}-${dayStr}`;
              
              const isToday = fullDateStr === todayStr;
              const isSaved = savedDates.includes(fullDateStr);

              return (
                <button 
                  key={day}
                  onClick={() => handleDayClick(fullDateStr)}
                  className={`cal-day ${isToday ? 'today' : ''} ${isSaved ? 'saved' : ''}`}
                >
                  {day}
                  {isSaved && <div className="saved-indicator" />}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <style>{`
        .cal-fab:hover {
          background: #6d28d9;
          transform: scale(1.1) rotate(5deg) !important;
        }
        .cal-nav-btn {
          padding: 4px;
          border-radius: 4px;
          transition: background 0.2s;
        }
        .cal-nav-btn:hover {
          background: rgba(255,255,255,0.1);
        }
        .cal-day {
          width: 32px;
          height: 32px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
          font-size: 0.9rem;
          margin: 0 auto;
          position: relative;
          transition: all 0.2s;
          padding: 0;
          line-height: 1;
        }
        .cal-day:hover {
          background: rgba(255,255,255,0.1);
        }
        .cal-day.today {
          background: rgba(59, 130, 246, 0.2);
          color: var(--primary-sky);
          font-weight: 700;
          border: 1px solid rgba(59, 130, 246, 0.4);
        }
        .cal-day.saved {
          background: rgba(124, 58, 237, 0.2);
          color: white;
          border: 1px solid rgba(124, 58, 237, 0.5);
        }
        .saved-indicator {
          position: absolute;
          bottom: 2px;
          width: 4px;
          height: 4px;
          background: var(--primary-purple);
          border-radius: 50%;
        }

        @media (max-width: 640px) {
          .calendar-panel {
            width: calc(100vw - 48px);
          }
        }
      `}</style>
    </>
  );
};

export default CalendarPanel;
