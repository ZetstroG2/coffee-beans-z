import React from 'react'
import AppStoreImg from "../../assets/app_store.png"
import PlayStoreImg from "../../assets/play_store.png"
import BgPng from "../../assets/coffee-beans-bg.png"

const backgroundStyle = {
    backgroundImage: `url(${BgPng})`,
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
    backgroundSize: "cover",
    height: "100%",
    width: "100%",

}


const AppStore = () => {
  return (
    <>
    <div style={backgroundStyle} className='py-14'>
      <div className='mx-auto max-w-7xl px-4 sm:px-6 lg:px-8'>
        <div className='grid grid-cols-1 sm:grid-cols-2
        items-center gap-4'>
            <div
             data-aos="fade-up"
             className='space-y-6 mx-w-xl mx-auto'>
                {/* text-content */}
                <h1 className='text-2xl text-center
                sm:text-left sm:text-4xl font-semibold pl-3
                text-white/70'>Coffee Cafe is available for
                 Android and IOS
                </h1>

                {/* image section */}
                <div className='flex flex-wrap justify-center sm:justify-start
                items-center'>
                  <a href="#">
                    <img src={AppStoreImg} 
                    alt=""
                    className='max-w-37.5 sm:max-w-30
                    md:max-w-50'
                     />
                  </a>

                   <a href="#">
                    <img src={PlayStoreImg} 
                    alt=""
                    className='max-w-37.5 sm:max-w-30
                    md:max-w-50'
                     />
                  </a>
                </div>
            </div>
        </div>
      </div>
    </div>
    </>
  )
}

export default AppStore
