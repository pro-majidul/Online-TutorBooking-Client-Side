import React, { useEffect, useState } from 'react';
import { GiTeacher } from 'react-icons/gi';
import { HiOutlineMenuAlt2 } from 'react-icons/hi';
import { LuMoon, LuSun } from 'react-icons/lu';
import { NavLink } from 'react-router-dom';
import useUsers from '../hooks/useUsers';
import { toast } from 'react-toastify';

const navClass = ({ isActive }) =>
    `rounded-full px-3.5 py-2 text-[0.95rem] font-medium transition-colors ${isActive
        ? 'bg-primary/10 text-primary'
        : 'text-base-content/75 hover:bg-base-200 hover:text-base-content'
    }`;

const Navbar = () => {
    const { user, setUser, logOutUser } = useUsers();
    const [theme, setTheme] = useState('light')

    const handeltheme = () => {
        setTheme(theme === 'dark' ? 'light' : 'dark')
    }

    useEffect(() => {
        document.querySelector('html').setAttribute('data-theme', theme);

    }, [theme])

    const handelLogOut = () => {
        logOutUser()
            .then(result => {
                setUser(result);

                toast.success('user logOut SuccessFull')
            })
            .catch(error => {

                toast.error(`${error.code}`)
            })
    }

    const links = <>
        <li><NavLink to='/' className={navClass}>Home</NavLink></li>
        <li><NavLink to='/find-tutors' className={navClass}>Find Tutors</NavLink></li>
        {
            user && <>
                <li><NavLink to='/add-tutorial' className={navClass}>Add Tutorials</NavLink></li>
                <li><NavLink to='/my-tutorial' className={navClass}>My Tutorials</NavLink></li>
                <li><NavLink to='/booked-tutor' className={navClass}>My Booked Tutors</NavLink></li>
            </>
        }
        <li><NavLink to='/contact' className={navClass}>Contact Us</NavLink></li>
        <li><NavLink to='/support' className={navClass}>Support</NavLink></li>
    </>

    const themeButton = (
        <button
            type="button"
            onClick={handeltheme}
            className="btn btn-ghost btn-circle btn-sm"
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            title={theme === 'dark' ? 'Light theme' : 'Dark theme'}
        >
            {theme === 'dark' ? <LuSun size={18} /> : <LuMoon size={18} />}
        </button>
    )

    return (
        <header className='sticky top-0 z-30 w-full border-b border-base-300/70 bg-base-100/85 backdrop-blur-md'>
            <nav className="page-container flex h-16 items-center justify-between gap-3" aria-label="Main">
                <div className="flex items-center gap-1">
                    <div className="dropdown xl:hidden">
                        <div tabIndex={0} role="button" className="btn btn-ghost btn-sm btn-square" aria-label="Open menu">
                            <HiOutlineMenuAlt2 size={22} />
                        </div>
                        <ul
                            tabIndex={0}
                            className="dropdown-content z-[1] mt-3 flex w-64 flex-col gap-1 rounded-2xl border border-base-300 bg-base-100 p-3 shadow-xl">
                            {links}
                            {
                                user && <li className='mt-2 flex items-center gap-3 border-t border-base-300 px-2 pt-3'>
                                    <img className='h-9 w-9 rounded-full object-cover' referrerPolicy='no-referrer' src={user.photoURL} alt="" />
                                    <span className='truncate text-sm font-medium'>{user.displayName}</span>
                                </li>
                            }
                        </ul>
                    </div>
                    <NavLink to='/' className='flex items-center gap-2 font-display text-2xl font-bold tracking-tight'>
                        <span className='grid h-9 w-9 place-items-center rounded-xl bg-primary text-primary-content'>
                            <GiTeacher size={20} aria-hidden="true" />
                        </span>
                        Tutors
                    </NavLink>
                </div>

                <ul className="hidden items-center gap-0.5 xl:flex">
                    {links}
                </ul>

                <div className="flex items-center gap-2">
                    {themeButton}

                    {
                        user ? <div className='flex items-center gap-2'>
                            <div className="dropdown dropdown-end hidden sm:block">
                                <div tabIndex={0} role="button" className='avatar' aria-label="Account">
                                    <div className='w-9 rounded-full ring-2 ring-base-300 ring-offset-2 ring-offset-base-100'>
                                        <img referrerPolicy='no-referrer' src={user.photoURL} alt="" />
                                    </div>
                                </div>
                                <div tabIndex={0} className="dropdown-content z-[1] mt-3 w-56 rounded-2xl border border-base-300 bg-base-100 p-4 shadow-xl">
                                    <p className='text-xs text-base-content/60'>Signed in as</p>
                                    <p className='truncate font-semibold'>{user.displayName}</p>
                                </div>
                            </div>
                            <button onClick={handelLogOut} className="btn btn-ghost btn-sm">Logout</button>
                        </div> : <NavLink to='/login' className="btn btn-primary btn-sm px-5">Login</NavLink>
                    }
                </div>
            </nav>
        </header>
    );
};

export default Navbar;
