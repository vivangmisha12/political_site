import React from 'react';
import { CalendarDays, ArrowRight, Star, BookOpen, Mic2, FileText } from 'lucide-react';
import '../styles/MediaPages.css';

const iconMap = {
    press: <FileText size={18} />,
    interview: <Mic2 size={18} />,
    speech: <BookOpen size={18} />,
};

const MediaPageTemplate = ({
    eyebrow,
    title,
    subtitle,
    spotlight,
    items,
    stats,
    pageType = 'press',
}) => {
    return (
        <div className="media-page">
            <section className="media-hero">
                <div className="container media-hero-grid">
                    <div className="media-hero-copy">
                        <span className="media-eyebrow">{eyebrow}</span>
                        <h1>{title}</h1>
                        <p>{subtitle}</p>
                        <div className="media-hero-meta">
                            <div className="hero-chip">
                                {iconMap[pageType]}
                                <span>{spotlight.tag}</span>
                            </div>
                            <div className="hero-chip muted">
                                <Star size={16} />
                                <span>{spotlight.feature}</span>
                            </div>
                        </div>
                    </div>

                    <aside className="media-spotlight-card">
                        <span className="spotlight-label">Featured</span>
                        <h2>{spotlight.title}</h2>
                        <p>{spotlight.summary}</p>
                        <div className="spotlight-footer">
                            <span><CalendarDays size={15} /> {spotlight.date}</span>
                            <button type="button">Read More <ArrowRight size={16} /></button>
                        </div>
                    </aside>
                </div>
            </section>

            <section className="media-content-section">
                <div className="container media-layout">
                    <div className="media-list">
                        {items.map((item) => (
                            <article className="media-card" key={item.title}>
                                <div className="media-card-index">0{item.index}</div>
                                <div className="media-card-body">
                                    <span className="media-card-date"><CalendarDays size={14} /> {item.date}</span>
                                    <h3>{item.title}</h3>
                                    <p>{item.summary}</p>
                                </div>
                            </article>
                        ))}
                    </div>

                    <aside className="media-sidebar">
                        <div className="stats-card">
                            <h3>At a Glance</h3>
                            <div className="stats-grid">
                                {stats.map((stat) => (
                                    <div className="stat-tile" key={stat.label}>
                                        <strong>{stat.value}</strong>
                                        <span>{stat.label}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="note-card">
                            <span className="note-kicker">RJSP Media Desk</span>
                            <p>
                                Official statements, policy updates, and public communications published for citizens and media partners.
                            </p>
                        </div>
                    </aside>
                </div>
            </section>
        </div>
    );
};

export default MediaPageTemplate;