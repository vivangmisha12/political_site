import React from 'react';
import '../styles/MarqueeTicker.css';

const MarqueeTicker = () => {
    return (
        <div className="ticker-container">
            {/* Orange Strip: Right to Left */}
            <div className="ticker-strip orange-strip">
                <div className="marquee-content right-to-left">
                    <span>राष्ट्रीय जन संचार पार्टी: अब हर घर पहुंचेगा विकास - नई योजनाएं शुरू &nbsp; • &nbsp; वाराणसी में विशाल जनसभा की तैयारी &nbsp; • &nbsp; सदस्यता अभियान से जुड़ें &nbsp; • &nbsp; </span>
                    <span>राष्ट्रीय जन संचार पार्टी: अब हर घर पहुंचेगा विकास - नई योजनाएं शुरू &nbsp; • &nbsp; वाराणसी में विशाल जनसभा की तैयारी &nbsp; • &nbsp; सदस्यता अभियान से जुड़ें &nbsp; • &nbsp; </span>
                </div>
            </div>

            {/* Dark Blue Strip: Left to Right */}
            <div className="ticker-strip navy-strip">
                <div className="marquee-content left-to-right">
                    <span>JOIN THE MOVEMENT FOR CHANGE - BECOME A MEMBER TODAY &nbsp; • &nbsp; YOUTH EMPOWERMENT IS OUR MISSION &nbsp; • &nbsp; TOGETHER WE CAN BUILD A BETTER BHARAT &nbsp; • &nbsp; </span>
                    <span>JOIN THE MOVEMENT FOR CHANGE - BECOME A MEMBER TODAY &nbsp; • &nbsp; YOUTH EMPOWERMENT IS OUR MISSION &nbsp; • &nbsp; TOGETHER WE CAN BUILD A BETTER BHARAT &nbsp; • &nbsp; </span>
                </div>
            </div>
        </div>
    );
};

export default MarqueeTicker;
