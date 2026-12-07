import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import useUsers from '../hooks/useUsers';
import { toast } from 'react-toastify';
import loginImg from '../assets/SignUp.json'
import Lottie from 'lottie-react';
import AccountBenefits from '../components/sections/AccountBenefits';
const Login = () => {
    const { setUser, googleLogin, loginUser } = useUsers();
    const location = useLocation()
    const navigate = useNavigate()
    const handelLogin = (e) => {
        e.preventDefault();
        const form = e.target;
        const email = form.email.value;
        const password = form.password.value;
        loginUser(email, password)
            .then(result => {
                toast.success('user login Success')
                setUser(result.user)
                navigate('/')
            })
            .catch(error => {
                // console.log(error);
                toast.error(`${error.code}`)

            })



    }

    const handelGoogleLogin = () => {

        googleLogin()
            .then(result => {
                // console.log(result.user);
                setUser(result.user)
                const email = result.user?.email;
                toast.success('user login Success')
                const data = { email: result.user.email, name: result.user.displayName, photo: result.user.photoURL }
                fetch(`https://online-tutorial-booking-platform-server-side.vercel.app/users/${email}`, {
                    method: "PUT",
                    headers: {
                        "content-type": "application/json"
                    },
                    body: JSON.stringify(data)
                })
                    .then(res => res.json())
                    .then(data => {
                        // console.log(data);
                    }).catch(error => {
                        // console.log(error);
                    })

                navigate('/')
            })
            .catch(error => {
                // console.log(error);
                toast.error(`${error.code}`)
            })
        // console.log("handelgooglelogin added");

    }

    return (
        <>
        <div className='page-container grid items-center gap-10 py-12 sm:py-16 lg:grid-cols-2'>
            <div className="panel mx-auto w-full max-w-md">
                <h1 className="font-display text-3xl font-bold">Login to your account</h1>
                <p className="mt-2 text-base-content/65">Welcome back. Pick up where you left off.</p>

                <button onClick={handelGoogleLogin} aria-label="Login with Google" type="button" className="btn mt-8 w-full border-base-300 bg-base-100 font-medium hover:border-base-content/30 hover:bg-base-200">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" className="h-4 w-4 fill-current" aria-hidden="true">
                        <path d="M16.318 13.714v5.484h9.078c-0.37 2.354-2.745 6.901-9.078 6.901-5.458 0-9.917-4.521-9.917-10.099s4.458-10.099 9.917-10.099c3.109 0 5.193 1.318 6.38 2.464l4.339-4.182c-2.786-2.599-6.396-4.182-10.719-4.182-8.844 0-16 7.151-16 16s7.156 16 16 16c9.234 0 15.365-6.49 15.365-15.635 0-1.052-0.115-1.854-0.255-2.651z"></path>
                    </svg>
                    Login with Google
                </button>

                <div className="divider my-6 text-sm text-base-content/50">OR</div>

                <form onSubmit={handelLogin} className="space-y-5">
                    <div>
                        <label htmlFor="email" className="field-label">Email address</label>
                        <input type="email" name="email" id="email" placeholder="leroy@jenkins.com" autoComplete="email" className="field" />
                    </div>
                    <div>
                        <label htmlFor="password" className="field-label">Password</label>
                        <input type="password" name="password" id="password" placeholder="Password" autoComplete="current-password" className="field" />
                    </div>

                    <button className="btn btn-primary w-full">Login</button>
                </form>

                <p className="mt-6 text-center text-sm text-base-content/65">Dont have account?
                    <Link to='/signUp' className="ml-1 font-semibold text-primary underline-offset-4 hover:underline">Sign up here</Link>
                </p>
            </div>
            <div className="hidden rounded-[2rem] bg-base-200 p-8 lg:block">
                <Lottie animationData={loginImg}></Lottie>
            </div>
        </div>
        <AccountBenefits />
        </>
    );
};

export default Login;
