import React from 'react';
import { Link } from 'react-router-dom';

const Error = () => {
    return (
        <section className="flex min-h-screen items-center bg-base-200 px-6">
            <div className="mx-auto max-w-md text-center">
                <h1 className="font-display text-[7rem] font-extrabold leading-none text-primary sm:text-[9rem]">
                    <span className="sr-only">Error</span>404
                </h1>
                <p className="mt-4 font-display text-2xl font-semibold sm:text-3xl">Sorry, we couldn't find this page.</p>
                <p className="mt-3 text-base-content/65">The link may be broken or the page may have moved.</p>
                <Link to='/' className="btn btn-primary mt-8 px-8">Back to homepage</Link>
            </div>
        </section>
    );
};

export default Error;
