import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/JoinCTA.css';
import PhoneVerificationModal from './PhoneVerificationModal';

const JoinCTA = () => {
    const [showModal, setShowModal] = useState(false);
    const [selectedAction, setSelectedAction] = useState(null);
    const navigate = useNavigate();

    const handleButtonClick = (action) => {
        setSelectedAction(action);
        setShowModal(true);
    };

    const handleVerificationComplete = (phoneNumber, actionType) => {
        // Store phone number in localStorage for later use
        localStorage.setItem('verifiedPhone', phoneNumber);
        localStorage.setItem('joinAction', actionType);
        
        setShowModal(false);

        // Redirect based on action type
        switch (actionType) {
            case 'volunteer':
                navigate('/join?type=volunteer');
                break;
            case 'member':
                navigate('/join?type=member');
                break;
            case 'donate':
                navigate('/join?type=donate');
                break;
            default:
                navigate('/join');
        }
    };

    return (
        <section className="join-cta-section">
            <div className="join-cta-torch" aria-hidden="true"></div>
            <div className="container">
                <div className="cta-wrapper">
                    <div className="cta-image">
                        <img src="/src/assets/Satyameva_Jayate.png" alt="Satyameva Jayate" />
                    </div>
                    <div className="cta-content">
                        <h2 className="cta-title">JOIN THE JOURNEY</h2>
                        <p className="cta-subtitle">Be the change you want to see.</p>
                        <h3 className="cta-section-title">JOIN <span className="cta-highlight">RJSP</span></h3>
                        <p className="cta-description">
                            RJSP is more than a political party; it's a movement for a better future. Join us as we work together to build a stronger, more prosperous India. Whether you want to volunteer, become a member, or support our initiatives, there's a place for you in our mission to serve the people and uphold our values.
                        </p>
                        <div className="cta-buttons">
                            <button 
                                className="btn-volunteer" 
                                onClick={() => handleButtonClick('volunteer')}
                            >
                                JOIN AS VOLUNTEER
                            </button>
                            <button 
                                className="btn-member" 
                                onClick={() => handleButtonClick('member')}
                            >
                                BECOME A MEMBER
                            </button>
                            <button 
                                className="btn-donate"
                                onClick={() => handleButtonClick('donate')}
                            >
                                MAKE A DONATION
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <PhoneVerificationModal 
                isOpen={showModal}
                onClose={() => setShowModal(false)}
                onVerify={handleVerificationComplete}
                actionType={selectedAction}
            />
        </section>
    );
};

export default JoinCTA;
