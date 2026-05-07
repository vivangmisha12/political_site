import React from 'react';
import { Send, Phone, Mail, MapPin, Globe, Share2, MessageCircle, Play, Users } from 'lucide-react';
import '../styles/Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-top">
                    {/* Column 1: Logo & Info */}
                    <div className="footer-col">
                        <div className="footer-logo-area">
                            <div className="logo-oval-wrap" style={{ marginRight: '15px' }}>
                                <img src="/src/assets/torch.png" alt="Logo" style={{ height: '30px' }} />
                            </div>
                            <div className="logo-text">
                                <h3>Rashtriya Jan Sanchar Party</h3>
                                <p className="slogan">EK BHARAT • NAYA BHARAT</p>
                            </div>
                        </div>
                        <p className="footer-bio">
                            Founded in 2004, Jan Shakti Party is committed to inclusive development, 
                            democratic values, and a prosperous India for every citizen.
                        </p>
                        <div className="footer-socials">
                            <a href="#"><Globe size={18} /></a>
                            <a href="#"><Share2 size={18} /></a>
                            <a href="#"><Play size={18} /></a>
                            <a href="#"><MessageCircle size={18} /></a>
                            <a href="#"><Users size={18} /></a>
                        </div>
                    </div>

                    {/* Column 2: Quick Links */}
                    <div className="footer-col">
                        <h4>QUICK LINKS</h4>
                        <ul>
                            <li><a href="/">Home</a></li>
                            <li><a href="/about">About the Party</a></li>
                            <li><a href="/leaders">Leadership</a></li>
                            <li><a href="/news">Manifesto 2026</a></li>
                            <li><a href="#">Campaigns</a></li>
                            <li><a href="#">Press Room</a></li>
                        </ul>
                    </div>

                    {/* Column 3: Get Involved */}
                    <div className="footer-col">
                        <h4>GET INVOLVED</h4>
                        <ul>
                            <li><a href="#">Join the Party</a></li>
                            <li><a href="#">Volunteer</a></li>
                            <li><a href="#">Donate</a></li>
                            <li><a href="#">Membership Card</a></li>
                            <li><a href="#">Youth Wing (JSP Yuva)</a></li>
                            <li><a href="#">Women's Wing</a></li>
                        </ul>
                    </div>

                    {/* Column 4: Newsletter & Contact */}
                    <div className="footer-col">
                        <h4>STAY CONNECTED</h4>
                        <p className="newsletter-text">Get the latest updates, campaign news, and announcements.</p>
                        <div className="newsletter-form">
                            <input type="text" placeholder="Your mobile or email" />
                            <div className="input-with-btn">
                                <input type="email" placeholder="Enter your email" />
                                <button className="btn-subscribe">Subscribe</button>
                            </div>
                        </div>
                        <div className="contact-info">
                            <p><MapPin size={14} /> JSP National HQ, 12 Constitution Avenue, New Delhi</p>
                            <p><Phone size={14} /> 1800-JSP-1947</p>
                            <p><Mail size={14} /> contact@janshaktiparty.in</p>
                        </div>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>© 2026 Rashtriya Jan Sanchar Party. All Rights Reserved. | ECI Registration No. 56/2004/JSP</p>
                    <div className="bottom-links">
                        <a href="#">Privacy Policy</a>
                        <a href="#">Terms of Use</a>
                        <a href="#">RTI</a>
                        <a href="#">Sitemap</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
