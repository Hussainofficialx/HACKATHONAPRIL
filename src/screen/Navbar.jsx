// import React from "react";
// import { Link } from "react-router-dom";
// import "./Navbar-style.css";
// const Navbar = () => {
//     return (
//         <ul className='UL'>
//             <li><Link className='Link' to={'/'}>Home</Link></li>
//             <li><Link className='Link' to={'/About'}>About</Link></li>
//             <li><Link className='Link' to={'/Contect'}>Contect</Link></li>

//         </ul>
//     )
// }
// export default Navbar;

import React, { useState } from 'react';
import './Navbar-style.css';
import { Link } from 'react-router-dom';
const Navbar = () => {
    const [active, setActive] = useState('Home');

    return (
        <nav className="navbar-container">
            <div className="navbar-content">
                {/* Logo Section */}
                <div className="logo-section">
                    <div className="logo-icon">H</div>
                    <span className="logo-text">HelpHub AI</span>
                </div>

                {/* Navigation Links */}
                <ul className='UL'>
                    <li><Link className="nav-links" to={'/'}>Home</Link></li>
                    <li><Link className="nav-links" to={'/About'}>Explore</Link></li>
                    <li><Link className="nav-links" to={'/Contect'}>Leaderboard</Link></li>
                    <li><Link className="nav-links" to={'/Ai'}>Ai Center</Link></li>
                </ul>

                <div className="nav-actions">
                    <div className="community-signals">
                        Live community signals
                    </div>
                    <button className="join-button">
                        Join the platform
                    </button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;