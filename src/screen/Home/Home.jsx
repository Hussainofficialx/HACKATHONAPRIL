import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Home-style.css';

const Home = () => {
    const navigate = useNavigate();
    const logout = () => {
        localStorage.setItem("UserAuthenticated", JSON.stringify(false));
        navigate('/Login');
    };
    return (
        <div className="container">
            <header className="hero">
                <div className="hero-content">
                    <p className="subtitle">SMIT GRAND CODING NIGHT 2026</p>
                    <h1 className="main-title">
                        Find help faster.<br />
                        Become help that<br />
                        matters.
                    </h1>
                    <p className="hero-desc">
                        HelpHub AI is a community-powered support network for students, mentors, creators, and builders.
                        Ask for help, offer help, track impact, and let AI surface smarter matches.
                    </p>
                    <div className="hero-btns">
                        <button className="btn-teal">Open product demo</button>
                        <button className="btn-teal">Post a request</button>
                        <button onClick={logout} className="btn-teal">Logout</button>
                    </div>

                    <div className="stats-grid">
                        <div className="stat-card">
                            <h6>MEMBERS</h6>
                            <h2>384+</h2>
                            <p>Students, mentors, and helpers in the loop.</p>
                        </div>
                        <div className="stat-card">
                            <h6>REQUESTS</h6>
                            <h2>72+</h2>
                            <p>Support posts shared across learning journeys.</p>
                        </div>
                        <div className="stat-card">
                            <h6>SOLVED</h6>
                            <h2>69+</h2>
                            <p>Problems resolved through fast community action.</p>
                        </div>
                    </div>
                </div>

                {/* Dark Sidebar Card */}
                <div className="dark-card">
                    <div className="yellow-glow"></div>
                    <p className="subtitle-light">LIVE PRODUCT FEEL</p>
                    <h2>More than a form. More like an ecosystem.</h2>
                    <p className="dark-desc">A polished multi-page experience inspired by product platforms...</p>

                    <div className="glass-item">
                        <strong>AI request intelligence</strong>
                        <p>Auto-categorization, urgency detection, and snapshots.</p>
                    </div>
                    <div className="glass-item">
                        <strong>Community trust graph</strong>
                        <p>Badges, helper rankings, and visible contribution history.</p>
                    </div>
                    <div className="glass-item">
                        <strong>100%</strong>
                        <p>Top trust score currently active across the network.</p>
                    </div>
                </div>
            </header>

            {/* Featured Requests */}
            <section className="featured">
                <div className="section-header">
                    <div>
                        <p className="subtitle">FEATURED REQUESTS</p>
                        <h2>Community problems currently in motion</h2>
                    </div>
                    <button className="btn-teal">View full feed</button>
                </div>

                <div className="request-grid">
                    <Card
                        title="Need help making my portfolio responsive"
                        name="Sara Noor"
                        location="Karachi"
                        tags={['HTML/CSS', 'Responsive']}
                    />
                    <Card
                        title="Looking for Figma feedback on a poster"
                        name="Ayesha Khan"
                        location="Lahore"
                        tags={['Figma', 'Design Review']}
                        status="Open"
                    />
                    <Card
                        title="React state management issue"
                        name="Zain Ahmed"
                        location="Islamabad"
                        tags={['React', 'Redux']}
                    />
                </div>
            </section>
        </div>
    );
};

const Card = ({ title, name, location, tags, status = "Solved" }) => (
    <div className="req-card">
        <div className="card-badges">
            <span className="badge tech">Web Development</span>
            <span className="badge high">High</span>
            <span className="badge status">{status}</span>
        </div>
        <h3 className="card-title">{title}</h3>
        <p className="card-text">I need guidance regarding the layout and responsiveness before the demo day.</p>
        <div className="tags">
            {tags.map(t => <span key={t} className="tag">{t}</span>)}
        </div>
        <div className="card-footer">
            <div className="user-info">
                <strong>{name}</strong>
                <p>{location} • 1 helper interested</p>
            </div>
            <button className="btn-details">Open details</button>
            {/* <button onClick={logout}>Logout</button> */}
        </div>
    </div>
);

export default Home;