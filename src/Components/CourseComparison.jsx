import React from 'react';
import { ThumbsUp, ThumbsDown } from 'lucide-react';

const CourseComparison = () => {
  const comparisonData = [
    {
      feature: "Certification",
      thisProgramme: "Earn a prestigious certificate from Vishlesan i-HUB IIT Patna, enhancing your career credentials.",
      otherProgrammes: "Certifications often lack industry recognition and don't carry the same weight as those from top institutions."
    },
    {
      feature: "Hands-on Projects",
      thisProgramme: "Work on real-world AI models in areas like customer segmentation, image classification, and NLP.",
      otherProgrammes: "Minimal hands-on work with limited industry-specific applications of AI and machine learning tools."
    },
    {
      feature: "Job Readiness and Portfolio Building",
      thisProgramme: "Build a strong AI portfolio that showcases your skills in solving complex business problems using AI/ML.",
      otherProgrammes: "Limited portfolio building support with few opportunities for hands-on application."
    },
    {
      feature: "Industry-Relevant Skills",
      thisProgramme: "Master cutting-edge AI/ML techniques, including deep learning, computer vision, and natural language processing.",
      otherProgrammes: "Curriculum may focus on theoretical knowledge, lacking hands-on exposure to the latest AI/ML tools and techniques."
    },
    {
      feature: "Networking Opportunities",
      thisProgramme: "Connect with industry leaders and mentors who provide valuable insights to help advance your AI career.",
      otherProgrammes: "Limited access to industry professionals and mentors for networking and career growth."
    },
    {
      feature: "Placement Opportunities",
      thisProgramme: "Interview support and expert coaching to maximize job placement chances. (Eligibility: 7+ CGPA and 65% attendance)",
      otherProgrammes: "Limited placement assistance; students often navigate job searches independently."
    }
  ];

  return (
    <>
    <section id='compare-programme' className=" pt-12 mt-1 sm:mt-6 px-4 sm:px-6 lg:px-12 font-sans text-gray-800" style={{background:"linear-gradient(180deg, #E3DFFF 0%, #FFF 100%)"}}>
      <div className="max-w-7xl mx-auto">
        
        {/* Section Heading */}
        <h2 className="text-2xl sm:text-4xl font-bold text-center text-gray-800 mb-8 sm:mb-10">
          How is this course different from others?
        </h2>

        {/* Main Card Container */}
        <div className="bg-white rounded-3xl shadow-xs border border-gray-200 overflow-hidden">
          
          {/* ============================================================== */}
          {/* 1. DESKTOP VIEW                                                */}
          {/* ============================================================== */}
          <div className="hidden md:block p-8">
            
            {/* Headers Row */}
            <div className="grid grid-cols-12 gap-18 items-center mb-8">
              <div className="col-span-3 py-2.5 px-4 rounded-full" style={{background:"linear-gradient(270deg, #FFF 0%, #F5F4FF 100%"}}>
                <span className="font-bold text-gray-800 text-xl">Features</span>
              </div>
              <div className="col-span-4  text-center">
                <span className="bg-[#F2F1FF] text-[#3B42A4] font-bold text-md sm:text-xl px-8 py-3 rounded-full inline-block w-full">
                  This Programme
                </span>
              </div>
              <div className="col-span-5 text-center">
                <span className="bg-[#e9f0ff] text-gray-800 font-bold text-md sm:text-xl px-8 py-3 rounded-full inline-block w-full">
                  Other programmes
                </span>
              </div>
            </div>

            {/* Comparison Rows with Synchronized Baseline Borders */}
       {/* Desktop Rows with Dynamic Last Row Check */}
<div className="space-y-6">
  {comparisonData.map((item, idx) => {
    // Check agar ye aakhri (last) row hai
    const isLastRow = idx === comparisonData.length - 1;
    const borderClass = isLastRow ? '' : 'border-b border-gray-300/70 pb-6';

    return (
      <div key={idx} className="grid grid-cols-12 gap-18 items-stretch">
        
        {/* 1. Feature Title Column */}
        <div className={`col-span-3 flex items-center ${borderClass}`}>
          <h3 className="font-bold text-gray-800 text-[17px] leading-snug">
            {item.feature}
          </h3>
        </div>

        {/* 2. This Programme Column */}
        <div className={`col-span-4 flex items-center gap-3 ${borderClass}`}>
          <ThumbsUp className="w-5 h-5 text-[#22C55E] shrink-0" />
          <p className="text-[16px] text-gray-800 leading-relaxed font-normal">
            {item.thisProgramme}
          </p>
        </div>

        {/* 3. Other Programmes Column */}
        <div className={`col-span-5 flex items-center gap-3 ${borderClass}`}>
          <ThumbsDown className="w-5 h-5 text-[#EF4444] shrink-0" />
          <p className="text-[16px] text-gray-800  leading-relaxed font-normal">
            {item.otherProgrammes}
          </p>
        </div>

      </div>
    );
  })}
</div>

          </div>


          {/* ============================================================== */}
          {/* 2. MOBILE VIEW                                                 */}
          {/* ============================================================== */}
          <div className="md:hidden">
            
            {/* Header Bar */}
            <div className="grid grid-cols-2 border-b border-gray-100 bg-white">
              <div className="p-3 text-center border-r border-gray-100">
                <span className="font-bold text-[#3B42A4] text-sm">
                  This Programme
                </span>
              </div>
              <div className="p-3 text-center">
                <span className="font-bold text-gray-900 text-sm">
                  Other programmes
                </span>
              </div>
            </div>

            {/* Mobile Categories Block */}
            <div>
              {comparisonData.map((item, idx) => (
                <div key={idx} className="border-b border-gray-100 last:border-b-0">
                  
                  {/* Full-width Category Bar */}
                  <div className="bg-[#F5F4FF] py-2.5 px-4 text-center">
                    <h3 className="font-bold text-gray-800 text-sm sm:text-md">
                      {item.feature}
                    </h3>
                  </div>

                  {/* 2-Column Comparison Cells */}
                  <div className="grid grid-cols-2 divide-x divide-gray-100 bg-white">
                    
                    {/* Left: This Programme */}
                    <div className="p-4 flex flex-col justify-start">
                      <ThumbsUp className="w-4 h-4 text-[#22C55E] mb-2 shrink-0" />
                      <p className="text-[12.5px] font-medium text-gray-600 leading-relaxed">
                        {item.thisProgramme}
                      </p>
                    </div>

                    {/* Right: Other Programmes */}
                    <div className="p-4 flex flex-col justify-start">
                      <ThumbsDown className="w-4 h-4 text-[#EF4444] mb-2 shrink-0" />
                      <p className="text-[12.5px] font-medium text-gray-600 leading-relaxed">
                        {item.otherProgrammes}
                      </p>
                    </div>

                  </div>

                </div>
              ))}
            </div>

          </div>

        </div>

      </div>
      
    </section>
    {/* ============================================================== */}
{/* FUTURE OF AI & ML STATS BLOCK (Append at the end of section)   */}
{/* ============================================================== */}
  <section id='about-programme' className=" py-4 pb-8 sm:pb-12  sm:py-10 px-4 sm:px-6 lg:px-12 font-sans text-gray-800" style={{background:"linear-gradient(180deg, #FFF 0%, #E3DFFF 100%)"}}>
<div className="mt-12 max-w-6xl mx-auto">
  <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
    
    {/* 1. LEFT IMAGE CARD (DESKTOP ONLY - HIDDEN ON MOBILE) */}
    <div className="hidden lg:block lg:col-span-6 relative rounded-3xl overflow-hidden min-h-[420px] shadow-xs">
      <img 
        src="https://cdn.masaischool.com/general/Rectangle_34624408.webp-1770043414791-1770043415979.webp" 
        alt="The future of AI & Machine Learning is here" 
        className="w-full h-full object-cover object-center"
      />
      
      {/* Dark Overlay Gradient for text readability */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

      {/* Overlay Title */}
      <div className="absolute bottom-8 left-8 right-8 z-10">
        <h3 className="text-2xl lg:text-3xl font-extrabold text-white leading-tight">
          The future of AI & Machine Learning is here
        </h3>
      </div>
    </div>

    {/* 2. RIGHT CONTENT CARDS (3 Cards Stacked on Mobile) */}
    <div className="lg:col-span-6 flex flex-col justify-between gap-6">
      
      {/* Top 2 Stats Grid (75% & 70%) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        
        {/* Stat Card 1: 75% */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-xs border border-gray-100 flex flex-col justify-between h-full">
          <div>
            <span className="text-3xl sm:text-4xl font-extrabold text-[#3B42A4] block mb-3">
              75%
            </span>
            <p className="text-sm sm:text-[17px] text-gray-600 leading-relaxed font-normal">
              Of companies will integrate AI and ML tools to optimize their decision-making processes, improving efficiency and business outcomes.
            </p>
          </div>
          <span className="text-[13px] sm:text-sm text-gray-500 italic font-medium mt-4 block">
            Source: Accenture
          </span>
        </div>

        {/* Stat Card 2: 70% */}
        <div className="bg-white rounded-3xl p-6 sm:p-7 shadow-xs border border-gray-100 flex flex-col justify-between h-full">
          <div>
            <span className="text-3xl sm:text-4xl font-extrabold text-[#3B42A4] block mb-3">
              70%
            </span>
            <p className="text-sm sm:text-[17px] text-gray-600 leading-relaxed font-normal">
              Of enterprises say AI and ML are crucial for gaining competitive advantage in business and staying ahead in the market.
            </p>
          </div>
          <span className="text-[13px] sm:text-sm text-gray-500 italic font-medium mt-4 block">
            Source: Deloitte Insights
          </span>
        </div>

      </div>

      {/* Quote Card: Jensen Huang */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-xs border border-gray-100 flex flex-col justify-between">
        
        {/* Large Quote Mark */}
        <div className="text-gray-300 text-8xl font-serif leading-none select-none">
          “
        </div>

        {/* Quote Text */}
        <p className="text-sm sm:text-[17px] text-gray-700 italic font-medium leading-relaxed mb-6">
          "AI will be the most transformative technology of the 21st century. It will affect every industry and aspect of our lives."
        </p>

        {/* Author Details */}
        <div className="flex items-center gap-3">
          <img 
            src="https://cdn.masaischool.com/masai-website/image1_ezgif_com_jpg_to_webp_converter_0e9ec9eb62.webp" 
            alt="Jensen Huang" 
            className="w-13 h-13 rounded-full object-cover shrink-0 border border-gray-200"
          />
          <p className="text-sm sm:text-[16px] text-gray-700">
            <strong className="text-gray-800 font-bold">Jensen Huang</strong>, CEO at NVIDIA.
          </p>
        </div>

      </div>

    </div>

  </div>
</div>
</section>
    </>
  );
};

export default CourseComparison;