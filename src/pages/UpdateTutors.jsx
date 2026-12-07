import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import useSecureAxios from '../hooks/useSecureAxios';
import useUsers from '../hooks/useUsers';
import Spinner from '../components/Spinner';
// import axios from 'axios';

const UpdateTutors = () => {
    const { id } = useParams()
    const [data, setData] = useState({})
    const [loader, setLoader] = useState(true)
    const navigate = useNavigate()
    const secureAxios = useSecureAxios()
    const { user } = useUsers()
    const { name, email, language, price, description, photo, review } = data || {}

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await secureAxios.get(`/tutors/${id}?email=${user.email}`);
                // console.log('Data is:', response.data);
                setData(response.data);
            } catch (error) {
                console.error('Error fetching data:', error);
            } finally {
                setLoader(false);
            }
        };

        if (id && user?.email) {
            fetchData();
        }
    }, [id, user?.email]);






    const handelUpdate = async (e) => {
        e.preventDefault();

        const form = e.target;
        const formdata = {
            name: form.name.value,
            email: form.email.value,
            language: form.language.value,
            price: form.price.value,
            photo: form.photo.value,
            description: form.description.value,
        };

        try {

            const response = await secureAxios.put(
                `/tutors/${id}?email=${user.email}`, formdata
            );

            if (response.data.modifiedCount > 0) {
                toast.success('Tutorial Update Successful');
                navigate('/my-tutorial');
            } else {
                toast.error('Please update an item first');
            }
        } catch (error) {
            console.error('Error updating tutor:', error);
            toast.error(error.response?.data?.message || 'Update failed');
        }
    };



    if (loader) {
        return <Spinner />
    }

    return (

        <div className='bg-base-200 py-12 sm:py-16'>
            <div className='page-container max-w-4xl'>
                <h1 className="page-title">Update Tutorial</h1>
                <p className="page-lead">Change the details of your tutorial and save.</p>

                <form onSubmit={handelUpdate} className="panel mt-8">
                    <div className="grid gap-6 md:grid-cols-2">
                        <div>
                            <label htmlFor="name" className="field-label">Name</label>
                            <input id="name" type="text" name='name' defaultValue={name} readOnly placeholder="Enter Name" className="field" required />
                        </div>

                        <div>
                            <label htmlFor="email" className="field-label">Email</label>
                            <input id="email" type="text" defaultValue={email} name='email' placeholder="Enter Your Email" readOnly className="field" required />
                        </div>

                        <div>
                            <label htmlFor="language" className="field-label">Language</label>
                            <select id="language" name='language' defaultValue={language} className="field" required>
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
                            <input id="price" type="number" name='price' defaultValue={price} placeholder="Enter Your Price" className="field" required />
                        </div>

                        <div>
                            <label htmlFor="photo" className="field-label">Image</label>
                            <input id="photo" defaultValue={photo} name="photo" type="url" placeholder="Enter Photo URL" className="field" required />
                        </div>
                        <div>
                            <label htmlFor="review" className="field-label">Review</label>
                            <input id="review" readOnly defaultValue={review} name="review" type="text" className="field" required />
                        </div>
                        <div className="md:col-span-2">
                            <label htmlFor="description" className="field-label">Description</label>
                            <textarea id="description" rows="5" defaultValue={description} className="field resize-y" placeholder="Description" name="description" required></textarea>
                        </div>
                    </div>
                    <div className="mt-8 flex justify-end">
                        <button className="btn btn-primary w-full sm:w-auto sm:px-10">Update</button>
                    </div>

                </form>
            </div>
        </div>

    );
};

export default UpdateTutors;
