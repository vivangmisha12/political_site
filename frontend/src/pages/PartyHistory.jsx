import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Users, MessageCircle, ThumbsUp, Share2, Globe } from 'lucide-react';
import '../styles/PartyHistory.css';
import img1 from '../assets/img1.jpeg';
import partyImg1 from '../assets/partyimg1.jpeg';
import partyImg2 from '../assets/partyimg2.jpeg';
import parliament from '../assets/parliament.jpg';
import logo from '../assets/torch.png';

const PartyHistory = () => {
    const [currentIndex, setCurrentIndex] = useState(0);

    const milestones = [
        {
            year: '1999',
            subtitle: '4th National Conference (Dashera Maidaan, Bhopal)',
            image: partyImg2,
            desc: 'A historic gathering that solidified the party\'s regional influence and policy framework.'
        },
        {
            year: '2004',
            subtitle: 'Party Foundation Day & First Manifesto',
            image: img1,
            desc: 'Official launch of RJSP with a focus on social justice and grassroots empowerment.'
        },
        {
            year: '2009',
            subtitle: 'First State Unit Expansion',
            image: partyImg1,
            desc: 'Expanding presence across 10 states with a record membership drive.'
        },
        {
            year: '2014',
            subtitle: 'National Strategy & Planning',
            image: parliament,
            desc: 'Developing comprehensive national development strategies in the heart of the capital.'
        },
        {
            year: '2019',
            subtitle: 'National Parliament Milestone',
            image: partyImg2,
            desc: 'Achieving significant legislative presence and national policy influence.'
        },
        {
            year: '2024',
            subtitle: 'Two Decades of Service',
            image: partyImg1,
            desc: 'Celebrating 20 years of consistent growth and community service.'
        }
    ];

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const handleNext = () => setCurrentIndex((prev) => (prev + 1) % milestones.length);
    const handlePrev = () => setCurrentIndex((prev) => (prev - 1 + milestones.length) % milestones.length);

    return (
        <div className="party-history-page">
            <header className="history-header">
                <div className="container">
                    <h1>PARTY HISTORY</h1>
                    <div className="breadcrumb">
                        <Link to="/">Home</Link> <span>/</span> Party History
                    </div>
                </div>
            </header>

            <div className="history-layout">
                <main className="history-main">
                    <div className="carousel-nav">
                        <button className="nav-btn" onClick={handlePrev}><ChevronLeft size={20} /></button>
                        <button className="nav-btn" onClick={handleNext}><ChevronRight size={20} /></button>
                    </div>

                    <div className="milestone-content">
                        <h2 className="milestone-year">{milestones[currentIndex].year}</h2>
                        <p className="milestone-subtitle">{milestones[currentIndex].subtitle}</p>

                        <div className="milestone-carousel-wrapper">
                            <div 
                                className="milestone-slider-track"
                                style={{ transform: `translateX(-${currentIndex * 100}%)` }}
                            >
                                {milestones.map((item, index) => (
                                    <div 
                                        key={index} 
                                        className={`milestone-slide ${index === currentIndex ? 'active' : ''}`}
                                    >
                                        <img src={item.image} alt={item.year} />
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="milestone-description">
                            {milestones[currentIndex].desc}
                        </div>
                    </div>
                </main>

                <aside className="history-sidebar">
                    <div className="sidebar-widget">
                        <h3 className="widget-title">FACEBOOK</h3>
                        <div className="fb-mock-widget">
                            <div className="fb-header-info">
                                <div className="fb-profile-row">
                                    <div className="mini-avatar-large">
                                        <img src={logo} alt="Logo" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
                                    </div>
                                    <div>
                                        <h4>Rashtriya Jan Sanchar Party</h4>
                                        <p>500+ followers</p>
                                    </div>
                                </div>
                                <a href="https://www.facebook.com/share/1A3DnyApUQ/" target="_blank" rel="noopener noreferrer" className="fb-btn">
                                    <img src={logo} alt="Logo" style={{ width: '16px', height: '16px', objectFit: 'contain' }} /> Follow Page
                                </a>
                            </div>
                            <div className="fb-mock-feed">
                                <div className="fb-mock-post">
                                    <div className="post-header">
                                        <div className="mini-avatar">
                                            <img src={logo} alt="Logo" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
                                        </div>
                                        <div>
                                            <h5>RJSP Official</h5>
                                            <span>2 hours ago</span>
                                        </div>
                                    </div>
                                    <p>Our commitment to Bharat remains unshakable. Join us in our journey towards prosperity. #RJSP #Unity</p>
                                    <img src={partyImg1} alt="Post content" />
                                    <div className="post-actions">
                                        <span><ThumbsUp size={14} /> 1.2K</span>
                                        <span><MessageCircle size={14} /> 45</span>
                                        <span><Share2 size={14} /> 12</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <a href="https://www.facebook.com/share/1A3DnyApUQ/" target="_blank" rel="noopener noreferrer" className="more-link">VIEW ALL POSTS</a>
                    </div>

                    <div className="sidebar-widget">
                        <h3 className="widget-title">TWITTER</h3>
                        <div className="twitter-container">
                            <p className="tweets-by">Tweets by rashtriyajansanchar</p>
                            <a href="#" className="more-link">MORE..</a>
                        </div>
                    </div>
                </aside>
            </div>
        </div>
    );
};

export default PartyHistory;
