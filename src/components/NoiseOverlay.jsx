const NoiseOverlay = () => {
  return (
    <div className="noise-overlay">
      <video
        src="/videos/noise.mp4"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
      />
    </div>
  );
};

export default NoiseOverlay;