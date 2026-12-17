
"use client";

import React, { useState } from "react";

const Casual = () => {
  const [moreNew, setMoreNew] = useState(false);

  return (
    <>
      <div className="h-fit w-full mb-7 bg-[#F2F0F1]">
        <div className="h-full w-full p-7">
          <h2 className="text-4xl font-bold mb-7">Formal</h2>

          <div className="w-full grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">

            {/* Product 1 */}
            <div>
              <img
                className="w-full h-55 sm:h-70 object-cover rounded-2xl"
                src="https://images.openai.com/static-rsc-4/CNjn_9Ev0yD7RPbultkksiAY9ksIMjbkOZGVqY8JeffmbeIHM7KRe-TBmhXUcOkS9a0AMri5hi5dINuJ2UFA5vnnc8qx2FTDlzw5crU7UDV4syGaF8WWMVDdQ7NNL4qOk7cSLDyccINJxDqNmadmwQ9Tc_9z5Km9H8pFhlIxRCN_q1CVQIPLN6hFRAV3MKuW?purpose=fullsize"
                alt="White formal shirt"
              />
              <h3 className="font-bold text-sm sm:text-base mt-2">
                WHITE FORMAL SHIRT
              </h3>
              <div className="flex w-24 my-1">
                <img src="star.svg" alt="" />
                <img src="star.svg" alt="" />
                <img src="star.svg" alt="" />
                <img src="star.svg" alt="" />
                <img src="halfstar.svg" alt="" />
              </div>
              <p className="font-bold">$120</p>
            </div>

            {/* Product 2 */}
            <div>
              <img
                className="w-full h-55 sm:h-70 object-cover rounded-2xl"
                src="https://images.openai.com/static-rsc-4/kGiDK-EGOsPEbTmEQNFc_moAfSCQV0DMJnN0LmcUeXTdrbnakXD5kLA1MFdmkDbNm9fGbxlE4OAqMY1I_wGU5NxZudnr6-NICsfwDekoBx7JTNd7OrZKSFmXjLwboqTjmqS7SbFUBESIDKFE-V_dUmRORAgjZcSvfsuEtcZn41gbmXXGNwk8gdDN9o-F3Dx3?purpose=fullsize"
                alt="Beige formal trousers"
              />
              <h3 className="font-bold text-sm sm:text-base mt-2">
                BEIGE FORMAL TROUSERS
              </h3>
              <div className="flex w-20 my-1">
                <img src="star.svg" alt="" />
                <img src="star.svg" alt="" />
                <img src="star.svg" alt="" />
                <img src="halfstar.svg" alt="" />
              </div>
              <p className="font-bold">$240</p>
            </div>

            {/* Product 3 */}
            <div
              className={`overflow-hidden transition-all duration-500 ease-in-out ${
                moreNew
                  ? "max-h-125 translate-y-0 opacity-100"
                  : "max-h-0 translate-y-3 opacity-0 lg:max-h-125 lg:translate-y-0 lg:opacity-100"
              }`}
            >
              <img
                className="w-full h-55 sm:h-70 object-cover rounded-2xl"
                src="https://images.openai.com/static-rsc-4/99W6fc7NBNVR-BiHt_Uf5_mRPrHnxd0whOXOlfspfxn-hRoKu_heqZBj6uWfBD5z3ic5GR7LA_jJeSODO9fFJXG2bfv0N3EEGLlMboFzl1stIfTeDYL2rIkjuOSC97x892J9Iuk4Fs2NpLERdk6ODKZzb5P4Ov4szyX0bNssYf8?purpose=inline"
                alt="Charcoal grey formal blazer"
              />
              <h3 className="font-bold text-sm sm:text-base mt-2">
                CHARCOAL GREY BLAZER
              </h3>
              <div className="flex w-24 my-1">
                <img src="star.svg" alt="" />
                <img src="star.svg" alt="" />
                <img src="star.svg" alt="" />
                <img src="star.svg" alt="" />
                <img src="halfstar.svg" alt="" />
              </div>
              <p className="font-bold">$180</p>
            </div>

            {/* Product 4 */}
            <div
              className={`overflow-hidden transition-all duration-500 ease-in-out ${
                moreNew
                  ? "max-h-125 translate-y-0 opacity-100"
                  : "max-h-0 translate-y-3 opacity-0 lg:max-h-125 lg:translate-y-0 lg:opacity-100"
              }`}
            >
              <img
                className="w-full h-55 sm:h-70 object-cover rounded-2xl"
                src="https://images.openai.com/static-rsc-4/Q9-e9ONyuz5bWKMiQ7W5NBMSrOd2Aj_ZpzMnow-fQ3-xaULZ4fkoqTO6fSoYz7Pi_ixpGA4ekYLmt4a3J_HQlA_2Zfyz-TPlBRslW8s4WRuQuRMYzBbRkq-cBoiBVqR6Poq_cuEHgZiIMyXNDKQuSjcdP7fgTBVa7P0IzyUaKGgiBafzPCQdUGoLOHwvjlyD?purpose=fullsize"
                alt="Cream formal blazer"
              />
              <h3 className="font-bold text-sm sm:text-base mt-2">
                CREAM FORMAL BLAZER
              </h3>
              <div className="flex w-24 my-1">
                <img src="star.svg" alt="" />
                <img src="star.svg" alt="" />
                <img src="star.svg" alt="" />
                <img src="star.svg" alt="" />
                <img src="halfstar.svg" alt="" />
              </div>
              <p className="font-bold">$130</p>
            </div>

            {/* Extra Product 5 */}
            <div
              className={`overflow-hidden transition-all duration-500 ease-in-out ${
                moreNew
                  ? "max-h-125 translate-y-0 opacity-100"
                  : "max-h-0 translate-y-3 opacity-0"
              }`}
            >
              <img
                className="w-full h-55 sm:h-70 object-cover rounded-2xl"
                src="https://images.openai.com/static-rsc-4/QNIdW3UuVawWSLCHa_JcLlQU4jYmG5CklakijzsgRgDL93J4l6D90SI4_rmhZ0B4ux_s1LTSzPMWrNRaN3O1HKnWfNaE_1YanIEriHdx2l6T294nY1IYFzRRXCzL4MtXPYzCEMWt7eHkGERU-YtoK9ffT4SI6c5ABwUpkfVjnjQ?purpose=inline"
                alt="Black formal shirt"
              />
              <h3 className="font-bold text-sm sm:text-base mt-2">
                BLACK FORMAL SHIRT
              </h3>
              <div className="flex w-24 my-1">
                <img src="star.svg" alt="" />
                <img src="star.svg" alt="" />
                <img src="star.svg" alt="" />
                <img src="star.svg" alt="" />
                <img src="star.svg" alt="" />
              </div>
              <p className="font-bold">$212</p>
            </div>

            {/* Extra Product 6 */}
            <div
              className={`overflow-hidden transition-all duration-500 ease-in-out ${
                moreNew
                  ? "max-h-125 translate-y-0 opacity-100"
                  : "max-h-0 translate-y-3 opacity-0"
              }`}
            >
              <img
                className="w-full h-55 sm:h-70 object-cover rounded-2xl"
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSCMpkL--Ygzve5svz-QZAIHZ84q99c26324LAZG3Ao2A&s=10"
                alt="Burgundy formal shirt"
              />
              <h3 className="font-bold text-sm sm:text-base mt-2">
                BURGUNDY FORMAL SHIRT
              </h3>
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
              className="border border-gray-400 w-full max-w-xs sm:w-36 h-11 rounded-full mt-8 text-gray-700 hover:bg-slate-100 cursor-pointer"
            >
              {moreNew ? "Show Less" : "View All"}
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Casual;
