import React, { useEffect, useState } from 'react';
import { FiSearch } from 'react-icons/fi';
import Spinner from '../components/Spinner';
import TutorCard from '../components/TutorCard';

const FindTutorials = () => {
    const [data, setData] = useState([])
    const [loader, setLoader] = useState(true);
    const [search, setSearch] = useState('');
    const [sort, setSort] = useState('')
    useEffect(() => {
        fetch(`https://online-tutorial-booking-platform-server-side.vercel.app/allTutors?search=${search}&sort=${sort}`)
            .then(res => res.json())
            .then(data => {
                setData(data)
                setLoader(false)
            }).catch(error => {
                setLoader(false)
            })
    }, [search,sort])

    if (loader) {
        return <Spinner />
    }

    return (
        <div className='page-container py-12 sm:py-16'>
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                <div>
                    <h1 className="page-title">Find Tutors</h1>
                    <p className="page-lead">Browse every tutor on the platform, search by name or language, and sort by price.</p>
                </div>

                <div className="flex flex-col gap-3 sm:flex-row">
                    {/* Search Box */}
                    <label className="relative block sm:w-80">
                        <span className="sr-only">Search tutors</span>
                        <FiSearch className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-base-content/50" aria-hidden="true" />
                        <input
                            onChange={(e) => setSearch(e.target.value)}
                            defaultValue={search}
                            type="search"
                            placeholder="Search..."
                            className="field pl-11"
                        />
                    </label>

                    {/* Sort Dropdown */}
                    <label className="block">
                        <span className="sr-only">Sort by price</span>
                        <select
                            onChange={(e) => setSort(e.target.value)}
                            defaultValue={sort || 'Sort By Price'}
                            className="field pr-10 sm:w-52">
                            <option disabled>Sort By Price</option>
                            <option value="Descending">Descending</option>
                            <option value="Ascending">Ascending</option>
                        </select>
                    </label>
                </div>
            </div>

            {
                data.length === 0
                    ? <p className="mt-16 rounded-3xl border border-dashed border-base-300 p-12 text-center text-base-content/65">No tutors match your search. Try a different name or language.</p>
                    : <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                        {data.map(items => <TutorCard key={items._id} tutor={items} />)}
                    </div>
            }
        </div>
    );
};

export default FindTutorials;
