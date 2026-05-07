import React from 'react';
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import '../styles/HeroSlider.css';
import OptimizedImage from './OptimizedImage';

// Import images for Vite
import slideImg1 from '../assets/image.png';
import slideImg2 from '../assets/partyimg2.jpeg';
import slideImg3 from '../assets/partyimg1.jpeg';

const HeroSlider = () => {
    const SlickSlider = Slider.default || Slider;

    const settings = {
        dots: true,
        infinite: true,
        fade: true,
        speed: 1000,
        slidesToShow: 1,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 1000,
        arrows: false
    };

    const slides = [
        {
            id: 1,
            image: slideImg1,
            title: "HAMARA SANKALP, VIKSIT BHARAT",
            subtitle: "Join the movement for change"
        },
        {
            id: 2,
            image: slideImg2,
            title: "SASHAKT YUVA, SASHAKT BHARAT",
            subtitle: "Empowering the future of India"
        },
        {
            id: 3,
            image: slideImg3,
            title: "JAN SEVA HI DHARMA HAI",
            subtitle: "Dedicated to every citizen"
        },
    ];

    return (
        <div className="hero-split-section">
            <div className="container-split">
                <SlickSlider {...settings}>
                    {slides.map(slide => (
                        <div key={slide.id} className="slide-split-item">
                            <div className="split-grid">
                                {/* Left Side - Text Card */}
                                <div className="hero-left-content">
                                    <div className="text-card">
                                        <span className="party-tag-red">RASHTRIYA JAN SANCHAR PARTY</span>
                                        <h1 className="hero-title">{slide.title}</h1>
                                        <p className="hero-subtitle">{slide.subtitle}</p>
                                        <button className="btn-view-more">VIEW MORE</button>
                                    </div>
                                </div>

                                {/* Right Side - Image */}
                                <div className="hero-right-slider">
                                    <div className="slider-wrapper-rounded">
                                        <OptimizedImage src={slide.image} alt={slide.title} />
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </SlickSlider>
            </div>
        </div>
    );
};

export default HeroSlider;
