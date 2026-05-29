import React from 'react'
import coffe2 from "../../assets/coffee2.png"
const  ServicesData = [
    {
        id: 1,
        img: coffe2,
        name: "Espresso",
        description :
        "Lorem, ipsum dolor sit amet consectetur adipisicing elit.",
        aosDelay: "100",
    },

    {
        id: 2,
        img: coffe2,
        name: "Americano",
        description :
        "Lorem, ipsum dolor sit amet consectetur adipisicing elit.",
        aosDelay: "300",
    },

    {
        id: 3,
        img: coffe2,
        name: "Cappuccino",
        description :
        "Lorem, ipsum dolor sit amet consectetur adipisicing elit.",
        aosDelay: "500",
    }
]
const Services = () => {

  return (
    <>
    <span id='services'></span>
    <div className='py-10'>
      <div className='mx-auto max-w-7xl px-4 sm:px-6 lg:px-8'>
        {/* header title */}
        <div data-aos="fade-up" className='text-center mb-20'>
            <h1 className='text-4xl font-bold
            font-cursive text-gray-800'>Best Coffe For You</h1>
        </div>
        {/* Services Card Section */}
        <div className='grid grid-cols-1 sm:grid-cols-2
        md:grid-cols-3 gap-14 md:gap-5 place-items-center'>
            {ServicesData.map((data, index) => {
                return (
                    <div
                     data-aos="fade-up"
                     data-aos-delay={data.aosDelay}
                     className='rounded-2xl bg-white
                    hover:bg-primary hover:text-white
                    shadow-xl duration-200 max-w-75 group
                    relative' 
                    key={index}>
                        {/* image section */}
                        <div>
                            <img
                            src={data.img} alt="" 
                            className='max-w-50 block mx-auto
                            transform-translate-y-14
                            group-hover:scale-110
                            group-hover:rotate-6 duration-300'/>
                        </div>
                        {/* text content */}
                        <div className='text-center p-4'>
                            <h1 className='text-xl font-bold'>{data.name}</h1>
                            <p className='text-gray-500
                            group-hover:text-white duration-300
                            text-sm line-clamp-2'>{data.description}</p>
                        </div>
                    </div>
                )
            })}
        </div>
      </div>
    </div>
    </>
  )
}

export default Services
