import { useEffect, useState } from "react";
import useUsers from "../hooks/useUsers";
import { Link, useLoaderData, useNavigate, useParams } from "react-router-dom";
import { motion } from "motion/react";
import { FiBookOpen, FiCheckCircle, FiChevronRight, FiList, FiLogIn, FiStar, FiUser } from "react-icons/fi";
import { EASE } from "../components/Reveal";
import SectionHeading from "../components/sections/SectionHeading";
import FeatureList from "../components/sections/FeatureList";
import MoreTutors from "../components/sections/MoreTutors";
import CtaBand from "../components/sections/CtaBand";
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
        // details is included so opening another tutor from "More tutors" loads that tutor
    }, [details])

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
    const afterBooking = [
        { icon: FiCheckCircle, title: 'Your booking is saved', text: 'The tutor is added to My Booked Tutors, together with their language and price.' },
        { icon: FiBookOpen, title: 'Take your lesson', text: 'Learn with your tutor at a time that suits you both.' },
        { icon: FiStar, title: 'Leave a review', text: 'Open My Booked Tutors and press Review to add to this tutor’s review count.' },
    ];

    return (
        <div className="space-y-20 pb-4 sm:space-y-24">
        <section className="page-container pt-8 sm:pt-10">
            <motion.nav initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6, ease: EASE }} aria-label="Breadcrumb" className="mb-6">
                <ol className="flex flex-wrap items-center gap-1.5 text-sm text-base-content/60">
                    <li><Link to="/" className="hover:text-primary">Home</Link></li>
                    <li aria-hidden="true"><FiChevronRight className="text-base-content/35" /></li>
                    <li><Link to="/find-tutors" className="hover:text-primary">Find Tutors</Link></li>
                    {datas.language && <>
                        <li aria-hidden="true"><FiChevronRight className="text-base-content/35" /></li>
                        <li><Link to={`/find-tutors/${datas.language}`} className="hover:text-primary">{datas.language}</Link></li>
                    </>}
                    <li aria-hidden="true"><FiChevronRight className="text-base-content/35" /></li>
                    <li aria-current="page" className="font-medium text-base-content">{datas.name}</li>
                </ol>
            </motion.nav>
            <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
                <motion.div
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, ease: EASE }}
                    className="overflow-hidden rounded-3xl bg-base-200 lg:col-span-7"
                >
                    <img src={datas.photo} alt={datas.name ? `${datas.name}, ${datas.language} tutor` : ''} className="aspect-[4/3] h-full w-full object-cover" />
                </motion.div>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: EASE, delay: 0.1 }}
                    className="flex flex-col lg:col-span-5"
                >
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

                    {/* Good to know before booking — mirrors the booking rules in handelBooked */}
                    <ul className="mt-8 space-y-2.5 rounded-2xl bg-base-200 p-5 text-sm text-base-content/70">
                        <li className="flex gap-2.5"><FiLogIn className="mt-0.5 shrink-0 text-primary" aria-hidden="true" />You need to be logged in to book a tutor.</li>
                        <li className="flex gap-2.5"><FiUser className="mt-0.5 shrink-0 text-primary" aria-hidden="true" />You can’t book a tutorial you published yourself.</li>
                        <li className="flex gap-2.5"><FiList className="mt-0.5 shrink-0 text-primary" aria-hidden="true" />All your bookings are listed in My Booked Tutors.</li>
                    </ul>
                </motion.div>
            </div>
        </section>

        <section aria-labelledby="after-title" className="page-container">
            <SectionHeading id="after-title" title="What happens after you book" />
            <FeatureList items={afterBooking} numbered className="mt-8" />
        </section>

        <MoreTutors language={datas.language} excludeId={datas._id} />

        <CtaBand
            tone="soft"
            title="Not the right fit?"
            text="Browse every tutor on the platform, search by name, and sort by price."
            actions={[{ label: 'Find Tutors', to: '/find-tutors', primary: true }]}
        />
        </div>
    );
};

export default TutorDetails;
