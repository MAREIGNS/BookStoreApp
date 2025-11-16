import React from 'react'
import banner from '../../public/images/bookstore.jpg';

function Banner() {
    return (
        <>
            <div className='container max-w-screen-2xl md:px-20 p-4 mx-auto md:flex'>
                <div className='md:w-1/2 w-full mt-32  order-2 md:order-1'>
                    <div className='space-y-12'>
                        <h1 className='font-bold text-4xl my-4'>Welcome here to learn something
                            <span className="text-pink-500"> new everything!</span>
                        </h1>
                        <p className='my-4 text-xl'>🌼 🌼 🌼 🌼 🌼  The most popular, free and open-source Tailwind CSS component library🌼 🌼 🌼 🌼 🌼  The most popular, free and open-source Tailwind CSS component library</p>

                        <label className="input validator">
                            <svg className="h-[1em] opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                                <g
                                    strokeLinejoin="round"
                                    strokeLinecap="round"
                                    strokeWidth="2.5"
                                    fill="none"
                                    stroke="currentColor"
                                >
                                    <rect width="20" height="16" x="2" y="4" rx="2"></rect>
                                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
                                </g>
                            </svg>
                            <input type="email" placeholder="mail@site.com" required />
                        </label>
                        <div className="validator-hint hidden">Enter valid email address</div>

                    </div>
                    <button className="btn btn-active btn-secondary">Secondary</button>
                </div>
                <div className='md:w-1/2 w-full   md:order-2'><img src={banner} /></div>

            </div>

        </>
    )
}

export default Banner
