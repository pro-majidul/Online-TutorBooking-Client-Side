/* eslint-disable react/prop-types */
import React from 'react';

const Review = ({ img, title, name, description }) => {
    return (
        <figure className="grid select-none md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.4fr)]">
            <div className="relative h-56 bg-base-200 sm:h-72 md:h-auto md:min-h-[26rem]">
                <img
                    src={img}
                    alt={name}
                    draggable={false}
                    className="absolute inset-0 h-full w-full object-cover object-top"
                />
            </div>
            <div className="flex flex-col p-7 sm:p-10">
                <svg viewBox="0 0 48 36" className="h-8 w-auto self-start text-secondary" fill="currentColor" aria-hidden="true">
                    <path d="M0 36V22.1C0 9.9 6.2 2.5 18.5 0l2.2 4.6C13.6 6.6 10 10.6 9.6 16.4H19V36H0Zm27.4 0V22.1C27.4 9.9 33.6 2.5 46 0l2 4.6c-7 2-10.6 6-11 11.8h9.4V36H27.4Z" />
                </svg>
                <h3 className="mt-6 font-display text-2xl font-bold leading-snug sm:text-[1.7rem]">{title}</h3>
                <blockquote className="mt-4 flex-1 text-lg leading-relaxed text-base-content/75">
                    <p>{description}</p>
                </blockquote>
                <figcaption className="mt-8 flex items-center gap-3 border-t border-base-300 pt-6">
                    <span className="grid h-10 w-10 place-items-center rounded-full bg-primary/10 font-display font-bold text-primary" aria-hidden="true">
                        {name.charAt(0)}
                    </span>
                    <span>
                        <span className="block font-semibold">{name}</span>
                        <span className="block text-sm text-base-content/55">Learner on Tutors</span>
                    </span>
                </figcaption>
            </div>
        </figure>
    );
};

export default Review;
