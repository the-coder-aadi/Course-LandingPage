import React, { useState } from 'react';
import { ChevronDown, Plus, Minus, Check } from 'lucide-react';

const WhyChooseSection = () => {
  // Mobile accordion state (null = none open, index = opened item)
  const [openIndex, setOpenIndex] = useState(null);

  const featuresData = [
    {
      title: "Prestigious Certification*:",
      description: "Receive a Certificate of Completion with Vishlesan i-Hub, IIT Patna, significantly enhancing your profile's value."
    },
    {
      title: "Real-World Capstone Project:",
      description: "Work on capstone projects designed to solve practical business challenges."
    },
    {
      title: "Expert Faculty & Industry Insights:",
      description: "Learn from IIT faculty & industry experts bringing real-world insights to your learning journey."
    },
    {
      title: "Placement Opportunities:",
      description: "Receive resume reviews, career coaching, and placement support to land your dream role. (Eligibility: 7+ CGPA and 65% attendance)"
    }
  ];

  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };
//style="background:linear-gradient(180deg, #fff 0%, #DDDFFF 100%);"
  return (
    <section style={{
    background:
      "linear-gradient(180deg, #fff 0%, #DDDFFF 100%)",
  }} className=" py-13 sm:py-20 px-4 sm:px-6 lg:px-12 font-sans text-gray-800" id="why-choose-us">
      <div className="max-w-8xl mx-auto">
        
        {/* Top Split Layout (Desktop Side-by-Side, Mobile Stacked) */}
        <div className="flex flex-col lg:flex-row items-center lg:px-20 justify-between gap-8 mb-8">
          
          {/* 1. Heading Text Section (Mobile Top Order / Desktop Right Order) */}
          <div className="w-full pl-6 lg:w-1/1 lg:order-2 text-center lg:text-left">
            <h2 className="text-2xl lg:text-4xl font-bold text-[#111827] mb-2">
              Why Choose This Course?
            </h2>
            <p className="text-[#4246BD] text-center lg:text-left text-[16px] md:text-[20px] font-[600] mt-[16px]">
              Learn Like an IITian, Excel Like a Global Leader
            </p>
          </div>

          {/* 2. Certificate Image Section (Mobile Middle Order / Desktop Left Order) */}
{/* Certificate Image Section - ONLY THE IMG TAG */}
          <div className="w-full lg:w-1/2 lg:order-1 flex justify-center">
 
            <img 
              src="https://cdn.masaischool.com/masai-website/Frame17074871921_ezgif_com_png_to_webp_converter_8ebe1591c3.webp" 
              alt="Certificate Dummy Placeholder" 
              className="w-full h-auto object-cover" // Image styling for aspect ratio
            />
          </div>
      

        </div>

        {/* 3. DESKTOP ONLY: Cards Grid View */}
        <div className="hidden lg:grid grid-cols-2 gap-5 mb-6">
          {featuresData.map((item, index) => (
            <div 
              key={index} 
              className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100/80 flex flex-col justify-start"
            >
              <div className="flex items-start gap-2.5 mb-8">
                <div className="bg-[#9081ef] text-white rounded-full p-1 mt-0.5 shrink-0">
                  <Check className="w-3.5 h-3.5 stroke-[3]" />
                </div>
                <h3 className="font-bold text-gray-700 text-m sm:text-[18px] leading-snug">
                  {item.title}
                </h3>
              </div>
              <p className="text-xs sm:text-[16px] text-gray-600 font-medium leading-relaxed pl-7">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        {/* 4. MOBILE ONLY: Accordion FAQ View */}
{/* 4. MOBILE ONLY: Accordion FAQ View */}
<div className="lg:hidden space-y-3 mb-6">
  {featuresData.map((item, index) => {
    const isOpen = openIndex === index;
    return (
      <div 
        key={index} 
        className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden transition-all duration-200"
      >
        <button
          onClick={() => toggleAccordion(index)}
          className="w-full p-4 text-left flex items-center justify-between gap-3 focus:outline-none cursor-pointer"
        >
          {/* Icon removed on mobile as per requirement */}
          <span className="font-semibold text-gray-900 text-sm leading-snug">
            {item.title.replace(':', '')}
          </span>
          <div className="text-gray-500 shrink-0">
            {isOpen ? <Minus className="w-4 h-4 text-indigo-600" /> : <Plus className="w-4 h-4" />}
          </div>
        </button>

        {/* --- CHANGES HERE FOR SMOOTH TRANSITION --- */}
        <div 
          className={`grid transition-[grid-template-rows] duration-300 ease-in-out ${
            isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
          }`}
        >
          <div className="overflow-hidden">
            <div className="px-4 pb-4 text-xs text-gray-600 leading-relaxed border-t border-gray-50 pt-3">
              {item.description}
            </div>
          </div>
        </div>
        {/* ------------------------------------------ */}
      </div>
    );
  })}
</div>

        {/* Footer Note */}
        <div className="text-center">
          <p className="text-[12px] sm:text-[17px] text-[#2c2c2c] italic font-medium opacity-90">
            *Certificate Eligibility: Minimum 65% overall attendance and 30% marks in cumulative evaluations score
          </p>
        </div>

      </div>
    </section>
  );
};

export default WhyChooseSection;