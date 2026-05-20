import React from 'react';

const Footer = () => {
  return (
    <footer id="footer" className="glass-panel" style={{
      marginTop: 'auto',
      padding: '40px 24px',
      borderLeft: 'none',
      borderRight: 'none',
      borderBottom: 'none',
      display: 'flex',
      flexDirection: 'column',
      gap: '40px'
    }}>
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: '24px',
        borderBottom: '1px solid var(--glass-border)',
        paddingBottom: '32px'
      }}>
        <div className="stat-card">
          <div className="stat-value">9</div>
          <div className="stat-label">Active Notices</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">15k+</div>
          <div className="stat-label">Students Reached</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">2026</div>
          <div className="stat-label">Launch Year</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">12</div>
          <div className="stat-label">Departments</div>
        </div>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: '32px',
      }} className="footer-columns">
        
        <div>
          <h3 className="heading" style={{ marginBottom: '16px', color: 'var(--primary-sky)' }}>About RCU Connect</h3>
          <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '12px' }}>
            RCU Connect is the modern digital notice board for Ramchandra Chandravanshi University, launched in 2026. Built with React and modern web technologies to bring information closer to students.
          </p>
          <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
            <strong>Future Roadmap:</strong> Mobile App Integration, Push Notifications, Department Specific Boards.
          </p>
        </div>

        <div>
          <h3 className="heading" style={{ marginBottom: '16px', color: 'var(--primary-purple)' }}>Quick Links</h3>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
            <li><a href="#" className="hover-link">Home directory</a></li>
            <li><a href="#" className="hover-link">Student Portal</a></li>
            <li><a href="#" className="hover-link">Examination Cell</a></li>
            <li><a href="#" className="hover-link">Library Repository</a></li>
          </ul>
        </div>

        <div>
          <h3 className="heading" style={{ marginBottom: '16px', color: 'var(--primary-blue)' }}>Contact Info</h3>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
            <li>Ramchandra Chandravanshi University</li>
            <li>Kosiar, Jharkhand 822132</li>
            <li>India</li>
            <li style={{ marginTop: '8px' }}><a href="mailto:admin@rcuconnect.edu" className="hover-link">admin@rcuconnect.edu</a></li>
          </ul>
        </div>

        <div>
           <h3 className="heading" style={{ marginBottom: '16px', color: 'var(--primary-sky)' }}>Development Team</h3>
           <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div className="team-member">
                 <div className="team-name">Piyush</div>
                 <div className="team-role">B.Tech CSE (2024–2028)</div>
              </div>
              <div className="team-member">
                 <div className="team-name">Siddhartha</div>
                 <div className="team-role">B.Tech CSE (2024–2028)</div>
              </div>
           </div>
        </div>

      </div>

      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        paddingTop: '20px',
        borderTop: '1px solid var(--glass-border)',
        fontSize: '0.85rem',
        color: 'var(--text-secondary)'
      }} className="footer-bottom">
        <div>&copy; 2026 RCU Connect v1.0.0. All rights reserved.</div>
        <div style={{ display: 'flex', gap: '16px' }}>
          <a href="#" className="hover-link">Privacy Policy</a>
          <a href="#" className="hover-link">Terms of Use</a>
          <a href="#" className="hover-link">Accessibility</a>
        </div>
      </div>

      <style>{`
        .stat-card {
          text-align: center;
          padding: 16px;
          background: rgba(255,255,255,0.03);
          border-radius: 12px;
          border: 1px solid rgba(255,255,255,0.05);
        }
        .stat-value {
          font-family: var(--font-heading);
          font-size: 2rem;
          font-weight: 900;
          color: var(--primary-purple);
          margin-bottom: 4px;
        }
        .stat-label {
          font-size: 0.9rem;
          color: var(--text-secondary);
          text-transform: uppercase;
          letter-spacing: 1px;
        }
        .hover-link:hover {
          color: var(--text-primary);
          text-decoration: underline;
        }
        .team-member {
          background: rgba(255,255,255,0.05);
          padding: 10px 16px;
          border-radius: 8px;
          border-left: 3px solid var(--primary-blue);
        }
        .team-name {
          font-weight: 600;
          color: var(--text-primary);
        }
        .team-role {
          font-size: 0.8rem;
          color: var(--text-secondary);
        }
        @media (max-width: 640px) {
          .footer-bottom {
            flex-direction: column;
            gap: 16px;
            text-align: center;
          }
        }
      `}</style>
    </footer>
  );
};

export default Footer;
