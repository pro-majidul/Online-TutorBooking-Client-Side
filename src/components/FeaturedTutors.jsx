import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import TutorCard from './TutorCard';
import { Reveal, RevealGroup, RevealItem } from './Reveal';

const FeaturedTutors = () => {
    const [tutors, setTutors] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        let ignore = false;
        fetch('https://online-tutorial-booking-platform-server-side.vercel.app/allTutors?search=&sort=')
            .then(res => res.json())
            .then(data => {
                if (ignore || !Array.isArray(data)) return;
                // Most-reviewed first
                const top = [...data].sort((a, b) => (Number(b.review) || 0) - (Number(a.review) || 0)).slice(0, 4);
                setTutors(top);
            })
            .catch(() => { })
            .finally(() => { if (!ignore) setLoading(false); });
        return () => { ignore = true; };
    }, []);

    // Nothing to show if the request failed or returned no tutors
    if (!loading && tutors.length === 0) return null;

    return (
        <section aria-labelledby="featured-title" className="page-container">
            <Reveal className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div className="max-w-2xl">
                    <h2 id="featured-title" className="font-display text-3xl font-bold sm:text-4xl">Most-reviewed tutors</h2>
                    <p className="mt-3 text-lg text-base-content/65">Learners keep coming back to these tutors.</p>
                </div>
                <Link to="/find-tutors" className="btn btn-outline border-base-300 sm:self-auto">See all tutors</Link>
            </Reveal>

            {loading ? (
                <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4" aria-busy="true" aria-label="Loading tutors">
                    {[0, 1, 2, 3].map(i => (
                        <div key={i} className="overflow-hidden rounded-2xl border border-base-300">
                            <div className="skeleton aspect-[4/3] rounded-none"></div>
                            <div className="space-y-3 p-5">
                                <div className="skeleton h-5 w-2/3"></div>
                                <div className="skeleton h-4 w-full"></div>
                                <div className="skeleton h-4 w-5/6"></div>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <RevealGroup className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {tutors.map(t => (
                        <RevealItem key={t._id} className="flex [&>article]:w-full">
                            <TutorCard tutor={t} />
                        </RevealItem>
                    ))}
                </RevealGroup>
            )}
        </section>
    );
};

export default FeaturedTutors;
