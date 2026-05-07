import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Download, ThumbsUp, MessageCircle, Share2 } from 'lucide-react';
import '../styles/PressReleases.css';
import partyImg1 from '../assets/partyimg1.jpeg';
import logo from '../assets/torch.png';

// Custom SVG Icons
const FacebookIcon = ({ size = 16, fill = "none" }) => (
    <svg viewBox="0 0 24 24" width={size} height={size} stroke="currentColor" strokeWidth="2" fill={fill} strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
);

const PressReleases = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const releases = [
        {
            id: 1,
            title: "In compliance with Election Commissions directions issued in pursuance of the court order (under FORMAT c-2) for UP Assembly Bye Election - 2025",
            candidate: "Shree Ajit Prasad",
            constituency: "273- Milkipur (S.C)",
            date: "29 Jan 2025"
        },
        {
            id: 2,
            title: "In compliance with Election Commissions directions issued in pursuance of the court order (under FORMAT c-2) for UP Assembly Bye Election - 2025",
            candidate: "Shree Ajit Prasad",
            constituency: "273- Milkipur (S.C)",
            date: "28 Jan 2025"
        },
        {
            id: 3,
            title: "In compliance with Election Commissions directions issued in pursuance of the court order (under FORMAT c-2) for UP Assembly Bye Election - 2025",
            candidate: "Shree Ajit Prasad",
            constituency: "273- Milkipur (S.C)",
            date: "23 Jan 2025"
        },
        {
            id: 4,
            title: "In compliance with Election Commissions directions issued in pursuance of the court order (under FORMAT c-7) for UP Assembly Bye Election - 2025",
            candidate: "Shree Amit Prasad",
            candidateType: "(Substitute Candidate)",
            constituency: "273- Milkipur (S.C)",
            date: "17 Jan 2025"
        },
        {
            id: 5,
            title: "In compliance with Election Commissions directions issued in pursuance of the court order (under FORMAT c-7) for UP Assembly Bye Election - 2025",
            candidate: "Shree Ajit Prasad",
            constituency: "273- Milkipur (S.C)",
            date: "15 Jan 2025"
        }
    ];

    return (
        <div className="press-page-tabular">
            <header className="history-header">
                <div className="container">
                    <h1>PRESS RELEASES</h1>
                    <div className="breadcrumb">
                        <Link to="/">Home</Link> <span>/</span> Press Releases
                    </div>
                </div>
            </header>

            <div className="history-layout">
                <main className="history-main">
                    <div className="table-responsive">
                        <table className="press-table">
                            <thead>
                                <tr>
                                    <th>No.</th>
                                    <th>Title</th>
                                    <th>Date</th>
                                    <th className="center">View/Download</th>
                                </tr>
                            </thead>
                            <tbody>
                                {releases.map((release) => (
                                    <tr key={release.id}>
                                        <td className="no-col">{release.id}</td>
                                        <td className="title-col">
                                            <Link to="#" className="release-link-text">
                                                {release.title}
                                            </Link>
                                            <div className="release-meta">
                                                <strong>Name of the Candidate {release.candidateType || ""} :</strong> <span>{release.candidate}</span>
                                            </div>
                                            <div className="release-meta">
                                                <strong>Name of the Constituency :</strong> <span>{release.constituency}</span>
                                            </div>
                                        </td>
                                        <td className="date-col">{release.date}</td>
                                        <td className="download-col center">
                                            <Link to="#" className="download-icon-btn">
                                                <Download size={18} />
                                            </Link>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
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

export default PressReleases;