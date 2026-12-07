import { FaLocationDot, FaWhatsapp } from 'react-icons/fa6';
import { MdEmail } from 'react-icons/md';
import { TbPhoneCall } from 'react-icons/tb';
import { useRef } from 'react';
import emailjs from '@emailjs/browser';
import toast from 'react-hot-toast';
import { Fade } from 'react-awesome-reveal';
import Swal from 'sweetalert2';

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

    return (
        <section id='contact' className="bg-base-200 py-12 sm:py-16">
            <div className="page-container">
                <h1 className="page-title">Contact Us</h1>
                <div className="mt-10 grid gap-10 lg:grid-cols-2 lg:gap-16">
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
    );
};

export default ContactUs;
