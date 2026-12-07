import React, { useState } from 'react';
import { Fade } from 'react-awesome-reveal';
import { Link } from 'react-router-dom';
import { FiEdit3, FiPlusCircle, FiSearch, FiStar } from 'react-icons/fi';
import PageHero from '../components/sections/PageHero';
import SectionHeading from '../components/sections/SectionHeading';
import FAQ from '../components/FAQ';
import { RevealGroup, RevealItem } from '../components/Reveal';

const Support = () => {
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');
    const [status, setStatus] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        // Add your email handling or form submission logic here
        setStatus('Your message has been sent successfully!');
        setEmail('');
        setMessage('');
    };

    const channels = [
        {
            title: 'Email Support',
            text: 'For any queries, feel free to send us an email. We aim to respond within 24 hours.',
            links: [{ label: 'majidul123tub@gmail.com', href: 'mailto:majidul123tub@gmail.com' }],
        },
        {
            title: 'Phone Support',
            text: 'For urgent inquiries, you can reach us by phone. Our support team is available Monday to Friday, 9 AM to 5 PM.',
            links: [{ label: '+1 01746637704', href: 'tel:+00801746637704' }],
        },
        {
            title: 'Social Media',
            text: 'You can also reach us via our social media platforms for support and updates.',
            links: [
                { label: 'LinkedIn', href: 'https://www.linkedin.com/in/yourprofile/', external: true },
                { label: 'Twitter', href: 'https://twitter.com/yourprofile', external: true },
            ],
        },
    ];

    // Short guides for the main tasks in the app, each linking to where it happens
    const topics = [
        { icon: FiSearch, title: 'Booking a tutor', text: 'Open Find Tutors, choose a tutor and press Book on their profile. You need to be logged in.', to: '/find-tutors', cta: 'Find Tutors' },
        { icon: FiPlusCircle, title: 'Publishing a tutorial', text: 'Go to Add Tutorials, pick your language, set a price and add a photo link and description.', to: '/add-tutorial', cta: 'Add Tutorials' },
        { icon: FiEdit3, title: 'Editing or deleting', text: 'Every tutorial you publish is listed in My Tutorials, with Update and Delete buttons.', to: '/my-tutorial', cta: 'My Tutorials' },
        { icon: FiStar, title: 'Reviewing a tutor', text: 'After your lesson, open My Booked Tutors and press Review next to the tutor.', to: '/booked-tutor', cta: 'My Booked Tutors' },
    ];

    return (
        <div className="space-y-20 pb-4 sm:space-y-24" id="support">
            <PageHero
                title="Support & Contact"
                lead="Need help or have a question? We are here to assist you! Feel free to reach out through any of the following methods."
                crumbs={[{ label: 'Home', to: '/' }, { label: 'Support' }]}
            >
                {/* Contact Options */}
                <div className="grid gap-4 md:grid-cols-3">
                    {channels.map(({ title, text, links }) => (
                        <div key={title} className="flex flex-col rounded-2xl border border-base-300 bg-base-100 p-6">
                            <h2 className="font-display text-xl font-semibold">{title}</h2>
                            <p className="mt-2 flex-1 leading-relaxed text-base-content/70">{text}</p>
                            <div className="mt-5 flex flex-wrap gap-x-5 gap-y-1">
                                {links.map(l => (
                                    <a
                                        key={l.label}
                                        href={l.href}
                                        {...(l.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                                        className="break-all font-semibold text-primary underline-offset-4 hover:underline"
                                    >
                                        {l.label}
                                    </a>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </PageHero>

            <section aria-labelledby="topics-title" className="page-container">
                <SectionHeading id="topics-title" title="Help topics" lead="Quick guides to the things people ask about most." />
                <RevealGroup className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {topics.map(({ icon: Icon, title, text, to, cta }) => (
                        <RevealItem key={title} className="flex flex-col rounded-3xl border border-base-300 bg-base-100 p-6 transition-colors hover:border-primary/40">
                            <span className="grid h-11 w-11 place-items-center rounded-2xl bg-primary/10 text-primary">
                                <Icon size={20} aria-hidden="true" />
                            </span>
                            <h3 className="mt-5 font-display text-lg font-semibold">{title}</h3>
                            <p className="mt-1.5 flex-1 leading-relaxed text-base-content/70">{text}</p>
                            <Link to={to} className="mt-5 text-sm font-semibold text-primary underline-offset-4 hover:underline">{cta}</Link>
                        </RevealItem>
                    ))}
                </RevealGroup>
            </section>

            <FAQ showSupport={false} />

            <section aria-label="Send us a message" className="page-container">
                {/* Contact Form */}
                <Fade direction='up' triggerOnce>
                    <div className="panel mx-auto max-w-2xl">
                        <h2 className="font-display text-2xl font-bold">Send Us a Message</h2>
                        <p className="mt-2 text-base-content/70">
                            If you have any questions, feel free to send us a detailed message, and we will get back to you as soon as possible.
                        </p>
                        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                            <div>
                                <label htmlFor="email" className="field-label">
                                    Your Email
                                </label>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    autoComplete="email"
                                    className="field"
                                    required
                                />
                            </div>

                            <div>
                                <label htmlFor="message" className="field-label">
                                    Your Message
                                </label>
                                <textarea
                                    id="message"
                                    name="message"
                                    value={message}
                                    onChange={(e) => setMessage(e.target.value)}
                                    className="field resize-y"
                                    rows="5"
                                    required
                                />
                            </div>

                            <button type="submit" className="btn btn-primary w-full">
                                Send Message
                            </button>
                        </form>

                        {status && (
                            <p role="status" className="mt-4 rounded-xl bg-success/10 px-4 py-3 text-center font-medium text-success">{status}</p>
                        )}
                    </div>
                </Fade>
            </section>
        </div>
    );
};

export default Support;
