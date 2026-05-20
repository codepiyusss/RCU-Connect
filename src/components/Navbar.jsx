import React from 'react';
import { Menu, Home, Info, Mail } from 'lucide-react';

const Navbar = ({ toggleSidebar, onOpenContact }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToFooter = () => {
    const footer = document.getElementById('footer');
    if (footer) {
      footer.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className="glass-panel" style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      height: '70px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 24px',
      zIndex: 50
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
        <button 
          onClick={toggleSidebar}
          style={{ 
            color: 'var(--text-primary)', 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center',
            padding: '8px',
            borderRadius: '50%',
            transition: 'background 0.2s'
          }}
          className="hover-bg"
        >
          <Menu size={24} />
        </button>

        <div 
          className="glass-panel"
          onClick={scrollToTop}
          style={{
            padding: '8px 20px',
            borderRadius: '999px',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '10px'
          }}
        >
          <span className="heading" style={{ fontSize: '1.2rem', background: 'linear-gradient(to right, var(--primary-sky), var(--primary-purple))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            RCU Connect
          </span>
        </div>
      </div>

      <div className="nav-links" style={{ display: 'flex', gap: '24px' }}>
        <button onClick={scrollToTop} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 500 }} className="hover-text">
          <Home size={18} />
          <span className="hide-mobile">Home</span>
        </button>
        <button onClick={scrollToFooter} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 500 }} className="hover-text">
          <Info size={18} />
          <span className="hide-mobile">About</span>
        </button>
        <button onClick={onOpenContact} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 500 }} className="hover-text">
          <Mail size={18} />
          <span className="hide-mobile">Contact</span>
        </button>
      </div>

      <style>{`
        .hover-bg:hover {
          background: rgba(255,255,255,0.1);
        }
        .hover-text:hover {
          color: var(--primary-sky);
        }
        @media (max-width: 640px) {
          .hide-mobile {
            display: none;
          }
        }
      `}</style>
    </nav>
  );
};

export default Navbar;
