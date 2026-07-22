import React from 'react';

const AboutIitPatna = () => {
  return (
    <section id='about-institute' className="bg-white py-12 px-4 sm:px-6 lg:px-12 font-sans text-gray-800">
      <div className="max-w-7xl mx-auto">
        
        {/* Banner Image Container */}
        <div className="w-full h-30 sm:h-60 md:h-[400px] lg:h-[460px] rounded-3xl sm:rounded-4xl overflow-hidden shadow-xs">
          <img 
            src="https://cdn.masaischool.com/general/MIT_Building_1.webp-1770344158373-1770344158773.webp" 
            alt="IIT Patna Campus" 
            className="w-full h-full object-cover object-center"
          />
        </div>

        {/* Floating Overlapping White Card */}
        <div className="relative z-10 mt-6 md:-mt-32 lg:-mt-36 max-w-[1200px] mx-auto bg-white rounded-3xl p-4 sm:p-8 md:p-12 shadow-xl ">
          
          {/* Card Title */}
          <h2 className="text-xl sm:text-3xl md:text-4xl font-bold text-center text-gray-800  mb-4">
            About Vishlesan i-Hub IIT, Patna
          </h2>

          {/* Subtitle / Description */}
          <p className="text-center text-[15px] md:text-[17px] text-gray-800 max-w-[1100px] mx-auto leading-relaxed mb-8 md:mb-10 font-normal">
            Vishlesan i-Hub at IIT Patna is part of a national mission, advancing AI in speech, video, and text analytics for sectors like health, education, and security.
          </p>

          {/* Two Mini Feature Cards (Grid Desktop 2-Col / Mobile 1-Col Stacked) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            
            {/* Feature 1 */}
            <div className="bg-[#F4F5FE] rounded-2xl p-6 text-center border border-indigo-50/60 flex flex-col justify-center">
              <h3 className="font-bold text-gray-800 text-[16px] sm:text-[18px] mb-2">
                Premier Technical Institute
              </h3>
              <p className="text-[15px] sm:text-[17px] text-gray-700 leading-relaxed font-normal">
                IIT Patna is one of India's top engineering institutes, known for its cutting-edge research and strong academic foundation.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-[#F4F5FE] rounded-2xl p-6 text-center border border-indigo-50/60 flex flex-col justify-center">
              <h3 className="font-bold text-gray-800 text-[16px] sm:text-[18px] mb-2">
                Strong Industry & Research Ecosystem
              </h3>
              <p className="text-[15px] sm:text-[17px] text-gray-700 leading-relaxed font-normal">
                With active collaborations, incubators, and innovation hubs, IIT Patna bridges academia and industry to drive real-world impact
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default AboutIitPatna;