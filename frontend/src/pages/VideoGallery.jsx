import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Play } from 'lucide-react';
import '../styles/VideoGallery.css';
import logo from '../assets/torch.png';
import partyImg1 from '../assets/partyimg1.jpeg';
import partyImg2 from '../assets/partyimg2.jpeg';

// Custom SVG Icons
const FacebookIcon = ({ size = 16, fill = "none" }) => (
    <svg viewBox="0 0 24 24" width={size} height={size} stroke="currentColor" strokeWidth="2" fill={fill} strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
);

const VideoGallery = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const videos = [
        { id: 1, title: 'Campaign for 2017 Elections', img: partyImg1 },
        { id: 2, title: 'Samajwadi Vikas Rath Yatra', img: partyImg2 },
        { id: 3, title: 'Agra Lucknow Expressway', img: partyImg1 },
        { id: 4, title: 'Kaam Bolta Hai Video', img: partyImg2 },
        { id: 5, title: 'Gomti River Front', img: partyImg1 },
        { id: 6, title: 'Dail 100', img: partyImg2 },
        { id: 7, title: 'Taj Ganj Beautification', img: partyImg1 },
        { id: 8, title: 'Metro Projects', img: partyImg2 },
        { id: 9, title: 'Vikas Bharti', img: partyImg1 },
        { id: 10, title: 'Hussainabad Heritage Walk', img: partyImg2 },
        { id: 11, title: 'Noida - #KaamBoltaHai', img: partyImg1 },
        { id: 12, title: 'Samajwadi Party: Women - Akhilesh Yadav', img: partyImg2 },
    ];

    return (
        <div className="video-gallery-simple">
            <div className="news-simple-header">
                <div className="container-simple">
                    <h1>VIDEOS GALLERY</h1>
                    <div className="breadcrumb-simple">
                        <Link to="/">Home</Link> / Videos Gallery
                    </div>
                </div>
            </div>

            <div className="news-simple-layout">
                <div className="container-simple main-sidebar-grid">
                    <main className="gallery-main-simple">
                        <div className="video-grid-simple">
                            {videos.map((item) => (
                                <div key={item.id} className="video-item-simple">
                                    <div className="video-thumbnail-wrap">
                                        <img src={item.img} alt={item.title} />
                                        <div className="video-play-btn">
                                            <Play size={48} fill="white" stroke="white" />
                                        </div>
                                    </div>
                                    <h3 className="video-title-simple">{item.title}</h3>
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

export default VideoGallery;
