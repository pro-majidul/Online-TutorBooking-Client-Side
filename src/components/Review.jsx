/* eslint-disable react/prop-types */
import React from 'react';
import { FaQuoteLeft } from 'react-icons/fa';

const Review = ({ img, title, name, description }) => {
    return (
        <figure className="mx-auto grid max-w-4xl items-center gap-8 px-2 py-4 sm:px-12 md:grid-cols-[220px_1fr] md:gap-12">
            <img
                src={img}
                alt={name}
                loading="lazy"
                className="mx-auto h-40 w-40 rounded-[1.75rem] object-cover object-top md:h-56 md:w-full"
            />
            <div className="text-center md:text-left">
                <FaQuoteLeft className="mx-auto text-3xl text-secondary md:mx-0" aria-hidden="true" />
                <h3 className="mt-4 font-display text-2xl font-bold sm:text-3xl">{title}</h3>
                <blockquote className="mt-4 text-lg leading-relaxed text-base-content/75">
                    <p>{description}</p>
                </blockquote>
                <figcaption className="mt-5 font-semibold">{name}</figcaption>
            </div>
        </figure>
    );
};

export default Review;
