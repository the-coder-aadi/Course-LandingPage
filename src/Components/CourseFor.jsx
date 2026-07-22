import React, { useState, useRef, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const WhoIsThisCourseFor = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);
  
  const scrollContainerRef = useRef(null);

  // Tabs Data based on screenshots
  const courseData = [
    {
      id: 0,
      title: "For Tech Professionals",
      image: "https://cdn.masaischool.com/masai-website/For_Non_Tech_Professionals_ezgif_com_png_to_webp_converter_b7e551b4dd.webp",
      points: [
        "Take your technical expertise to the next level by mastering AI and ML for impactful product development.",
        "Build AI-driven products like recommendation systems or predictive models to solve business challenges.",
        "Optimize product performance using Generative AI and Deep Learning techniques."
      ],
      impact: "Evolve into a leader in the AI-first era and spearhead cutting-edge innovations in product development."
    },
    {
      id: 1,
      title: "For Non-Tech Professionals",
      image: "https://cdn.masaischool.com/masai-website/Entrepreneurs_ezgif_com_png_to_webp_converter_2ea86c8f12.webp",
      points: [
        "Use AI tools for Data Analysis, customer insights, and business forecasting.",
        "Implement NLP and AI automation in marketing campaigns and customer service."
      ],
      impact: "Transform into a data-driven decision maker, empowering your business with AI-backed strategies."
    },
    {
      id: 2,
      title: "For Business Owners / Entrepreneurs",
      image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=800&auto=format&fit=crop",
      points: [
        "Harness the power of AI and ML to scale your business and gain a competitive edge.",
        "Use AI-powered automation to optimize operations and streamline workflows.",
        "Leverage data-driven insights and AI models for business growth and market strategy."
      ],
      impact: "Unlock new growth opportunities and scale your business faster using advanced AI technologies."
    },
    {
      id: 3,
      title: "For Students & Career Starters",
      image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=800&auto=format&fit=crop",
      points: [
        "Kickstart your career with industry-relevant AI and ML skills, and become job-ready.",
        "Build a portfolio of real-world AI projects like chatbots, predictive models, or AI apps",
        "Gain hands-on experience with deep learning, computer vision, and NLP to solve complex problems."
      ],
      impact: "Launch your career in one of the most sought-after fields, with a skillset that guarantees future growth."
    }
  ];

  // Function to check scroll position for showing/hiding arrows
  const checkScrollPosition = () => {
    const el = scrollContainerRef.current;
    if (el) {
      const isScrollable = el.scrollWidth > el.clientWidth;
      setCanScrollLeft(el.scrollLeft > 5);
      setCanScrollRight(isScrollable && el.scrollLeft < el.scrollWidth - el.clientWidth - 5);
    }
  };

  useEffect(() => {
    checkScrollPosition();
    window.addEventListener('resize', checkScrollPosition);
    return () => window.removeEventListener('resize', checkScrollPosition);
  }, []);

  const handleScroll = (direction) => {
    const el = scrollContainerRef.current;
    if (el) {
      const scrollAmount = 200;
      el.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  const currentContent = courseData[activeTab];

  return (
    <section id='who-is-this-for' className="bg-white py-12 px-4 sm:px-6 lg:px-12 font-sans text-gray-800">
    <div className="max-w-7xl mx-auto">
    
    {/* Header Section */}
    <div className="text-center max-w-5xl mx-auto mb-10">
      <h2 className="text-[26px] sm:text-4xl font-bold text-gray-800 mb-3">
        Who Is This Course For?
      </h2>
      <p className="text-gray-700 text-[16px] sm:text-[20px] font-normal">
        Perfect for aspiring entrepreneurs, innovators, and future startup leaders – no prior experience required!
      </p>
    </div>

    {/* Dynamic Scrollable Tabs Area with Dynamic Padding */}
    <div 
      className={`relative max-w-7xl mx-auto mb-10 group transition-all duration-300 ${
        canScrollLeft && canScrollRight
          ? 'px-10'
          : canScrollLeft
          ? 'pl-10 pr-0'
          : canScrollRight
          ? 'pl-0 pr-10'
          : 'px-0'
      }`}
    >
      
      {/* Left Arrow Button */}
      {canScrollLeft && (
        <button
          onClick={() => handleScroll('left')}
          className="absolute left-0 top-1/2 -translate-y-1/2 z-20 text-gray-700  transition-all cursor-pointer hover:scale-110"
          aria-label="Scroll left"
        >
          <ChevronLeft className="w-7 h-7" />
        </button>
      )}

      {/* Right Arrow Button */}
      {canScrollRight && (
        <button
          onClick={() => handleScroll('right')}
          className="absolute right-0 top-1/2 -translate-y-1/2 z-20 text-gray-700  transition-all cursor-pointer hover:scale-110"
          aria-label="Scroll right"
        >
          <ChevronRight className="w-7 h-7" />
        </button>
      )}

      {/* Scrollable Container */}
      <div
        ref={scrollContainerRef}
        onScroll={checkScrollPosition}
        className="flex items-center gap-3 sm:gap-4 overflow-x-auto scrollbar-none py-2 px-1 justify-start lg:justify-center scroll-smooth"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {courseData.map((tab, idx) => {
          const isActive = activeTab === idx;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(idx)}
              className={`shrink-0 px-6 py-3 rounded-full text-sm sm:text-[17px] font-medium transition-all duration-200 cursor-pointer select-none ${
                isActive
                  ? 'bg-[#4C43D3] text-white shadow-xs font-semibold'
                  : 'bg-white text-gray-700 border border-gray-200 hover:border-gray-300 hover:bg-gray-50/50'
              }`}
            >
              {tab.title}
            </button>
          );
        })}
      </div>
    </div>

        {/* Content Section (Desktop Side-by-Side / Mobile Stacked) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch max-w-7xl mx-auto">
          
          {/* Left Image Column */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="w-full h-72 sm:h-96 lg:h-full rounded-3xl overflow-hidden  ">
              <img
                src={currentContent.image}
                alt={currentContent.title}
                className="w-full h-full object-cover object-center transition-all duration-300"
              />
            </div>
          </div>

          {/* Right Text Content Card */}
          <div className="lg:col-span-7 bg-white border border-gray-200 rounded-4xl p-6 sm:p-8 shadow-xl flex flex-col justify-between">
            
            {/* Bullet Points */}
            <ul className="space-y-4 mb-6">
              {currentContent.points.map((pt, pIdx) => (
                <li key={pIdx} className="flex items-start gap-3 text-sm sm:text-[16.5px] text-gray-800 leading-relaxed">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#4C43D3] mt-2 shrink-0" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>

            {/* Impact Highlights Box */}
            <div className="bg-[#F3F4FE] rounded-2xl p-5 " style={{background: "linear-gradient(90deg, #E3DFFF 0%, #FDFDFB 100%)"}}>
              <h4 className="font-bold text-gray-700 text-[18px] mb-1.5">
                Impact
              </h4>
              <p className="text-sm sm:text-[17px] text-gray-900 leading-relaxed font-normal">
                {currentContent.impact}
              </p>
            </div>

          </div>

        </div>

      </div>

      {/* Hide Scrollbar Styles */}
      <style>{`
        .scrollbar-none::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </section>
  );
};

export default WhoIsThisCourseFor;