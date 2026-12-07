/* eslint-disable react/prop-types */
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';
import { FiChevronRight } from 'react-icons/fi';
import { EASE } from '../Reveal';

/**
 * Tinted header band used at the top of inner pages.
 * crumbs: [{ label, to? }] — the last crumb is the current page.
 */
const PageHero = ({ title, lead, crumbs, aside, children }) => {
    const reduce = useReducedMotion();
    const rise = (delay) => ({
        initial: { opacity: 0, y: reduce ? 0 : 18 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.7, ease: EASE, delay },
    });

    return (
        <section className="relative overflow-hidden bg-base-200">
            <div aria-hidden="true" className="pointer-events-none absolute -right-40 -top-40 h-96 w-96 rounded-full bg-primary/10 blur-3xl"></div>
            <div className="page-container relative py-10 sm:py-14">
                {crumbs && (
                    <motion.nav {...rise(0)} aria-label="Breadcrumb">
                        <ol className="flex flex-wrap items-center gap-1.5 text-sm text-base-content/60">
                            {crumbs.map((c, i) => (
                                <li key={c.label} className="flex items-center gap-1.5">
                                    {i > 0 && <FiChevronRight aria-hidden="true" className="text-base-content/35" />}
                                    {c.to
                                        ? <Link to={c.to} className="hover:text-primary">{c.label}</Link>
                                        : <span aria-current="page" className="font-medium text-base-content">{c.label}</span>}
                                </li>
                            ))}
                        </ol>
                    </motion.nav>
                )}
                <div className="mt-4 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                    <motion.div {...rise(0.06)}>
                        <h1 className="page-title">{title}</h1>
                        {lead && <p className="page-lead">{lead}</p>}
                    </motion.div>
                    {aside && <motion.div {...rise(0.12)}>{aside}</motion.div>}
                </div>
                {children && <motion.div {...rise(0.18)} className="mt-8">{children}</motion.div>}
            </div>
        </section>
    );
};

export default PageHero;
