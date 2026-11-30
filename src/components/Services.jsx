import { useEffect, useRef } from 'react';

const Services = () => {
  return (
    <section
      id="services"
      className="bg-black py-16 px-4"
    >
      <div className="max-w-6xl mx-auto">

        {/* Title */}
        <h2 className="text-center text-4xl md:text-6xl  text-white mb-12">
          Behind the vision
        </h2>

        {/* Four Words Above Video */}
<div className="flex justify-center items-center gap-6 md:gap-12 mb-8 text-white">
  {['Dicector', 'Creative', 'Cinematography', 'Editor'].map((word) => (
    <span
      key={word}
      className="font-alta text-sm md:text-l tracking-[3px]"
    >
      {word}
    </span>
  ))}
</div>

    {/* Soft Oval Video */}
<div className="w-full max-w-6xl mx-auto">
  <div
    className="overflow-hidden shadow-xl"
 
  >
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
