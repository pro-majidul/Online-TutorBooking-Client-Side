import React from 'react';
import { FaFacebook, FaTwitter } from 'react-icons/fa';
import { GiTeacher } from 'react-icons/gi';
import { GrInstagram } from 'react-icons/gr';

const columns = [
    { title: 'Product', items: ['Features', 'Integrations', 'Pricing', 'FAQ'] },
    { title: 'Company', items: ['Privacy', 'Terms of Service'] },
    { title: 'Developers', items: ['Public API', 'Documentation', 'Guides'] },
];

const Footer = () => {
    return (
        <footer className="mt-16 bg-[#1C1B3A] text-white dark:bg-base-200">
            <div className="page-container grid gap-12 py-14 lg:grid-cols-[1.2fr_2fr]">
                <div>
                    <p className="flex items-center gap-2 font-display text-2xl font-bold">
                        <span className='grid h-9 w-9 place-items-center rounded-xl bg-secondary text-secondary-content'>
                            <GiTeacher size={20} aria-hidden="true" />
                        </span>
                        Online Tutors
                    </p>
                    <address className="mt-5 not-italic leading-relaxed text-white/70">
                        Language Connect Co.<br />
                        1234 Elm Street, Suite 567<br />
                        Los Angeles, CA 90001<br />
                        United States<br />
                        Email: support@languageconnect.com<br />
                        Phone: +1 (555) 123-4567
                    </address>
                </div>
                <div className="grid grid-cols-2 gap-8 text-sm sm:grid-cols-4">
                    {columns.map(col => (
                        <div key={col.title}>
                            <h3 className="font-sans text-sm font-semibold text-white">{col.title}</h3>
                            <ul className="mt-4 space-y-2.5 text-white/65">
                                {col.items.map(item => <li key={item}>{item}</li>)}
                            </ul>
                        </div>
                    ))}
                    <div>
                        <h3 className="font-sans text-sm font-semibold text-white">Social media</h3>
                        <div className="mt-4 flex gap-2 text-white/80">
                            <span title="Facebook" className="grid h-9 w-9 place-items-center rounded-full border border-white/20">
                                <FaFacebook size={16} aria-hidden="true" /><span className="sr-only">Facebook</span>
                            </span>
                            <span title="Twitter" className="grid h-9 w-9 place-items-center rounded-full border border-white/20">
                                <FaTwitter size={16} aria-hidden="true" /><span className="sr-only">Twitter</span>
                            </span>
                            <span title="Instagram" className="grid h-9 w-9 place-items-center rounded-full border border-white/20">
                                <GrInstagram size={15} aria-hidden="true" /><span className="sr-only">Instagram</span>
                            </span>
                        </div>
                    </div>
                </div>
            </div>
            <div className="border-t border-white/10">
                <p className="page-container py-6 text-sm text-white/55">© {new Date().getFullYear()} Online Tutors. All rights reserved.</p>
            </div>
        </footer>
    );
};

export default Footer;
