import React from 'react'
import HeroImg from '..//..//assets//coffee2.png'
const Home = () => {
    return (
        <div className='min-h-137.5 sm:min-h-150
        bg-brand-dark flex justify-center items-center
        text-white'>
            <div className='mx-auto max-w-7xl px-4 sm:px-6 lg:px-8
            pb-8 sm:pb-0'>
                <div className='grid grid-cols-1 sm:grid-cols-2'>
                    {/* text content section */}
                    <div className='order-2 sm:order-1 flex flex-col
                    justify-center gap-6'>
                        <h1 
                        data-aos="fade-up"
                        data-aos-once="true"
                        className='text-5xl sm:text-6xl
                        lg:text-7xl font-bold'>
                        We serve the richest{" "}
                        <span
                         data-aos="zoom-out"
                         data-aos-delay="300"
                         className='text-primary 
                        font-cursive'>Coffee</span> in the
                        city
                        </h1>
                        <div data-aos="fade-up" data-aos-delay="400">
                            <button className='bg-linear-to-r
                            from-primary to-secondary border-2
                            border-primary rounded-full px-4 py-2
                            text-white hover:scale-105 duration-200'>Coffee And Code</button>
                        </div>
                    </div>

                    <div className='min-h-112.5 flex
                    justify-center items-center order-1 sm:order-2
                    relative'>
                    {/* image section */}
                    <div
                     data-aos="zoom-in"
                     className='min-h-112.5 flex justify-center items-center order-1 sm:order-2
                     relative'
                    >
                        <img src={HeroImg}
                        alt="hero-image"
                        className='w-75 sm:w-112.5
                        sm:scale-110 max-auto spin'/>

                        <div
                         data-aos="fade-left" 
                         className='bg-linear-to-r from-primary
                        to-secondary absolute top-3 left-5 p-3
                        rounded-xl'>
                            <h1>Hey coder</h1>
                        </div>

                         <div
                          data-aos="fade-right"
                          className='bg-linear-to-r from-primary
                        to-secondary absolute bottom-3 right-5 p-3
                        rounded-xl'>
                            <h1>Best Coffee</h1>
                        </div>
                    </div>
                </div>
                </div>
            </div>
        </div>
    )
}

export default Home
