import React from 'react';

const NbfcPartners = () => {
  // Dummy NBFC Partner Logos
  const partners = [
    { name: "Northern Arc", logo: "https://cdn.masaischool.com/masai-website/image_129_9e9d74266e.png" },
    { name: "Eduvanz", logo: "https://cdn.masaischool.com/masai-website/image_131_1e761e8361.png" },
    { name: "Varthana", logo: "https://cdn.masaischool.com/masai-website/image_132_c28dfe1587.png" },
    { name: "GyanDhan", logo: "https://cdn.masaischool.com/masai-website/image_130_61d9e1ac2f.png" },
    { name: "Credit Fair", logo: "https://cdn.masaischool.com/masai-website/image_12_607841c6e4.png" },
    { name: "Propelld", logo: "https://cdn.masaischool.com/masai-website/image_8_3c392d66e4.png" },
    { name: "Bajaj Finserv", logo: "https://cdn.masaischool.com/masai-website/image_13_6647c66bf7.png" },
  ];

  // Infinite loop ke liye array duplicate
  const duplicatedPartners = [...partners, ...partners];

  return (
    <section className="bg-white py-7 sm:py-14 px-4 font-sans text-gray-800 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        
        {/* Title */}
        <h2 className="text-[26px] sm:text-4xl font-bold text-center text-gray-800  mb-12">
          Our NBFC Partners
        </h2>

        {/* Marquee Wrapper */}
        <div className="relative w-full overflow-hidden">
          
          {/* Left Edge Fade */}
          <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-24 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />

          {/* Right Edge Fade */}
          <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-24 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

          {/* Scrolling Track */}
          <div className="flex w-max items-center gap-10 sm:gap-16 marquee-track">
            {duplicatedPartners.map((partner, index) => (
              <div 
                key={index} 
                className="shrink-0 flex items-center justify-center p-2 opacity-80 hover:opacity-100 transition-opacity duration-200"
              >
                <img 
                  src={partner.logo} 
                  alt={partner.name} 
                  className="h-9 sm:h-14 w-auto object-contain max-w-[140px] sm:max-w-[170px]"
                />
              </div>
            ))}
          </div>

        </div>

      </div>

      {/* Pure CSS Animation Fix */}
      <style>{`
        @keyframes marquee {
          0% {
            transform: translateX(0%);
          }
          100% {
            transform: translateX(-50%);
          }
        }

       .marquee-track {
          animation: marquee 30s linear infinite;
        }

        /* Speed for Desktop / Laptop Screens */
        @media (min-width: 768px) {
          .marquee-track {
            animation: marquee 40s linear infinite;
          }
        }

        /* Hover or Touch-Hold Par Instant Stop */
        .marquee-track:hover {
          animation-play-state: paused !important;
        }
      `}</style>
    </section>
  );
};

export default NbfcPartners;