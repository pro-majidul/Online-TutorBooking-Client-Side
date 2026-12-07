import React from 'react';
import { Link } from 'react-router-dom';

// Greetings in languages taught on the platform
const greetings = [
    { word: 'Hola', lang: 'Spanish', pos: 'left-0 top-8 -translate-x-1/4 sm:-translate-x-1/3', delay: '0.35s' },
    { word: 'こんにちは', lang: 'Japanese', pos: 'right-0 top-16 translate-x-1/4 sm:translate-x-1/3', delay: '0.5s' },
    { word: 'Bonjour', lang: 'French', pos: 'left-0 bottom-24 -translate-x-1/4 sm:-translate-x-1/2', delay: '0.65s' },
    { word: 'مرحبا', lang: 'Arabic', pos: 'right-0 bottom-10 translate-x-1/4 sm:translate-x-1/3', delay: '0.8s' },
    { word: 'Ciao', lang: 'Italian', pos: 'left-1/2 -top-5 -translate-x-1/2 hidden sm:block', delay: '0.95s' },
];

const Banner = () => {
    return (
        <section className='page-container grid items-center gap-14 py-14 sm:py-20 lg:grid-cols-[1.05fr_1fr] lg:gap-10 lg:py-24'>
            <div className="text-center lg:text-left">
                <h1 className="animate-rise font-display text-[2.6rem] font-extrabold leading-[1.02] tracking-tight sm:text-6xl xl:text-7xl">
                    Learn Languages, Achieve Dreams with Expert Tutors
                </h1>
                <p className="mx-auto mt-6 max-w-xl animate-rise text-lg leading-relaxed text-base-content/70 lg:mx-0" style={{ animationDelay: '0.12s' }}>
                    With flexible schedules, diverse subjects, and top-rated tutors, learning has never been this convenient.
                    Master a new language or subject with personalized lessons from experienced tutors.
                </p>
                <div className="mt-9 flex animate-rise flex-col justify-center gap-3 sm:flex-row lg:justify-start" style={{ animationDelay: '0.24s' }}>
                    <Link to='/find-tutors' className="btn btn-primary btn-lg px-8">Get Started</Link>
                    <a href='#languages' className="btn btn-outline btn-lg border-base-300 px-8 hover:border-base-content hover:bg-base-content hover:text-base-100">Learn More</a>
                </div>
            </div>

            <div className="relative mx-auto w-full max-w-md lg:max-w-lg">
                <div className="absolute inset-0 translate-x-4 translate-y-4 rounded-[2rem] bg-secondary" aria-hidden="true"></div>
                <img
                    src="https://i.ibb.co.com/fSHmt75/pexels-mart-production-8472919.jpg"
                    alt="A student taking an online language lesson"
                    className="relative aspect-[4/5] w-full rounded-[2rem] object-cover"
                />
                <ul aria-hidden="true">
                    {greetings.map(g => (
                        <li key={g.word} className={`absolute ${g.pos}`}>
                            <span
                                className='block animate-rise rounded-2xl border border-base-300 bg-base-100 px-4 py-2 shadow-lg'
                                style={{ animationDelay: g.delay }}
                            >
                                <span className="block font-display text-lg font-semibold leading-tight">{g.word}</span>
                                <span className="block text-xs text-base-content/60">{g.lang}</span>
                            </span>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
};

export default Banner;
