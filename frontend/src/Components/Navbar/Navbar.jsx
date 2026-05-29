import React from 'react'
import Logo from '..//..//assets//coffee_logo.png'
import {FaCoffee} from 'react-icons/fa'

const Menus = [
  {
    id: 1,
    name: "Home",
    link: "/#",
  },
  {
    id: 2,
    name: "Services",
    link: "/#services",
  },
  {
    id: 3,
    name: "About",
    link: "/#about",
  }
]
const Navbar = () => {
  return (
    <div className='bg-linear-to-r from-secondary to-[#4a1e1be6] text-white'>
          <div className='max-w-7xl mx-auto px-4 sm:px-8 py-2'>
            <div className='flex justify-between items-center
            gap-4'>
              {/* logo */}
              <div data-aos="fade-down" data-aos-once="true">
                <a className='flex gap-2 items-center justify-center font-bold text-2xl
                 sm:text-3xl tracking-wider font-cursive '
                href="#">
                  <img className='w-14' src={Logo} alt="Logo" />
                  Coffee Beans
                </a>
              </div>
    
              {/* links */}
              <div 
              data-aos="fade-down"
              data-aos-once="true"
              data-aos-delay="300"
              className='flex justify-between items-center gap-4'>
                <ul className='hidden sm:flex items-center
                gap-4'>
                  {Menus.map((data, idx) => (
                    <li key={idx}>
                      <a href={data.link}
                      className='inline-block text-xl
                      py-4 px-4 text-white/70
                      hover:text-white duration-200'>
                        {data.name}
                      </a>
                    </li>
                  ))}
                </ul>
                <button className='bg-amber-700 px-5 py-2 rounded-full
                hover:scale-95 duration-200 flex items-center gap-3'>
                  Order
                  <FaCoffee className='text-xl
                  cursor-pointer' />
                </button>
              </div>
          </div>
        </div>
    </div>
  )
}

export default Navbar
