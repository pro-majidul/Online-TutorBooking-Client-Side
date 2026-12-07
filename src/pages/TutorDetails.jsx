import { useEffect, useState } from "react";
import useUsers from "../hooks/useUsers";
import { useLoaderData, useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import useSecureAxios from "../hooks/useSecureAxios";
import axios from "axios";
import { FaStar } from "react-icons/fa";
import Spinner from "../components/Spinner";

const TutorDetails = () => {
    const { user } = useUsers()
    const loaderdata = useLoaderData()
    const { details } = useParams()
    const [datas, setDatas] = useState(loaderdata)
    const [loader, setLoader] = useState(true);
    const navigate = useNavigate()
    const axiosdata = useSecureAxios()


    useEffect(() => {
        try {
            axios.get(`https://online-tutorial-booking-platform-server-side.vercel.app/tutors/${details}`)
                .then(res => {
                    console.log(res);
                    setDatas(res.data)
                    setLoader(false)
                })
        } catch {
            setLoader(false)
        }
    }, [])

    const handelBooked = async () => {
        if (!user) {
            toast.error('Please Login first')
            navigate('/login')
            return
        }

        if (datas.email === user.email) {
            return toast.error('Can not Booked Own Tutorials')
        }
        const bookingDetails = {
            tutorId: datas._id,
            image: datas.photo,
            language: datas.language,
            price: datas.price,
            tutorEmail: datas.email,
            email: user.email,
            name: datas.name,
        };


        try {
            const response = await axiosdata.post('/tutorBooked', bookingDetails)
            if (response.data.insertedId) {
                return toast.success('Tutors Booked SuccessFull')
            }
            // console.log(response);

        } catch (error) {
            toast.error(`${error?.response?.data}`)
            // console.log(error);
        }

    }


    if (loader) {
        return <Spinner />
    }
    return (
        <section className="page-container py-12 sm:py-16">
            <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
                <div className="overflow-hidden rounded-3xl bg-base-200 lg:col-span-7">
                    <img src={datas.photo} alt={datas.name ? `${datas.name}, ${datas.language} tutor` : ''} className="aspect-[4/3] h-full w-full object-cover" />
                </div>
                <div className="flex flex-col lg:col-span-5">
                    <span className="badge badge-lg w-fit border-0 bg-primary/10 font-medium text-primary">{datas.language}</span>
                    <h1 className="mt-4 font-display text-3xl font-bold leading-tight sm:text-4xl">{datas.name}</h1>

                    <h2 className="mt-8 font-sans text-sm font-semibold text-base-content/60">Description</h2>
                    <p className="mt-2 leading-relaxed text-base-content/80">{datas.description}</p>

                    <dl className="mt-8 grid grid-cols-2 overflow-hidden rounded-2xl border border-base-300">
                        <div className="p-5">
                            <dt className="text-sm text-base-content/60">Price</dt>
                            <dd className="mt-1 font-display text-2xl font-bold">${datas.price}</dd>
                        </div>
                        <div className="border-l border-base-300 p-5">
                            <dt className="text-sm text-base-content/60">Review</dt>
                            <dd className="mt-1 flex items-center gap-1.5 font-display text-2xl font-bold">
                                <FaStar className="text-lg text-warning" aria-hidden="true" />{datas.review}
                            </dd>
                        </div>
                    </dl>

                    <button onClick={handelBooked} className="btn btn-primary btn-lg mt-8 w-full sm:w-auto sm:self-start sm:px-12">Book</button>
                </div>
            </div>
        </section>
    );
};

export default TutorDetails;
