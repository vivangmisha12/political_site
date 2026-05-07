import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { MessageSquare, ThumbsUp, MessageCircle, Share2, PlayCircle } from 'lucide-react';
import '../styles/Interviews.css';
import partyImg1 from '../assets/partyimg1.jpeg';
import partyImg2 from '../assets/partyimg2.jpeg';
import leaderImg from '../assets/partleader.png';
import logo from '../assets/torch.png';

const Interviews = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const articles = [
        {
            id: 1,
            title: 'Chairperson Discusses RJSP Vision on National Television',
            date: 'May 01, 2026',
            author: 'Media Desk',
            type: 'Video Interview',
            img: partyImg1,
            summary: 'A deep dive into the party’s long-term social development roadmap and transparent governance.'
        },
        {
            id: 2,
            title: 'Youth Wing Coordinator on Building a Leadership Pipeline',
            date: 'April 27, 2026',
            author: 'Editor',
            type: 'Editorial',
            img: leaderImg,
            summary: 'How RJSP is mentoring young volunteers to prepare community leaders at the grassroots level.'
        },
        {
            id: 3,
            title: 'Healthcare Committee Member Talks Rural Health Priorities',
            date: 'April 21, 2026',
            author: 'Admin',
            type: 'Opinion',
            img: partyImg2,
            summary: 'The conversation focused on mobile clinics, district capacity, and public-private collaboration.'
        }
    ];

    return (
        <div className="interviews-page">
            <header className="history-header">
                <div className="container">
                    <h1>INTERVIEWS & ARTICLES</h1>
                    <div className="breadcrumb">
                        <Link to="/">Home</Link> <span>/</span> Media <span>/</span> Interviews
                    </div>
                </div>
            </header>

            <div className="history-layout">
                <main className="history-main">
                    <div className="articles-grid">
                        {articles.map((article) => (
                            <article key={article.id} className="article-magazine-card">
                                <div className="article-thumb">
                                    <img src={article.img} alt={article.title} />
                                    <span className="article-type-tag">{article.type}</span>
                                    {article.type === 'Video Interview' && <PlayCircle className="play-icon-overlay" size={48} />}
                                </div>
                                <div className="article-magazine-body">
                                    <div className="article-meta">
                                        <span>{article.date}</span> • <span>By {article.author}</span>
                                    </div>
                                    <h2 className="article-magazine-title">{article.title}</h2>
                                    <p className="article-magazine-summary">{article.summary}</p>
                                    <Link to="#" className="article-link">Read Full Story →</Link>
                                </div>
                            </article>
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
                </aside>
            </div>
        </div>
    );
};

export default Interviews;