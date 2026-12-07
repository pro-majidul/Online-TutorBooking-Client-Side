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
                <nav aria-label="Popular pages" className="mt-10 border-t border-base-300 pt-6">
                    <p className="text-sm text-base-content/60">Or go to</p>
                    <ul className="mt-3 flex flex-wrap justify-center gap-2">
                        {[['Find Tutors', '/find-tutors'], ['Contact Us', '/contact'], ['Support', '/support']].map(([label, to]) => (
                            <li key={to}>
                                <Link to={to} className="btn btn-sm border-base-300 bg-base-100 hover:border-primary hover:text-primary">{label}</Link>
                            </li>
                        ))}
                    </ul>
                </nav>
            </div>
        </section>
    );
};

export default Error;
