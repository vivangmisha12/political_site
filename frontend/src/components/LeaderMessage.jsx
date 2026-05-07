import React from 'react';
import { Quote } from 'lucide-react';
import '../styles/LeaderMessage.css';
import OptimizedImage from './OptimizedImage';

const LeaderMessage = () => {
    return (
        <section className="leader-message-section">
            <div className="container">
                <div className="message-wrapper">
                    {/* Left Column: Image Area */}
                    <div className="image-column">
                        <div className="image-card">
                            <div className="image-box">
                                <OptimizedImage src="/src/assets/partleader.png" alt="Arvind Kumar" />
                                <div className="image-overlay-name">
                                    <h3>Binod Kumar</h3>
                                    <p>Rastriya Adhaksha, RJSP</p>
                                </div>
                            </div>
                            <div className="est-badge">
                                <span>Est.</span>
                                <strong>2004</strong>
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Text Area */}
                    <div className="text-column">
                        <div className="label-area">
                            <span className="orange-line"></span>
                            <span className="section-label">MESSAGE FROM THE PRESIDENT</span>
                        </div>

                        <h2 className="message-title">A Vision Rooted in the People</h2>

                        <div className="quote-box">
                            <Quote className="quote-icon" size={30} fill="#B71C1C" stroke="none" />
                            <p className="quote-text">
                                "India does not need leaders who speak for the people — it needs leaders who rise from among them."
                            </p>
                        </div>

                        <div className="message-content">
                            <p>
                                Friends, when I look at our great nation, I see not the divisions thrust upon us, but the immense strength
                                that binds us together. Jan Shakti Party was born from the belief that governance must be accountable,
                                compassionate, and courageous. We have delivered — in hospitals, in schools, on roads, and in the fields.
                                But our work is far from over.
                            </p>
                            <p>
                                Our commitment is simple: every family with food on the table, every child in school, every farmer with
                                fair wages, and every citizen with dignity. This is not a slogan. This is our mandate.
                            </p>
                        </div>

                        <div className="signature-area">
                            <h4 className="leader-name">Binod Kumar</h4>
                            <p className="leader-title">
                                <span className="blue-text">Rastriya Adhaksha, RJSP</span> — <span className="orange-text">RASHTRIYA JAN SHAKTI PARTY</span>
                            </p>
                        </div>

                        <button className="btn-read-more">READ FULL MESSAGE</button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default LeaderMessage;
