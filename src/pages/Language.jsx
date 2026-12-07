import React, { useEffect, useState } from 'react';
import { FiArrowLeft, FiSearch } from 'react-icons/fi';
import { Link, useParams } from 'react-router-dom';
import Spinner from '../components/Spinner';
import TutorCard from '../components/TutorCard';

const Language = () => {
    const { category } = useParams()
    const [items, setItems] = useState([])
    const [loader, setLoader] = useState(true)
    const [search, setSearch] = useState('')
    useEffect(() => {
        fetch(`https://online-tutorial-booking-platform-server-side.vercel.app/tutors?languages=${category}&search=${search}`)
            .then(res => res.json())
            .then(data => {
                setItems(data)
                setLoader(false)
            }).catch(error => {
                setLoader(false)
            })
    }, [search])

    if (loader) {
        return <Spinner />
    }

    return (
        <div className='page-container py-12 sm:py-16'>
            <Link to='/find-tutors' className='inline-flex items-center gap-2 text-sm font-medium text-base-content/65 hover:text-primary'>
                <FiArrowLeft aria-hidden="true" /> All tutors
            </Link>
            <div className='mt-4 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between'>
                <div>
                    <h1 className="page-title">{category} Tutors</h1>
                    <p className="page-lead">Every tutor teaching {category} on the platform.</p>
                </div>
                <label className="relative block sm:w-96">
                    <span className="sr-only">Search {category} tutors</span>
                    <FiSearch className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-base-content/50" aria-hidden="true" />
                    <input onChange={(e) => setSearch(e.target.value)} defaultValue={search} type="search" name="Search" placeholder="Search..." className="field pl-11" />
                </label>
            </div>

            {
                items.length === 0
                    ? <p className="mt-16 rounded-3xl border border-dashed border-base-300 p-12 text-center text-base-content/65">No {category} tutors found yet.</p>
                    : <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                        {items.map(items => <TutorCard key={items._id} tutor={items} />)}
                    </div>
            }
        </div>
    );
};

export default Language;
