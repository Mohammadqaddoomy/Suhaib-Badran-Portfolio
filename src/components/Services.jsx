import { useEffect, useRef } from 'react';

const Services = () => {
  return (
    <section
      id="services"
      className="bg-black py-16 px-4"
    >
      <div className="max-w-6xl mx-auto">

        {/* Title */}
        <h2 className="text-center text-2xl md:text-4xl font-light text-white mb-12 tracking-[6px] md:tracking-[15px]">
          Behind the vision
        </h2>

{/* Video with Four Words Overlay */}
<div className="w-full max-w-6xl mx-auto">
  <div className="relative overflow-hidden shadow-xl">

    {/* Four Words */}
   <div  dir="ltr" className="absolute inset-0 z-10 flex items-center justify-center gap-2 sm:gap-4 md:gap-12 text-white whitespace-nowrap">
  {['Director','|', 'Creative Cinematography', '|', 'Editor'].map((word,index) => (
   <span
  key={index}
  style={{ animationDelay: `${index * 0.7}s` }}
  className="font-alta whitespace-nowrap text-[9px] sm:text-xs md:text-xl tracking-[1px] md:tracking-[3px] text-flicker"
>
  {word}
</span>
  ))}
</div>

    <video
      src="/videos/wep.mp4"
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
      className="block w-full h-auto"
    />
  </div>
</div>

        {/* Button */}
        <div className="text-center mt-12">
          <button
            onClick={() =>
              document
                .getElementById('contact')
                ?.scrollIntoView({ behavior: 'smooth' })
            }
            className="px-8 py-4 text-white border-2 border-white rounded-full hover:bg-white hover:text-black transition-colors duration-300"
          >
            BOOK YOUR NEXT FRAME.
          </button>
        </div>

      </div>
    </section>
  );
};

export default Services;
