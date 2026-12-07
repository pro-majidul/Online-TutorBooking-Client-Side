import { FiClock, FiDollarSign, FiGlobe, FiShield } from 'react-icons/fi';
import { Reveal, RevealGroup, RevealItem } from './Reveal';

const reasons = [
    {
        icon: FiDollarSign,
        title: 'Clear prices up front',
        text: 'Every tutor shows their price and review count before you book. Sort by price to stay in budget.',
    },
    {
        icon: FiClock,
        title: 'Learn on your schedule',
        text: 'Book as many tutors as you like and keep every booking in one place.',
    },
    {
        icon: FiShield,
        title: 'Secure sign-in',
        text: 'Sign in with email or Google. Only you can see your bookings and edit your tutorials.',
    },
];

const WhyUs = () => {
    return (
        <section aria-labelledby="why-title" className="page-container">
            <div className="grid gap-6 lg:grid-cols-[1.1fr_1fr]">
                {/* Lead panel */}
                <Reveal className="relative overflow-hidden rounded-[2rem] bg-[#1C1B3A] p-8 text-white sm:p-12 dark:bg-base-300">
                    <div aria-hidden="true" className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-primary/40 blur-3xl"></div>
                    <div aria-hidden="true" className="absolute -bottom-28 -left-10 h-64 w-64 rounded-full bg-secondary/25 blur-3xl"></div>
                    <div className="relative flex h-full flex-col">
                        <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white/10">
                            <FiGlobe size={22} aria-hidden="true" />
                        </span>
                        <h2 id="why-title" className="mt-8 font-display text-3xl font-bold leading-tight sm:text-4xl">
                            Why learners choose Tutors
                        </h2>
                        <p className="mt-4 max-w-md text-lg leading-relaxed text-white/70">
                            One place to compare tutors across languages, book with confidence, and see what other learners think.
                        </p>
                        <ul className="mt-auto flex flex-wrap gap-2 pt-10 text-sm" aria-label="Languages taught">
                            {['English', 'Japanese', 'French', 'Spanish', 'German', 'Italian', 'Arabic', 'Portuguese'].map(l => (
                                <li key={l} className="rounded-full border border-white/15 px-3 py-1 text-white/80">{l}</li>
                            ))}
                        </ul>
                    </div>
                </Reveal>

                <RevealGroup className="grid gap-4">
                    {reasons.map(({ icon: Icon, title, text }) => (
                        <RevealItem key={title} className="flex gap-5 rounded-3xl border border-base-300 bg-base-100 p-6 transition-colors hover:border-primary/40 sm:p-7">
                            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-primary/10 text-primary">
                                <Icon size={22} aria-hidden="true" />
                            </span>
                            <div>
                                <h3 className="font-display text-lg font-semibold">{title}</h3>
                                <p className="mt-1.5 leading-relaxed text-base-content/70">{text}</p>
                            </div>
                        </RevealItem>
                    ))}
                </RevealGroup>
            </div>
        </section>
    );
};

export default WhyUs;
