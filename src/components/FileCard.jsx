
import { motion as Motion } from 'framer-motion';
import { useState, useRef, useCallback } from 'react';

const FileCard = ({ title, onClick, logoUrl }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const cardRef = useRef(null);

  const handleMouseMove = useCallback((e) => {
    if (!cardRef.current || !isHovered) return;

    const rect = cardRef.current.getBoundingClientRect();

    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 8;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 8;

    setMousePosition({ x, y });
  }, [isHovered]);

  const handleMouseLeave = () => {
    setIsHovered(false);
    setMousePosition({ x: 0, y: 0 });
  };

  return (
    <Motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      className="relative group flex flex-col items-center justify-center"
    >
      <div className="relative z-10">
        <Motion.div
          onClick={onClick}
          animate={{
            x: mousePosition.x,
            y: mousePosition.y,
            scale: isHovered ? 1.08 : 1,
          }}
          transition={{
            type: "spring",
            stiffness: 200,
            damping: 20,
          }}
          className="relative cursor-pointer"
        >
          {/* Glow Effect */}
          <div
            className={`absolute -inset-3 rounded-full bg-white/20 blur-xl transition-opacity duration-300 ${
              isHovered ? 'opacity-100' : 'opacity-0'
            }`}
          />

          {/* Logo Circle */}
          <div
            className={`relative w-28 h-28 rounded-full overflow-hidden
            bg-black border-[4px] transition-all duration-300
            shadow-xl ${
              isHovered
                ? 'border-white shadow-white/20'
                : 'border-white/50'
            }`}
          >
            {logoUrl && (
              <img
                src={logoUrl}
                alt={title}
                loading="lazy"
                draggable="false"
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                }}
              />
            )}

            {/* Glass Reflection */}
            <div className="absolute inset-0 bg-gradient-to-br from-white/15 via-transparent to-transparent pointer-events-none" />
          </div>
        </Motion.div>
      </div>

      {/* Title */}
      <p className="text-base sm:text-lg pt-5 font-semibold text-white text-center px-2">
        {title}
      </p>
    </Motion.div>
  );
};

export default FileCard;
