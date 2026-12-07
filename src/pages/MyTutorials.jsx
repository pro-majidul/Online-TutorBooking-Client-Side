// import axios from 'axios';
import React, { useEffect, useState } from 'react';
import useUsers from '../hooks/useUsers';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import useSecureAxios from '../hooks/useSecureAxios';
import Spinner from '../components/Spinner';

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
    return (
        <div className='page-container py-12 sm:py-16'>
            <h1 className="page-title">My Tutorials</h1>
            <p className="page-lead">Tutorials you have published. Update the details or remove a listing.</p>
            {
                data.length > 0 ? <div className='mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3'>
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
                </div> : <div className='mt-12 rounded-3xl border border-dashed border-base-300 p-12 text-center'>
                    <p className='font-display text-xl font-semibold'>You haven’t added any tutorials yet</p>
                    <Link to='/add-tutorial' className='btn btn-primary mt-6'>Add Tutorials</Link>
                </div>
            }
        </div>
    );
};

export default MyTutorials;
