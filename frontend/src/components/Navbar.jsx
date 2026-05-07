import React, { useState, useEffect } from 'react';
import { Search, Menu, X, Link2, User, ChevronDown, Globe } from 'lucide-react';
import { NavLink, Link } from 'react-router-dom';
import '../styles/Navbar.css';

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
        // Prevent scrolling when menu is open
        if (!isMenuOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
    };

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const closeMenu = () => {
        setIsMenuOpen(false);
        document.body.style.overflow = 'unset';
    };

    return (
        <header className={`header ${scrolled ? 'scrolled' : ''}`}>
            {/* Utility Bar */}
            <div className="utility-bar hide-on-mobile">
                <div className="utility-container">
                    <div className="utility-socials">
                        <a href="https://facebook.com" className="social-icon fb" title="Facebook">
                            <svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
                        </a>
                        <a href="https://twitter.com" className="social-icon tw" title="Twitter">
                            <svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"></path></svg>
                        </a>
                        <a href="https://youtube.com" className="social-icon yt" title="YouTube">
                            <svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33 2.78 2.78 0 0 0 1.94 2C5.12 20 12 20 12 20s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.33 29 29 0 0 0-.46-5.33z"></path><polygon points="9.75 15.02 15.45 11.75 9.75 8.48 9.75 15.02"></polygon></svg>
                        </a>
                        <a href="https://instagram.com" className="social-icon ig" title="Instagram">
                            <svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
                        </a>
                    </div>
                    <div className="utility-links">
                        <div className="utility-item">
                            <Link2 size={14} />
                            <span>Share</span>
                        </div>
                        <Link to="/login" className="utility-item">
                            <User size={14} />
                            <span>Login</span>
                        </Link>
                    </div>
                </div>
            </div>

            <nav className="main-navbar">
                <div className="nav-container">
                    {/* Logo Area */}
                    <Link to="/" className="logo-area" onClick={closeMenu}>
                        <div className="logo-oval-wrap">
                            <img src="/src/assets/torch.png" alt="RJSP Logo" style={{ height: '45px' }} />
                        </div>
                        <div className="logo-text">
                            <h1 className="hindi-name">Rashtriya Jan Sanchar Party</h1>
                            <h1 className="english-name">राष्ट्रीय जन संचार पार्टी </h1>
                        </div>
                    </Link>

                    {/* Navigation Menu */}
                    <ul className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
                        <li><NavLink to="/" onClick={closeMenu}>HOME</NavLink></li>
                        
                        <li className="dropdown">
                            <span className="dropdown-label">ABOUT <ChevronDown size={14} /></span>
                            <ul className="dropdown-menu">
                                <li><NavLink to="/about" onClick={closeMenu}>About RJSP</NavLink></li>
                                <li><NavLink to="/party-history" onClick={closeMenu}>Party History</NavLink></li>
                                <li><NavLink to="/party-ideology" onClick={closeMenu}>Party Ideology</NavLink></li>
                                <li><NavLink to="/party-president" onClick={closeMenu}>Party President</NavLink></li>
                            </ul>
                        </li>

                        <li className="dropdown">
                            <span className="dropdown-label">MEDIA <ChevronDown size={14} /></span>
                            <ul className="dropdown-menu">
                                <li><NavLink to="/press-releases" onClick={closeMenu}>Press Releases</NavLink></li>
                                <li><NavLink to="/interviews" onClick={closeMenu}>Interviews & Articles</NavLink></li>
                                <li><NavLink to="/news" onClick={closeMenu}>Latest News</NavLink></li>
                                <li><NavLink to="/photo-gallery" onClick={closeMenu}>Photo Gallery</NavLink></li>
                                <li><NavLink to="/video-gallery" onClick={closeMenu}>Video Gallery</NavLink></li>
                            </ul>
                        </li>

                        <li><NavLink to="/leaders" onClick={closeMenu}>LEADERS</NavLink></li>
                        
                        <li className="show-only-mobile">
                            <Link to="/join" className="btn-join" onClick={closeMenu}>JOIN THE MOVEMENT</Link>
                        </li>
                    </ul>

                    {/* Actions */}
                    <div className="nav-actions">
                        <Link to="/join" className="btn-join hide-on-mobile">JOIN RJSP</Link>
                        <div className="menu-toggle" onClick={toggleMenu}>
                            {isMenuOpen ? <X size={28} color="white" /> : <Menu size={28} color="white" />}
                        </div>
                    </div>
                </div>
            </nav>
        </header>
    );
};

export default Navbar;
