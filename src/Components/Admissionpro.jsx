import React from 'react';
import { FileText, MessageSquare, BookOpen } from 'lucide-react';

const AdmissionProcess = () => {
  const steps = [
    {
      stepNumber: 1,
      title: "Submit Application",
      description: "Complete application form to showcase your motivation and goals",
      image: "https://img.magnific.com/free-photo/hipster-afro-american-guy-with-book-copybook-listening-music-headphones-drinking-coffee-while-sitting-cozy-restaurant-education-concept_273609-7453.jpg?semt=ais_hybrid&w=740&q=80",
      icon: <FileText className="w-5 h-5 text-[#5D5FEF]" />
    },
    {
      stepNumber: 2,
      title: "Complete Selection and Enrolment Session",
      description: "Only shortlisted users can go through this session",
      image: "https://img.magnific.com/free-photo/happy-college-students-communicating-with-their-professor-hallway_637285-9249.jpg?semt=ais_hybrid&w=740&q=80",
      icon: <MessageSquare className="w-5 h-5 text-[#5D5FEF]" />
    },
    {
      stepNumber: 3,
      title: "Start Learning",
      description: "Learn from India's top educators and stand out from the crowd",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ5cJqe4nK24AGaq-LO2MFdBI8GKKS1ep8M-sTLg0d2XA&s=10",
      icon: <BookOpen className="w-5 h-5 text-[#5D5FEF]" />
    }
  ];

  return (
    <section id='admission-process' className="bg-white py-4 sm:py-12 px-4 sm:px-6 lg:px-12 font-sans text-gray-800">
      <div className="max-w-[1260px] mx-auto">
        
        {/* Section Title */}
        <h2 className="text-3xl sm:text-4xl font-bold text-center text-gray-800 tracking-tight mb-7 sm:mb-14">
          Admission Process
        </h2>

        {/* ================= DESKTOP ROADMAP STEPPER (Hidden on Mobile) ================= */}
        <div className="hidden md:flex items-center justify-between max-w-4xl mx-auto mb-10 relative">
          
          {/* Connecting Dashed Line */}
          <div className="absolute top-1/2 left-12 right-12 -translate-y-1/2 border-t-2 border-dashed border-gray-300 z-0" />

          {/* Stepper Circles */}
          {steps.map((step, idx) => (
            <div key={idx} className="relative z-10 flex flex-col items-center">
              <div className="w-12 h-12 rounded-full bg-[#EEF1FF] border border-[#D5DAFF] flex items-center justify-center shadow-xs">
                {step.icon}
              </div>
            </div>
          ))}
        </div>

        {/* ================= CARDS GRID (Desktop 3 Columns / Mobile Stacked) ================= */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {steps.map((item, index) => (
            <div 
              key={index} 
              className="bg-white  border border-gray-200 rounded-3xl p-4 sm:p-6 shadow-xl  transition-shadow duration-200 flex flex-col justify-between relative overflow-hidden"
            >
              
              {/* MOBILE-ONLY TOP LEFT STEP NUMBER BADGE */}


              <div>
                {/* Title & Description */}
                <div className=" mb-6">
                  <h3 className="font-bold text-gray-800 text-md sm:text-xl mb-2 leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-[15px] sm:text-[17px] text-gray-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>

              {/* Card Image */}
              <div className="w-full h-44 sm:h-52 rounded-2xl overflow-hidden bg-gray-100 shrink-0">
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="w-full h-full object-cover object-center"
                />
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default AdmissionProcess;