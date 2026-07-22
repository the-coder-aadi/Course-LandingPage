import React, { useState, useEffect } from 'react';

const MobileStickyCTA = () => {
  const [isFormVisible, setIsFormVisible] = useState(false);

  useEffect(() => {
    // IntersectionObserver to detect when the Form Section enters viewport
    const formElement = document.getElementById('registration-form');

    if (!formElement) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        // Agar form screen me visible hai toh CTA bar hide kar do
        setIsFormVisible(entry.isIntersecting);
      },
      {
        root: null,
        threshold: 0.1, // Form ka 10% hissa bhi screen par aate hi detect ho jayega
      }
    );

    observer.observe(formElement);

    return () => {
      if (formElement) observer.unobserve(formElement);
    };
  }, []);

  // Click Handler: Smooth scroll to form
  const scrollToForm = () => {
    const formElement = document.getElementById('registration-form');
    if (formElement) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = formElement.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  // Jab Form screen me aa jaye toh bar render nahi hoga / hide ho jayega
  if (isFormVisible) return null;

  return (
    <div className="md:hidden rounded-t-2xl fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md px-4 pt-3 pb-4 border-t border-gray-100 shadow-[0_-4px_20px_rgba(0,0,0,0.08)] transition-all duration-300">
      <div className="max-w-md mx-auto flex flex-col items-center gap-2">
        
        {/* Yellow Pill Badge */}
        <div className="bg-[#fff1b7] text-[#151514] text-[12.5px] sm:text-[14px] font-semibold px-4 py-1 rounded-full shadow-2xs border border-amber-200/60 select-none">
          Batch 4 – Admissions Open
        </div>

        {/* REGISTER NOW Button */}
        <button
          onClick={scrollToForm}
          className="w-full bg-[#4C43D3] hover:bg-[#3B34B3] active:scale-[0.98] text-white py-3 font-bold text-sm sm:text-base sm:py-3.5 rounded-xl shadow-md transition-all duration-200 tracking-wider uppercase cursor-pointer"
        >
          REGISTER NOW
        </button>

      </div>
    </div>
  );
};

export default MobileStickyCTA;