import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Play, MessageSquare, Share2 } from 'lucide-react';
import '../styles/News.css';
import logo from '../assets/torch.png';
import partyImg1 from '../assets/partyimg1.jpeg';
import partyImg2 from '../assets/partyimg2.jpeg';

// Custom SVG Icons to avoid lucide-react missing icon errors
const FacebookIcon = ({ size = 16, fill = "none" }) => (
    <svg viewBox="0 0 24 24" width={size} height={size} stroke="currentColor" strokeWidth="2" fill={fill} strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
);

const TwitterIcon = ({ size = 16, fill = "none" }) => (
    <svg viewBox="0 0 24 24" width={size} height={size} stroke="currentColor" strokeWidth="2" fill={fill} strokeLinecap="round" strokeLinejoin="round"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"></path></svg>
);

const WhatsAppIcon = ({ size = 16 }) => (
    <svg viewBox="0 0 24 24" width={size} height={size} stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>
);

const News = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const newsItems = [
        {
            id: 1,
            title: "JILA ADHYAKSH",
            date: "11 JUN 2026 08:06 PM",
            img: partyImg1,
            summary: "Details about the district president appointment and organizational updates."
        },
        {
            id: 2,
            title: "YOUTH SUMMIT 2026",
            date: "09 JUN 2026 10:30 AM",
            img: partyImg2,
            summary: "National youth convention to be held in New Delhi to discuss the future roadmap."
        }
    ];

    return (
        <div className="news-page-simple">
            <div className="news-simple-header">
                <div className="container-simple">
                    <h1>NEWS</h1>
                    <div className="breadcrumb-simple">
                        <Link to="/">Home</Link> / News
                    </div>
                </div>
            </div>

            <div className="news-simple-layout">
                <div className="container-simple main-sidebar-grid">
                    <main className="news-main-simple">
                        <div className="news-cards-list">
                            {newsItems.map((item) => (
                                <div key={item.id} className="news-card-horizontal">
                                    <div className="news-card-img">
                                        <img src={item.img} alt={item.title} />
                                    </div>
                                    <div className="news-card-content">
                                        <h2 className="news-card-title">{item.title}</h2>
                                        <div className="news-card-date">
                                            <span>🕒 {item.date}</span>
                                        </div>
                                        <div className="news-card-socials">
                                            <button type="button" className="share-btn fb"><FacebookIcon size={16} fill="currentColor" /></button>
                                            <button type="button" className="share-btn tw"><TwitterIcon size={16} fill="currentColor" /></button>
                                            <button type="button" className="share-btn wa"><WhatsAppIcon size={16} /></button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="pagination-simple">
                            <button type="button" className="page-btn"><ChevronLeft size={16} /> Previous</button>
                            <button type="button" className="page-btn">Next <ChevronRight size={16} /></button>
                        </div>
                    </main>

                    <aside className="news-sidebar-simple">
                        <div className="sidebar-widget-simple">
                            <h3 className="widget-label">FACEBOOK</h3>
                            <div className="fb-box-simple">
                                <div className="fb-header-simple">
                                    <div className="fb-logo-wrap">
                                        <img src={logo} alt="Logo" />
                                    </div>
                                    <div className="fb-title-wrap">
                                        <h4>Rashtriya Jan Sanchar Party</h4>
                                        <p>500+ followers</p>
                                    </div>
                                    <div className="fb-check">✔</div>
                                </div>
                                <button type="button" className="fb-follow-btn">
                                    <FacebookIcon size={14} fill="currentColor" /> Follow Page
                                </button>
                                <div className="fb-video-mock">
                                    <img src={partyImg1} alt="Video Thumbnail" />
                                    <div className="play-overlay">
                                        <Play size={40} fill="white" />
                                    </div>
                                    <div className="fb-video-footer">
                                        <img src={logo} alt="Logo" />
                                        <span>Rashtriya Jan Sanchar Party</span>
                                        <FacebookIcon size={14} className="fb-icon-right" />
                                    </div>
                                </div>
                                <Link to="#" className="fb-more-link">MORE..</Link>
                            </div>
                        </div>

                        <div className="sidebar-widget-simple">
                            <h3 className="widget-label">TWITTER</h3>
                            <div className="twitter-box-simple">
                                <p>Tweets by rashtriyajansanchar <Link to="#">MORE..</Link></p>
                            </div>
                        </div>
                    </aside>
                </div>
            </div>
        </div>
    );
};

export default News;
