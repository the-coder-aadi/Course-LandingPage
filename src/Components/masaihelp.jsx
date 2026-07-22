import React from 'react';

const MasaiHelpSection = () => {
  const steps = [
    {
      number: 1,
      title: "Placement Opportunities",
      description: "Get access to interview opportunities and personalized career support. Eligibility: 7+ CGPA and 65% attendance in the program."
    },
    {
      number: 2,
      title: "Real-Time Learning Ecosystem",
      description: "Experience a constantly evolving curriculum with live classes and instant academic assistance, designed to keep pace with industry advancements."
    },
    {
      number: 3,
      title: "Industry Integration and Projects",
      description: "Participate in hands-on industry projects guided by expert mentors from IIT and top companies, ensuring practical and relevant skills development."
    }
  ];

  return (
    <section id='how-masai-helps' className="bg-white py-6 sm:py-12 px-4 sm:px-6 lg:px-12 font-sans text-gray-800">
      
      {/* Outer Soft Pink Box Container */}
      <div style={{background:"linear-gradient(180deg, #FED7DF 0%, #FFF 100%)"}} className="max-w-[1200px] mx-auto  rounded-3xl p-6 sm:p-10 lg:p-12 ">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* ================= 1. LEFT IMAGE CARD (Mobile: Top, Desktop: Left) ================= */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-md lg:max-w-none aspect-square rounded-3xl overflow-hidden  flex items-end justify-center ">
              
              {/* Background Accent Text Watermark */}
              <span className="absolute top-1/2 -right-12 -translate-y-1/2 text-white/15 text-8xl font-black rotate-90 select-none tracking-widest pointer-events-none">
                masai
              </span>

              {/* Main Instructor / Mentor Image */}
              <img 
                src="https://cdn.masaischool.com/masai-website/Howwill_Masai_Helpyou_image_ezgif_com_png_to_webp_converter_c816fe505d.webp" 
                alt="Masai Mentor" 
                className="w-full h-full object-cover object-top relative z-10"
              />
            </div>
          </div>

          {/* ================= 2. RIGHT STEPS CONTENT (Mobile: Bottom, Desktop: Right) ================= */}
          <div className="lg:col-span-7 space-y-8">
            
            {/* Heading */}
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-800  text-left">
              How will Masai Help you?
            </h2>

            {/* Vertical Steps List */}
            <div className="space-y-6 sm:space-y-8">
              {steps.map((step) => (
                <div key={step.number} className="flex items-start gap-4 sm:gap-6">
                  
                  {/* Circle Number Badge */}
                  <div style={{background:"linear-gradient(180deg, #FFF 0%, rgba(255, 255, 255, 0.00) 100%)"}} className="w-10 h-10 sm:w-12 sm:h-12 rounded-full  text-[#ED1C24] font-black text-xl sm:text-2xl flex items-center justify-center shrink-0 mt-0.5 shadow-xs">
                    {step.number}
                  </div>

                  {/* Text Details */}
                  <div className="flex-1">
                    <h3 className="font-bold text-gray-800 text-lg sm:text-xl mb-1.5 leading-snug">
                      {step.title}
                    </h3>
                    <p className="text-sm sm:text-[17px] text-gray-800 leading-relaxed font-normal">
                      {step.description}
                    </p>
                  </div>

                </div>
              ))}
            </div>

          </div>

        </div>

      </div>

    </section>
  );
};

export default MasaiHelpSection;