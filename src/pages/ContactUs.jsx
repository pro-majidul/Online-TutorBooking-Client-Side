import { FaLocationDot, FaWhatsapp } from 'react-icons/fa6';
import { MdEmail } from 'react-icons/md';
import { TbPhoneCall } from 'react-icons/tb';
import { useRef } from 'react';
import emailjs from '@emailjs/browser';
import toast from 'react-hot-toast';
import { Fade } from 'react-awesome-reveal';
import Swal from 'sweetalert2';
import { Link } from 'react-router-dom';
import { FiBookOpen, FiLifeBuoy, FiMail, FiPhone, FiSearch, FiSend } from 'react-icons/fi';
import PageHero from '../components/sections/PageHero';
import SectionHeading from '../components/sections/SectionHeading';
import FeatureList from '../components/sections/FeatureList';
import FAQ from '../components/FAQ';
import { RevealGroup, RevealItem } from '../components/Reveal';

const ContactUs = () => {

    const form = useRef();

    const sendEmail = (e) => {
        e.preventDefault();

        const formvalue = new FormData(e.target)

        const fromName = formvalue.get('from_name');
        const fromEmail = formvalue.get('from_email');
        const message = formvalue.get('message');

        const emailParams = {
            from_name: fromName,
            from_email: fromEmail,
            message: message,
        };
        // console.log(emailParams)

        emailjs
            .send('service_6gjwpde', 'template_ud9cxne', emailParams, 'zTJh8Dk6Sk51W-Uy8')
            .then(
                () => {
                    // console.log('SUCCESS!');
                    Swal.fire({
                        position: "top-end",
                        icon: "success",
                        title: "Message Send Successfull",
                        showConfirmButton: false,
                        timer: 1500
                    });
                    e.target.reset()
                },
                (error) => {
                    // console.log('FAILED...', error.text);
                    Swal.fire({
                        position: "top-end",
                        icon: "error",
                        title: `${error.text}`,
                        showConfirmButton: false,
                        timer: 1500
                    });
                }
            );
    };

    const contactRows = [
        { icon: FaLocationDot, label: 'Rangpur , Dhaka , Bangladesh' },
        { icon: FaWhatsapp, label: '01746637704', href: 'https://wa.me/8801746637704', external: true },
        { icon: TbPhoneCall, label: '+08 01746637704', href: 'tel:+8801746637704' },
        { icon: MdEmail, label: 'majidul123tub@gmail.com', href: 'https://mail.google.com/mail/?view=cm&fs=1&to=majidul123tub@gmail.com', external: true },
    ];

    // Reply times as stated on the Support page
    const replyTimes = [
        { icon: FiMail, title: 'Email', text: 'We aim to reply to every email within 24 hours.' },
        { icon: FiPhone, title: 'Phone', text: 'Call Monday to Friday, 9 AM to 5 PM, for urgent questions.' },
        { icon: FiSend, title: 'This form', text: 'Messages sent here go straight to our inbox, and you’ll get a reply by email.' },
    ];

    const shortcuts = [
        { icon: FiSearch, title: 'Looking for a tutor?', text: 'Browse every tutor, search by name and sort by price.', to: '/find-tutors', cta: 'Find Tutors' },
        { icon: FiBookOpen, title: 'Want to teach?', text: 'Publish a tutorial with your language, price and description.', to: '/add-tutorial', cta: 'Add a tutorial' },
        { icon: FiLifeBuoy, title: 'Need help with the site?', text: 'Find support options and send a message to the support team.', to: '/support', cta: 'Visit support' },
    ];

    return (
        <div className="space-y-20 pb-4 sm:space-y-24">
        <PageHero
            title="Contact Us"
            lead="Questions, feedback or partnership ideas: we’d like to hear from you."
            crumbs={[{ label: 'Home', to: '/' }, { label: 'Contact Us' }]}
        />
        <section id='contact' aria-label="Contact details and form">
            <div className="page-container">
                <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
                    <Fade direction='up' triggerOnce>
                        <div>
                            <h2 className="font-display text-2xl font-bold sm:text-3xl">Let’s Discuss Your Project</h2>
                            <p className="mt-3 max-w-md leading-relaxed text-base-content/70">I am available for inquiries, collaborations, and consultations. Feel free to get in touch with me through any of the following methods.</p>
                            <ul className="mt-8 space-y-3">
                                {contactRows.map(({ icon: Icon, label, href, external }) => (
                                    <li key={label} className="flex items-center gap-4">
                                        <span className='grid h-11 w-11 shrink-0 place-items-center rounded-full bg-base-100 text-primary'>
                                            <Icon size={18} aria-hidden="true" />
                                        </span>
                                        {href
                                            ? <a href={href} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})} className='break-all font-medium hover:text-primary'>{label}</a>
                                            : <span className='font-medium'>{label}</span>}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </Fade>

                    <Fade direction='up' triggerOnce delay={100}>
                        <form ref={form} onSubmit={sendEmail} className="panel space-y-5">
                            <h2 className="font-display text-2xl font-bold">Send me A message</h2>
                            <div>
                                <label htmlFor="from_name" className="field-label">Name</label>
                                <input id="from_name" type="text" name='from_name' placeholder="Your name" required autoComplete="name" className="field" />
                            </div>
                            <div>
                                <label htmlFor="from_email" className="field-label">Email</label>
                                <input id="from_email" name='from_email' type="email" placeholder="Your email" required autoComplete="email" className="field" />
                            </div>
                            <div>
                                <label htmlFor="message" className="field-label">Message</label>
                                <textarea id="message" rows="5" name='message' placeholder="Message..." className="field resize-y"></textarea>
                            </div>
                            <button type="submit" className='btn btn-primary w-full sm:w-auto sm:px-8'>Send Message</button>
                        </form>
                    </Fade>
                </div>
            </div>
        </section>

        <section aria-labelledby="reply-title" className="page-container">
            <SectionHeading id="reply-title" title="When to expect a reply" />
            <FeatureList items={replyTimes} className="mt-8" />
        </section>

        <section aria-labelledby="shortcut-title" className="page-container">
            <SectionHeading id="shortcut-title" title="You might not need to write" lead="These pages answer the most common requests." />
            <RevealGroup className="mt-8 grid gap-4 md:grid-cols-3">
                {shortcuts.map(({ icon: Icon, title, text, to, cta }) => (
                    <RevealItem key={title} className="flex flex-col rounded-3xl bg-base-200 p-6">
                        <span className="grid h-11 w-11 place-items-center rounded-2xl bg-base-100 text-primary">
                            <Icon size={20} aria-hidden="true" />
                        </span>
                        <h3 className="mt-5 font-display text-lg font-semibold">{title}</h3>
                        <p className="mt-1.5 flex-1 leading-relaxed text-base-content/70">{text}</p>
                        <Link to={to} className="btn btn-sm mt-5 self-start border-base-300 bg-base-100 hover:border-primary hover:text-primary">{cta}</Link>
                    </RevealItem>
                ))}
            </RevealGroup>
        </section>

        <FAQ />
        </div>
    );
};

export default ContactUs;
