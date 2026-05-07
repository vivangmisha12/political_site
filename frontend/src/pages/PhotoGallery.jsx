import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Play } from 'lucide-react';
import '../styles/PhotoGallery.css';
import logo from '../assets/torch.png';
import partyImg1 from '../assets/partyimg1.jpeg';
import partyImg2 from '../assets/partyimg2.jpeg';

// Custom SVG Icons
const FacebookIcon = ({ size = 16, fill = "none" }) => (
    <svg viewBox="0 0 24 24" width={size} height={size} stroke="currentColor" strokeWidth="2" fill={fill} strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
);

const PhotoGallery = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const galleries = [
        { id: 1, title: 'WOMEN EMPOWERMENT INITIATIVES', img: partyImg1 },
        { id: 2, title: 'BUSINESS INITIATIVES', img: partyImg2 },
        { id: 3, title: 'INDUSTRIAL INITIATIVES', img: partyImg1 },
        { id: 4, title: 'EDUCATION INITIATIVES', img: partyImg2 },
        { id: 5, title: 'INFRASTRUCTURE INITIATIVES', img: partyImg1 },
        { id: 6, title: 'AGRICULTURAL INITIATIVES', img: partyImg2 },
        { id: 7, title: 'PARTY HISTORY', img: partyImg1 },
        { id: 8, title: 'PARTY RALLIES', img: partyImg2 },
    ];

    return (
        <div className="photo-gallery-simple">
            <div className="news-simple-header">
                <div className="container-simple">
                    <h1>PHOTOS GALLERY</h1>
                    <div className="breadcrumb-simple">
                        <Link to="/">Home</Link> / Photos Gallery
                    </div>
                </div>
            </div>

            <div className="news-simple-layout">
                <div className="container-simple main-sidebar-grid">
                    <main className="gallery-main-simple">
                        <div className="gallery-grid-simple">
                            {galleries.map((item) => (
                                <div key={item.id} className="gallery-item-simple">
                                    <div className="gallery-img-wrap">
                                        <img src={item.img} alt={item.title} />
                                        <div className="gallery-title-banner">
                                            {item.title}
                                        </div>
                                    </div>
                                </div>
                            ))}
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

export default PhotoGallery;
