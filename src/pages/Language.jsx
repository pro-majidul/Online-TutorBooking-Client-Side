import React, { useEffect, useState } from 'react';
import { FiDollarSign, FiSearch, FiStar, FiUsers } from 'react-icons/fi';
import { Link, useParams } from 'react-router-dom';
import Spinner from '../components/Spinner';
import TutorCard from '../components/TutorCard';
import { RevealGroup, RevealItem } from '../components/Reveal';
import PageHero from '../components/sections/PageHero';
import SectionHeading from '../components/sections/SectionHeading';
import StatStrip from '../components/sections/StatStrip';
import LanguageChips from '../components/sections/LanguageChips';
import HowItWorks from '../components/HowItWorks';

const Language = () => {
    const { category } = useParams()
    const [items, setItems] = useState([])
    const [loader, setLoader] = useState(true)
    const [search, setSearch] = useState('')
    useEffect(() => {
        fetch(`https://online-tutorial-booking-platform-server-side.vercel.app/tutors?languages=${category}&search=${search}`)
            .then(res => res.json())
            .then(data => {
                setItems(data)
                setLoader(false)
            }).catch(error => {
                setLoader(false)
            })
        // category is included so switching language (e.g. from "Explore other languages") refetches
    }, [search, category])

    if (loader) {
        return <Spinner />
    }

    // Figures derived from the tutors listed for this language
    const prices = items.map(t => Number(t.price)).filter(n => !Number.isNaN(n));
    const totalReviews = items.reduce((sum, t) => sum + (Number(t.review) || 0), 0);
    const low = prices.length ? Math.min(...prices) : null;
    const high = prices.length ? Math.max(...prices) : null;
    const priceRange = low === null ? '–' : low === high ? `$${low}` : `$${low}–$${high}`;

    return (
        <div className='space-y-20 pb-4 sm:space-y-24'>
            <PageHero
                title={`${category} Tutors`}
                lead={`Every tutor teaching ${category} on the platform.`}
                crumbs={[{ label: 'Home', to: '/' }, { label: 'Find Tutors', to: '/find-tutors' }, { label: category }]}
                aside={
                    <label className="relative block sm:w-96">
                        <span className="sr-only">Search {category} tutors</span>
                        <FiSearch className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-base-content/50" aria-hidden="true" />
                        <input onChange={(e) => setSearch(e.target.value)} defaultValue={search} type="search" name="Search" placeholder="Search..." className="field pl-11" />
                    </label>
                }
            >
                <StatStrip
                    className="lg:grid-cols-3"
                    items={[
                        { icon: FiUsers, label: 'Tutors', value: items.length },
                        { icon: FiDollarSign, label: 'Price range', value: priceRange },
                        { icon: FiStar, label: 'Reviews in total', value: totalReviews },
                    ]}
                />
            </PageHero>

            <section aria-labelledby="results-title" className="page-container">
                <h2 id="results-title" className="sr-only">{category} tutors</h2>
                {
                    items.length === 0
                        ? <div className="rounded-3xl border border-dashed border-base-300 p-12 text-center">
                            <p className="font-display text-xl font-semibold">No {category} tutors found yet</p>
                            <Link to="/find-tutors" className="btn btn-primary mt-6">See all tutors</Link>
                        </div>
                        : <RevealGroup stagger={0.06} className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                            {items.map(items => <RevealItem key={items._id} className="flex [&>article]:w-full"><TutorCard tutor={items} /></RevealItem>)}
                        </RevealGroup>
                }
            </section>

            <section aria-labelledby="other-title" className="page-container">
                <SectionHeading id="other-title" title="Explore other languages" lead="Learning more than one? Every language has its own list of tutors." />
                <LanguageChips exclude={category} className="mt-8" />
            </section>

            <HowItWorks />
        </div>
    );
};

export default Language;
