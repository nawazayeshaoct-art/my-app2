"use client"
import React from 'react'
import { useState } from 'react';
const Casual = () => {
  const [moreNew, setMoreNew] = useState(false);
  return (
    <>
      <div className='h-fit w-screen mb-7 bg-[#F2F0F1]'>
        <div className='h-full w-full p-7'>
          <h2 className='text-4xl font-bold mb-7'>Casual</h2>
          <div className="w-full grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            <div>
              <img className="w-full h-55 sm:h-70 object-cover rounded-2xl" src="https://images.openai.com/static-rsc-4/l9AwudnBRMEvfTNKD3p6TEcUCdTyVIZh_HMujea-NXJwfjWQYhZJ8rWwNz2AQ1dkZeiKONk68kNS0dosZHU8uvJh0fpqcCq6CqALcPwq3YWGKJKWGP6naPTRFFXBAUzlEqOn8IzgaL3939gKNksyMkFC3I9SwJjaSExKCm8LjeiHbBnPMVf2IcLKDYt_ROWF?purpose=fullsize" alt="" />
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
              <img className="w-full h-55 sm:h-70  rounded-2xl" src="https://images.openai.com/static-rsc-4/X9sXpTATNQ8KA6rmV35rk1jnqekHXQ4aJAIrhp98_MkJZARC8vlG_5Sn_fIZ2HKyg0bJRvuPA5wZ5q5yzacYWD6Iq04I_IbaO-8k6TejXbesOuJ2sDpnUAM2nlUsO0kanc53SpDPZeIFe_GMnt2HITUZ5ZbGKaivX2qxn9ANo4bXyGgclAPA-g96F9aFKFhh?purpose=fullsize" alt="" />
              <h3 className="font-bold text-sm sm:text-base mt-2">SKINNY FIT JEANS</h3>
              <div className="flex w-20 my-1">
                <img src="star.svg" alt="" />
                <img src="star.svg" alt="" />
                <img src="star.svg" alt="" />
                <img src="halfstar.svg" alt="" />
              </div>
              <p className="font-bold">$240</p>
            </div>

            <div className={`overflow-hidden transition-all duration-500 ease-in-out ${moreNew
                ? "max-h-125 translate-y-0 opacity-100"
                : "max-h-0 translate-y-3 opacity-0 lg:max-h-125 lg:translate-y-0 lg:opacity-100"
              }`}>
              <img className="w-full h-55 sm:h-70 object-cover rounded-2xl" src="https://images.openai.com/static-rsc-4/fnDw9Oxhw8kjeuLTokwS2olYv_3G_qVPyhO_2wVQomxsCx45Nx-9WYZ5q5SNYOq7qQD3_esxUEWFYhdvvz7NUDGNqbJQGuPoSeofFVnlJrsLm34F3Mt2vrvH_embSXvHuXTnd1Bi-kXDAlTYS_Df5PLB3zonPTXl7DRAXtet1-h4Kfs5gEqwq3GGrGsKrbNT?purpose=fullsize" alt="" />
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

            <div className={`overflow-hidden transition-all duration-500 ease-in-out ${moreNew
                ? "max-h-125 translate-y-0 opacity-100"
                : "max-h-0 translate-y-3 opacity-0 lg:max-h-125 lg:translate-y-0 lg:opacity-100"
              }`}>
              <img className="w-full h-55 sm:h-70 object-cover rounded-2xl" src="https://images.openai.com/static-rsc-4/ElcuabmACYzmoSxFroAyGNzfE5tvLEeuqjifNqWBU-hC55Mpppp00Rnp7pUjAE9Kaqt9U7ysUdbtf8LgmzBMG1LXmUMsxg8fuxdl4_3ijHlkF0hZFhl942JEOSw97XVAp7tHC65vaP7pLgUYav69uMgmHMOOXP0EsMXEkThbmr8?purpose=inline" alt="" />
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
            <div className={`overflow-hidden transition-all duration-500 ease-in-out ${moreNew
                ? "max-h-125 translate-y-0 opacity-100"
                : "max-h-0 translate-y-3 opacity-0"
              }`}>
              <img className="w-full h-55 sm:h-70 object-cover rounded-2xl" src="https://images.openai.com/static-rsc-4/dMFRNyzzUkBSYvblcjlffn1QvHn_fj8g5kAoUWDRgny7M3-NpSdzB8yYGDMLyHqcqnj_z1dp0Ujqs57IseJGwaDxAz8qg34ztYNzt0vN6zL1WyMdmJMm5tNiPDD6WevfnpVbMoCJjeqJeH0M5uPsHLHfkBfCA34LMz4MWJu28X7aXe7z7-O4qufo6ZTlR2mD?purpose=fullsize" alt="" />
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

            <div className={`overflow-hidden transition-all duration-500 ease-in-out ${moreNew
                ? "max-h-125 translate-y-0 opacity-100"
                : "max-h-0 translate-y-3 opacity-0"
              }`}>
              <img className="w-full h-55 sm:h-70 rounded-2xl" src="https://images.openai.com/static-rsc-4/O9CWhq3ouPb-BDPrcxousqhpMHi9Dxg_AuD0ZibF_vJh3T1rqHVaQAeEwjmXxCDH7NgnqF7abjQ82bcWQ69ivJ5UDL0rO9iWs5O5bkM7uvaH_aU4eyKNpvVqUUqnG-KqPlR1MWs9z8xngZ8Nww9yTD5W5LvXQpIxAF3FxknO4njtGknxCRr60SseDhLUS-fG?purpose=fullsize" alt="" />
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
