import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Users, ChevronDown, ThumbsUp, MessageCircle, Share2, Globe } from 'lucide-react';
import '../styles/PartyPresident.css';
import leaderImg from '../assets/partleader.png';
import partyImg1 from '../assets/partyimg1.jpeg';
import logo from '../assets/torch.png';

const PartyPresident = () => {
    const [openSection, setOpenSection] = useState('DETAILS');

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const toggleSection = (section) => {
        setOpenSection(openSection === section ? null : section);
    };

    const sections = [
        {
            id: 'DETAILS',
            title: 'DETAILS',
            content: (
                <div className="details-grid">
                    <div className="detail-item"><strong>Father's Name :</strong> Shri Ram Lal Patel</div>
                    <div className="detail-item"><strong>Mother's Name :</strong> Smt. Savitri Devi</div>
                    <div className="detail-item"><strong>Date of Birth :</strong> 15th August 1970</div>
                    <div className="detail-item"><strong>Place of Birth :</strong> Kanpur, Uttar Pradesh</div>
                    <div className="detail-item"><strong>Marital Status :</strong> Married</div>
                    <div className="detail-item"><strong>Date of Marriage :</strong> 12th May 1995</div>
                    <div className="detail-item"><strong>Spouse's Name :</strong> Smt. Meera Patel</div>
                    <div className="detail-item"><strong>Children :</strong> Two sons and one daughter</div>
                </div>
            )
        },
        { id: 'EARLY LIFE', title: 'EARLY LIFE', content: <p>Shri Vinod Kumar Patel was born in a humble agricultural family in Kanpur. From a young age, he was deeply moved by the challenges faced by farmers and the rural community. He completed his primary education in his village school, where he was known for his leadership qualities and dedication to social service.</p> },
        { id: 'EDUCATIONAL QUALIFICATIONS', title: 'EDUCATIONAL QUALIFICATIONS', content: <p>He holds a Master's degree in Political Science and a Bachelor of Laws (LLB) from the University of Kanpur. During his university days, he was an active student leader, advocating for student rights and educational reforms.</p> },
        { id: 'PROFESSION', title: 'PROFESSION', content: <p>Social Worker, Advocate, and Political Leader dedicated to the cause of social justice and grassroots empowerment.</p> },
        { id: 'PERMANENT ADDRESS', title: 'PERMANENT ADDRESS', content: <p>House No. 45, Civil Lines, Kanpur, Uttar Pradesh, India.</p> },
        { id: 'PRESENT ADDRESS', title: 'PRESENT ADDRESS', content: <p>A-12, Janpath, New Delhi, India.</p> },
        { id: 'POSITIONS HELD', title: 'POSITIONS HELD', content: <ul><li>National President, Rashtriya Jan Sanchar Party (2004 - Present)</li><li>Former Member of Legislative Assembly (MLA)</li><li>Chairman of Various Social Welfare Committees</li></ul> }
    ];

    return (
        <div className="party-president-page">
            <header className="history-header">
                <div className="container">
                    <h1>PARTY PRESIDENT</h1>
                    <div className="breadcrumb">
                        <Link to="/">Home</Link> <span>/</span> Party President
                    </div>
                </div>
            </header>

            <div className="history-layout">
                <main className="history-main">
                    <div className="president-top-section">
                        <div className="president-image">
                            <img src={leaderImg} alt="Party President" />
                        </div>
                        <div className="president-bio">
                            <h2 className="leader-name">Shree Vinod Kumar Patel</h2>
                            <p className="leader-title">National President - RJSP</p>
                            <div className="bio-text">
                                <p>Born in Kanpur on the 15th of August 1970, Shri Vinod Kumar Patel attained early education in local schools before pursuing higher studies in Law and Political Science. He has been a consistent voice for the marginalized, focusing on agricultural development and social equality.</p>
                            </div>
                            <div className="president-socials">
                                <a href="#"><Users size={20} /></a>
                                <a href="#"><Globe size={20} /></a>
                            </div>
                        </div>
                    </div>

                    <div className="president-accordion">
                        {sections.map((section) => (
                            <div key={section.id} className={`accordion-item ${openSection === section.id ? 'open' : ''}`}>
                                <div className="accordion-header" onClick={() => toggleSection(section.id)}>
                                    <span>{section.title}</span>
                                    <ChevronDown size={20} className="chevron" />
                                </div>
                                <div className="accordion-content">
                                    <div className="content-inner">
                                        {section.content}
                                    </div>
                                </div>
                            </div>
                        ))}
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

export default PartyPresident;
