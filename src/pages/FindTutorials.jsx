import React, { useEffect, useState } from 'react';
import { FiDollarSign, FiFileText, FiSearch, FiStar } from 'react-icons/fi';
import { RevealGroup, RevealItem } from '../components/Reveal';
import PageHero from '../components/sections/PageHero';
import SectionHeading from '../components/sections/SectionHeading';
import FeatureList from '../components/sections/FeatureList';
import CtaBand from '../components/sections/CtaBand';
import LanguageChips from '../components/sections/LanguageChips';
import Spinner from '../components/Spinner';
import TutorCard from '../components/TutorCard';

const FindTutorials = () => {
    const [data, setData] = useState([])
    const [loader, setLoader] = useState(true);
    const [search, setSearch] = useState('');
    const [sort, setSort] = useState('')
    useEffect(() => {
        fetch(`https://online-tutorial-booking-platform-server-side.vercel.app/allTutors?search=${search}&sort=${sort}`)
            .then(res => res.json())
            .then(data => {
                setData(data)
                setLoader(false)
            }).catch(error => {
                setLoader(false)
            })
    }, [search,sort])

    if (loader) {
        return <Spinner />
    }

    const tips = [
        { icon: FiStar, title: 'Check the reviews', text: 'The review count on each card shows how many learners have reviewed that tutor after booking.' },
        { icon: FiDollarSign, title: 'Compare prices', text: 'Sort by price, lowest or highest first, to find tutors who fit your budget.' },
        { icon: FiFileText, title: 'Read the description', text: 'Open a tutor’s profile to read their full description before you book.' },
    ];

    return (
        <div className='space-y-20 pb-4 sm:space-y-24'>
            <PageHero
                title="Find Tutors"
                lead="Browse every tutor on the platform, search by name or language, and sort by price."
                crumbs={[{ label: 'Home', to: '/' }, { label: 'Find Tutors' }]}
                aside={
                    <div className="flex flex-col gap-3 sm:flex-row">
                        {/* Search Box */}
                        <label className="relative block sm:w-80">
                            <span className="sr-only">Search tutors</span>
                            <FiSearch className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-base-content/50" aria-hidden="true" />
                            <input
                                onChange={(e) => setSearch(e.target.value)}
                                defaultValue={search}
                                type="search"
                                placeholder="Search..."
                                className="field pl-11"
                            />
                        </label>

                        {/* Sort Dropdown */}
                        <label className="block">
                            <span className="sr-only">Sort by price</span>
                            <select
                                onChange={(e) => setSort(e.target.value)}
                                defaultValue={sort || 'Sort By Price'}
                                className="field pr-10 sm:w-52">
                                <option disabled>Sort By Price</option>
                                <option value="Descending">Descending</option>
                                <option value="Ascending">Ascending</option>
                            </select>
                        </label>
                    </div>
                }
            >
                <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
                    <span className="shrink-0 text-sm font-medium text-base-content/60">Browse by language</span>
                    <LanguageChips />
                </div>
            </PageHero>

            <section aria-labelledby="results-title" className="page-container">
                <h2 id="results-title" className="sr-only">Results</h2>
                <p className="text-sm text-base-content/60" aria-live="polite">
                    {data.length} {data.length === 1 ? 'tutor' : 'tutors'}{search ? ` matching “${search}”` : ''}
                </p>
                {
                    data.length === 0
                        ? <p className="mt-6 rounded-3xl border border-dashed border-base-300 p-12 text-center text-base-content/65">No tutors match your search. Try a different name or language.</p>
                        : <RevealGroup stagger={0.06} className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                            {data.map(items => <RevealItem key={items._id} className="flex [&>article]:w-full"><TutorCard tutor={items} /></RevealItem>)}
                        </RevealGroup>
                }
            </section>

            <section aria-labelledby="choose-title" className="page-container">
                <SectionHeading id="choose-title" title="How to choose the right tutor" lead="Three things to look at before you book." />
                <FeatureList items={tips} className="mt-8" />
            </section>

            <CtaBand
                title="Teach a language you know well?"
                text="Publish your own tutorial, set your price, and appear in this list for learners to book."
                actions={[{ label: 'Add a tutorial', to: '/add-tutorial', primary: true }]}
            />
        </div>
    );
};

export default FindTutorials;
