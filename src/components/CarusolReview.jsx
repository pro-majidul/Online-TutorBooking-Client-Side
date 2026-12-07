import React, { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, animate, motion, useMotionValue, useReducedMotion } from 'motion/react';
import { FiChevronLeft, FiChevronRight, FiPause, FiPlay } from 'react-icons/fi';
import { FaStar } from 'react-icons/fa';

import bgimg1 from '../assets/img1.jpg'
import bgimg2 from '../assets/img2.jpg'
import bgimg3 from '../assets/img3.jpg'
import bgimg4 from '../assets/img4.jpg'
import bgimg5 from '../assets/img5.jpg'
import Review from './Review'
import { EASE, Reveal } from './Reveal';

const reviews = [
    {
        img: bgimg1,
        title: 'Amazing Learning Experience!',
        name: 'Emily R',
        description: 'I’ve tried other platforms, but this one stands out! The detailed tutor profiles and real-time reviews made the decision-making process so simple. I’m currently learning Japanese, and my tutor is amazing!',
    },
    {
        img: bgimg2,
        title: 'Great Flexibility in Learning',
        name: 'Carlos M',
        description: 'This is the best tutor platform I’ve used! The variety of tutors available is incredible, and I appreciate the secure booking process. My German tutor is so knowledgeable and patient, and I’m already seeing progress!',
    },
    {
        img: bgimg3,
        title: 'Best Tutor Platform Out There!',
        name: 'Sophia L',
        description: 'What I love most is the personalized experience. My tutor is not only experienced but also genuinely invested in my learning. The website is easy to use, and I appreciate the customer support team’s quick responses. Five stars',
    },
    {
        img: bgimg4,
        title: 'Incredible Tutors and Resources',
        name: 'Aisha H',
        description: 'I’ve booked multiple sessions through this platform, and every experience has been fantastic. The tutors are professional, the website is fast, and the pricing is transparent. It’s a game-changer for online learning!',
    },
    {
        img: bgimg5,
        title: 'Personalized Learning Experience',
        name: 'Michael T',
        description: 'I was hesitant at first, but after booking my first tutorial, I was hooked. The tutors here are world-class, and I love that I can see reviews and compare prices easily. Great job creating such an amazing platform!',
    },
];

const DURATION = 7; // seconds each testimonial stays on screen

const CarusolReview = () => {
    const reduce = useReducedMotion();
    const [[index, direction], setSlide] = useState([0, 1]);
    const [playing, setPlaying] = useState(!reduce);   // user's play/pause choice
    const [hovered, setHovered] = useState(false);     // pause while pointer/focus is inside
    const progress = useMotionValue(0);

    const go = useCallback((next, dir) => {
        setSlide(([cur]) => {
            const target = typeof next === 'function' ? next(cur) : next;
            return [(target + reviews.length) % reviews.length, dir ?? (target > cur ? 1 : -1)];
        });
    }, []);

    const prev = () => go(i => i - 1, -1);
    const next = useCallback(() => go(i => i + 1, 1), [go]);

    // Restart the progress bar on every slide change
    useEffect(() => { progress.set(0); }, [index, progress]);

    // Autoplay: animate the progress bar, advance when it fills, resume where it left off after a pause
    const running = playing && !hovered;
    useEffect(() => {
        if (!running) return;
        const remaining = DURATION * (1 - progress.get());
        const controls = animate(progress, 1, { duration: remaining, ease: 'linear', onComplete: next });
        return () => controls.stop();
    }, [running, index, next, progress]);

    const onKeyDown = (e) => {
        if (e.key === 'ArrowRight') { e.preventDefault(); next(); }
        if (e.key === 'ArrowLeft') { e.preventDefault(); prev(); }
    };

    const variants = {
        enter: dir => ({ opacity: 0, x: reduce ? 0 : dir * 48, filter: reduce ? 'none' : 'blur(6px)' }),
        center: { opacity: 1, x: 0, filter: 'blur(0px)' },
        exit: dir => ({ opacity: 0, x: reduce ? 0 : dir * -48, filter: reduce ? 'none' : 'blur(6px)' }),
    };

    const current = reviews[index];

    return (
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,2fr)] lg:gap-16">
            {/* Intro + controls */}
            <Reveal className="flex flex-col">
                <h2 id="reviews-title" className="font-display text-3xl font-bold leading-tight sm:text-4xl">What Client Says</h2>
                <p className="mt-3 max-w-sm text-lg text-base-content/65">Learners on how booking a tutor here changed the way they study.</p>

                <div className="mt-6 flex items-center gap-1 text-warning" aria-label="Rated five stars">
                    {[0, 1, 2, 3, 4].map(i => <FaStar key={i} aria-hidden="true" />)}
                </div>

                <div className="mt-8 flex items-center gap-2 lg:mt-auto">
                    <button type="button" onClick={prev} className="btn btn-circle border-base-300 bg-base-100 hover:border-primary hover:bg-primary hover:text-primary-content" aria-label="Previous testimonial">
                        <FiChevronLeft size={20} />
                    </button>
                    <button type="button" onClick={next} className="btn btn-circle border-base-300 bg-base-100 hover:border-primary hover:bg-primary hover:text-primary-content" aria-label="Next testimonial">
                        <FiChevronRight size={20} />
                    </button>
                    <button
                        type="button"
                        onClick={() => setPlaying(p => !p)}
                        className="btn btn-circle btn-ghost"
                        aria-label={playing ? 'Pause automatic rotation' : 'Start automatic rotation'}
                    >
                        {playing ? <FiPause size={18} /> : <FiPlay size={18} />}
                    </button>
                    <span className="ml-2 font-display text-sm font-semibold tabular-nums text-base-content/55" aria-hidden="true">
                        {String(index + 1).padStart(2, '0')} / {String(reviews.length).padStart(2, '0')}
                    </span>
                </div>
            </Reveal>

            {/* Slides */}
            <Reveal delay={0.1}>
                <div
                    role="region"
                    aria-roledescription="carousel"
                    aria-label="Testimonials"
                    tabIndex={0}
                    onKeyDown={onKeyDown}
                    onMouseEnter={() => setHovered(true)}
                    onMouseLeave={() => setHovered(false)}
                    onFocus={() => setHovered(true)}
                    onBlur={() => setHovered(false)}
                    className="rounded-[2rem] focus-visible:outline-offset-4"
                >
                    <div className="relative overflow-hidden rounded-[2rem] border border-base-300 bg-base-100 shadow-[0_30px_70px_-45px_rgba(28,27,58,0.45)]">
                        <AnimatePresence mode="wait" custom={direction} initial={false}>
                            <motion.div
                                key={index}
                                custom={direction}
                                variants={variants}
                                initial="enter"
                                animate="center"
                                exit="exit"
                                transition={{ duration: 0.55, ease: EASE }}
                                drag={reduce ? false : 'x'}
                                dragConstraints={{ left: 0, right: 0 }}
                                dragElastic={0.18}
                                onDragEnd={(_, info) => {
                                    if (info.offset.x < -60 || info.velocity.x < -400) next();
                                    else if (info.offset.x > 60 || info.velocity.x > 400) prev();
                                }}
                                className="cursor-grab active:cursor-grabbing"
                                aria-live={running ? 'off' : 'polite'}
                            >
                                <Review {...current} />
                            </motion.div>
                        </AnimatePresence>
                        {/* Autoplay progress */}
                        <span className="absolute inset-x-0 bottom-0 h-1 bg-base-200" aria-hidden="true">
                            <motion.span className="block h-full origin-left bg-primary" style={{ scaleX: progress }} />
                        </span>
                    </div>

                    {/* Reviewer tabs with autoplay progress */}
                    <div className="mt-6 grid grid-cols-5 gap-2 sm:gap-3" role="tablist" aria-label="Choose a testimonial">
                        {reviews.map((r, i) => {
                            const active = i === index;
                            return (
                                <button
                                    key={r.name}
                                    type="button"
                                    role="tab"
                                    aria-selected={active}
                                    aria-label={`Testimonial from ${r.name}`}
                                    onClick={() => go(i)}
                                    className={`group flex flex-col items-center gap-2 rounded-2xl p-2 text-left transition-colors sm:flex-row sm:gap-3 ${active ? 'bg-base-100' : 'hover:bg-base-100/60'}`}
                                >
                                    <img
                                        src={r.img}
                                        alt=""
                                        className={`h-10 w-10 shrink-0 rounded-full object-cover object-top transition duration-300 ${active ? 'ring-2 ring-primary ring-offset-2 ring-offset-base-100' : 'opacity-60 grayscale group-hover:opacity-100 group-hover:grayscale-0'}`}
                                    />
                                    <span className="hidden min-w-0 flex-1 lg:block">
                                        <span className={`block truncate text-sm font-semibold ${active ? '' : 'text-base-content/60'}`}>{r.name}</span>
                                        <span className="block truncate text-xs text-base-content/50">{r.title}</span>
                                    </span>
                                </button>
                            );
                        })}
                    </div>
                </div>
            </Reveal>
        </div>
    );
};

export default CarusolReview;
