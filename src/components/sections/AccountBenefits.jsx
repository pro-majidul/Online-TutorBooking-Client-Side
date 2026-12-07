import { FiCalendar, FiPlusCircle, FiStar } from 'react-icons/fi';
import { RevealGroup, RevealItem } from '../Reveal';

// What a signed-in user can do — each maps to a private route in the app
const benefits = [
    { icon: FiCalendar, title: 'Book tutors', text: 'Keep every booking together in My Booked Tutors.' },
    { icon: FiStar, title: 'Review your tutors', text: 'Help other learners choose after your lesson.' },
    { icon: FiPlusCircle, title: 'Teach a language', text: 'Publish and manage your own tutorials.' },
];

const AccountBenefits = () => (
    <section aria-labelledby="benefits-title" className="page-container pb-4">
        <h2 id="benefits-title" className="sr-only">With an account you can</h2>
        <RevealGroup as="ul" className="grid gap-3 rounded-3xl border border-base-300 p-3 sm:grid-cols-3">
            {benefits.map(({ icon: Icon, title, text }) => (
                <RevealItem as="li" key={title} className="flex items-start gap-4 rounded-2xl p-4">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
                        <Icon size={18} aria-hidden="true" />
                    </span>
                    <span>
                        <span className="block font-display font-semibold">{title}</span>
                        <span className="mt-0.5 block text-sm text-base-content/65">{text}</span>
                    </span>
                </RevealItem>
            ))}
        </RevealGroup>
    </section>
);

export default AccountBenefits;
