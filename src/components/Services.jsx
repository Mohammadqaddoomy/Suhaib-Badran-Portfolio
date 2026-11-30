
const Services = () => {
  return (
    <section
      id="services"
      className="bg-black py-16 px-4"
    >
      <div className="max-w-6xl mx-auto">

        {/* Title */}
        <h2 className="text-center text-4xl md:text-6xl font-black text-white mb-12">
          Behind the vision
        </h2>

    {/* Soft Oval Video */}
<div className="w-full max-w-6xl mx-auto">
  <div
    className="overflow-hidden shadow-xl"
    style={{
      borderRadius: '50% / 8%',
    }}
  >
    <video
      src="/videos/wepsitee.mp4"
      autoPlay
      muted
      loop
      playsInline
      preload="metadata"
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
            className="px-8 py-4 text-white font-semibold border-2 border-white rounded-full hover:bg-white hover:text-black transition-colors duration-300"
          >
            Discuss Your Project
          </button>
        </div>

      </div>
    </section>
  );
};

export default Services;
