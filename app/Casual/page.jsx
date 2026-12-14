"use client"
import React from 'react'
import { useState } from 'react';
const Casual = () => {
    const [moreNew, setMoreNew] = useState(false);
  return (
 <>
    <div className='h-fit w-screen mb-7 '>
    <div className='h-full w-full p-7'>
<h2 className='text-4xl font-bold mb-7'>Casual</h2>
           <div className="w-full grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          <div>
            <img className="w-full h-44 sm:h-59 object-cover rounded-2xl" src="img.svg" alt="" />
            <h3 className="font-bold text-sm sm:text-base mt-2">T-SHIRT WITH TAPE DETAILS</h3>
            <div className="flex w-24 my-1">
              <img src="star.svg" alt="" />
              <img src="star.svg" alt="" />
              <img src="star.svg" alt="" />
              <img src="star.svg" alt="" />
              <img src="halfstar.svg" alt="" />
            </div>
            <p className="font-bold">$120</p>
          </div>

          <div>
            <img className="w-full h-44 sm:h-59 object-cover rounded-2xl" src="img2.svg" alt="" />
            <h3 className="font-bold text-sm sm:text-base mt-2">SKINNY FIT JEANS</h3>
            <div className="flex w-20 my-1">
              <img src="star.svg" alt="" />
              <img src="star.svg" alt="" />
              <img src="star.svg" alt="" />
              <img src="halfstar.svg" alt="" />
            </div>
            <p className="font-bold">$240</p>
          </div>

          <div className={`overflow-hidden transition-all duration-500 ease-in-out ${
              moreNew
                ? "max-h-125 translate-y-0 opacity-100"
                : "max-h-0 translate-y-3 opacity-0 lg:max-h-125 lg:translate-y-0 lg:opacity-100"
            }`}>
            <img className="w-full h-44 sm:h-59 object-cover rounded-2xl" src="img3.svg" alt="" />
            <h3 className="font-bold text-sm sm:text-base mt-2">CHECKERED SHIRT</h3>
            <div className="flex w-24 my-1">
              <img src="star.svg" alt="" />
              <img src="star.svg" alt="" />
              <img src="star.svg" alt="" />
              <img src="star.svg" alt="" />
              <img src="halfstar.svg" alt="" />
            </div>
            <p className="font-bold">$180</p>
          </div>

          <div className={`overflow-hidden transition-all duration-500 ease-in-out ${
              moreNew
                ? "max-h-125 translate-y-0 opacity-100"
                : "max-h-0 translate-y-3 opacity-0 lg:max-h-125 lg:translate-y-0 lg:opacity-100"
            }`}>
            <img className="w-full h-44 sm:h-59 object-cover rounded-2xl" src="img4.svg" alt="" />
            <h3 className="font-bold text-sm sm:text-base mt-2">SLEEVE STRIPED T-SHIRT</h3>
            <div className="flex w-24 my-1">
              <img src="star.svg" alt="" />
              <img src="star.svg" alt="" />
              <img src="star.svg" alt="" />
              <img src="star.svg" alt="" />
              <img src="halfstar.svg" alt="" />
            </div>
            <p className="font-bold">$130</p>
          </div>

          {/* Extra images on click */}
          <div className={`overflow-hidden transition-all duration-500 ease-in-out ${
              moreNew
                ? "max-h-125 translate-y-0 opacity-100"
                : "max-h-0 translate-y-3 opacity-0"
            }`}>
            <img className="w-full h-44 sm:h-59 object-cover rounded-2xl" src="imgg.svg" alt="" />
            <h3 className="font-bold text-sm sm:text-base mt-2">VERTICAL STRIPED SHIRT</h3>
            <div className="flex w-24 my-1">
              <img src="star.svg" alt="" />
              <img src="star.svg" alt="" />
              <img src="star.svg" alt="" />
              <img src="star.svg" alt="" />
              <img src="star.svg" alt="" />
            </div>
            <p className="font-bold">$212</p>
          </div>

          <div className={`overflow-hidden transition-all duration-500 ease-in-out ${
              moreNew
                ? "max-h-125 translate-y-0 opacity-100"
                : "max-h-0 translate-y-3 opacity-0"
            }`}>
            <img className="w-full h-44 sm:h-59 object-cover rounded-2xl" src="imgg2.svg" alt="" />
            <h3 className="font-bold text-sm sm:text-base mt-2">COURAGE GRAPHIC T-SHIRT</h3>
            <div className="flex w-20 my-1">
              <img src="star.svg" alt="" />
              <img src="star.svg" alt="" />
              <img src="star.svg" alt="" />
              <img src="halfstar.svg" alt="" />
            </div>
            <p className="font-bold">$145</p>
          </div>
        </div>

   <div className="button w-full flex justify-center items-center">
         <button
          onClick={() => setMoreNew(!moreNew)}
          className="border border-gray-400 w-full  max-w-xs sm:w-36 h-11 rounded-full mt-8 text-gray-700 hover:bg-slate-100 cursor-pointer"
        >
          {moreNew ? "Show Less" : "View All"}
        </button>
   </div>
    </div>
    </div>
    </>
  )
}

export default Casual
