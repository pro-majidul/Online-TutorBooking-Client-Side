import React from 'react';
import useUsers from '../hooks/useUsers';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
// import axios from 'axios';
import useSecureAxios from '../hooks/useSecureAxios';
import Spinner from '../components/Spinner';

const AddTutorials = () => {
    const { user,loader } = useUsers()
    const navigate = useNavigate()
    const axiosSecure = useSecureAxios()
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
    if (loader) {
        return <Spinner />
    }
    return (
        <div className="bg-base-200 py-12 sm:py-16">
            <div className='page-container max-w-4xl'>
                <h1 className="page-title">Add Tutorials</h1>
                <p className="page-lead">Publish a tutorial so learners can find and book you.</p>

                <form onSubmit={handelAddTutorials} className="panel mt-8">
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
            </div>
        </div>
    );
};

export default AddTutorials;
