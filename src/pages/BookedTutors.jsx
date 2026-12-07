import React, { useEffect, useState } from 'react';
import useUsers from '../hooks/useUsers';
import { toast } from 'react-toastify';
import useSecureAxios from '../hooks/useSecureAxios';
import Spinner from '../components/Spinner';
import { Link } from 'react-router-dom';
import { FiBookOpen, FiCalendar, FiDollarSign, FiGlobe, FiStar, FiTrendingUp, FiUsers } from 'react-icons/fi';
import PageHero from '../components/sections/PageHero';
import StatStrip from '../components/sections/StatStrip';
import SectionHeading from '../components/sections/SectionHeading';
import FeatureList from '../components/sections/FeatureList';
import LanguageChips from '../components/sections/LanguageChips';

const BookedTutors = () => {
    const { user,loader } = useUsers()
    const [items, setItems] = useState([])
    const AxiosSecure = useSecureAxios()
    useEffect(() => {
        // axios.get(`https://online-tutorial-booking-platform-server-side.vercel.app/tutorBooked?email=${user.email}`)
        //     // .then(res => res.json())
        //     .then(res => {
        //         console.log(res.data);
        //         setItems(res.data)
        //     })

        const fetchData = async () => {
            try {
                const res = await AxiosSecure.get(`/tutorBooked?email=${user.email}`);
                // console.log(res.data);
                setItems(res.data);
            } catch (error) {
                console.error('Error fetching data:', error);
            }
        };

        if (user?.email) {
            fetchData();
        }
    }, [user?.email])

    // console.log(items.length);

    const handelReview = async (id) => {
        // console.log(id);
        try {

            const data = await AxiosSecure.patch(`/tutors/${id}?email=${user.email}`)
            if (data.data.modifiedCount > 0) {
                toast.success('Review Success')
            }
        } catch {

            toast.error("could'nt done review")
        }

    }
    if (loader) {
        return <Spinner />
    }
    // Summary figures derived from the user's bookings
    const languagesCount = new Set(items.map(i => i.language)).size;
    const totalPrice = items.reduce((sum, i) => sum + (Number(i.price) || 0), 0);
    const tutorCount = new Set(items.map(i => i.tutorId)).size;

    const reviewSteps = [
        { icon: FiBookOpen, title: 'Take your lesson', text: 'Learn with the tutor you booked at a time that suits you both.' },
        { icon: FiStar, title: 'Press Review', text: 'Come back to this page and press Review next to that tutor.' },
        { icon: FiTrendingUp, title: 'Help other learners', text: 'Each review adds to the tutor’s review count, which learners see on every tutor card.' },
    ];

    return (
        <div className="space-y-20 pb-4 sm:space-y-24">
            <PageHero
                title="My Booked Tutors"
                lead="Tutors you have booked. Leave a review once you have had your lesson."
                crumbs={[{ label: 'Home', to: '/' }, { label: 'My Booked Tutors' }]}
            >
                <StatStrip items={[
                    { icon: FiCalendar, label: 'Bookings', value: items.length },
                    { icon: FiUsers, label: 'Tutors', value: tutorCount },
                    { icon: FiGlobe, label: 'Languages', value: languagesCount },
                    { icon: FiDollarSign, label: 'Total price', value: `$${totalPrice}` },
                ]} />
            </PageHero>

            <section aria-label="Your bookings" className="page-container">
            {
                items.length < 1 ? <div className='rounded-3xl border border-dashed border-base-300 p-12 text-center'>
                    <p className='font-display text-xl font-semibold'>No item Booked yet</p>
                    <Link to='/find-tutors' className='btn btn-primary mt-6'>Find Tutors</Link>
                </div> :
                    <div className="overflow-x-auto rounded-2xl border border-base-300">
                        <table className="table">
                            <thead className="bg-base-200 text-sm text-base-content/70">
                                <tr>
                                    <th>Tutor</th>
                                    <th>Language</th>
                                    <th>Price</th>
                                    <th className="text-right">Review</th>
                                </tr>
                            </thead>
                            <tbody>
                                {items && items.map(item => <tr key={item._id} className="border-base-300">
                                    <td>
                                        <div className="flex items-center gap-3">
                                            <div className="avatar">
                                                <div className="h-12 w-12 rounded-xl">
                                                    <img src={item.image} alt="" />
                                                </div>
                                            </div>
                                            <span className="font-medium">{item.name}</span>
                                        </div>
                                    </td>
                                    <td><span className="badge border-0 bg-primary/10 text-primary">{item.language}</span></td>
                                    <td className="font-semibold">${item.price}</td>
                                    <td className="text-right">
                                        <button type="button" onClick={() => handelReview(item.tutorId)} className="btn btn-sm btn-outline btn-primary">
                                            Review
                                        </button>
                                    </td>
                                </tr>)}
                            </tbody>
                        </table>
                    </div>
            }
            </section>

            <section aria-labelledby="reviews-how" className="page-container">
                <SectionHeading id="reviews-how" title="How reviews work" lead="Your reviews help other learners pick the right tutor." />
                <FeatureList items={reviewSteps} numbered className="mt-8" />
            </section>

            <section aria-labelledby="book-more" className="page-container">
                <SectionHeading
                    id="book-more"
                    title="Book another tutor"
                    lead="Practise with more than one tutor, or start a new language."
                    action={<Link to="/find-tutors" className="btn btn-primary">Find Tutors</Link>}
                />
                <LanguageChips className="mt-8" />
            </section>
        </div>

    );
};

export default BookedTutors;
