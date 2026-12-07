import React from 'react';
import { Link } from 'react-router-dom';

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

const FAQ = () => {
    return (
        <section aria-labelledby="faq-title" className="page-container grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
            <div>
                <h2 id="faq-title" className="font-display text-3xl font-bold leading-tight sm:text-4xl">Frequently Asked Questions</h2>
                <p className="mt-3 max-w-sm text-base-content/65">
                    Can’t find what you need? <Link to="/support" className="font-medium text-primary underline-offset-4 hover:underline">Visit support</Link>.
                </p>
            </div>
            <div className="divide-y divide-base-300 border-y border-base-300">
                {faqs.map((item, i) => (
                    <details key={item.q} className="group py-1" open={i === 0}>
                        <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 font-display text-lg font-semibold [&::-webkit-details-marker]:hidden">
                            {item.q}
                            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-base-300 text-xl leading-none transition-transform duration-300 group-open:rotate-45" aria-hidden="true">+</span>
                        </summary>
                        <p className="pb-6 pr-12 leading-relaxed text-base-content/70">{item.a}</p>
                    </details>
                ))}
            </div>
        </section>
    );
};

export default FAQ;
