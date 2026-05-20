import React, { useEffect } from 'react';
import Gallery from './Gallery';
import { X, Star } from 'lucide-react';
import { useToast } from '../context/ToastContext';

const NoticeModal = ({ notice, onClose }) => {
  const { showToast } = useToast();

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  if (!notice) return null;

  return (
    <div 
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0,0,0,0.7)',
        backdropFilter: 'blur(8px)',
        zIndex: 100,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '24px',
        animation: 'fadeIn 0.2s ease-out'
      }}
      onClick={onClose}
    >
      <div 
        className="glass-panel modal-container"
        style={{
          width: '100%',
          maxWidth: '800px',
          maxHeight: '90vh',
          borderRadius: '16px',
          overflowY: 'auto',
          display: 'flex',
          flexDirection: 'column',
          position: 'relative',
          background: 'rgba(13, 6, 24, 0.85)',
          boxShadow: '0 20px 40px rgba(0,0,0,0.6)'
        }}
        onClick={e => e.stopPropagation()}
      >
        <button 
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '16px',
            right: '16px',
            background: 'rgba(0,0,0,0.5)',
            border: '1px solid rgba(255,255,255,0.2)',
            borderRadius: '50%',
            padding: '8px',
            color: '#fff',
            zIndex: 30,
            cursor: 'pointer',
            transition: 'all 0.2s'
          }}
          className="close-btn"
        >
          <X size={20} />
        </button>

        {notice.media && notice.media.length > 0 && (
          <Gallery mediaItems={notice.media} />
        )}

        <div style={{ padding: '32px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <span style={{
              background: 'rgba(124, 58, 237, 0.2)',
              color: 'var(--primary-sky)',
              padding: '6px 12px',
              borderRadius: '20px',
              fontSize: '0.8rem',
              fontWeight: 600,
              textTransform: 'uppercase',
              letterSpacing: '1px'
            }}>
              {notice.category}
            </span>
            <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
              {notice.date}
            </span>
          </div>

          <h2 className="heading" style={{ fontSize: '2.5rem', marginBottom: '24px', lineHeight: 1.2 }}>
            {notice.title}
          </h2>

          <div className="newspaper-content">
            {notice.body.split('\n\n').map((paragraph, i) => (
              <p key={i} style={{ marginBottom: '16px' }}>{paragraph}</p>
            ))}
          </div>

          <div style={{
            display: 'flex',
            justifyContent: 'flex-end',
            gap: '16px',
            marginTop: '32px',
            paddingTop: '24px',
            borderTop: '1px solid var(--glass-border)'
          }}>
            <button 
              className="action-btn secondary"
              onClick={onClose}
            >
              Close
            </button>
            <button 
              className="action-btn primary"
              onClick={() => {
                showToast('Marked as Interested!', 'success');
              }}
              style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
            >
              <Star size={18} />
              Mark Interested
            </button>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }
        .close-btn:hover {
          background: rgba(255,255,255,0.1);
          transform: rotate(90deg);
        }
        .newspaper-content {
          font-family: var(--font-body);
          font-size: 1.05rem;
          line-height: 1.7;
          color: rgba(255,255,255,0.9);
          column-count: 2;
          column-gap: 40px;
          column-rule: 1px solid rgba(255,255,255,0.1);
          text-align: justify;
        }
        .action-btn {
          padding: 10px 24px;
          border-radius: 8px;
          font-weight: 600;
          transition: all 0.2s;
        }
        .action-btn.secondary {
          background: rgba(255,255,255,0.05);
          color: var(--text-primary);
          border: 1px solid var(--glass-border);
        }
        .action-btn.secondary:hover {
          background: rgba(255,255,255,0.1);
        }
        .action-btn.primary {
          background: var(--primary-purple);
          color: white;
          box-shadow: 0 4px 15px rgba(124, 58, 237, 0.4);
        }
        .action-btn.primary:hover {
          background: #6d28d9;
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(124, 58, 237, 0.6);
        }

        @media (max-width: 768px) {
          .newspaper-content {
            column-count: 1;
            column-rule: none;
            text-align: left;
          }
          .modal-container {
            padding: 0;
            margin: 0;
            max-height: 100vh;
            border-radius: 0;
          }
        }
      `}</style>
    </div>
  );
};

export default NoticeModal;
