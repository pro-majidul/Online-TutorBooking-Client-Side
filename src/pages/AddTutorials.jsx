import React, { useState } from 'react';
import useUsers from '../hooks/useUsers';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
// import axios from 'axios';
import useSecureAxios from '../hooks/useSecureAxios';
import Spinner from '../components/Spinner';
import { FiDollarSign, FiEdit3, FiEye, FiFileText, FiImage, FiSearch } from 'react-icons/fi';
import PageHero from '../components/sections/PageHero';
import SectionHeading from '../components/sections/SectionHeading';
import FeatureList from '../components/sections/FeatureList';
import TutorPreview from '../components/sections/TutorPreview';
import { Reveal } from '../components/Reveal';

const AddTutorials = () => {
    const { user,loader } = useUsers()
    const navigate = useNavigate()
    const axiosSecure = useSecureAxios()
    // Mirrors the form fields for the live preview only; submission still reads the form directly
    const [preview, setPreview] = useState({})

    const handelAddTutorials = e => {
        e.preventDefault();
        const form = new FormData(e.target)
        const formdata = Object.fromEntries(form.entries());
        const { ...newdata } = formdata;
        newdata.review = 0;
        // console.log("new data added ", newdata);
        axiosSecure.post('/tutors', newdata)
            // .then(res => res.json())
            .then(res => {
                if (res.data.insertedId) {
                    toast.success('Tutorials Added SuccessFull')
                    navigate('/find-tutors')
                }
            })

    }

    const handlePreview = e => {
        setPreview(Object.fromEntries(new FormData(e.currentTarget).entries()))
    }

    if (loader) {
        return <Spinner />
    }

    const tips = [
        { icon: FiImage, title: 'Use a clear photo', text: 'Paste a direct link to a bright, friendly photo. It fills the top of your tutor card.' },
        { icon: FiFileText, title: 'Lead with what matters', text: 'The card shows the first three lines of your description. Say who you teach and how.' },
        { icon: FiDollarSign, title: 'Price with care', text: 'Learners can sort tutors by price. Check similar tutors in Find Tutors first.' },
    ];

    const nextSteps = [
        { icon: FiSearch, title: 'You appear in Find Tutors', text: 'Your tutorial is listed straight away, and on the page for its language.' },
        { icon: FiEye, title: 'Learners book you', text: 'Learners open your profile, read your description and press Book.' },
        { icon: FiEdit3, title: 'Manage it any time', text: 'Update or delete your tutorial from My Tutorials whenever you need to.' },
    ];

    return (
        <div className="space-y-20 pb-4 sm:space-y-24">
            <PageHero
                title="Add Tutorials"
                lead="Publish a tutorial so learners can find and book you."
                crumbs={[{ label: 'Home', to: '/' }, { label: 'Add Tutorials' }]}
            />

            <section aria-label="Tutorial details" className='page-container grid gap-8 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]'>
                <form onSubmit={handelAddTutorials} onChange={handlePreview} className="panel relative bg-base-100 shadow-[0_30px_70px_-50px_rgba(28,27,58,0.5)]">
                    <div className="grid gap-6 md:grid-cols-2">
                        <div>
                            <label htmlFor="name" className="field-label">Name</label>
                            <input id="name" type="text" name='name' defaultValue={user?.displayName} readOnly placeholder="Enter Name" className="field" required />
                        </div>

                        <div>
                            <label htmlFor="email" className="field-label">Email</label>
                            <input id="email" type="text" name='email' placeholder="Enter Your Email" readOnly defaultValue={user?.email} className="field" required />
                        </div>

                        <div>
                            <label htmlFor="language" className="field-label">Language</label>
                            <select id="language" name='language' defaultValue="Select A Language" className="field" required>
                                <option disabled>Select A Language</option>
                                <option>English</option>
                                <option>Japanese</option>
                                <option>French</option>
                                <option>Spanish</option>
                                <option>German</option>
                                <option>Italian</option>
                                <option>Chinish</option>
                                <option>Arabic</option>
                                <option>Portuguese</option>
                            </select>
                        </div>
                        <div>
                            <label htmlFor="price" className="field-label">Price ($)</label>
                            <input id="price" type="number" name='price' placeholder="Enter Your Price" className="field" required />
                        </div>

                        <div className="md:col-span-2">
                            <label htmlFor="photo" className="field-label">Image</label>
                            <input id="photo" name="photo" type="url" placeholder="Enter Photo URL" className="field" required />
                        </div>
                        <div className="md:col-span-2">
                            <label htmlFor="description" className="field-label">Description</label>
                            <textarea id="description" rows="5" className="field resize-y" placeholder="Description" name="description" required></textarea>
                        </div>
                    </div>
                    <div className="mt-8 flex justify-end">
                        <button className="btn btn-primary w-full sm:w-auto sm:px-10">Submit</button>
                    </div>

                </form>

                <Reveal as="aside" className="lg:sticky lg:top-24 lg:self-start">
                    <h2 className="font-display text-lg font-semibold">Live preview</h2>
                    <p className="mb-4 mt-1 text-sm text-base-content/60">How your card will look in Find Tutors.</p>
                    <TutorPreview
                        name={user?.displayName}
                        language={preview.language}
                        price={preview.price}
                        photo={preview.photo}
                        description={preview.description}
                    />
                </Reveal>
            </section>

            <section aria-labelledby="tips-title" className="page-container">
                <SectionHeading id="tips-title" title="Tips for a great listing" lead="A few details make a big difference to learners." />
                <FeatureList items={tips} className="mt-8" />
            </section>

            <section aria-labelledby="next-title" className="page-container">
                <SectionHeading id="next-title" title="What happens after you publish" />
                <FeatureList items={nextSteps} numbered className="mt-8" />
            </section>
        </div>
    );
};

export default AddTutorials;
