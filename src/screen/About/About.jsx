// import React from 'react'
// import Mheader from '../../compuntes/Mheader';
// import { useNavigate } from 'react-router-dom';
// const About = () => {
//     const navigate = useNavigate();

//     const logout = () => {
//         localStorage.setItem("UserAuthenticated", JSON.stringify(false));

//         navigate('/Login');
//     };

//     return (
//         <div>
//             <Mheader id={" About"} />
//             <button onClick={logout}>Logout</button>
//         </div>
//     )
// }

// export default About

import React from 'react';
import './About-style.css';

const RequestCard = ({ category, urgency, status, title, description, tags, author, location, helpers }) => {
    return (
        <div className="card">
            <div className="card-header">
                <span className={`badge category`}>{category}</span>
                <span className={`badge urgency-${urgency.toLowerCase()}`}>{urgency}</span>
                <span className={`badge status-${status.toLowerCase()}`}>{status}</span>
            </div>
            <h3 className="card-title">{title}</h3>
            <p className="card-desc">{description}</p>
            <div className="card-tags">
                {tags && tags.map(tag => <span key={tag} className="tag">{tag}</span>)}
            </div>
            <div className="card-footer">
                <div className="author-info">
                    <strong>{author}</strong>
                    <span>{location} • {helpers} helper interested</span>
                </div>
                <button className="open-btn">Open details</button>
            </div>
        </div>
    );
};

const About = () => {
    const requests = [
        { category: "Web Development", urgency: "High", status: "Solved", title: "Need help", description: "helpn needed", tags: [], author: "Ayesha Khan", location: "Karachi", helpers: 1 },
        { category: "Web Development", urgency: "High", status: "Solved", title: "Need help making my portfolio responsive before demo day", description: "My HTML/CSS portfolio breaks on tablets and I need layout guidance before tomorrow evening.", tags: ["HTML/CSS", "Responsive", "Portfolio"], author: "Sara Noor", location: "Karachi", helpers: 1 },
        { category: "Design", urgency: "Medium", status: "Open", title: "Looking for Figma feedback on a volunteer event poster", description: "I have a draft poster for a campus community event and want sharper hierarchy, spacing, and CTA copy.", tags: ["Figma", "Poster", "Design Review"], author: "Ayesha Khan", location: "Lahore", helpers: 1 },
    ];

    return (
        <div className="container">
            <header className="main-header">
                <div className="hero-banner">
                    <p className="breadcrumb">EXPLORE / FEED</p>
                    <h1>Browse help requests with filterable community context.</h1>
                    <p>Filter by category, urgency, skills, and location to surface the best matches.</p>
                </div>
            </header>

            <div className="main-content">
                <aside className="sidebar">
                    <h2>Refine the feed</h2>
                    <div className="filter-group">
                        <label>Category</label>
                        <select><option>All categories</option></select>
                    </div>
                    <div className="filter-group">
                        <label>Urgency</label>
                        <select><option>All urgency levels</option></select>
                    </div>
                    <div className="filter-group">
                        <label>Skills</label>
                        <input type="text" placeholder="React, Figma, Git/GitHub" />
                    </div>
                    <div className="filter-group">
                        <label>Location</label>
                        <input type="text" placeholder="Karachi, Lahore, Remote" />
                    </div>
                </aside>

                <main className="feed">
                    {/* Yahan RequestCard ko map kar rahe hain */}
                    {requests.map((req, index) => (
                        <RequestCard key={index} {...req} />
                    ))}
                </main>
            </div>
        </div>
    );
}

export default About;