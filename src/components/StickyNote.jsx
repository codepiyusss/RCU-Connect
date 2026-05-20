import React, { useState } from 'react';
import { Calendar, Share2, Heart, Flame, ThumbsUp, Smile } from 'lucide-react';

const StickyNote = ({ notice, onClick, onSaveToCalendar, onShare }) => {
  const [activeReaction, setActiveReaction] = useState(null);

  const colors = [
    { bg: '#fef3c7', text: '#92400e', theme: 'amber' },    // Yellow/Amber
    { bg: '#fce7f3', text: '#9d174d', theme: 'pink' },     // Pink
    { bg: '#e0f2fe', text: '#075985', theme: 'sky' },      // Cyan/Sky
    { bg: '#f3e8ff', text: '#6b21a8', theme: 'purple' },   // Lavender
    { bg: '#d1fae5', text: '#065f46', theme: 'emerald' },  // Mint
    { bg: '#ffedd5', text: '#9a3412', theme: 'orange' },   // Peach
  ];

  // Deterministic color based on id
  const hash = notice.id.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
  const color = colors[hash % colors.length];
  const rotation = (hash % 5) - 2; // -2 to +2 degrees

  const handleReaction = (e, reaction) => {
    e.stopPropagation();
    if (activeReaction === reaction) {
      setActiveReaction(null);
    } else {
      setActiveReaction(reaction);
    }
  };

  return (
    <div 
      className="sticky-note"
      onClick={() => onClick(notice)}
      style={{
        background: color.bg,
        color: color.text,
        borderRadius: '2px 2px 2px 20px',
        padding: '24px 20px 16px',
        position: 'relative',
        transform: `rotate(${rotation}deg)`,
        boxShadow: '2px 4px 10px rgba(0,0,0,0.3)',
        display: 'flex',
        flexDirection: 'column',
        aspectRatio: '1 / 1',
        cursor: 'pointer',
        transition: 'all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1)',
      }}
    >
      {/* Magnet Clip */}
      <div style={{
        position: 'absolute',
        top: '-10px',
        left: '50%',
        transform: 'translateX(-50%)',
        width: '30px',
        height: '30px',
        background: 'radial-gradient(circle at 30% 30%, #e5e7eb, #9ca3af)',
        borderRadius: '50%',
        boxShadow: '0 4px 6px rgba(0,0,0,0.4), inset 0 2px 4px rgba(255,255,255,0.8)',
        zIndex: 10
      }}></div>
      
      {/* Folded corner effect */}
      <div style={{
        position: 'absolute',
        bottom: 0,
        left: 0,
        width: '24px',
        height: '24px',
        background: 'linear-gradient(to right top, transparent 50%, rgba(0,0,0,0.1) 50%)',
        borderRadius: '0 0 0 20px'
      }}></div>

      <div style={{ flex: 1, overflow: 'hidden' }}>
        <h3 className="handwritten" style={{ 
          fontSize: '1.6rem', 
          lineHeight: 1.1, 
          marginBottom: '12px',
          display: '-webkit-box',
          WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden'
        }}>
          {notice.title}
        </h3>
        
        <p style={{ 
          fontSize: '0.85rem', 
          lineHeight: 1.5,
          opacity: 0.9,
          display: '-webkit-box',
          WebkitLineClamp: 3,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden'
        }}>
          {notice.snippet}
        </p>
      </div>

      <div style={{ marginTop: 'auto' }}>
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          fontSize: '0.75rem', 
          fontWeight: 600, 
          opacity: 0.7, 
          marginBottom: '12px',
          textTransform: 'uppercase',
          letterSpacing: '0.5px'
        }}>
          <span>{notice.category}</span>
          <span>{notice.date}</span>
        </div>

        {/* Action Bar */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          paddingTop: '12px',
          borderTop: `1px solid ${color.text}33`
        }} onClick={(e) => e.stopPropagation()}>
          
          <div style={{ display: 'flex', gap: '8px' }}>
            <button onClick={(e) => { e.stopPropagation(); onSaveToCalendar(notice); }} className="note-action" title="Save to Calendar">
              <Calendar size={16} />
            </button>
            <button onClick={(e) => { e.stopPropagation(); onShare(notice); }} className="note-action" title="Share">
              <Share2 size={16} />
            </button>
          </div>

          <div style={{ display: 'flex', gap: '4px' }}>
            {[{ icon: Flame, name: 'fire' }, { icon: Heart, name: 'heart' }, { icon: ThumbsUp, name: 'like' }, { icon: Smile, name: 'laugh' }].map(reaction => {
              const Icon = reaction.icon;
              const isActive = activeReaction === reaction.name;
              return (
                <button 
                  key={reaction.name}
                  onClick={(e) => handleReaction(e, reaction.name)}
                  className={`reaction-btn ${isActive ? 'active' : ''}`}
                >
                  <Icon size={16} className={isActive ? 'bounce-anim' : ''} fill={isActive && reaction.name === 'heart' ? color.text : 'none'} />
                </button>
              );
            })}
          </div>

        </div>
      </div>

      <style>{`
        .sticky-note:hover {
          transform: translateY(-8px) scale(1.02) rotate(0deg) !important;
          z-index: 20;
          box-shadow: 0 15px 30px rgba(0,0,0,0.4);
        }
        .note-action {
          color: inherit;
          opacity: 0.6;
          transition: opacity 0.2s, transform 0.2s;
          padding: 4px;
        }
        .note-action:hover {
          opacity: 1;
          transform: scale(1.1);
        }
        .reaction-btn {
          color: inherit;
          opacity: 0.4;
          transition: all 0.2s;
          padding: 4px;
        }
        .reaction-btn:hover {
          opacity: 0.8;
          transform: scale(1.1);
        }
        .reaction-btn.active {
          opacity: 1;
          color: inherit;
        }
        @keyframes bounce-sm {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.3); }
        }
        .bounce-anim {
          animation: bounce-sm 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        }
      `}</style>
    </div>
  );
};

export default StickyNote;
