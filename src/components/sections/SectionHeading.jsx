/* eslint-disable react/prop-types */
import { Reveal } from '../Reveal';

/** Title + lead for a page section, with an optional action on the right. */
const SectionHeading = ({ id, title, lead, action, className = '' }) => (
    <Reveal className={`flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between ${className}`}>
        <div className="max-w-2xl">
            <h2 id={id} className="font-display text-2xl font-bold leading-tight sm:text-3xl">{title}</h2>
            {lead && <p className="mt-2 text-base-content/65 sm:text-lg">{lead}</p>}
        </div>
        {action}
    </Reveal>
);

export default SectionHeading;
