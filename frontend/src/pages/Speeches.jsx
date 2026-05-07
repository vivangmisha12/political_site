import React from 'react';
import MediaPageTemplate from '../components/MediaPageTemplate';

const Speeches = () => {
    const items = [
        {
            index: 1,
            title: 'National Convention Address on Development and Discipline',
            date: 'April 30, 2026',
            summary: 'The keynote emphasized public accountability, worker welfare, and faster implementation of constituency-level projects.'
        },
        {
            index: 2,
            title: 'Speech at the Youth Leadership Summit in Lucknow',
            date: 'April 26, 2026',
            summary: 'A motivational address focused on skill-building, community service, and the role of young citizens in democratic progress.'
        },
        {
            index: 3,
            title: 'Public Rally Remarks on Farmers and Rural Prosperity',
            date: 'April 20, 2026',
            summary: 'The speech called for stronger agricultural support, modern irrigation systems, and reliable market access for farmers.'
        }
    ];

    const stats = [
        { label: 'Speeches', value: '25' },
        { label: 'Rallies', value: '41' },
        { label: 'District Visits', value: '96' },
        { label: 'Policy Themes', value: '12' },
    ];

    return (
        <MediaPageTemplate
            eyebrow="Public Addresses"
            title="Speeches"
            subtitle="Explore key speeches, public addresses, and rally remarks delivered by RJSP leaders across the country."
            spotlight={{
                tag: 'On Stage',
                feature: 'Keynote Speech',
                title: 'Leadership with service, discipline, and trust',
                summary: 'A major address centered on leadership values, public service, and the roadmap for a more responsive Bharat.',
                date: 'April 30, 2026'
            }}
            items={items}
            stats={stats}
            pageType="speech"
        />
    );
};

export default Speeches;