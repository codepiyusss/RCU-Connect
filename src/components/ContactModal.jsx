import React, { useState } from 'react';
import { X, MessageSquarePlus, Trash2, Mail } from 'lucide-react';
import { useToast } from '../context/ToastContext';

const ContactModal = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState('menu'); // 'menu', 'add', 'remove', 'email'
  const { showToast } = useToast();

  const handleSubmit = (e) => {
    e.preventDefault();
    showToast('Your request has been submitted successfully.');
    setTimeout(() => {
      setActiveTab('menu');
      onClose();
    }, 1000);
  };

  if (!isOpen) return null;

  return (
    <div 
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0,0,0,0.6)',
        backdropFilter: 'blur(10px)',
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
        className="glass-panel contact-modal"
        style={{
          width: '100%',
          maxWidth: '500px',
          borderRadius: '16px',
          background: 'rgba(13, 6, 24, 0.9)',
          boxShadow: '0 20px 40px rgba(0,0,0,0.6)',
          position: 'relative',
          overflow: 'hidden'
        }}
        onClick={e => e.stopPropagation()}
      >
        <div style={{
          padding: '24px',
          borderBottom: '1px solid var(--glass-border)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          background: 'rgba(255,255,255,0.02)'
        }}>
          <h2 className="heading" style={{ margin: 0, fontSize: '1.5rem', color: 'var(--primary-sky)' }}>
            {activeTab === 'menu' && 'Contact Administrator'}
            {activeTab === 'add' && 'Request to Add Content'}
            {activeTab === 'remove' && 'Request to Remove Content'}
            {activeTab === 'email' && 'Email Admin Directly'}
          </h2>
          <button onClick={onClose} className="close-btn" style={{ background: 'transparent', padding: '4px', cursor: 'pointer' }}>
            <X size={24} />
          </button>
        </div>

        <div style={{ padding: '32px 24px' }}>
          {activeTab === 'menu' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <button className="menu-btn" onClick={() => setActiveTab('add')}>
                <div className="icon-wrap" style={{ background: 'rgba(52, 211, 153, 0.2)', color: '#34d399' }}>
                  <MessageSquarePlus size={24} />
                </div>
                <div style={{ textAlign: 'left' }}>
                  <div style={{ fontWeight: 600, fontSize: '1.1rem' }}>Add Content</div>
                  <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '4px' }}>Submit a new notice to be displayed on the board</div>
                </div>
              </button>

              <button className="menu-btn" onClick={() => setActiveTab('remove')}>
                <div className="icon-wrap" style={{ background: 'rgba(239, 68, 68, 0.2)', color: '#ef4444' }}>
                  <Trash2 size={24} />
                </div>
                <div style={{ textAlign: 'left' }}>
                  <div style={{ fontWeight: 600, fontSize: '1.1rem' }}>Remove Content</div>
                  <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '4px' }}>Request removal of an outdated or incorrect notice</div>
                </div>
              </button>

              <button className="menu-btn" onClick={() => setActiveTab('email')}>
                <div className="icon-wrap" style={{ background: 'rgba(59, 130, 246, 0.2)', color: '#3b82f6' }}>
                  <Mail size={24} />
                </div>
                <div style={{ textAlign: 'left' }}>
                  <div style={{ fontWeight: 600, fontSize: '1.1rem' }}>Email Admin</div>
                  <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '4px' }}>General queries or feedback to the board managers</div>
                </div>
              </button>
            </div>
          )}

          {activeTab !== 'menu' && (
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div className="input-group">
                <label>Full Name</label>
                <input required type="text" placeholder="John Doe" />
              </div>
              <div className="input-group">
                <label>Email Address</label>
                <input required type="email" placeholder="john.doe@rcu.edu" />
              </div>
              <div className="input-group">
                <label>Department</label>
                <select required defaultValue="">
                  <option value="" disabled>Select Department</option>
                  <option value="cse">Computer Science</option>
                  <option value="me">Mechanical</option>
                  <option value="admin">Administration</option>
                  <option value="other">Other</option>
                </select>
              </div>
              
              {activeTab === 'add' && (
                <div className="input-group">
                  <label>Notice Title</label>
                  <input required type="text" placeholder="Title of the notice" />
                </div>
              )}

              {activeTab === 'remove' && (
                <div className="input-group">
                  <label>Notice Title or ID</label>
                  <input required type="text" placeholder="Which notice to remove?" />
                </div>
              )}

              <div className="input-group">
                <label>Details / Reason</label>
                <textarea required rows="4" placeholder="Provide additional details..."></textarea>
              </div>

              <div style={{ display: 'flex', gap: '12px', marginTop: '16px' }}>
                <button type="button" className="action-btn secondary" onClick={() => setActiveTab('menu')} style={{ flex: 1 }}>
                  Back
                </button>
                <button type="submit" className="action-btn primary" style={{ flex: 2 }}>
                  Submit Request
                </button>
              </div>
            </form>
          )}
        </div>
      </div>

      <style>{`
        .menu-btn {
          display: flex;
          align-items: center;
          gap: 16px;
          padding: 16px;
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.05);
          border-radius: 12px;
          transition: all 0.2s;
        }
        .menu-btn:hover {
          background: rgba(255,255,255,0.08);
          transform: translateY(-2px);
          border-color: rgba(255,255,255,0.15);
        }
        .icon-wrap {
          padding: 12px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justifyContent: center;
        }
        .input-group {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }
        .input-group label {
          font-size: 0.85rem;
          color: var(--text-secondary);
          font-weight: 500;
        }
        .input-group input, .input-group select, .input-group textarea {
          background: rgba(0,0,0,0.3);
          border: 1px solid rgba(255,255,255,0.1);
          border-radius: 8px;
          padding: 12px;
          color: white;
          font-family: inherit;
          transition: border-color 0.2s;
        }
        .input-group input:focus, .input-group select:focus, .input-group textarea:focus {
          outline: none;
          border-color: var(--primary-purple);
        }
        .input-group select option {
          background: #0d0618;
          color: white;
        }
        
        @media (max-width: 640px) {
          .contact-modal {
            max-height: 90vh;
            overflow-y: auto;
          }
        }
      `}</style>
    </div>
  );
};

export default ContactModal;
