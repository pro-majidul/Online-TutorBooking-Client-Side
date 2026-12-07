/* eslint-disable react/prop-types */
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { RevealGroup, RevealItem } from '../Reveal';

/** Pill links to each language page, loaded from the API. */
const LanguageChips = ({ exclude, className = '' }) => {
    const [languages, setLanguages] = useState([]);

    useEffect(() => {
        let ignore = false;
        fetch('https://online-tutorial-booking-platform-server-side.vercel.app/language')
            .then(res => res.json())
            .then(data => { if (!ignore && Array.isArray(data)) setLanguages(data); })
            .catch(() => { });
        return () => { ignore = true; };
    }, []);

    const list = languages.filter(l => l.language !== exclude);
    if (list.length === 0) return null;

    return (
        <RevealGroup as="ul" stagger={0.04} className={`flex flex-wrap gap-2 ${className}`}>
            {list.map(l => (
                <RevealItem as="li" key={l._id}>
                    <Link
                        to={`/find-tutors/${l.language}`}
                        className="flex items-center gap-2 rounded-full border border-base-300 bg-base-100 py-1.5 pl-1.5 pr-4 text-sm font-medium transition-colors hover:border-primary hover:bg-primary/5 hover:text-primary"
                    >
                        <span className="grid h-7 w-7 place-items-center rounded-full bg-base-200">
                            <img src={l.img} alt="" className="w-4" />
                        </span>
                        {l.language}
                    </Link>
                </RevealItem>
            ))}
        </RevealGroup>
    );
};

export default LanguageChips;
