import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import '../styles/GallerySection.css';
import axios from 'axios';

const GallerySection = () => {
    const [images, setImages] = useState([]);
    
    const staticImages = [
        { _id: 's1', imageUrl: '/src/assets/img1.jpeg', class: 'big', title: 'Mega Rally 2026' },
        { _id: 's2', imageUrl: '/src/assets/gallery/img2.jpeg', class: 'small', title: 'Strategy Meeting' },
        { _id: 's3', imageUrl: '/src/assets/gallery/img3.jpeg', class: 'small', title: 'Community Service' },
        { _id: 's4', imageUrl: '/src/assets/gallery/img4.jpeg', class: 'small', title: 'New School Inauguration' },
        { _id: 's5', imageUrl: '/src/assets/gallery/img5.jpeg', class: 'small', title: 'Supporters' },
        { _id: 's6', imageUrl: '/src/assets/gallery/img6.jpeg', class: 'wide', title: 'Public Address' },
        { _id: 's7', imageUrl: '/src/assets/gallery/img7.jpeg', class: 'wide', title: 'Youth Movement' },
    ];

    useEffect(() => {
        const fetchRecentPhotos = async () => {
            try {
                const response = await axios.get('http://localhost:5000/api/gallery');
                if (response.data && Array.isArray(response.data) && response.data.length > 0) {
                    const dynamic = response.data.slice(0, 4).map((img, i) => ({
                        ...img,
                        class: i === 0 ? 'big' : 'small'
                    }));
                    setImages([...dynamic, ...staticImages.slice(dynamic.length)]);
                } else {
                    setImages(staticImages);
                }
            } catch (error) {
                console.error('Gallery fetch failed:', error);
                setImages(staticImages);
            }
        };
        fetchRecentPhotos();
    }, []);

    return (
        <section className="gallery-section">
            <div className="container">
                <div className="gallery-header">
                    <div className="header-left">
                        <div className="label-area">
                            <span className="red-line"></span>
                            <span className="section-label">PHOTO & VIDEO</span>
                        </div>
                        <h2 className="section-title">Gallery</h2>
                    </div>
                    <Link to="/photo-gallery" className="btn-view-all">VIEW FULL GALLERY</Link>
                </div>

                <div className="gallery-grid">
                    {images && images.map(img => (
                        <div key={img._id || img.id} className={`gallery-item ${img.class || 'small'}`}>
                            <img src={img.imageUrl} alt={img.title} />
                            <div className="item-overlay">
                                <span>{img.title}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default GallerySection;
