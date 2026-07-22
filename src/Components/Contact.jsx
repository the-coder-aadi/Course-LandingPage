import React from 'react';

// Exact WhatsApp SVG Icon matching the screenshot
const WhatsAppFilledIcon = ({ className = "w-8 h-8" }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M12.031 0C5.396 0 .02 5.376.02 12.012c0 2.118.553 4.187 1.602 6.007L0 24l6.126-1.607a11.96 11.96 0 005.905 1.547h.005c6.632 0 12.01-5.376 12.01-12.016A11.94 11.94 0 0012.031 0zM12.035 21.93h-.004a9.92 9.92 0 01-5.063-1.385l-.363-.215-3.765.987 1.005-3.67-.236-.375a9.95 9.95 0 01-1.528-5.26c0-5.485 4.464-9.949 9.954-9.949 2.656 0 5.153 1.035 7.03 2.913a9.88 9.88 0 012.91 7.033c-.002 5.487-4.467 9.95-9.94 9.95z"/>
  </svg>
);

// Exact Solid Envelop Email Icon matching screenshot
const MailFilledIcon = ({ className = "w-8 h-8" }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M1.5 4.5h21A1.5 1.5 0 0124 6v12a1.5 1.5 0 01-1.5 1.5h-21A1.5 1.5 0 010 18V6a1.5 1.5 0 011.5-1.5zm19.336 2.25L12 12.28 3.164 6.75h17.672zM22.5 18V8.297l-9.945 6.216a1.125 1.125 0 01-1.11 0L1.5 8.297V18h21z"/>
  </svg>
);

const ContactUs = () => {
  return (
    <footer id='contact-us' className="bg-white font-sans text-gray-800">
      
      {/* ==================== 1. CONTACT CARDS SECTION ==================== */}
      <div className="py-10 sm:py-14 px-4 sm:px-6 lg:px-8 max-w-8xl mx-auto">
        
        {/* Section Heading */}
        <h2 className="text-3xl sm:text-4xl font-bold text-center text-gray-800  mb-10 sm:mb-12">
          Contact Us
        </h2>

        {/* Expanded 2 Contact Cards Grid (max-w-6xl for wider look) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 max-w-7xl mx-auto">
          
          {/* WhatsApp Card */}
          <div className="bg-white border border-gray-100/90 rounded-3xl p-8 sm:p-10 shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col items-center text-center">
            <div className="text-[#3B42A4] mb-3">
              <WhatsAppFilledIcon className="w-9 h-9" />
            </div>

            <h3 className="font-extrabold text-gray-800 text-lg sm:text-xl mb-2">
              WhatsApp us
            </h3>

            <p className="text-sm sm:text-lg text-gray-800 leading-relaxed font-normal">
              For any queries, you can Whatsapp us at{' '}
              <a 
                href="https://wa.me/918792974750" 
                target="_blank" 
                rel="noreferrer"
                className="font-bold text-gray-600 underline hover:text-[#3B42A4] transition-colors"
              >
                +918792974750
              </a>
            </p>
          </div>

          {/* Email Card */}
          <div className="bg-white border border-gray-100/90 rounded-3xl p-8 sm:p-10 shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col items-center text-center">
            <div className="text-[#3B42A4] mb-3">
              <MailFilledIcon className="w-9 h-9" />
            </div>

            <h3 className="font-extrabold text-gray-800 text-lg sm:text-xl mb-2">
              Email us
            </h3>

            <p className="text-sm sm:text-lg text-gray-800 leading-relaxed font-normal">
              For any queries, you can contact us at{' '}
              <a 
                href="mailto:iitp.programs@masaischool.com" 
                className="font-bold text-gray-600 underline hover:text-[#3B42A4] transition-colors"
              >
                iitp.programs@masaischool.com
              </a>
            </p>
          </div>

        </div>

      </div>


      {/* ==================== 2. FOOTER BAR SECTION ==================== */}
      <div className="bg-[#EEEEEE] py-10 sm:py-16 px-4 sm:px-6 lg:px-12 text-gray-600 text-xs sm:text-[13px] leading-relaxed">
        <div className="max-w-7xl mx-auto flex text-center flex-col md:flex-row sm:items-start md:items-center justify-between gap-6">
          
          {/* Left Side Details */}
          <div className="space-y-1">
            <p className="text-[#848081] font-inter md:text-[14px] text-[12px] font-[500] leading-[22px]">
              Copyright © Nolan Edutech Private Limited. All rights reserved
            </p>
            <p className="text-[#848081] mt-6 font-inter md:text-[14px] text-[13px] font-[500] leading-[22px]">
              Address :- Incubex HSR21, 5th Main Rd, Sector 6, HSR Layout, Bengaluru, Karnataka 560102.
            </p>
          </div>

          {/* Right Side Policy Links */}
          <div className="sm:text-left text-center md:text-right space-y-1 text-[#848081] font-normal shrink-0">
            <div>
              <a href="#privacy" className="underline hover:text-gray-700 text-[14px] sm:text-[16px] transition-colors">
                Privacy Policy
              </a>
              <span className="mx-1">&</span>
              <a href="#terms" className="underline hover:text-gray-700 text-[14px] sm:text-[16px] transition-colors">
                Terms and Conditions
              </a>
            </div>
            <div>
              <a href="#policies" className="underline hover:text-gray-700 text-[14px] sm:text-[16px] transition-colors">
                Student And Academic Policies
              </a>
            </div>
          </div>

        </div>
      </div>

    </footer>
  );
};

export default ContactUs;