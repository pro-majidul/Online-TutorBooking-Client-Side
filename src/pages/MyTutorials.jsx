// import axios from 'axios';
import React, { useEffect, useState } from 'react';
import useUsers from '../hooks/useUsers';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import useSecureAxios from '../hooks/useSecureAxios';
import Spinner from '../components/Spinner';
import { FiDollarSign, FiFileText, FiGlobe, FiImage, FiLayers, FiPlus, FiStar } from 'react-icons/fi';
import PageHero from '../components/sections/PageHero';
import StatStrip from '../components/sections/StatStrip';
import SectionHeading from '../components/sections/SectionHeading';
import FeatureList from '../components/sections/FeatureList';
import CtaBand from '../components/sections/CtaBand';

const MyTutorials = () => {
    const { user, loader } = useUsers()
    const [loaderer, setLoader] = useState(true);
    const [data, setData] = useState([])
    const axiosSecure = useSecureAxios()



    useEffect(() => {
        if (!user?.email) return;

        // Ignore a late response if the user changes or the page unmounts
        let ignore = false;

        axiosSecure.get(`/tutor/${user.email}`)
            .then(res => {
                if (!ignore) setData(res.data)
            })
            .catch(error => {
                if (!ignore) toast.error('Could not load your tutorials. Please try again.')
                console.error('Error fetching tutorials:', error);
            })
            .finally(() => {
                if (!ignore) setLoader(false)
            })

        return () => {
            ignore = true;
        }
    }, [user?.email])



    const handleDelete = async (id) => {
        try {
            const deletedata = await axiosSecure.delete(`/tutors/${id}?email=${user.email}`)


            // const response = await fetch(`https://online-tutorial-booking-platform-server-side.vercel.app/tutors/${id}?email=${user.email}`, {
            //     method: "DELETE",
            //     headers: {
            //         'Content-Type': 'application/json',
            //     },
            // });

            // const result = await response.json();

            if (deletedata.data.deletedCount === 1) {
                // console.log("Successfully deleted one document.");
                toast.success('Successfully deleted one document.');

                const filterdata = data.filter(item => item._id !== id)
                setData(filterdata)
            } else {
                // console.log("No documents matched the query. Deleted 0 documents.");
                toast.error('No documents matched the query. Deleted 0 documents.');
            }
        } catch (error) {
            console.error("Error deleting document:", error);
            toast.error('An error occurred while trying to delete the document.');
        }
    };



    if (loader || loaderer) {
        return <Spinner />
    }
    //  console.log(data);

    // Summary figures derived from the user's own listings
    const totalReviews = data.reduce((sum, t) => sum + (Number(t.review) || 0), 0);
    const languagesTaught = new Set(data.map(t => t.language)).size;
    const prices = data.map(t => Number(t.price)).filter(n => !Number.isNaN(n));
    const avgPrice = prices.length ? `$${Math.round(prices.reduce((a, b) => a + b, 0) / prices.length)}` : '–';

    const tips = [
        { icon: FiImage, title: 'Use a clear photo', text: 'Your photo is the first thing learners see on the tutor card. A bright, friendly headshot works best.' },
        { icon: FiFileText, title: 'Write a useful description', text: 'Only the first lines show on the card. Open with who you teach and how your lessons work.' },
        { icon: FiDollarSign, title: 'Check your price', text: 'Learners can sort by price. Compare similar tutors in Find Tutors before you set yours.' },
    ];

    return (
        <div className='space-y-20 pb-4 sm:space-y-24'>
            <PageHero
                title="My Tutorials"
                lead="Tutorials you have published. Update the details or remove a listing."
                crumbs={[{ label: 'Home', to: '/' }, { label: 'My Tutorials' }]}
                aside={<Link to='/add-tutorial' className='btn btn-primary'><FiPlus aria-hidden="true" /> Add Tutorials</Link>}
            >
                <StatStrip items={[
                    { icon: FiLayers, label: 'Tutorials', value: data.length },
                    { icon: FiGlobe, label: 'Languages', value: languagesTaught },
                    { icon: FiDollarSign, label: 'Average price', value: avgPrice },
                    { icon: FiStar, label: 'Reviews received', value: totalReviews },
                ]} />
            </PageHero>

            <section aria-label="Your tutorials" className='page-container'>
            {
                data.length > 0 ? <div className='grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3'>
                    {data.map(items => <article key={items._id} className="flex flex-col overflow-hidden rounded-2xl border border-base-300 bg-base-100">
                        <div className="relative aspect-[4/3] bg-base-200">
                            <img
                                src={items.photo}
                                alt=""
                                className="h-full w-full object-cover"
                            />
                            <span className="absolute left-3 top-3 rounded-full bg-base-100/90 px-3 py-1 text-xs font-semibold backdrop-blur">{items.language}</span>
                        </div>
                        <div className="flex flex-1 flex-col p-5">
                            <h2 className="font-display text-lg font-semibold">{items.name}</h2>
                            <p className="mt-2 flex-1 text-sm leading-relaxed text-base-content/70">{items.description}</p>
                            <div className="mt-4 flex items-center gap-5 text-sm">
                                <span><span className="text-base-content/60">Price </span><span className="font-semibold">${items.price}</span></span>
                                <span><span className="text-base-content/60">Review </span><span className="font-semibold">{items.review}</span></span>
                            </div>
                            <div className="mt-5 flex gap-3 border-t border-base-300 pt-4">
                                <Link to={`/update/${items._id}`} className="btn btn-primary btn-sm flex-1">
                                    Update
                                </Link>
                                <button onClick={() => handleDelete(items._id)} className="btn btn-sm flex-1 border-base-300 bg-base-100 text-error hover:border-error hover:bg-error hover:text-white">
                                    Delete
                                </button>
                            </div>
                        </div>
                    </article>)}
                </div> : <div className='rounded-3xl border border-dashed border-base-300 p-12 text-center'>
                    <p className='font-display text-xl font-semibold'>You haven’t added any tutorials yet</p>
                    <Link to='/add-tutorial' className='btn btn-primary mt-6'>Add Tutorials</Link>
                </div>
            }
            </section>

            <section aria-labelledby="tips-title" className="page-container">
                <SectionHeading id="tips-title" title="Make your listing stand out" lead="Small changes that help learners choose you." />
                <FeatureList items={tips} className="mt-8" />
            </section>

            <CtaBand
                title="Teach another language?"
                text="Each tutorial covers one language. Add a new one for every language you teach."
                actions={[
                    { label: 'Add Tutorials', to: '/add-tutorial', primary: true },
                    { label: 'See how you compare', to: '/find-tutors' },
                ]}
            />
        </div>
    );
};

export default MyTutorials;
