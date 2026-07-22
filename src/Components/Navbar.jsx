import React, { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const StickyNavbar = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [activeSection, setActiveSection] = useState('why-choose-us');

  const scrollNavRef = useRef(null);
  const activeTabRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const navItems = [
    { label: "Why Choose This Course?", id: "why-choose-us" },
    { label: "What Will You Learn?", id: "what-will-you-learn" },
    { label: "Meet Our Instructor Team", id: "instructor-team" },
    { label: "Admission Process", id: "admission-process" },
    { label: "Fee Structure", id: "fee-structure" },
    { label: "Who Is This Course For?", id: "who-is-this-for" },
    { label: "Compare Programme", id: "compare-programme" },
    { label: "About Programme", id: "about-programme" },
    { label: "About Institute", id: "about-institute" },
    { label: "How Will Masai Help You?", id: "how-masai-helps" },
    { label: "FAQs", id: "faqs" },
    { label: "Contact Us", id: "contact-us" },
  ];

  // 1. Check Scroll Threshold & Detect Active Section
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }

      const scrollPosition = window.scrollY + 200;

      for (let item of navItems) {
        const element = document.getElementById(item.id);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(item.id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // 2. Auto-scroll active tab into navbar center
  useEffect(() => {
    if (activeTabRef.current && scrollNavRef.current) {
      activeTabRef.current.scrollIntoView({
        behavior: 'smooth',
        block: 'nearest',
        inline: 'center',
      });
    }
  }, [activeSection]);

  // 3. Smooth scroll to target page section
  const scrollToSection = (id) => {
    setActiveSection(id);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  // 4. Navbar Horizontal Scroll Position Check
  const checkNavScroll = () => {
    const el = scrollNavRef.current;
    if (el) {
      setCanScrollLeft(el.scrollLeft > 5);
      setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 5);
    }
  };

  useEffect(() => {
    checkNavScroll();
    window.addEventListener('resize', checkNavScroll);
    return () => window.removeEventListener('resize', checkNavScroll);
  }, [isVisible, activeSection]);

  const handleNavScroll = (direction) => {
    const el = scrollNavRef.current;
    if (el) {
      const amount = 200;
      el.scrollBy({
        left: direction === 'left' ? -amount : amount,
        behavior: 'smooth',
      });
    }
  };

  if (!isVisible) return null;

  return (
    <div className="fixed top-0   left-0 right-0 z-50 bg-white/95 backdrop-blur-md shadow-lg border-b border-gray-100 transition-all duration-300 font-sans">
      
      {/* Container with Dynamic Padding based on active Arrows */}
      <div 
        className={`max-w-7xl mx-auto relative flex items-center h-14 sm:h-20 transition-all duration-300 ${
          canScrollLeft && canScrollRight
            ? 'px-10'
            : canScrollLeft
            ? 'pl-10 pr-0'
            : canScrollRight
            ? 'pl-0 pr-10'
            : 'px-0'
        }`}
      >
        
        {/* Left Scroll Arrow */}
        {canScrollLeft && (
          <button
            onClick={() => handleNavScroll('left')}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-20 text-gray-700 p-1 hover:scale-110 transition-transform cursor-pointer"
            aria-label="Scroll left"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
        )}

        {/* Right Scroll Arrow */}
        {canScrollRight && (
          <button
            onClick={() => handleNavScroll('right')}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-20 text-gray-700 p-1 hover:scale-110 transition-transform cursor-pointer"
            aria-label="Scroll right"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        )}

        {/* Scrollable Navigation Items Track */}
        <div
          ref={scrollNavRef}
          onScroll={checkNavScroll}
          className="flex items-center gap-1 sm:gap-2 overflow-x-auto scrollbar-none h-full w-full scroll-smooth"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {navItems.map((item) => {
            const isActive = activeSection === item.id;

            return (
              <button
                key={item.id}
                ref={isActive ? activeTabRef : null}
                onClick={() => scrollToSection(item.id)}
                style={
                  isActive
                    ? {
                        background: 'linear-gradient(rgba(221, 223, 255, 0) 24.07%, rgb(221, 223, 255) 100%)',
                      }
                    : {}
                }
                className={`shrink-0 h-full px-4 text-xs sm:text-[17px] font-semibold transition-all duration-200 cursor-pointer flex items-center justify-center relative select-none ${
                  isActive
                    ? 'text-[#4C43D3] border-b-4 border-[#4C43D3]'
                    : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

      </div>

      <style>{`
        .scrollbar-none::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </div>
  );
};

export default StickyNavbar;