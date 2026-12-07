import React from 'react';
import { Outlet, ScrollRestoration } from 'react-router-dom';
import { MotionConfig } from 'motion/react';
import Footer from '../components/Footer';
import Navbar from '../components/Navbar';

const MainLayouts = () => {
    return (
        // reducedMotion="user": every motion animation respects the OS "reduce motion" setting
        <MotionConfig reducedMotion="user">
            <div className='flex min-h-screen flex-col'>
                <Navbar></Navbar>
                <main className='flex-1'>
                    <Outlet></Outlet>
                </main>
                <Footer></Footer>
            </div>
            {/* Start each new page at the top; restore position on back/forward */}
            <ScrollRestoration />
        </MotionConfig>
    );
};

export default MainLayouts;
