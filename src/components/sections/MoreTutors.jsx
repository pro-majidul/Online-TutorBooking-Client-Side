/* eslint-disable react/prop-types */
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import TutorCard from '../TutorCard';
import { RevealGroup, RevealItem } from '../Reveal';
import SectionHeading from './SectionHeading';

/** Up to four other tutors teaching the same language. Hidden when there are none. */
const MoreTutors = ({ language, excludeId }) => {
    const [tutors, setTutors] = useState([]);

    useEffect(() => {
        if (!language) return;
        let ignore = false;
        fetch(`https://online-tutorial-booking-platform-server-side.vercel.app/tutors?languages=${language}&search=`)
            .then(res => res.json())
            .then(data => {
                if (!ignore && Array.isArray(data)) setTutors(data.filter(t => t._id !== excludeId).slice(0, 4));
            })
            .catch(() => { });
        return () => { ignore = true; };
    }, [language, excludeId]);

    if (tutors.length === 0) return null;

    return (
        <section aria-labelledby="more-title" className="page-container">
            <SectionHeading
                id="more-title"
                title={`More ${language} tutors`}
                lead="Compare a few options before you decide."
                action={<Link to={`/find-tutors/${language}`} className="btn btn-outline border-base-300">See all {language} tutors</Link>}
            />
            <RevealGroup className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {tutors.map(t => (
                    <RevealItem key={t._id} className="flex [&>article]:w-full"><TutorCard tutor={t} /></RevealItem>
                ))}
            </RevealGroup>
        </section>
    );
};

export default MoreTutors;
