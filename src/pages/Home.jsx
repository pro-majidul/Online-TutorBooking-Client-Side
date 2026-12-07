import React from 'react';
import Banner from '../components/Banner';
import Starts from '../components/Starts';
import Languages from '../components/Languages';
import FAQ from '../components/FAQ';
import CarusolReview from '../components/CarusolReview';

const Home = () => {
    return (
        <div className='space-y-20 sm:space-y-28'>
            <div className='overflow-x-clip bg-base-200'>
                <Banner></Banner>
            </div>

            <Starts></Starts>

            <section id='languages' aria-labelledby='languages-title' className='page-container scroll-mt-24'>
                <h2 id='languages-title' className='font-display text-3xl font-bold sm:text-4xl'>Languages</h2>
                <p className='mt-2 mb-8 max-w-xl text-base-content/65'>Pick a language to see every tutor who teaches it.</p>
                <Languages></Languages>
            </section>

            <section aria-labelledby='reviews-title' className='bg-base-200 py-16 sm:py-20'>
                <div className='page-container'>
                    <h2 id='reviews-title' className='mb-8 text-center font-display text-3xl font-bold sm:text-4xl'>What Client Says</h2>
                    <CarusolReview></CarusolReview>
                </div>
            </section>

            <FAQ></FAQ>
        </div>
    );
};

export default Home;
