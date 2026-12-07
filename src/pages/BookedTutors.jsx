import React, { useEffect, useState } from 'react';
import useUsers from '../hooks/useUsers';
import { toast } from 'react-toastify';
import useSecureAxios from '../hooks/useSecureAxios';
import Spinner from '../components/Spinner';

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
    return (
        <div className="page-container py-12 sm:py-16">
            <h1 className="page-title">My Booked Tutors</h1>
            <p className="page-lead">Tutors you have booked. Leave a review once you have had your lesson.</p>
            {
                items.length < 1 ? <p className='mt-12 rounded-3xl border border-dashed border-base-300 p-12 text-center font-display text-xl font-semibold'>No item Booked yet</p> :
                    <div className="mt-10 overflow-x-auto rounded-2xl border border-base-300">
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
        </div>

    );
};

export default BookedTutors;
