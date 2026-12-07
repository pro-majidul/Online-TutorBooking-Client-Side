import React from 'react';
import Banner from '../components/Banner';
import Starts from '../components/Starts';
import Languages from '../components/Languages';
import FAQ from '../components/FAQ';
import CarusolReview from '../components/CarusolReview';
import HowItWorks from '../components/HowItWorks';
import FeaturedTutors from '../components/FeaturedTutors';
import WhyUs from '../components/WhyUs';
import TeachCta from '../components/TeachCta';
import { Reveal } from '../components/Reveal';

const Home = () => {
    return (
        <div className='space-y-24 sm:space-y-32'>
            <div>
                <div className='overflow-x-clip bg-base-200 pb-12 sm:pb-16'>
                    <Banner></Banner>
                </div>
                {/* Stats sit across the bottom edge of the hero */}
                <div className='relative z-10 -mt-12 sm:-mt-16'>
                    <Starts></Starts>
                </div>
            </div>

            <HowItWorks></HowItWorks>

            <section id='languages' aria-labelledby='languages-title' className='page-container scroll-mt-24'>
                <Reveal className='max-w-2xl'>
                    <h2 id='languages-title' className='font-display text-3xl font-bold sm:text-4xl'>Languages</h2>
                    <p className='mt-3 mb-10 text-lg text-base-content/65'>Pick a language to see every tutor who teaches it.</p>
                </Reveal>
                <Languages></Languages>
            </section>

            <FeaturedTutors></FeaturedTutors>

            <WhyUs></WhyUs>

            <section aria-labelledby='reviews-title' className='bg-base-200 py-20 sm:py-24'>
                <div className='page-container'>
                    <Reveal>
                        <h2 id='reviews-title' className='mb-10 text-center font-display text-3xl font-bold sm:text-4xl'>What Client Says</h2>
                    </Reveal>
                    <Reveal delay={0.1}>
                        <CarusolReview></CarusolReview>
                    </Reveal>
                </div>
            </section>

            <TeachCta></TeachCta>

            <Reveal>
                <FAQ></FAQ>
            </Reveal>
        </div>
    );
};

export default Home;
