import React from 'react'
import { FaFacebook, FaInstagram, FaLinkedin } from "react-icons/fa6"
import FooterBg from '../../assets/coffee-footer.jpg';

const FooterLinks = [
  {
    title: "Home",
    link: "/#",
  },
  {
    title: "About",
    link: "/#about",
  },
  {
    title: "Contact",
    link: "/#contact",
  },
  {
    title: "Blog",
    link: "/#blog",
  },
];

const bgImage = {
  backgroundImage: `url(${FooterBg})`,
  backgroundPosition: "center",
  backgroundRepeat: "no-repeat",
  backgroundSize: "cover",
  minHeight: "400px",
  width: "100%",
};

const Footer = () => {
  return (
    <div style={bgImage} className='text-white'>
      <div className='bg-black/40 min-h-100'>
        <div className='mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid md:grid-cols-3 pb-20 pt-5'>
          
          {/* company details */}
          <div className='py-8 px-4'>
            <a href="#"
            className='font-semibold tracking-widest
            text-2xl sm:text-3xl font-cursive'
            >
            {" "}
            Coffee Beans
            </a>
            <p className='pt-4'>
            {" "}
            Crafted Coffe, Cozy Vibes, Unforgettable
            Moments - Your Perfect
            Espresso Escape
            </p>

            <a href=""
              target='_blank'
              className='inline-block bg-[#3d2517] py-2
              px-4 mt-5 text-sm rounded-full'
            >
             Get your Happniness Here
            </a>
          </div>

          {/* footer Links */}
          <div className='col-span-2 grid grid-cols-2
          sm:grid-cols-3 md:pl-10'>
            {/* first col links */}
            <div className='py-8 px-4'>
               <h1 className='text-xl font-semibold
               sm:text-left mb-3'>
                 Footer link
               </h1>
               <ul>
                {FooterLinks.map((data, index) => (
                    <li>
                        <a href={data.link}
                        className='inline-block
                        hover:scale-105 duration-200'>
                         {data.title}
                        </a>
                    </li>
                ))}
               </ul>
            </div>
            {/* second col links */}
            <div className='py-8 px-4'>
               <h1 className='text-xl font-semibold
               sm:text-left mb-3'>
                 Quick link
               </h1>
               <ul>
                {FooterLinks.map((data, index) => (
                    <li>
                        <a href={data.link}
                        className='inline-block
                        hover:scale-105 duration-200'>
                         {data.title}
                        </a>
                    </li>
                ))}
               </ul>
            </div>

            {/* company address section */}
            <div>
                <h1>Address</h1>
                <div>
                    <p>Noida, India</p>
                    <p>+91 0123456789</p>

                    {/* social links */}
                    <div className='space-x-3 mt-6'>
                        <a href="#">
                            <FaFacebook className='text-3xl
                            inline-block hover:scale-105
                            duration-200' />
                        </a>
                        <a href="#">
                            <FaLinkedin className='text-3xl
                            inline-block hover:scale-105
                            duration-200' />
                        </a>
                        <a href="#">
                            <FaInstagram className='text-3xl
                            inline-block hover:scale-105
                            duration-200' />
                        </a>
                    </div>
                </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Footer