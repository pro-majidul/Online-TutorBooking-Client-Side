import { FiCalendar, FiSearch, FiStar } from 'react-icons/fi';
import { Reveal, RevealGroup, RevealItem } from './Reveal';

// Mirrors the real flow of the app: Find Tutors → Book on the tutor page → Review in My Booked Tutors
const steps = [
    {
        icon: FiSearch,
        title: 'Find your tutor',
        text: 'Browse tutors by language, search by name, and sort by price to find a good fit for your budget.',
    },
    {
        icon: FiCalendar,
        title: 'Book in one click',
        text: 'Open a tutor’s profile, read their description and reviews, then book. Your bookings stay in one list.',
    },
    {
        icon: FiStar,
        title: 'Learn and leave a review',
        text: 'After your lesson, review your tutor from My Booked Tutors to help other learners choose.',
    },
];

const HowItWorks = () => {
    return (
        <section id="how-it-works" aria-labelledby="how-title" className="page-container scroll-mt-24">
            <Reveal className="max-w-2xl">
                <h2 id="how-title" className="font-display text-3xl font-bold sm:text-4xl">How it works</h2>
                <p className="mt-3 text-lg text-base-content/65">From first search to first lesson in three steps.</p>
            </Reveal>

            <RevealGroup as="ol" className="relative mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
                {/* Connecting line between the steps on desktop */}
                <span aria-hidden="true" className="absolute left-0 right-0 top-7 hidden h-px bg-gradient-to-r from-primary/0 via-primary/30 to-primary/0 md:block"></span>
                {steps.map(({ icon: Icon, title, text }, i) => (
                    <RevealItem as="li" key={title} className="relative">
                        <div className="flex items-center gap-4">
                            <span className="relative grid h-14 w-14 place-items-center rounded-2xl bg-primary text-primary-content shadow-[0_12px_24px_-12px_rgba(90,63,214,0.8)]">
                                <Icon size={22} aria-hidden="true" />
                            </span>
                            <span className="font-display text-sm font-semibold text-base-content/45">Step {i + 1}</span>
                        </div>
                        <h3 className="mt-6 font-display text-xl font-semibold">{title}</h3>
                        <p className="mt-2 leading-relaxed text-base-content/70">{text}</p>
                    </RevealItem>
                ))}
            </RevealGroup>
        </section>
    );
};

export default HowItWorks;
