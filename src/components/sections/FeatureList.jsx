/* eslint-disable react/prop-types */
import { RevealGroup, RevealItem } from '../Reveal';

/**
 * Grid of icon + title + text items.
 * numbered: show "Step n" — only for real sequences.
 */
const FeatureList = ({ items, numbered = false, columns = 3, className = '' }) => {
    const cols = { 2: 'md:grid-cols-2', 3: 'md:grid-cols-3', 4: 'sm:grid-cols-2 lg:grid-cols-4' }[columns];
    return (
        <RevealGroup as={numbered ? 'ol' : 'ul'} className={`grid gap-4 ${cols} ${className}`}>
            {items.map(({ icon: Icon, title, text }, i) => (
                <RevealItem as="li" key={title} className="flex flex-col rounded-3xl border border-base-300 bg-base-100 p-6 transition-colors hover:border-primary/40">
                    <div className="flex items-center gap-3">
                        <span className="grid h-11 w-11 place-items-center rounded-2xl bg-primary/10 text-primary">
                            <Icon size={20} aria-hidden="true" />
                        </span>
                        {numbered && <span className="font-display text-sm font-semibold text-base-content/45">Step {i + 1}</span>}
                    </div>
                    <h3 className="mt-5 font-display text-lg font-semibold">{title}</h3>
                    <p className="mt-1.5 leading-relaxed text-base-content/70">{text}</p>
                </RevealItem>
            ))}
        </RevealGroup>
    );
};

export default FeatureList;
