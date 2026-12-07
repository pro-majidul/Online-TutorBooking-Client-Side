import React, { useState } from 'react';
import { Fade } from 'react-awesome-reveal';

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

    return (
        <section className="bg-base-200 py-12 sm:py-16" id="support">
            <div className="page-container">
                <h1 className="page-title">Support & Contact</h1>
                <p className="page-lead">
                    Need help or have a question? We are here to assist you! Feel free to reach out through any of the following methods.
                </p>

                {/* Contact Options */}
                <div className="mt-10 grid gap-4 md:grid-cols-3">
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

                {/* Contact Form */}
                <Fade direction='up' triggerOnce>
                    <div className="panel mx-auto mt-12 max-w-2xl">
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
            </div>
        </section>
    );
};

export default Support;
