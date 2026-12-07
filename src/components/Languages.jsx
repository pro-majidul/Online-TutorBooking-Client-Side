import React, { useEffect, useState } from 'react';
import { FaChevronRight } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import Spinner from './Spinner';
import { RevealGroup, RevealItem } from './Reveal';

const Languages = () => {
    const [languages, setLanguages] = useState([]);
    const [loader, setLoader] = useState(true)

    useEffect(() => {
        fetch('https://online-tutorial-booking-platform-server-side.vercel.app/language')
            .then(res => res.json())
            .then(data => {
                setLanguages(data)
                setLoader(false)
            }).catch(error => {
                setLoader(false)
            })
    }, [])

    if (loader) {
        return <Spinner className='min-h-[240px]' />
    }
    return (
        <RevealGroup stagger={0.06} className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {
                languages.map(language => <RevealItem key={language._id} className="h-full"><Link
                    to={`/find-tutors/${language.language}`}
                    className="group flex h-full items-center gap-4 rounded-2xl border border-base-300 bg-base-100 p-4 transition-colors hover:border-primary hover:bg-primary/5"
                >
                    <span className="grid h-14 w-14 shrink-0 place-items-center rounded-xl bg-base-200">
                        <img className='w-9' src={language.img} alt="" />
                    </span>
                    <span className="flex-1">
                        <span className="block font-display text-lg font-semibold">{language.language}</span>
                        <span className="block text-sm text-base-content/60">{language.language} Tutors</span>
                    </span>
                    <FaChevronRight className="text-base-content/40 transition group-hover:translate-x-1 group-hover:text-primary" aria-hidden="true" />
                </Link></RevealItem>)
            }
        </RevealGroup>
    );
};

export default Languages;
