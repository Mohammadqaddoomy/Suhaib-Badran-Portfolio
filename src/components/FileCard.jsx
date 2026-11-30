
const FileCard = ({ title, onClick, logoUrl }) => {
  return (
    <div
      onClick={onClick}
      className="group flex flex-col items-center justify-center cursor-pointer"
    >
      {/* Logo Circle */}
      <div className="relative w-28 h-28 rounded-full overflow-hidden bg-black border-[4px] border-white/50 shadow-xl transition-all duration-300 group-hover:border-white group-hover:shadow-white/20">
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

      {/* Title */}
      <p className="text-base sm:text-lg pt-5 font-semibold text-white text-center px-2">
        {title}
      </p>
    </div>
  );
};

export default FileCard;
