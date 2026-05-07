import React from 'react';
import { Sprout, BookOpen, HeartPulse, Briefcase, Leaf, Scale } from 'lucide-react';
import '../styles/AgendaSection.css';

const AgendaSection = () => {
    const pillars = [
        {
            id: 1,
            title: "Samridh Kisan",
            description: "Guarantee minimum income support for 6 Cr farming families. Reform crop insurance and establish 1,000 new mandis.",
            icon: <Sprout size={32} color="#B71C1C" />
        },
        {
            id: 2,
            title: "Shiksha Sab Ke Liye",
            description: "Free quality education from primary to university level. 50,000 new teachers hired; digital classrooms in every village.",
            icon: <BookOpen size={32} color="#B71C1C" />
        },
        {
            id: 3,
            title: "Swasth Bharat",
            description: "Universal health coverage with zero out-of-pocket expenses. 1,000 new PHCs and 100 district hospitals by 2027.",
            icon: <HeartPulse size={32} color="#B71C1C" />
        },
        {
            id: 4,
            title: "Rozgaar Guarantee",
            description: "1 Crore jobs for youth in 3 years through MSMEs, startups, and Skill India 2.0. Employment guarantee for graduates.",
            icon: <Briefcase size={32} color="#B71C1C" />
        },
        {
            id: 5,
            title: "Harit Bhavishya",
            description: "40% renewable energy by 2030. Solar rooftop for 2 Cr homes. Zero single-use plastic by 2026 across JSP states.",
            icon: <Leaf size={32} color="#B71C1C" />
        },
        {
            id: 6,
            title: "Nyay & Sushasan",
            description: "Fast-track courts in all districts. Police reforms, independent audit of all government schemes, and RTI enforcement.",
            icon: <Scale size={32} color="#B71C1C" />
        }
    ];

    return (
        <section className="agenda-section">
            <div className="container">
                <div className="header-area">
                    <div className="label-area">
                        <span className="red-line"></span>
                        <span className="section-label">OUR AGENDA 2026</span>
                    </div>
                    <h2 className="section-title">Six Pillars of <br /> a New India</h2>
                    <p className="section-subtitle">
                        Our manifesto is built on six transformative promises — each one 
                        backed by policy, funding, and accountability.
                    </p>
                </div>

                <div className="agenda-grid">
                    {pillars.map(pillar => (
                        <div key={pillar.id} className="agenda-card">
                            <div className="pillar-number">0{pillar.id}</div>
                            <div className="card-icon-wrapper">
                                <div className="card-icon">
                                    {pillar.icon}
                                </div>
                                <div className="icon-glow"></div>
                            </div>
                            <h3 className="card-title">{pillar.title}</h3>
                            <p className="card-description">{pillar.description}</p>
                            <div className="card-footer-line"></div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default AgendaSection;
