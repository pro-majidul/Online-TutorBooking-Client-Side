/* eslint-disable react/prop-types */
import { motion, useReducedMotion } from 'motion/react';

// One easing curve for every scroll reveal on the site
export const EASE = [0.22, 1, 0.36, 1];

const viewport = { once: true, amount: 0.2 };

/** Fades and lifts its children into view once, when scrolled to. */
export const Reveal = ({ children, delay = 0, y = 28, className = '', as = 'div' }) => {
    const reduce = useReducedMotion();
    const Tag = motion[as];
    return (
        <Tag
            className={className}
            initial={{ opacity: 0, y: reduce ? 0 : y }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewport}
            transition={{ duration: 0.8, ease: EASE, delay }}
        >
            {children}
        </Tag>
    );
};

/** Container that staggers its <RevealItem> children. */
export const RevealGroup = ({ children, className = '', stagger = 0.1, as = 'div' }) => {
    const Tag = motion[as];
    return (
        <Tag
            className={className}
            initial="hidden"
            whileInView="show"
            viewport={viewport}
            variants={{ hidden: {}, show: { transition: { staggerChildren: stagger } } }}
        >
            {children}
        </Tag>
    );
};

export const RevealItem = ({ children, className = '', as = 'div' }) => {
    const reduce = useReducedMotion();
    const Tag = motion[as];
    return (
        <Tag
            className={className}
            variants={{
                hidden: { opacity: 0, y: reduce ? 0 : 24 },
                show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
            }}
        >
            {children}
        </Tag>
    );
};
