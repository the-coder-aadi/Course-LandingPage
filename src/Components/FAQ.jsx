import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, ChevronUp, ChevronLeft, ChevronRight, Plus, Minus } from 'lucide-react';

const FaqSection = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [openQuestionIndex, setOpenQuestionIndex] = useState(null);

  // Mobile Nested Accordion State
  const [openMobileCategory, setOpenMobileCategory] = useState(0);
  const [openMobileQuestion, setOpenMobileQuestion] = useState(null);

  // Dynamic Scroll Arrow States for Desktop Tabs
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);
  const scrollContainerRef = useRef(null);

  // Complete FAQ Data from Screenshots
  const faqData = [
    {
      category: "Program Overview",
      questions: [
        { q: "What is the program duration?", a: "The program duration is designed to be comprehensive and completed over a structured timeline with live interactive sessions and project work." },
        { q: "Will I receive a digital or physical copy of the programme certificate?", a: "You will receive an official verifiable digital certificate upon successful completion of the course requirements." },
        { q: "When will I receive my certificate after completing the program?", a: "Certificates are issued within 2-3 weeks after final evaluation and attendance verification." },
        { q: "What is the mode of delivery for the program?", a: "The program is delivered online through live interactive classes, hands-on labs, and expert mentorship." },
        { q: "Who will be teaching the classes in this program?", a: "Classes are taught by distinguished faculty from IIT Patna alongside top industry practitioners." }
      ]
    },
    {
      category: "Eligibility & Admissions",
      questions: [
        { q: "What are the eligibility criteria for the program?", a: "Working professionals, college students, and graduates seeking to build a career in AI/ML with basic programming orientation are eligible." },
        { q: "Can international students apply for the program?", a: "Yes, international candidates can apply as the program is delivered online." }
      ]
    },
    {
      category: "Fees",
      questions: [
        { q: "What is the difference between Registration fee and Course fees?", a: "Registration fee reserves your seat in the cohort, while course fee covers tuition, mentorship, and platform access." },
        { q: "How soon will I receive the receipt after paying the registration or course fee?", a: "Receipts are generated automatically and sent to your registered email immediately after transaction completion." },
        { q: "Are there any specific financial institutions/partners involved in the EMI process?", a: "Yes, we partner with leading NBFCs like Propelld, Eduvanz, and Northern Arc to provide flexible low-cost EMI options." },
        { q: "What is the fee payment deadline?", a: "Payment deadlines are specified in your admission offer letter prior to the cohort start date." },
        { q: "Is there any financial aid or scholarship available?", a: "Early bird scholarships and merit-based concessions are offered for eligible candidates." },
        { q: "What is the rate of interest on the loan?", a: "Interest rates vary by NBFC partner starting from 0% no-cost EMI plans depending on loan tenure." },
        { q: "Is there any additional cost for admission kits?", a: "No, all learning materials and digital kits are included in the tuition fee." },
        { q: "Are there any additional charges for assessments during the course?", a: "No, all regular assessments and final examinations are covered without additional charges." }
      ]
    },
    {
      category: "Class Schedule",
      questions: [
        { q: "What are the class timings?", a: "Classes are held during weekends or evening hours on weekdays to accommodate working professionals." },
        { q: "How many hours of engagement are required per week?", a: "An average of 8-10 hours per week including live lectures, self-study, and practical assignments." },
        { q: "How will the class schedule be communicated to students?", a: "Schedules are updated on the student portal and shared via calendar invites and email reminders." },
        { q: "What if I miss a live session, will I be able to access recording?", a: "Yes, recorded sessions are uploaded to the learning management system within 24 hours." },
        { q: "I am a working professional / college student and would like to plan my week ahead. Can I get access to the schedule well in advance?", a: "Yes, the complete module-wise schedule is accessible at the start of every month." },
        { q: "Is there any attendance criteria in this program for course completion?", a: "A minimum of 65% attendance is required to qualify for completion certificate and placement assistance." },
        { q: "How is attendance calculated?", a: "Attendance is automatically logged based on duration spent inside the live session platform." }
      ]
    },
    {
      category: "Student Support",
      questions: [
        { q: "How can I raise any queries once I enroll in the program?", a: "You can raise tickets via the dedicated student support portal or ask directly in live Q&A sessions." },
        { q: "How can I interact with my peers?", a: "Peer interaction is facilitated through dedicated Discord/Slack channels and group project assignments." },
        { q: "Is there a helpline session for student queries?", a: "Yes, regular weekly office hours are held with teaching assistants for doubt resolution." },
        { q: "What learning resources will be made available during the program?", a: "Students get access to lecture slides, curated code repositories, datasets, and cloud lab environments." },
        { q: "How often will assessments be conducted?", a: "Quizzes occur weekly, with capstone projects evaluated at the end of each major module." },
        { q: "What happens if I don't clear a module?", a: "You will be provided supplementary guidance and an opportunity to clear re-assessments." }
      ]
    },
    {
      category: "Placement Opportunities",
      questions: [
        { q: "Does the program offer placement opportunities?", a: "Yes, dedicated placement support including resume building, mock interviews, and drive invites is provided." },
        { q: "What is the average salary package for graduates of this program?", a: "Packages depend on prior experience and role, with competitive industry standard hikes." },
        { q: "What kind of support will I receive to prepare for job interviews?", a: "Support includes 1-on-1 resume reviews, technical mock interviews with industry mentors, and soft skills coaching." }
      ]
    }
  ];

  // Check Scrollable Tab Container State for Left/Right Arrows & Dynamic Paddings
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
      const scrollAmount = 220;
      el.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id='faqs' className="bg-white py-7 sm:py-14 px-4 sm:px-6 lg:px-12 font-sans text-gray-800">
      <div className="max-w-6xl mx-auto">
        
        {/* Section Heading */}
        <h2 className="text-3xl sm:text-4xl font-bold text-center text-gray-800  mb-8 sm:mb-12">
          FAQs
        </h2>

        {/* ========================================================================= */}
        {/* 1. DESKTOP VIEW (Top Scrollable Tabs Bar + Main Accordion)                 */}
        {/* ========================================================================= */}
        <div className="hidden md:block">
          
          {/* Tabs Container with Dynamic Arrows & Padding */}
          <div 
            className={`relative max-w-[1100px] mx-auto mb-10 transition-all duration-300 ${
              canScrollLeft && canScrollRight
                ? 'px-8'
                : canScrollLeft
                ? 'pl-8 pr-0'
                : canScrollRight
                ? 'pl-0 pr-8'
                : 'px-0'
            }`}
          >
            {/* Left Scroll Arrow */}
            {canScrollLeft && (
              <button
                onClick={() => handleScroll('left')}
                className="absolute left-0 top-1/2 -translate-y-1/2 z-20 text-gray-700 p-1 hover:scale-110 transition-transform cursor-pointer"
                aria-label="Scroll left"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
            )}

            {/* Right Scroll Arrow */}
            {canScrollRight && (
              <button
                onClick={() => handleScroll('right')}
                className="absolute right-0 top-1/2 -translate-y-1/2 z-20 text-gray-700 p-1 hover:scale-110 transition-transform cursor-pointer"
                aria-label="Scroll right"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            )}

            {/* Scrollable Tabs Track */}
            <div
              ref={scrollContainerRef}
              onScroll={checkScrollPosition}
              className="flex items-center gap-3 overflow-x-auto scrollbar-none py-2 justify-start scroll-smooth"
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              {faqData.map((cat, idx) => {
                const isActive = activeTab === idx;
                return (
                  <button
                    key={idx}
                    onClick={() => {
                      setActiveTab(idx);
                      setOpenQuestionIndex(null);
                    }}
                    className={`shrink-0 px-6 py-2.5 rounded-full text-md font-medium transition-all duration-200 cursor-pointer select-none ${
                      isActive
                        ? 'bg-[#4C43D3] text-white shadow-xs font-semibold'
                        : 'bg-[#EEF0FE] text-gray-800 hover:bg-[#E2E5FD]'
                    }`}
                  >
                    {cat.category}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Questions Accordion List for Selected Tab */}
          <div className="space-y-4">
            {faqData[activeTab].questions.map((item, qIdx) => {
              const isOpen = openQuestionIndex === qIdx;
              return (
                <div 
                  key={qIdx} 
                  className="bg-white border border-gray-100/90 rounded-2xl shadow-sm overflow-hidden transition-all duration-200"
                >
                  <button
                    onClick={() => setOpenQuestionIndex(isOpen ? null : qIdx)}
                    className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-gray-50/50"
                  >
                    <span className="font-bold text-gray-800 text-sm sm:text-[18px] leading-snug">
                      {item.q}
                    </span>
                    <ChevronDown 
                      className={`w-5 h-5 text-gray-600 shrink-0 transition-transform duration-300 ${
                        isOpen ? 'rotate-180 text-[#4C43D3]' : ''
                      }`} 
                    />
                  </button>

                  {/* Accordion Answer Content */}
                  {isOpen && (
                    <div className="px-5 sm:px-6 pb-6 pt-0 text-sm sm:text-[16px] text-gray-700 leading-relaxed border-t border-gray-50 mt-1">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

        </div>


        {/* ========================================================================= */}
        {/* 2. MOBILE VIEW (Nested Level 1 Category Accordion -> Level 2 Questions)    */}
        {/* ========================================================================= */}
        <div className="md:hidden space-y-4">
          {faqData.map((cat, catIdx) => {
            const isCategoryOpen = openMobileCategory === catIdx;

            return (
              <div 
                key={catIdx} 
                className="bg-white border border-gray-200/80 rounded-2xl overflow-hidden shadow-xs"
              >
                {/* Level 1: Category Accordion Header */}
                <button
                  onClick={() => {
                    setOpenMobileCategory(isCategoryOpen ? null : catIdx);
                    setOpenMobileQuestion(null);
                  }}
                  className="w-full p-4 text-left flex items-center justify-between cursor-pointer bg-white"
                >
                  <span className="font-bold text-[#4C43D3] text-md">
                    {cat.category}
                  </span>
                  {isCategoryOpen ? (
                    <ChevronUp className="w-5 h-5 text-[#4C43D3]" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-gray-500" />
                  )}
                </button>

                {/* Level 2: Inside Category Questions (Visible when Category is expanded) */}
                {isCategoryOpen && (
                  <div className="p-3 bg-[#FAFAFF] border-t border-gray-100 space-y-3">
                    {cat.questions.map((qItem, qIdx) => {
                      const isQuestionOpen = openMobileQuestion === qIdx;

                      return (
                        <div 
                          key={qIdx} 
                          className="bg-white rounded-xl border border-gray-100 p-3.5 shadow-2xs"
                        >
                          <button
                            onClick={() => setOpenMobileQuestion(isQuestionOpen ? null : qIdx)}
                            className="w-full text-left flex items-center justify-between gap-3 cursor-pointer"
                          >
                            <span className="font-bold text-gray-800 text-[13px] leading-snug">
                              {qItem.q}
                            </span>
                            {isQuestionOpen ? (
                              <Minus className="w-4 h-4 text-[#4C43D3] shrink-0" />
                            ) : (
                              <Plus className="w-4 h-4 text-gray-500 shrink-0" />
                            )}
                          </button>

                          {/* Level 2 Answer Box */}
                          {isQuestionOpen && (
                            <p className="mt-2.5 pt-2 border-t border-gray-100 text-[12px] text-gray-600 leading-relaxed font-normal">
                              {qItem.a}
                            </p>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}

              </div>
            );
          })}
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

export default FaqSection;