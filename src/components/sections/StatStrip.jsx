/* eslint-disable react/prop-types */
import { RevealGroup, RevealItem } from '../Reveal';

/** Row of small summary figures: [{ icon, label, value }] */
const StatStrip = ({ items, className = '' }) => (
    <RevealGroup className={`grid grid-cols-2 gap-3 lg:grid-cols-4 ${className}`} stagger={0.07}>
        {items.map(({ icon: Icon, label, value }) => (
            <RevealItem key={label} className="rounded-2xl border border-base-300 bg-base-100 p-5">
                <div className="flex items-center gap-2.5 text-sm text-base-content/60">
                    {Icon && <span className="grid h-8 w-8 place-items-center rounded-xl bg-primary/10 text-primary"><Icon size={16} aria-hidden="true" /></span>}
                    {label}
                </div>
                <p className="mt-3 truncate font-display text-2xl font-bold sm:text-3xl">{value}</p>
            </RevealItem>
        ))}
    </RevealGroup>
);

export default StatStrip;
