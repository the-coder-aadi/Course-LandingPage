import React from 'react';

const FeeStructure = () => {
  return (
    <section id='fee-structure' className="bg-white py-10 sm:py-12 px-4 sm:px-6 lg:px-12 font-sans text-gray-800">
      <div className="max-w-6xl mx-auto space-y-12">
        
        {/* Section Heading */}
        <h2 className="text-3xl mb-8 sm:text-4xl font-bold text-center text-gray-800 ">
          Fee structure
        </h2>

        {/* ================= 1. APPLICATION FEE CARD ================= */}
        <div className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-7 shadow-xs flex items-center justify-between gap-4">
          <div>
            <h3 className="font-bold text-gray-800 text-lg sm:text-xl mb-1">
              Application Fee
            </h3>
            <p className="text-[14px] sm:text-[15px] text-gray-500 font-medium">
              Non-refundable.
            </p>
          </div>
          <div className="font-bold text-lg sm:text-xl text-gray-800 shrink-0">
            ₹100
          </div>
        </div>

        {/* ================= 2. DETAILED BREAKDOWN CARD ================= */}
        <div className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-8 shadow-xs space-y-6">
          
          {/* Registration Fee Row */}
          <div className="flex items-center justify-between text-sm sm:text-base">
            <span className="font-bold text-lg sm:text-xl text-gray-800">Registration Fee</span>
            <span className="font-bold text-lg sm:text-xl text-gray-800">₹4,000</span>
          </div>

          {/* Program Fee Row */}
          <div className="flex items-center justify-between text-sm sm:text-base pb-6 border-b border-gray-200">
            <span className="font-bold text-lg sm:text-xl text-gray-800">Program Fee</span>
            <span className="font-bold text-lg sm:text-xl text-gray-800">₹53,085</span>
          </div>

          {/* Total Fee Row */}
          <div className="flex items-start justify-between pt-2">
            <span className="font-bold text-gray-800 text-lg sm:text-xl">Total Fee</span>
            <div className="text-right">
              <span className="font-bold text-md text-gray-800 text-2xl sm:text-4xl block">₹57,085</span>
              <span className="text-[12px] sm:text-[14px] text-gray-400 font-semibold uppercase tracking-wider">+Gst</span>
            </div>
          </div>

        </div>

        {/* ================= 3. PAYMENT OPTIONS SECTION ================= */}
        <div className="pt-4 sm:pt-6">
          <h3 className="text-2xl sm:text-3xl font-bold text-center text-gray-800 tracking-tight mb-8">
            Pay your Program Fee, your way
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
            
            {/* OPTION A: Upfront Payment (Highlighted Best Value) */}
            <div className="relative bg-white border-2 border-[#4C43D3] rounded-2xl p-6 sm:p-7 shadow-sm flex flex-col justify-between">
              
              {/* BEST VALUE BADGE */}
              <div className="absolute -top-3.5 left-6 bg-[#4C43D3] text-white text-[10px] font-black uppercase tracking-wider px-3 py-1 rounded-full shadow-xs">
                BEST VALUE
              </div>

              <div className="mt-2 mb-6">
                <h4 className="font-bold text-md sm:text-xl text-gray-800 text-base sm:text-lg mb-1">
                  Upfront Payment
                </h4>
                <p className="text-[15px] sm:text-[17px] text-gray-500">
                  Pay once, save more.
                </p>
              </div>

              <div className="font-bold text-gray-900 text-3xl sm:text-4xl">
                ₹63,360
              </div>
            </div>

            {/* OPTION B: EMI via NBFC Partners */}
            <div className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-7 shadow-xs flex flex-col justify-between">
              <div className="mb-6">
                <h4 className="font-bold text-md sm:text-xl text-gray-800 text-base sm:text-lg mb-1">
                  EMI via NBFC Partners
                </h4>
                <p className="text-[15px] sm:text-[17px] text-gray-500">
                  Spread the cost over 9 months.
                </p>
              </div>

              <div className="flex items-baseline gap-1">
                <span className="font-bold text-gray-900 text-3xl sm:text-4xl">₹8,096</span>
                <span className="text-xs sm:text-[15px] text-gray-500 font-medium">/month × 9</span>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};

export default FeeStructure;