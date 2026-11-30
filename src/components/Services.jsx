
import { motion as Motion } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';
const Services = () => {
  const { isDark } = useTheme();

  return (
    <section
      id="services"
      className="py-16 px-4 relative overflow-hidden bg-black transition-colors duration-300"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
            backgroundSize: '40px 40px',
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">

        {/* Section Header */}
        <Motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-6xl font-black mb-6 tracking-tight text-white">
            Behind the vision
          </h2>
        </Motion.div>

        {/* Single Oval Video */}
        <Motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative w-full h-[350px] md:h-[500px] rounded-[20%] overflow-hidden border border-white/10 shadow-2xl group"
        >
          <video
            src="/videos/wepsitee.mp4"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />

          {/* Video Overlay */}
          <div className="absolute inset-0 bg-black/10 pointer-events-none" />
        </Motion.div>

        {/* Call to Action */}
        <Motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-center mt-16"
        >
          <div className="relative group inline-block">

            {/* Animated Rainbow Border */}
            <div className="absolute -inset-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-full overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-orange-400 via-pink-500 via-purple-500 via-blue-500 to-orange-400 animate-rainbow-slow" />
            </div>

            {/* Glow Effect */}
            <div className="absolute -inset-[3px] opacity-0 group-hover:opacity-40 transition-opacity duration-500 pointer-events-none blur-sm rounded-full overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-orange-400 via-pink-500 via-purple-500 via-blue-500 to-orange-400 animate-rainbow-slow" />
            </div>

            <Motion.button
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              onClick={() =>
                document
                  .getElementById('contact')
                  ?.scrollIntoView({ behavior: 'smooth' })
              }
              className="relative px-8 py-4 font-semibold text-white rounded-full border-2 transition-all duration-300 shadow-lg hover:shadow-2xl hover:brightness-90"
            >
              Discuss Your Project
            </Motion.button>

          </div>
        </Motion.div>

      </div>
    </section>
  );
};

export default Services;
