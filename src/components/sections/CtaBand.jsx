/* eslint-disable react/prop-types */
import { Link } from 'react-router-dom';
import { Reveal } from '../Reveal';

/**
 * Call-to-action band.
 * actions: [{ label, to, primary? }]
 * tone: 'brand' (violet) or 'soft' (tinted)
 */
const CtaBand = ({ title, text, actions = [], tone = 'brand' }) => {
    const brand = tone === 'brand';
    return (
        <section className="page-container">
            <Reveal className={`relative overflow-hidden rounded-[2rem] px-6 py-10 sm:px-12 sm:py-14 ${brand ? 'bg-primary text-primary-content' : 'border border-base-300 bg-base-200'}`}>
                {brand && <div aria-hidden="true" className="absolute -right-24 -top-28 h-72 w-72 rounded-full bg-secondary/50 blur-3xl"></div>}
                <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
                    <div className="max-w-2xl">
                        <h2 className="font-display text-2xl font-bold leading-tight sm:text-4xl">{title}</h2>
                        {text && <p className={`mt-3 text-lg leading-relaxed ${brand ? 'opacity-80' : 'text-base-content/65'}`}>{text}</p>}
                    </div>
                    <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
                        {actions.map(a => (
                            <Link
                                key={a.label}
                                to={a.to}
                                className={brand
                                    ? (a.primary ? 'btn btn-lg border-0 bg-white px-8 text-[#1C1B3A] hover:bg-white/90' : 'btn btn-lg btn-ghost border border-white/30 px-8 text-primary-content hover:bg-white/10')
                                    : (a.primary ? 'btn btn-lg btn-primary px-8' : 'btn btn-lg btn-outline border-base-300 px-8')}
                            >
                                {a.label}
                            </Link>
                        ))}
                    </div>
                </div>
            </Reveal>
        </section>
    );
};

export default CtaBand;
