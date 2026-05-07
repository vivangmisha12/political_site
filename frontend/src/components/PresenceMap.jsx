import React, { useState } from 'react';
import '../styles/PresenceMap.css';
import India from "@svg-maps/india";

const PresenceMap = () => {
    const [tooltipContent, setTooltipContent] = useState('');
    const [tooltipPos, setTooltipPos] = useState({ x: 0, y: 0 });
    const [isTooltipVisible, setIsTooltipVisible] = useState(false);
    const [selectedState, setSelectedState] = useState(null);

    const governingStates = [
        "Uttar Pradesh", "Bihar", "West Bengal", "Madhya Pradesh", "Delhi", "Punjab"
    ];

    const stateData = {
        "Bihar": { cm: "Shri Bhajan Lal Sharma", role: "Chief Minister,Bihar", url: "https://rajasthan.bjp.org/", ls: 14, rs: 5, mla: 115, mlc: "-" },
        "Uttar Pradesh": { cm: "Shri Yogi Adityanath", role: "Chief Minister, Uttar Pradesh", url: "https://up.bjp.org/", ls: 80, rs: 31, mla: 255, mlc: 100 },
        "Madhya Pradesh": { cm: "Shri Mohan Yadav", role: "Chief Minister, Madhya Pradesh", url: "https://mp.bjp.org/", ls: 29, rs: 11, mla: 163, mlc: "-" },
        "Delhi": { cm: "Shri Bhupendra Patel", role: "Chief Minister,Delhi", url: "https://gujarat.bjp.org/", ls: 26, rs: 11, mla: 156, mlc: "-" },
        "Punjab": { cm: "Shri Eknath Shinde", role: "Chief Minister, Punjab", url: "https://maharashtra.bjp.org/", ls: 48, rs: 19, mla: 288, mlc: 78 },
        "West Bengal": { cm: "Shri Nitish Kumar", role: "Chief Minister, West Bengal", url: "https://bihar.bjp.org/", ls: 40, rs: 16, mla: 243, mlc: 75 },
        // ... more states can be added here
    };

    const handleLocationMouseOver = (event) => {
        const name = event.target.getAttribute('name');
        setTooltipContent(name);
        setIsTooltipVisible(true);
    };

    const handleLocationMouseOut = () => {
        setIsTooltipVisible(false);
    };

    const handleLocationMouseMove = (event) => {
        setTooltipPos({ x: event.clientX, y: event.clientY });
    };

    const handleLocationClick = (event) => {
        const name = event.target.getAttribute('name');
        const id = event.target.getAttribute('id');
        const path = event.target.getAttribute('d');
        setSelectedState({ name, id, path });
    };

    const getLocationClassName = (location) => {
        let classes = 'svg-map__location';
        if (governingStates.includes(location.name)) classes += ' gov-state';
        if (selectedState?.id === location.id) classes += ' selected-state';
        return classes;
    };

    const details = selectedState ? stateData[selectedState.name] : null;

    return (
        <section className="presence-map-section">
            <div className="container">
                <div className="map-grid">
                    <div className="map-stats-container">
                        <div className="stats-header">
                            <h1>OUR FOOTPRINTS</h1>
                            <h2>RJSP governs 6+ states</h2>
                        </div>

                        <div className="summary-stats-grid">
                            <div className="summary-stat-item">
                                <span className="summary-stat-label">LOK SABHA</span>
                                <span className="summary-stat-value">240 / 543</span>
                            </div>
                            <div className="summary-stat-item">
                                <span className="summary-stat-label">RAJYA SABHA</span>
                                <span className="summary-stat-value">113 / 245</span>
                            </div>
                        </div>

                        {/* State Info Card - Appears on Click */}
                        {selectedState && (
                            <div className="presence-detail-card">
                                <div className="detail-card-content">
                                    <div className="detail-card-left">
                                        <div className="mini-state-map">
                                            <svg viewBox={India.viewBox}>
                                                <path d={selectedState.path} fill="#4a3728" />
                                            </svg>
                                        </div>
                                        <div className="detail-socials">
                                            <span><i className="fab fa-facebook-f"></i></span>
                                            <span><i className="fab fa-twitter"></i></span>
                                            <span><i className="fab fa-instagram"></i></span>
                                        </div>
                                    </div>

                                    <div className="detail-card-right">
                                        {details ? (
                                            <div className="gov-info">
                                                <h3>{details.cm}</h3>
                                                <p className="cm-role">{details.role}</p>
                                            </div>
                                        ) : (
                                            <div className="non-gov-info">
                                                <h3>{selectedState.name}</h3>
                                            </div>
                                        )}

                                        <div className="detail-stats-grid">
                                            <div className="detail-stat">
                                                <span className="stat-label">MP Loksabha</span>
                                                <span className="stat-value">{details?.ls || 1}</span>
                                            </div>
                                            <div className="detail-stat">
                                                <span className="stat-label">MP Rajyasabha</span>
                                                <span className="stat-value">{details?.rs || "-"}</span>
                                            </div>
                                            <div className="detail-stat">
                                                <span className="stat-label">MLA</span>
                                                <span className="stat-value">{details?.mla || "-"}</span>
                                            </div>
                                            <div className="detail-stat">
                                                <span className="stat-label">MLC</span>
                                                <span className="stat-value">{details?.mlc || "-"}</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>

                    <div className="map-visual-container">
                        <div className="map-image-wrapper">
                            <div className="svg-map-container">
                                <svg
                                    viewBox={India.viewBox}
                                    className="svg-map"
                                    role="img"
                                    aria-label={India.label}
                                >
                                    {India.locations.map((location, index) => (
                                        <path
                                            key={location.id || index}
                                            id={location.id}
                                            name={location.name}
                                            d={location.path}
                                            className={getLocationClassName(location)}
                                            onMouseOver={handleLocationMouseOver}
                                            onMouseOut={handleLocationMouseOut}
                                            onMouseMove={handleLocationMouseMove}
                                            onClick={handleLocationClick}
                                        />
                                    ))}
                                </svg>
                            </div>

                            <div className="map-overlay-info">
                                <p>Interactive Vector Map: Click on states for details</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Custom Tooltip */}
            <div
                className={`custom-map-tooltip ${isTooltipVisible ? 'visible' : ''}`}
                style={{
                    left: tooltipPos.x + 15,
                    top: tooltipPos.y - 40
                }}
            >
                {tooltipContent}
            </div>
        </section>
    );
};

export default PresenceMap;
