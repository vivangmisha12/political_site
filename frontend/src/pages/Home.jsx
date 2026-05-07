import React from 'react';
import HeroSlider from '../components/HeroSlider';
import MarqueeTicker from '../components/MarqueeTicker';
import LeaderMessage from '../components/LeaderMessage';
import AgendaSection from '../components/AgendaSection';
import PresenceMap from '../components/PresenceMap';
import GallerySection from '../components/GallerySection';
import JoinCTA from '../components/JoinCTA';

const Home = () => {
    return (
        <div className="home-scroll-snap">
            <HeroSlider />
            <MarqueeTicker />
            <LeaderMessage />
            <PresenceMap />
            <AgendaSection />
            <GallerySection />
            <JoinCTA />
        </div>
    );
};

export default Home;
