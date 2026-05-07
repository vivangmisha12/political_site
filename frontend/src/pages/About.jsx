import React, { useEffect, useState } from 'react';
import '../styles/About.css';
import { Target, Eye, Shield, Users, Globe, Lightbulb, Award, Heart, CheckCircle2, ChevronLeft, ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const About = () => {
    const navigate = useNavigate();
    const [activeValue, setActiveValue] = useState(0);
    const [activeMilestone, setActiveMilestone] = useState(0);
    const [counters, setCounters] = useState({ states: 0, members: 0, campaigns: 0, volunteers: 0 });

    const values = [
        {
            title: 'Integrity',
            desc: 'Honesty in every action and transparency in every policy.',
            detail: 'From candidate selection to campaign finance reporting, we follow clear and public accountability standards.',
            icon: <Shield size={28} />
        },
        {
            title: 'Inclusion',
            desc: 'Bringing every section of society together for shared progress.',
            detail: 'Our local committees include youth, women, workers, and senior citizens to ensure every voice is represented.',
            icon: <Users size={28} />
        },
        {
            title: 'Innovation',
            desc: 'Using modern technology to solve social problems.',
            detail: 'Digital grievance portals, transparent dashboards, and data-driven planning make governance faster and fairer.',
            icon: <Lightbulb size={28} />
        },
        {
            title: 'Patriotism',
            desc: 'Putting the nation first in every decision we make.',
            detail: 'We prioritize long-term national growth through education, local industry, and institutional trust.',
            icon: <Heart size={28} />
        },
    ];

    const timeline = [
        { year: '2004', event: 'RJSP was founded with the mission of social justice.' },
        { year: '2009', event: 'First successful state-level election campaign.' },
        { year: '2014', event: 'Launched the National Digital Governance initiative.' },
        { year: '2019', event: 'Achieved major representation in the central parliament.' },
        { year: '2024', event: 'Celebrated 20 years of service to the Indian people.' },
    ];

    const pillars = [
        "Farmer Prosperity & Rural Development",
        "Youth Employment & Startup Ecosystem",
        "Quality Healthcare for Every Citizen",
        "Women Empowerment & Security",
        "Infrastructure & Green Energy"
    ];

    const stats = [
        { key: 'states', label: 'State Units', target: 28, icon: <Globe size={26} /> },
        { key: 'members', label: 'Active Members', target: 1200000, icon: <Users size={26} /> },
        { key: 'campaigns', label: 'Public Campaigns', target: 340, icon: <Award size={26} /> },
        { key: 'volunteers', label: 'Grassroots Volunteers', target: 85000, icon: <Heart size={26} /> },
    ];

    const partyLeaders = [
        {
            name: 'Dr. Vikram Singh',
            role: 'National President',
            focus: 'Strategy, public leadership, and national direction',
            bio: 'Dr. Vikram Singh has led RJSP since its early growth years, building a disciplined organization focused on service, accountability, and long-term governance reform.',
            points: ['National campaign planning', 'Policy coordination', 'Leadership mentoring'],
            img: '/src/assets/partleader.png'
        },
        {
            name: 'Smt. Neha Singh',
            role: 'Vice President',
            focus: 'Women empowerment, rural outreach, and social programs',
            bio: 'A strong voice for inclusive politics, Neha Singh oversees our community outreach programs and ensures women’s issues remain central to the party agenda.',
            points: ['Women leadership programs', 'District outreach', 'Social welfare drives'],
            img: '/src/assets/partleader.png'
        },
        {
            name: 'Rajesh Khanna',
            role: 'General Secretary',
            focus: 'Organization building and grassroots mobilization',
            bio: 'Rajesh Khanna manages the internal structure of the party, linking local workers with leadership and keeping the organization active at the district level.',
            points: ['District coordination', 'Volunteer management', 'Event operations'],
            img: '/src/assets/partyimg1.jpeg'
        },
        {
            name: 'Vikram Malhotra',
            role: 'Political Advisor',
            focus: 'Policy research, messaging, and long-term planning',
            bio: 'Vikram Malhotra advises the leadership on policy, public communication, and strategic planning, helping RJSP remain responsive to current challenges.',
            points: ['Policy research', 'Speech strategy', 'Media guidance'],
            img: '/src/assets/partyimg2.jpeg'
        },
    ];

    const leadershipCards = [
        {
            title: 'Policy & Planning',
            text: 'Every major decision is reviewed through a policy lens so the party stays focused on service delivery and long-term growth.'
        },
        {
            title: 'Grassroots Connect',
            text: 'Leaders regularly visit districts, meet volunteers, and collect real public feedback to keep the movement grounded.'
        },
        {
            title: 'Youth & Women First',
            text: 'Our leadership structure actively includes young workers and women leaders in planning, outreach, and public representation.'
        },
    ];

    useEffect(() => {
        const duration = 1400;
        const intervalMs = 30;
        const steps = duration / intervalMs;
        const timer = setInterval(() => {
            setCounters((prev) => {
                const next = { ...prev };
                stats.forEach((item) => {
                    const increment = Math.ceil(item.target / steps);
                    next[item.key] = Math.min(item.target, prev[item.key] + increment);
                });
                return next;
            });
        }, intervalMs);

        const stopTimer = setTimeout(() => clearInterval(timer), duration + intervalMs);

        return () => {
            clearInterval(timer);
            clearTimeout(stopTimer);
        };
    }, []);

    const formatCount = (value) => new Intl.NumberFormat('en-IN').format(value);

    return (
        <div className="about-page">
            <header className="about-hero">
                <div className="hero-content">
                    <span className="badge">SINCE 2004</span>
                    <h1>Our Story, Your Voice</h1>
                    <p>Dedicated to the service of Bharat for over two decades.</p>
                    <div className="hero-quick-stats">
                        {stats.map((item) => (
                            <div key={item.key} className="hero-stat-card">
                                <span className="stat-icon">{item.icon}</span>
                                <span className="stat-number">{formatCount(counters[item.key])}+</span>
                                <span className="stat-label">{item.label}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </header>

            <div className="about-container">
                {/* Introduction Section */}
                <section className="about-section intro">
                    <div className="intro-text">
                        <h2 className="section-title">Who We Are</h2>
                        <p>
                            Rashtriya Jan Sanchar Party (RJSP) is not just a political organization; it is a movement 
                            born out of the necessity to bridge the gap between the administration and the common citizen. 
                            Founded on the principles of <strong>Satyagraha, Seva, and Samriddhi</strong>, we strive to 
                            redefine governance in India.
                        </p>
                        <p>
                            From our humble beginnings in the heartlands of India to our presence in every state today, 
                            our journey has been fueled by the passion of millions of volunteers who believe in a 
                            transparent and progressive Bharat.
                        </p>
                    </div>
                    <div className="intro-image">
                        <img src="/src/assets/img1.jpeg" alt="Party Rally" className="rounded-img" />
                    </div>
                </section>

                {/* Mission & Vision */}
                <section className="about-section mv-section">
                    <div className="mv-card mission">
                        <div className="mv-icon"><Target size={40} /></div>
                        <h2>Our Mission</h2>
                        <p>To empower every Indian citizen with the tools of education, health, and economic independence, ensuring no one is left behind in the journey of progress.</p>
                    </div>
                    <div className="mv-card vision">
                        <div className="mv-icon"><Eye size={40} /></div>
                        <h2>Our Vision</h2>
                        <p>A prosperous Bharat that leads the world in innovation, culture, and ethics, where every individual lives with dignity and pride.</p>
                    </div>
                </section>

                {/* President Message */}
                <section className="about-section message-section">
                    <div className="message-container">
                        <div className="message-image">
                            <img src="/src/assets/partleader.png" alt="Party President" />
                        </div>
                        <div className="message-content">
                            <h2 className="section-title">Message from the President</h2>
                            <blockquote className="quote">
                                "Our party's strength lies in its workers and the trust of the common man. We don't just win elections; we win the hearts of the people through our selfless service."
                            </blockquote>
                            <p className="signature">— Dr. Vikram Singh, RJSP National President</p>
                        </div>
                    </div>
                </section>

                {/* Detailed Leaders Section */}
                <section className="about-section leaders-section">
                    <div className="leaders-section-head">
                        <h2 className="section-title center">Our Party Leaders</h2>
                        <p>
                            Meet the core leadership team behind RJSP. Each leader plays a distinct role in shaping
                            the party’s direction, outreach, and public service agenda.
                        </p>
                    </div>

                    <div className="leaders-detailed-grid">
                        {partyLeaders.map((leader, index) => (
                            <article className="leader-detail-card" key={index}>
                                <div className="leader-detail-image">
                                    <img src={leader.img} alt={leader.name} />
                                </div>
                                <div className="leader-detail-body">
                                    <span className="leader-role-tag">{leader.role}</span>
                                    <h3>{leader.name}</h3>
                                    <p className="leader-focus">{leader.focus}</p>
                                    <p className="leader-bio">{leader.bio}</p>
                                    <ul className="leader-points">
                                        {leader.points.map((point) => (
                                            <li key={point}><CheckCircle2 size={16} /> {point}</li>
                                        ))}
                                    </ul>
                                </div>
                            </article>
                        ))}
                    </div>

                    <div className="leaders-mini-strip">
                        {leadershipCards.map((item) => (
                            <div className="leadership-mini-card" key={item.title}>
                                <h4>{item.title}</h4>
                                <p>{item.text}</p>
                            </div>
                        ))}
                    </div>

                    <div className="leaders-page-link">
                        <button type="button" onClick={() => navigate('/leaders')}>
                            View Full Leadership Page
                        </button>
                    </div>
                </section>

                {/* Core Values */}
                <section className="about-section values-section">
                    <h2 className="section-title center">Our Core Values</h2>
                    <div className="values-grid">
                        {values.map((v, i) => (
                            <button
                                type="button"
                                key={i}
                                className={`value-card-modern ${activeValue === i ? 'active' : ''}`}
                                onClick={() => setActiveValue(i)}
                            >
                                <div className="v-icon">{v.icon}</div>
                                <h3>{v.title}</h3>
                                <p>{v.desc}</p>
                            </button>
                        ))}
                    </div>
                    <div className="value-detail-box" role="status" aria-live="polite">
                        <h3>{values[activeValue].title} in Action</h3>
                        <p>{values[activeValue].detail}</p>
                    </div>
                </section>

                {/* The Five Pillars */}
                <section className="about-section pillars-section">
                    <div className="pillars-box">
                        <h2 className="section-title white">The Five Pillars of RJSP</h2>
                        <ul className="pillars-list">
                            {pillars.map((p, i) => (
                                <li key={i}><CheckCircle2 size={20} className="check-icon" /> {p}</li>
                            ))}
                        </ul>
                    </div>
                </section>

            </div>
        </div>
    );
};

export default About;
