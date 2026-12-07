import { Link } from 'react-router-dom';
import { FiCheck } from 'react-icons/fi';
import useUsers from '../hooks/useUsers';
import { Reveal } from './Reveal';

const perks = [
    'Publish a tutorial in minutes',
    'Set your own price',
    'Update or remove it any time',
];

const TeachCta = () => {
    const { user } = useUsers();

    return (
        <section aria-labelledby="teach-title" className="page-container">
            <Reveal className="relative overflow-hidden rounded-[2rem] bg-primary px-6 py-12 text-primary-content sm:px-12 sm:py-16">
                <div aria-hidden="true" className="absolute -right-20 -top-32 h-80 w-80 rounded-full bg-secondary/50 blur-3xl"></div>
                <div aria-hidden="true" className="absolute -bottom-40 left-10 h-80 w-80 rounded-full bg-white/10 blur-3xl"></div>

                <div className="relative grid items-center gap-10 lg:grid-cols-[1.3fr_1fr]">
                    <div>
                        <h2 id="teach-title" className="font-display text-3xl font-bold leading-tight sm:text-5xl">
                            Teach your language to learners everywhere
                        </h2>
                        <p className="mt-4 max-w-xl text-lg leading-relaxed opacity-80">
                            Share what you know. List a tutorial with your language, price and description, and learners can book you straight away.
                        </p>
                        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                            <Link to="/add-tutorial" className="btn btn-lg border-0 bg-white px-8 text-[#1C1B3A] hover:bg-white/90">
                                Add a tutorial
                            </Link>
                            {!user && (
                                <Link to="/signUp" className="btn btn-lg btn-ghost border border-white/30 px-8 text-primary-content hover:bg-white/10">
                                    Create an account
                                </Link>
                            )}
                        </div>
                    </div>

                    <ul className="space-y-3">
                        {perks.map(p => (
                            <li key={p} className="flex items-center gap-3 rounded-2xl bg-white/10 px-5 py-4 backdrop-blur">
                                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-white/20">
                                    <FiCheck aria-hidden="true" />
                                </span>
                                <span className="font-medium">{p}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </Reveal>
        </section>
    );
};

export default TeachCta;
