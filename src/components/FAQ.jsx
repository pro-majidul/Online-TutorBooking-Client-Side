/* eslint-disable react/prop-types */
import React, { useId, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { FiMessageCircle } from 'react-icons/fi';
import { EASE, Reveal, RevealGroup, RevealItem } from './Reveal';

const faqs = [
    {
        q: 'What is this platform about?',
        a: 'This platform connects users with tutors across various languages and subjects. It simplifies finding, reviewing, and booking tutors globally.',
    },
    {
        q: 'How do I register as a user?',
        a: "Go to the registration page, fill in your details like Name, Email, Password, and Photo URL, and click on 'Register'.",
    },
    {
        q: 'Can I book multiple tutors at the same time?',
        a: "Yes, you can book as many tutors as you want. Each booking will be listed under the 'My Booked Tutors' section.",
    },
    {
        q: 'What happens if I forget my password?',
        a: "Currently, we don't support password reset. Make sure to remember your password or use Google Sign-In for hassle-free access.",
    },
];

const FaqItem = ({ item, open, onToggle, id }) => {
    const reduce = useReducedMotion();
    return (
        <div className={`rounded-2xl border transition-colors duration-300 ${open ? 'border-primary/30 bg-base-100 shadow-[0_20px_50px_-35px_rgba(90,63,214,0.55)]' : 'border-base-300 bg-base-100 hover:border-base-content/20'}`}>
            <h3>
                <button
                    type="button"
                    id={`${id}-q`}
                    aria-expanded={open}
                    aria-controls={`${id}-a`}
                    onClick={onToggle}
                    className="flex w-full items-center justify-between gap-6 rounded-2xl px-5 py-5 text-left font-display text-lg font-semibold sm:px-6"
                >
                    <span>{item.q}</span>
                    <span
                        className={`relative grid h-9 w-9 shrink-0 place-items-center rounded-full transition-colors duration-300 ${open ? 'bg-primary text-primary-content' : 'bg-base-200'}`}
                        aria-hidden="true"
                    >
                        <span className="absolute h-0.5 w-3.5 rounded-full bg-current"></span>
                        <motion.span
                            className="absolute h-3.5 w-0.5 rounded-full bg-current"
                            animate={{ rotate: open ? 90 : 0, opacity: open ? 0 : 1 }}
                            transition={{ duration: 0.35, ease: EASE }}
                        ></motion.span>
                    </span>
                </button>
            </h3>
            <AnimatePresence initial={false}>
                {open && (
                    <motion.div
                        key="answer"
                        id={`${id}-a`}
                        role="region"
                        aria-labelledby={`${id}-q`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: reduce ? 0 : 0.45, ease: EASE }}
                        className="overflow-hidden"
                    >
                        <motion.p
                            initial={{ y: reduce ? 0 : -6 }}
                            animate={{ y: 0 }}
                            transition={{ duration: 0.45, ease: EASE }}
                            className="px-5 pb-6 pr-16 leading-relaxed text-base-content/70 sm:px-6 sm:pr-20"
                        >
                            {item.a}
                        </motion.p>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

const FAQ = ({ showSupport = true }) => {
    const [openIndex, setOpenIndex] = useState(0);
    const baseId = useId();

    return (
        <section aria-labelledby="faq-title" className="page-container grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:gap-16">
            <Reveal className="lg:sticky lg:top-28 lg:self-start">
                <h2 id="faq-title" className="font-display text-3xl font-bold leading-tight sm:text-4xl">Frequently Asked Questions</h2>
                <p className="mt-3 max-w-sm text-lg text-base-content/65">
                    Quick answers about accounts, booking and tutors.
                </p>

                {showSupport && <div className="mt-8 max-w-sm rounded-3xl bg-base-200 p-6">
                    <span className="grid h-11 w-11 place-items-center rounded-2xl bg-base-100 text-primary">
                        <FiMessageCircle size={20} aria-hidden="true" />
                    </span>
                    <p className="mt-4 font-display text-lg font-semibold">Still have a question?</p>
                    <p className="mt-1 text-sm leading-relaxed text-base-content/65">Our support team replies within 24 hours.</p>
                    <Link to="/support" className="btn btn-primary btn-sm mt-5">Visit support</Link>
                </div>}
            </Reveal>

            <RevealGroup className="space-y-3" stagger={0.08}>
                {faqs.map((item, i) => (
                    <RevealItem key={item.q}>
                        <FaqItem
                            item={item}
                            id={`${baseId}-${i}`}
                            open={openIndex === i}
                            onToggle={() => setOpenIndex(openIndex === i ? -1 : i)}
                        />
                    </RevealItem>
                ))}
            </RevealGroup>
        </section>
    );
};

export default FAQ;
