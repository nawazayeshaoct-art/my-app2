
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
                                src="https://images.openai.com/static-rsc-4/jFetVHdcxlt748df9fFIA8iyGS6KiwspQMQrB-Jb5STCQk2o-8eCCDJiuEvF5k5wzjHx1zuu9bft6nY-iy-2u3l4I6EdlbBNyWgupH6VjDGoV7ZTzZ9EuRzeuCZs3MdKYBQwGYxt2GjTOHpBFWG5D0oXDvDqvW8U4OO3quI4kPLvSdaRLUMrYJUFBdjuZXi2?purpose=fullsize"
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
                                src="https://images.openai.com/static-rsc-4/TzSVsdqx82PIvfYmyhrAtZt1PSM-DscVW1oEXMtyuinD8SGjmZRZibX0H7yk3vZDUU65wcXo2in1SZcFsV6kLTqiLU1w4M6rZEam48N13V3ZnX6RKHhTy8bLjJYHs9RjXhYSYyfvFanLOK_zyCdw_U6xsqOl5gRat1yAV1gcp_c?purpose=inline"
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
                            className={`overflow-hidden transition-all duration-500 ease-in-out ${moreNew
                                    ? "max-h-125 translate-y-0 opacity-100"
                                    : "max-h-0 translate-y-3 opacity-0 lg:max-h-125 lg:translate-y-0 lg:opacity-100"
                                }`}
                        >
                            <img
                                className="w-full h-55 sm:h-70 object-cover rounded-2xl"
                                src="https://images.openai.com/static-rsc-4/LKRiDhCflnOsx9M18kKNZFuVEEP1dxRVq42i1WRMFW3G7JUG_UL8XjmsSL6xihKdoQLiXK4KycAu5_vJ_SqIwMrN0uQ3qiNB5LHQf79ijkCUDSf0XURXBddsIvI57XnI_oPtI2B--5WRnb0259kTrtIXGrwtAu92U6-UniDEMLTZh5ZtyEmE2dTxOoKu4GI8?purpose=fullsize"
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
                            className={`overflow-hidden transition-all duration-500 ease-in-out ${moreNew
                                    ? "max-h-125 translate-y-0 opacity-100"
                                    : "max-h-0 translate-y-3 opacity-0 lg:max-h-125 lg:translate-y-0 lg:opacity-100"
                                }`}
                        >
                            <img
                                className="w-full h-55 sm:h-70 object-cover rounded-2xl"
                                src="https://images.openai.com/static-rsc-4/BrkL7FUp5uytj4sRA9kcye9ZgdpZZ9Ex9Fb73QDUPRBbxaPD9-AyAGh-uJkhtc4qkntzIg1oNiIcZ0pDHmWxoXzEZTvO3mskSkq8BkB1Qajoqwk9GsGeneeDRa4AFF81Y8FE1VlwtFMw1fh1ufVVB1aEnmFI0PrHsrsHxsdtXiDwpcrGE3cgX7R5frXvGlLs?purpose=fullsize"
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
                            className={`overflow-hidden transition-all duration-500 ease-in-out ${moreNew
                                    ? "max-h-125 translate-y-0 opacity-100"
                                    : "max-h-0 translate-y-3 opacity-0"
                                }`}
                        >
                            <img
                                className="w-full h-55 sm:h-70 object-cover rounded-2xl"
                                src="https://images.openai.com/static-rsc-4/8zDVSoNzJp5J4DXdMFi0cTzi_1-naet0zx7fxhtREp_Bue0J3eZGDf1VQeKlO1Q4PYXXBmNFksdWryL9d5FZoMqdaQRSYVHo0tYh8Hb23kej4si41oy5mtaDFsuraxQSn1RQZ9g_OxwaLi4jMOhu99L-THsgsFM5E2tzxglKFJT6iOI6KOS38vsalQ3FPXpz?purpose=fullsize"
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
                            className={`overflow-hidden transition-all duration-500 ease-in-out ${moreNew
                                    ? "max-h-125 translate-y-0 opacity-100"
                                    : "max-h-0 translate-y-3 opacity-0"
                                }`}
                        >
                            <img
                                className="w-full h-55 sm:h-70 object-cover rounded-2xl"
                                src="https://images.openai.com/static-rsc-4/ejYBwlYVw7J94gC5tjS8TKIgHyW715iO8eFqreMEZErXeF5Xx7xLxC8fEkFTgzyH_zrN50jEqQfoMv_owAQEsWBe96aua7Uqx6GPIW_ljz6-L76yX5mSxcC1Dg0MgfgmQS_t2jV6Oqwa6eQXLugV0z76XAAivFVOQP9QZPWIwjOEZGqQUdb3b2Wx735cPi4M?purpose=fullsize"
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
