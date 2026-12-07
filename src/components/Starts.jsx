
import React, { useEffect, useState } from 'react';
import { FaLanguage, FaStar } from 'react-icons/fa';
import { FaUsersGear } from 'react-icons/fa6';
import { GiTeacher } from 'react-icons/gi';
import { MdReviews } from 'react-icons/md';
import CountUp from './CountUp';
import { Reveal } from './Reveal';

const Starts = () => {
    const [totaltuturials, setTotalTutorials] = useState(0)

    useEffect(() => {
        fetch('https://online-tutorial-booking-platform-server-side.vercel.app/tutorsCount')
            .then(res => res.json())
            .then(data => {
                setTotalTutorials(data);
            })
    }, [])

    const stats = [
        { icon: GiTeacher, value: totaltuturials?.totaltutorial, label: 'Tutors Count' },
        { icon: MdReviews, value: totaltuturials && totaltuturials?.totalReview[0]?.total, label: 'Review Counts', stars: true },
        { icon: FaLanguage, value: totaltuturials.totalLanguage, label: 'Language Count' },
        { icon: FaUsersGear, value: totaltuturials.usercount, label: "User's Count" },
    ]

    return (
        <section aria-label="Platform statistics" className="page-container">
            <Reveal className="grid grid-cols-2 overflow-hidden rounded-3xl border border-base-300 bg-base-100 shadow-[0_24px_60px_-40px_rgba(28,27,58,0.35)] lg:grid-cols-4">
                {stats.map(({ icon: Icon, value, label, stars }, i) => (
                    <div
                        key={label}
                        className={`flex items-center gap-4 p-5 sm:p-7 ${i % 2 === 1 ? 'border-l' : ''} ${i > 1 ? 'border-t lg:border-t-0' : ''} ${i === 2 ? 'lg:border-l' : ''} border-base-300`}
                    >
                        <span className="hidden h-12 w-12 shrink-0 place-items-center rounded-2xl bg-primary/10 text-primary sm:grid">
                            <Icon size={24} aria-hidden="true" />
                        </span>
                        <div>
                            <p className="flex items-center gap-1.5 font-display text-2xl font-bold leading-none sm:text-3xl">
                                {totaltuturials ? <><CountUp value={value ?? 0} />+</> : '–'}
                                {stars && <FaStar size={16} className="text-warning" aria-hidden="true" />}
                            </p>
                            <p className="mt-1.5 text-sm capitalize text-base-content/65">{label}</p>
                        </div>
                    </div>
                ))}
            </Reveal>
        </section>
    );
};

export default Starts;
