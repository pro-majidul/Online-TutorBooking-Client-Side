import React from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';
import { FiCheckCircle } from 'react-icons/fi';
import { EASE } from './Reveal';

// Greetings in languages taught on the platform
const greetings = [
    { word: 'Hola', lang: 'Spanish', pos: 'left-0 top-8 -translate-x-1/4 sm:-translate-x-1/3', float: 5.5 },
    { word: 'こんにちは', lang: 'Japanese', pos: 'right-0 top-16 translate-x-1/4 sm:translate-x-1/3', float: 6.5 },
    { word: 'Bonjour', lang: 'French', pos: 'left-0 bottom-24 -translate-x-1/4 sm:-translate-x-1/2', float: 6 },
    { word: 'مرحبا', lang: 'Arabic', pos: 'right-0 bottom-10 translate-x-1/4 sm:translate-x-1/3', float: 7 },
    { word: 'Ciao', lang: 'Italian', pos: 'left-1/2 -top-5 -translate-x-1/2 hidden sm:block', float: 5 },
];

const text = {
    hidden: {},
    show: { transition: { staggerChildren: 0.12, delayChildren: 0.05 } },
};

const Banner = () => {
    const reduce = useReducedMotion();
    const item = {
        hidden: { opacity: 0, y: reduce ? 0 : 24 },
        show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE } },
    };

    return (
        <section className='relative'>
            {/* Soft colour fields behind the hero */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
                <div className="absolute -right-32 -top-40 h-[32rem] w-[32rem] rounded-full bg-primary/15 blur-3xl"></div>
                <div className="absolute -bottom-48 left-1/3 h-[28rem] w-[28rem] rounded-full bg-secondary/20 blur-3xl"></div>
            </div>

            <div className='page-container relative grid items-center gap-14 py-14 sm:py-20 lg:grid-cols-[1.05fr_1fr] lg:gap-10 lg:py-28'>
                <motion.div className="text-center lg:text-left" variants={text} initial="hidden" animate="show">
                    <motion.h1 variants={item} className="font-display text-[2.6rem] font-extrabold leading-[1.02] tracking-tight sm:text-6xl xl:text-7xl">
                        Learn Languages, Achieve Dreams with Expert Tutors
                    </motion.h1>
                    <motion.p variants={item} className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-base-content/70 lg:mx-0">
                        With flexible schedules, diverse subjects, and top-rated tutors, learning has never been this convenient.
                        Master a new language or subject with personalized lessons from experienced tutors.
                    </motion.p>
                    <motion.div variants={item} className="mt-9 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">
                        <Link to='/find-tutors' className="btn btn-primary btn-lg px-8 shadow-[0_14px_30px_-12px_rgba(90,63,214,0.7)] transition-transform hover:-translate-y-0.5">Get Started</Link>
                        <a href='#how-it-works' className="btn btn-outline btn-lg border-base-300 bg-base-100/60 px-8 hover:border-base-content hover:bg-base-content hover:text-base-100">Learn More</a>
                    </motion.div>
                    <motion.p variants={item} className="mt-6 flex items-center justify-center gap-2 text-sm text-base-content/60 lg:justify-start">
                        <FiCheckCircle className="text-accent" aria-hidden="true" />
                        Browse tutors for free. Sign in only when you’re ready to book.
                    </motion.p>
                </motion.div>

                <motion.div
                    className="relative mx-auto w-full max-w-md lg:max-w-lg"
                    initial={{ opacity: 0, scale: reduce ? 1 : 0.94 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1.1, ease: EASE, delay: 0.15 }}
                >
                    <motion.div
                        className="absolute inset-0 rounded-[2rem] bg-secondary"
                        aria-hidden="true"
                        initial={reduce ? { x: 16, y: 16 } : { x: 0, y: 0 }}
                        animate={{ x: 16, y: 16 }}
                        transition={{ duration: 1.1, ease: EASE, delay: 0.45 }}
                    ></motion.div>
                    <img
                        src="https://i.ibb.co.com/fSHmt75/pexels-mart-production-8472919.jpg"
                        alt="A student taking an online language lesson"
                        className="relative aspect-[4/5] w-full rounded-[2rem] object-cover"
                    />
                    <ul aria-hidden="true">
                        {greetings.map((g, i) => (
                            <li key={g.word} className={`absolute ${g.pos}`}>
                                <motion.span
                                    className='block rounded-2xl border border-base-300 bg-base-100/95 px-4 py-2 shadow-lg backdrop-blur'
                                    initial={{ opacity: 0, y: reduce ? 0 : 14, scale: reduce ? 1 : 0.9 }}
                                    animate={{ opacity: 1, y: 0, scale: 1 }}
                                    transition={{ duration: 0.7, ease: EASE, delay: 0.6 + i * 0.12 }}
                                >
                                    <motion.span
                                        className="block"
                                        animate={reduce ? undefined : { y: [0, -7, 0] }}
                                        transition={{ duration: g.float, repeat: Infinity, ease: 'easeInOut', delay: 1.4 + i * 0.3 }}
                                    >
                                        <span className="block font-display text-lg font-semibold leading-tight">{g.word}</span>
                                        <span className="block text-xs text-base-content/60">{g.lang}</span>
                                    </motion.span>
                                </motion.span>
                            </li>
                        ))}
                    </ul>
                </motion.div>
            </div>
        </section>
    );
};

export default Banner;
