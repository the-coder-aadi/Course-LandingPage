import React, { useState } from 'react';
import { X } from 'lucide-react';

// Zero-dependency SVG for Linkedin Icon
const LinkedinIcon = ({ className = "w-4 h-4" }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.25V10.9H6.46M7.86 6.64a1.62 1.62 0 1 0 0 3.24 1.62 1.62 0 0 0 0-3.24z"/>
  </svg>
);

const InstructorSection = () => {
  const [selectedInstructor, setSelectedInstructor] = useState(null);
  const [activeSlide, setActiveSlide] = useState(0);

  const instructors = [
    {
      id: 1,
      name: "Dr. Surya Prakash",
      role: "Professor, Department of Computer Science & Engineering, IIT Indore",
      image: "https://media.licdn.com/dms/image/v2/C4D03AQFd_7ep3sPePQ/profile-displayphoto-shrink_400_400/profile-displayphoto-shrink_400_400/0/1516936640045?e=1786579200&v=beta&t=nRRKP7DAvC3NotWeaigJ_M0Sm3XYDxUHQF6y1TM9y1A",
      shortDesc: "Prof. Surya Prakash is a distinguished academic with over 12 years of experience in teaching and research, dedicated to nurturing some of the brightest young minds in computer science. He has been an...",
      fullDesc: "Prof. Surya Prakash is a distinguished academic with over 12 years of experience in teaching and research, dedicated to nurturing some of the brightest young minds in computer science. He has published numerous research papers in top-tier international journals and conferences.",
      linkedin: "https://www.linkedin.com/in/dr-surya-prakash-5ba31121/"
    },
    {
      id: 2,
      name: "Nikhil Sanghi",
      role: "Data Scientist, Synthesis Labs",
      image: "https://media.licdn.com/dms/image/v2/C4E03AQFYa161SFJtfw/profile-displayphoto-shrink_800_800/profile-displayphoto-shrink_800_800/0/1618925548520?e=1786579200&v=beta&t=2SCm_6DkGRE0Od9T0m_TNsJuj4jM0S7SI6fVyJGqBeY",
      shortDesc: "Nikhil's work focuses on advancing excellence in Data Science and Machine Learning, driving impactful research and industry-oriented applications. He has built and deployed LLM-based solutions, includ...",
      fullDesc: "Nikhil's work focuses on advancing excellence in Data Science and Machine Learning, driving impactful research and industry-oriented applications. He has built and deployed LLM-based solutions, including mock interview chatbots and internal QA systems, while previously co-founding NLP-driven platforms. He is Certified Google Professional ML Engineer and TensorFlow Developer with deep expertise in cloud and scalable ML systems.",
      linkedin: "https://www.linkedin.com/in/nikhil-sanghi-8a8606a5/"
    },
    {
      id: 3,
      name: "Amit Singh",
      role: "Technical Trainer, Confidential | Ex - Senior Software Engineer, Ericsson",
      image: "https://cdn.masaischool.com/attachments/Amit%20singh.jpeg-1771570575573.jpeg",
      shortDesc: "He is an experienced corporate trainer skilled in designing and delivering impactful programs for both small and large groups across industries. He applies proven learning methodologies and instructio...",
      fullDesc: "He is an experienced corporate trainer skilled in designing and delivering impactful programs for both small and large groups across industries. He applies proven learning methodologies and instructional design to maximize retention and practical execution.",
      linkedin: "https://www.linkedin.com/in/amit-singh-aba7b6201/"
    }
  ];

  return (
    <section id='instructor-team' className="bg-white py-8 sm:py-14 px-4 sm:px-6 lg:px-12 font-sans text-gray-800">
      <div className="max-w-6xl mx-auto">
        
        {/* Section Heading */}
        <h2 className="text-2xl sm:text-4xl font-bold text-center text-gray-800  mb-8 sm:mb-12">
          Meet Our Instructor Team
        </h2>

        {/* Carousel Wrapper */}
        <div className="w-full overflow-hidden">
          
          {/* Slider Flex Track */}
          <div 
            className="flex lg:grid lg:grid-cols-3 lg:gap-8 transition-transform duration-500 ease-in-out"
            style={{ 
              transform: `translateX(-${activeSlide * 100}%)`
            }}
          >
            {instructors.map((inst) => (
              <div 
                key={inst.id} 
                className="w-full min-w-full lg:min-w-0 shrink-0 px-1 pb-8 sm:px-2 lg:px-0"
              >
                <div className="bg-white border border-gray-200/80 rounded-3xl p-5 shadow-lg flex flex-col justify-between  transition-shadow duration-300 h-full">
                  <div>
                    {/* Instructor Image */}
                    <div className="w-full aspect-[4/4] rounded-2xl overflow-hidden mb-5 bg-gray-100">
                      <img 
                        src={inst.image} 
                        alt={inst.name} 
                        className="w-full h-full object-cover object-center"
                      />
                    </div>

                    {/* Header: Name + LinkedIn Icon */}
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <h3 className="text-lg font-bold text-[#111827]">
                        {inst.name}
                      </h3>
                      <a 
                        href={inst.linkedin} 
                        target="_blank" 
                        rel="noreferrer"
                        className="bg-[#0A66C2] text-white p-1.5 rounded-md hover:opacity-90 shrink-0"
                      >
                        <LinkedinIcon className="w-4 h-4" />
                      </a>
                    </div>

                    {/* Role / Designation */}
                    <p className="text-sm sm:text-sm font-semibold text-gray-700 leading-snug mb-4">
                      {inst.role}
                    </p>

                    <hr className="border-gray-200 mb-4" />

                    {/* Short Description */}
                    <p className="text-sm sm:text-sm text-gray-600 leading-relaxed mb-4">
                      {inst.shortDesc}
                    </p>
                  </div>

                  {/* Read More Trigger */}
                  <button
                    onClick={() => setSelectedInstructor(inst)}
                    className="text-[#3B42A4] font-bold text-sm sm:text-sm  text-left cursor-pointer w-fit"
                  >
                    Read More
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Carousel Navigation Dots (Only Visible on Mobile/Tablet where sliding is active) */}
        <div className="flex lg:hidden items-center justify-center gap-3 mt-0 mb-7 sm:mt-8">
          {instructors.map((_, dotIndex) => (
            <button
              key={dotIndex}
              onClick={() => setActiveSlide(dotIndex)}
              className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                activeSlide === dotIndex 
                  ? 'w-7 bg-[#3B42A4]' 
                  : 'w-2.5 bg-gray-300 hover:bg-gray-400'
              }`}
              aria-label={`Go to slide ${dotIndex + 1}`}
            />
          ))}
        </div>

      </div>

      {/* ==================== INSTRUCTOR DETAIL MODAL POPUP ==================== */}
    {selectedInstructor && (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs">
    
    {/* Backdrop */}
    <div
      className="absolute inset-0"
      onClick={() => setSelectedInstructor(null)}
    />

    {/* Modal Card */}
    <div
      className="
        relative
        z-10
        flex
        max-h-[90vh]
        w-full
        max-w-2xl
        flex-col
        overflow-hidden
        rounded-3xl
        bg-white
        shadow-2xl
      "
    >
      {/* Close Button */}
      <button
        onClick={() => setSelectedInstructor(null)}
        className="
          absolute
          right-5
          top-5
          z-20
          rounded-full
          p-1
          text-gray-400
          transition-colors
          hover:text-gray-700
        "
      >
        <X className="h-5 w-5" />
      </button>

      {/* Scrollable Content */}
      <div
        className="
          overflow-y-auto
          p-6
          sm:p-8
          scrollbar-thin
          scrollbar-thumb-gray-300
          scrollbar-track-transparent
        "
      >
        {/* Modal Top Profile Row */}
        <div className="mb-6 flex flex-col items-center gap-6 sm:flex-row sm:items-start">
          <img
            src={selectedInstructor.image}
            alt={selectedInstructor.name}
            className="
              h-36
              w-36
              shrink-0
              rounded-2xl
              object-cover
              shadow-sm
              sm:h-44
              sm:w-44
            "
          />

          <div className="flex-1 text-center sm:text-left">
            <h3 className="mb-1 text-xl font-extrabold text-[#111827] sm:text-2xl">
              {selectedInstructor.name}
            </h3>

            <p className="mb-4 text-xs font-semibold text-gray-600 sm:text-md">
              {selectedInstructor.role}
            </p>

            <a
              href={selectedInstructor.linkedin}
              target="_blank"
              rel="noreferrer"
              className="
                inline-flex
                items-center
                gap-2
                rounded-lg
                bg-[#0A66C2]
                px-3.5
                py-2
                text-xs
                font-bold
                text-white
                transition-colors
                hover:bg-[#084e96]
              "
            >
              <LinkedinIcon className="h-4 w-4" />
              <span>View LinkedIn Profile</span>
            </a>
          </div>
        </div>

        {/* About Section */}
        <div>
          <h4 className="mb-2 text-sm font-bold text-gray-900 sm:text-base">
            About
          </h4>

          <p className="text-sm leading-relaxed text-gray-800">
            {selectedInstructor.fullDesc}
          </p>
        </div>
      </div>
    </div>
  </div>
)}
<p className='text-center  text-gray-700'>*Note: Instructors teaching your batch may change based on specific module expertise, or circumstances such as personal emergencies, unavailability etc.</p>
    </section>
  );
};

export default InstructorSection;