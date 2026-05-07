import React from 'react';
import '../styles/Leaders.css';

const Leaders = () => {
    const leaders = [
        {
            id: 1,
            name: "Arvind Kumar",
            role: "National President",
            bio: "A visionary leader with 25 years of experience in public service. Arvind has been the driving force behind RJSP's growth since 2004.",
            img: "/src/assets/leader_portrait.png"
        },
        {
            id: 2,
            name: "Smt. Neha Singh",
            role: "Vice President",
            bio: "A dedicated advocate for women's rights and rural development. Neha leads our social outreach programs across the country.",
            img: "/src/assets/gallery/meeting.png" // Placeholder
        },
        {
            id: 3,
            name: "Rajesh Khanna",
            role: "General Secretary",
            bio: "Expert in organizational management and grassroots mobilization. Rajesh ensures our party structure remains strong and responsive.",
            img: "/src/assets/gallery/service_1.png" // Placeholder
        },
        {
            id: 4,
            name: "Vikram Malhotra",
            role: "Political Advisor",
            bio: "An intellectual leader focused on policy research and strategic planning for a modernized Bharat.",
            img: "/src/assets/gallery/service_2.png" // Placeholder
        }
    ];

    return (
        <div className="leaders-page">
            <div className="leaders-container">
                <header className="leaders-header">
                    <h1>Our Leadership</h1>
                    <p>Meet the dedicated individuals who are leading the movement for a New India.</p>
                </header>

                <div className="leaders-grid">
                    {leaders.map(leader => (
                        <div key={leader.id} className="leader-full-card">
                            <div className="leader-img-box">
                                <img src={leader.img} alt={leader.name} />
                            </div>
                            <div className="leader-info-box">
                                <h2>{leader.name}</h2>
                                <span className="role">{leader.role}</span>
                                <p className="bio">{leader.bio}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Leaders;
