import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Users, Globe, ThumbsUp, MessageCircle, Share2 } from 'lucide-react';
import '../styles/PartyIdeology.css';
import leaderImg from '../assets/partleader.png';
import partyImg1 from '../assets/partyimg1.jpeg';
import logo from '../assets/torch.png';

const PartyIdeology = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="party-ideology-page">
            <header className="history-header">
                <div className="container">
                    <h1>PARTY IDEOLOGY</h1>
                    <div className="breadcrumb">
                        <Link to="/">Home</Link> <span>/</span> Party Ideology
                    </div>
                </div>
            </header>

            <div className="history-layout">
                <main className="history-main">
                    <div className="ideology-top-section">
                        <div className="ideology-image">
                            <img src={leaderImg} alt="Party Leader" />
                        </div>
                        <div className="ideology-intro">
                            <h2 className="leader-name">Shree Vinod Kumar Patel</h2>
                            <p className="leader-title">National President, RJSP</p>
                            <div className="ideology-summary">
                                <p>With a secular and democratic ideology, the Rashtriya Jan Sanchar Party believes in creating a socialist society, which works on the principle of equality. The RJSP believes in continuously working towards the upliftment of weaker sections of society and it stands strong against communal forces.</p>
                            </div>
                        </div>
                    </div>

                    <div className="ideology-body">
                        <p>Freedom fighter, socialist and visionary leader, our party follows the guiding light of social justice and equality. Our integrity, selfless struggle for the people's rights and the ability to unite people of all sections of society has greatly influenced the leaders, youth and workers of the party.</p>
                        
                        <p>Our ideas are greatly influenced by the principles of democratic socialism which works tirelessly during the grassroots movements, raising awareness against inequality and exploitation. After years of social service, we have devoted ourselves to grassroots politics which includes farmers' cause, development work and fighting against social injustice.</p>
                        
                        <p>Our ability to awaken the people with the message of unity and the innate knowledge of social problems makes us a prominent socialist force. Our 'Do or Die' spirit is an inspiration and a guiding force for the Rashtriya Jan Sanchar Party in its struggle for the social upliftment of the poor, backward and socially weaker sections of society.</p>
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

export default PartyIdeology;
