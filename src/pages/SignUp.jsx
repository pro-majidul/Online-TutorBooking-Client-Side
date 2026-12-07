import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import signUpImg from '../assets/login.json'
import Lottie from 'lottie-react';
import AccountBenefits from '../components/sections/AccountBenefits';
import useUsers from '../hooks/useUsers';
import { toast } from 'react-toastify';

const SignUp = () => {
    const { updateUserInfo, logOutUser, createUser } = useUsers()
    const navigate = useNavigate();
    const handleSignUp = (e) => {
        e.preventDefault();
        const form = e.target;
        const name = form.name.value;
        const email = form.email.value;
        const photo = form.photo.value;
        const password = form.password.value;
        const info = { name, email, photo }
        createUser(email, password)
            .then(() => {
                updateUserInfo(name, photo)
                    .then(() => {
                        logOutUser()
                            .then(() => {
                                toast.success('User signed up successfully. Please sign in.');
                                navigate('/login');
                            })
                            .catch((error) => {
                                toast.error('Failed to log out. Please try again.');
                            });
                    })
                    .catch(() => {
                        toast.error('Failed to update profile. Please try again.');
                    });

                fetch('https://online-tutorial-booking-platform-server-side.vercel.app/users', {
                    method: "POST",
                    headers: {
                        "content-type": "application/json"
                    },
                    body: JSON.stringify(info)
                }).then(res => res.json())
                    .then(data => {
                        // console.log(data);
                    }).catch(error => {
                        // console.log(error);
                    })
            })
            .catch((error) => {
                toast.error(`Sign-up failed: ${error.message}`);
            });
    };

    return (
        <>
        <div className='page-container grid items-center gap-10 py-12 sm:py-16 lg:grid-cols-2'>
            <div className="hidden rounded-[2rem] bg-base-200 p-8 lg:block">
                <Lottie animationData={signUpImg}></Lottie>
            </div>
            <div className="panel mx-auto w-full max-w-md">
                <h1 className="font-display text-3xl font-bold">Sign Up</h1>
                <p className="mt-2 text-base-content/65">Create an account to book tutors and publish your own tutorials.</p>
                <form onSubmit={handleSignUp} className="mt-8 space-y-5">
                    <div>
                        <label htmlFor="name" className="field-label">Name</label>
                        <input type="text" name="name" id="name" placeholder="Name" autoComplete="name" className="field" />
                    </div>
                    <div>
                        <label htmlFor="email" className="field-label">Email address</label>
                        <input type="email" name="email" id="email" placeholder="leroy@jenkins.com" autoComplete="email" className="field" />
                    </div>
                    <div>
                        <label htmlFor="password" className="field-label">Password</label>
                        <input type="password" name="password" id="password" placeholder="Password" autoComplete="new-password" className="field" />
                    </div>
                    <div>
                        <label htmlFor="photo" className="field-label">Photo URL</label>
                        <input type="url" name="photo" id="photo" placeholder="Enter your photo URL" className="field" />
                    </div>
                    <button className="btn btn-primary w-full">Sign Up</button>
                </form>
                <p className="mt-6 text-center text-sm text-base-content/65">Already have an account?
                    <Link to='/login' className="ml-1 font-semibold text-primary underline-offset-4 hover:underline">Login here</Link>
                </p>
            </div>
        </div>
        <AccountBenefits />
        </>
    );
};

export default SignUp;
