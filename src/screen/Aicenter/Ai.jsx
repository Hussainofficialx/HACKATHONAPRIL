import React from 'react';
import './Ai-style.css';

const Ai = () => {
  const requests = [
    { title: "Need help", desc: "AI summary: Web Development request with high urgency...", tags: ["Web Development", "High"] },
    { title: "Need help making my portfolio responsive", desc: "Responsive layout issue with a short deadline...", tags: ["Web Development", "High"] },
    { title: "Looking for Figma feedback", desc: "A visual design critique request where feedback on hierarchy...", tags: ["Design", "Medium"] },
    { title: "Need mock interview support", desc: "Career coaching request focused on confidence-building...", tags: ["Career", "Low"] }
  ];

  return (
    <div className="container">
      {/* Black Hero Section */}
      <header className="hero-banner">
        <small style={{ color: '#4ade80' }}>AI CENTER</small>
        <h1>See what the platform intelligence is noticing.</h1>
        <p>AI-like insights summarize demand trends, helper readiness, urgency signals, and request recommendations.</p>
      </header>

      {/* Nav Bar */}
      <nav className="navbar">
        <div className="logo"><strong>H</strong> HelpHub AI</div>
        <div className="nav-links">
          <span>Dashboard</span>
          <span>Create Request</span>
          <span className="active-nav">AI Center</span>
        </div>
      </nav>

      {/* Top 3 Cards */}
      <div className="stats-grid">
        <div className="stat-card">
          <h4>Trend Pulse</h4>
          <h2>Web Development</h2>
          <p>Most common support area based on active community requests.</p>
        </div>
        <div className="stat-card">
          <h4>Urgency Watch</h4>
          <h2>2</h2>
          <p>Requests currently flagged high priority by the urgency detector.</p>
        </div>
        <div className="stat-card">
          <h4>Mentor Pool</h4>
          <h2>2</h2>
          <p>Trusted helpers with strong response history and contribution signals.</p>
        </div>
      </div>

      {/* Recommendations List */}
      <section className="recommendations-panel">
        <small style={{ color: '#2d6a4f', fontWeight: 'bold' }}>AI RECOMMENDATIONS</small>
        <h2 style={{ fontSize: '32px', marginTop: '10px' }}>Requests needing attention</h2>
        
        <div className="requests-list">
          {requests.map((req, index) => (
            <div key={index} className="request-item">
              <h3>{req.title}</h3>
              <p style={{ color: '#666', fontSize: '14px' }}>{req.desc}</p>
              <div className="badges">
                {req.tags.map(tag => <span className="badge" key={tag}>{tag}</span>)}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Ai;