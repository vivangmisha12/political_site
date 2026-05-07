import React from 'react';
import '../styles/SplashScreen.css';
import partyLogo from '../assets/torch.png';

const SplashScreen = () => {
    return (
        <div className="splash-screen" role="status" aria-live="polite" aria-label="Loading Rashtriya Jan Sanchar Party website">
            <div className="splash-content">
                <div className="splash-logo-ring">
                    <img src={partyLogo} alt="Rashtriya Jan Sanchar Party logo" className="splash-logo" />
                </div>
                <h1 className="splash-party-name">Rashtriya Jan Sanchar Party</h1>
                <p className="splash-party-subname">राष्ट्रीय जन संचार पार्टी</p>
                <div className="splash-loader-dots">
                    <span></span>
                    <span></span>
                    <span></span>
                </div>
            </div>
        </div>
    );
};

export default SplashScreen;
