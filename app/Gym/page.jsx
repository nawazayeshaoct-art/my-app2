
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
                src="https://images.openai.com/static-rsc-4/jOebeTEdLQmfHR0cHtdkiSpa937NJlaRmGnhlu5RujRePtNyucABBnVuCUzpZccrbfvu6aUU5XLtqsrCHvctHOAS1S4DkjwLJoTEfJ3FmskRpE1xpZYd0V5O9UgWwEbloXuu8OhxAehj6zuUJ4gmWiA7Xr3qcTM-0ITtovSZSZVE1HrUv6Dz7EpyrGnJIe2v?purpose=fullsize"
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
                src="https://images.openai.com/static-rsc-4/d0zgOIEiGgP6IxmKckJRKLe8zU9EOET4ok7eVeTlvGnxr2zygv_aBfqSw9zO_IKry-Uj_nB72ir6IoZJY_Ag5sUIOQd8oThl9L1_jtVq3Hdhpg1nRlkoRGTXEeD2Zx6F2OQyYwWG9oK6KjKsaVu3SCv1DD_jin_tHwGlvqgX8NOAnDVRBisrtOaTBpAASe5V?purpose=fullsize"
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
                src="https://images.openai.com/static-rsc-4/KGrQvN0wNjjxmAo8j7abuuiBjMr2xKakPkyrofxgd4BO6ZPE5DkLBYJg9Qs7u7W9fs65eBkv1qlsxLG7IS1YldyZLWS2fnKTQtvpb-AeBdRAWP2_3qt_mVWTT0pmKUDG_zU4cIyAxg1mI4Hv_WxeUO6yDys29PMKkJebPbXJPms?purpose=inline"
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
                src="https://images.openai.com/static-rsc-4/9fQ_KFaoRsuWAs6bfiysRlzcvzEH21h3a5Ohuc-iqQ79ooxLRtmXwYZ_L9bGoHEiKSxg77O7PLUh91qxctrhPDr54--HiUMxazaz6hhxeQ8pZBgWmEYm041nkaXSY2JKVjM8YqZxRHJ-S6bAdjBT7yGRctBI7HOV8dA3vN3Gx-luqtxxFxsOgdIJ8HnDcZbR?purpose=fullsize"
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
                src="https://images.openai.com/static-rsc-4/0QIrnJprJIwDJsQdvIJLL57Qs5f_WzqOvB-E_WNrxcXQ78p4OY6cVyF4pYMb2DikP2octne5-gP_dj75o8UuKhIgflgGfDIH2rWk849w8rUOQmsxrNuY0FtFrT0pOWJYUKT0x_MJ1DP08cQmCdcCcJPPefWA6uJsID8mVLngSw0?purpose=inline"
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
                src="https://images.openai.com/static-rsc-4/oYIcoR2SimS2K53aEgmgY93bH1kFU_qz_Mx0DWE7FiBakBRkduM5O7bi7nfUYKukp0vSDQtJCiq4lhSRRSNc377wPrCF7fwMd-MNzNMlU1YZI7RXdBga3PDeMmzf_ePwaA-CAIl6ag-vHCXdVo1jkDum6wph4AzJqFj1J-wY1vBdEtGK8djiXQFesgLU_yv6?purpose=fullsize"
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
