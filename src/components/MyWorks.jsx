
import { useEffect, useState, useRef, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { motion as Motion, AnimatePresence } from 'framer-motion';
import { X, Play } from 'lucide-react';
import { supabase } from '../config/firebase';
import FileCard from './FileCard';

const MyWorks = ({ setLightboxVideo }) => {
  const [folders, setFolders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedFolder, setSelectedFolder] = useState(null);
  const [videos, setVideos] = useState([]);
  const [loadingVideos, setLoadingVideos] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);

  const scrollRef = useRef(null);

  const touchStartRef = useRef({
    x: 0,
    y: 0,
    scrollLeft: 0,
    dragging: false,
  });

  const suppressClickRef = useRef(false);
  const clickTimeoutRef = useRef(null);

  useEffect(() => {
    fetchFolders();

    return () => {
      if (clickTimeoutRef.current) {
        clearTimeout(clickTimeoutRef.current);
      }
    };
  }, []);

  // Update active dot when slider scrolls
  useEffect(() => {
    const container = scrollRef.current;

    if (!container || folders.length === 0) return;

    const handleScroll = () => {
      const cards = container.querySelectorAll('.folder-card');

      let closestIndex = 0;
      let minDistance = Infinity;

      cards.forEach((card, index) => {
        const cardCenter =
          card.offsetLeft + card.offsetWidth / 2;

        const containerCenter =
          container.scrollLeft + container.offsetWidth / 2;

        const distance = Math.abs(cardCenter - containerCenter);

        if (distance < minDistance) {
          minDistance = distance;
          closestIndex = index;
        }
      });

      setCurrentSlide((previous) =>
        previous === closestIndex ? previous : closestIndex
      );
    };

    handleScroll();

    container.addEventListener('scroll', handleScroll, {
      passive: true,
    });

    return () => {
      container.removeEventListener('scroll', handleScroll);
    };
  }, [folders]);

  // Navigate to a folder using the dots
  const scrollToSlide = useCallback((index) => {
    const container = scrollRef.current;

    if (!container) return;

    const cards = container.querySelectorAll('.folder-card');
    const card = cards[index];

    if (!card) return;

    const target =
      card.offsetLeft -
      (container.offsetWidth - card.offsetWidth) / 2;

    container.scrollTo({
      left: target,
      behavior: 'smooth',
    });
  }, []);

  // Manual horizontal touch scrolling
  useEffect(() => {
    const container = scrollRef.current;

    if (!container || folders.length === 0) return;

    const handleTouchStart = (e) => {
      if (e.touches.length !== 1) return;

      if (clickTimeoutRef.current) {
        clearTimeout(clickTimeoutRef.current);
      }

      suppressClickRef.current = false;

      touchStartRef.current = {
        x: e.touches[0].clientX,
        y: e.touches[0].clientY,
        scrollLeft: container.scrollLeft,
        dragging: false,
      };
    };

    const handleTouchMove = (e) => {
      if (e.touches.length !== 1) return;

      const touch = e.touches[0];

      const deltaX = touch.clientX - touchStartRef.current.x;
      const deltaY = touch.clientY - touchStartRef.current.y;

      // Start dragging only when the gesture is horizontal
      if (
        !touchStartRef.current.dragging &&
        Math.abs(deltaX) > Math.abs(deltaY) &&
        Math.abs(deltaX) > 6
      ) {
        touchStartRef.current.dragging = true;
        suppressClickRef.current = true;
      }

      if (touchStartRef.current.dragging) {
        if (e.cancelable) {
          e.preventDefault();
        }

        container.scrollLeft =
          touchStartRef.current.scrollLeft - deltaX;
      }
    };

    const handleTouchEnd = () => {
      const wasDragging = touchStartRef.current.dragging;

      touchStartRef.current.dragging = false;

      if (wasDragging) {
        // Prevent the card click that can follow a swipe
        clickTimeoutRef.current = setTimeout(() => {
          suppressClickRef.current = false;
        }, 300);
      }
    };

    container.addEventListener('touchstart', handleTouchStart, {
      passive: true,
    });

    container.addEventListener('touchmove', handleTouchMove, {
      passive: false,
    });

    container.addEventListener('touchend', handleTouchEnd);

    container.addEventListener('touchcancel', handleTouchEnd);

    return () => {
      container.removeEventListener('touchstart', handleTouchStart);
      container.removeEventListener('touchmove', handleTouchMove);
      container.removeEventListener('touchend', handleTouchEnd);
      container.removeEventListener('touchcancel', handleTouchEnd);
    };
  }, [folders]);

  const handleFolderCardClick = (folder) => {
    if (suppressClickRef.current) return;

    handleFolderClick(folder);
  };

  // Fetch folders
  const fetchFolders = async () => {
    try {
      const { data, error } = await supabase
        .from('folders')
        .select('*')
        .order('order', { ascending: true });

      if (error) throw error;

      setFolders(data || []);
    } catch (error) {
      console.error('Error fetching folders:', error);
    } finally {
      setLoading(false);
    }
  };

  // Fetch videos
  const fetchVideos = async (folderId) => {
    setLoadingVideos(true);

    try {
      const { data, error } = await supabase
        .from('videos')
        .select('*')
        .eq('folder_id', folderId)
        .order('order', { ascending: true });

      if (error) throw error;

      setVideos(data || []);
    } catch (error) {
      console.error('Error fetching videos:', error);
    } finally {
      setLoadingVideos(false);
    }
  };

  // Open folder
  const handleFolderClick = async (folder) => {
    setSelectedFolder(folder);
    document.body.style.overflow = 'hidden';

    await fetchVideos(folder.id);
  };

  // Close folder modal
  const handleCloseModal = () => {
    setSelectedFolder(null);
    setVideos([]);
    document.body.style.overflow = 'unset';
  };

  // Handle video URLs
  const handleVideoClick = (videoUrl) => {
    let embedUrl = videoUrl;

    // YouTube Shorts
    if (videoUrl.includes('youtube.com/shorts/')) {
      const videoId = videoUrl.match(/shorts\/([^?]+)/)?.[1];

      if (videoId) {
        embedUrl =
          `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0&playsinline=1&modestbranding=1`;
      }
    }

    // YouTube watch
    else if (videoUrl.includes('youtube.com/watch')) {
      const videoId = videoUrl.match(/[?&]v=([^&]+)/)?.[1];

      if (videoId) {
        embedUrl =
          `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0&playsinline=1&modestbranding=1`;
      }
    }

    // YouTube short links
    else if (videoUrl.includes('youtu.be/')) {
      const videoId = videoUrl.match(/youtu\.be\/([^?]+)/)?.[1];

      if (videoId) {
        embedUrl =
          `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0&playsinline=1&modestbranding=1`;
      }
    }

    // Existing YouTube embed
    else if (videoUrl.includes('youtube.com/embed')) {
      if (!videoUrl.includes('autoplay')) {
        embedUrl =
          videoUrl +
          (videoUrl.includes('?') ? '&' : '?') +
          'autoplay=1&rel=0&playsinline=1';
      }
    }

    // Google Drive
    else if (videoUrl.includes('drive.google.com')) {
      const fileId = videoUrl.match(/\/d\/([^/]+)/)?.[1];

      if (fileId) {
        embedUrl =
          `https://drive.google.com/file/d/${fileId}/preview`;
      }
    }

    setLightboxVideo(embedUrl);
    handleCloseModal();
  };

  return (
    <section
      id="my-work"
      className="py-32 px-4 bg-black relative overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-black" />

      <div className="max-w-7xl mx-auto relative z-10">

        {/* Header */}
        <Motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-2xl md:text-4xl font-light mb-6 text-white tracking-[6px] md:tracking-[15px]">
            The Frames
          </h2>
        </Motion.div>

        {/* Folders */}
        <div className="max-w-[1800px] mx-auto">

          {loading ? (
            <p className="text-center text-gray-400 py-20">
              Loading...
            </p>
          ) : folders.length === 0 ? (
            <p className="text-center text-gray-400 py-20">
              No projects yet
            </p>
          ) : (
            <>
              {/* Mobile Slider */}
              <div className="sm:hidden relative w-full">

                <div
                  ref={scrollRef}
                  className="flex flex-nowrap overflow-x-auto overflow-y-hidden snap-x snap-mandatory scrollbar-hide gap-4 pb-8 px-4"
                  style={{
                    scrollbarWidth: 'none',
                    WebkitOverflowScrolling: 'touch',
                    touchAction: 'pan-y',
                    scrollBehavior: 'auto',
                    overscrollBehaviorX: 'contain',
                  }}
                >
                  {folders.map((folder) => (
                    <div
                      key={folder.id}
                      className="folder-card flex-shrink-0 snap-center"
                      style={{
                        width: '80vw',
                        maxWidth: '320px',
                      }}
                    >
                      <FileCard
                        title={folder.name}
                        logoUrl={folder.logo_url}
                        onClick={() => handleFolderCardClick(folder)}
                      />
                    </div>
                  ))}
                </div>

                {/* Dot Indicators */}
                {folders.length > 1 && (
                  <div className="flex justify-center gap-2 mt-6">
                    {folders.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => scrollToSlide(index)}
                        className={`h-2 rounded-full transition-all duration-300 ${
                          currentSlide === index
                            ? 'w-8 bg-white'
                            : 'w-2 bg-white/30'
                        }`}
                        aria-label={`Go to folder ${index + 1}`}
                      />
                    ))}
                  </div>
                )}

              </div>

              {/* Desktop Grid */}
              <div className="hidden sm:grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-x-8 gap-y-12 sm:gap-x-16 sm:gap-y-20 md:gap-x-24 md:gap-y-32 lg:gap-x-32 lg:gap-y-40 px-4 sm:px-8 md:px-12">
                {folders.map((folder) => (
                  <FileCard
                    key={folder.id}
                    title={folder.name}
                    logoUrl={folder.logo_url}
                    onClick={() => handleFolderClick(folder)}
                  />
                ))}
              </div>
            </>
          )}

        </div>
      </div>

      {/* Videos Modal */}
      {selectedFolder &&
        createPortal(
          <AnimatePresence>
            <div className="lightbox-portal">
              <Motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                onClick={handleCloseModal}
                className="fixed inset-0 bg-black/95 overflow-y-auto overscroll-contain"
                style={{
                  top: 0,
                  left: 0,
                  right: 0,
                  bottom: 0,
                  WebkitOverflowScrolling: 'touch',
                }}
              >
                <div className="min-h-full flex items-center justify-center p-4 sm:p-6 md:p-8">

                  <Motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 20 }}
                    transition={{ duration: 0.2 }}
                    onClick={(e) => e.stopPropagation()}
                    className="relative bg-zinc-900 border-2 border-white/10 rounded-2xl md:rounded-3xl p-5 sm:p-8 md:p-10 max-w-6xl w-full my-4 md:my-8 shadow-2xl max-h-[90vh] overflow-y-auto overscroll-contain"
                  >
                    {/* Close */}
                    <button
                      onClick={handleCloseModal}
                      className="sticky top-0 md:absolute md:top-6 md:right-6 ml-auto mb-4 md:mb-0 w-10 h-10 md:w-11 md:h-11 rounded-full bg-white/10 hover:bg-white/20 active:bg-white/30 text-white flex items-center justify-center z-20 transition-colors duration-200 border border-white/10"
                    >
                      <X size={20} />
                    </button>

                    {/* Title */}
                    <h2 className="text-2xl sm:text-3xl font-bold text-white mb-2">
                      {selectedFolder.name}
                    </h2>

                    <p className="text-gray-400 mb-8">
                      {videos.length} videos
                    </p>

                    {/* Videos */}
                    {loadingVideos ? (
                      <p className="text-center text-gray-400 py-12">
                        Loading...
                      </p>
                    ) : videos.length === 0 ? (
                      <p className="text-center text-gray-400 py-12">
                        No videos yet
                      </p>
                    ) : (
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                        {videos.map((video, i) => (
                          <Motion.div
                            key={video.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{
                              delay: i * 0.03,
                              duration: 0.2,
                            }}
                            onClick={() =>
                              handleVideoClick(video.video_url)
                            }
                            className="group cursor-pointer bg-white/5 border-2 border-white/10 rounded-xl md:rounded-2xl overflow-hidden hover:border-white/30 hover:shadow-xl hover:shadow-white/5 transition-all duration-200"
                          >
                            {/* Thumbnail */}
                            <div className="aspect-video bg-zinc-800 relative overflow-hidden">
                              {video.thumbnail_url ? (
                                <img
                                  src={video.thumbnail_url}
                                  alt={video.title}
                                  className="w-full h-full object-cover sm:group-hover:scale-105 transition-transform duration-300 ease-out"
                                />
                              ) : (
                                <div className="w-full h-full flex items-center justify-center">
                                  <Play
                                    size={48}
                                    className="text-white/20"
                                  />
                                </div>
                              )}

                              {/* Play Overlay */}
                              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                <Motion.div
                                  initial={false}
                                  whileHover={{ scale: 1.15 }}
                                  className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center border-2 border-white/40 shadow-lg"
                                >
                                  <Play
                                    size={28}
                                    className="text-white ml-1"
                                    fill="white"
                                  />
                                </Motion.div>
                              </div>
                            </div>

                            {/* Video Title */}
                            <div className="p-4">
                              <h3 className="text-white font-semibold truncate">
                                {video.title}
                              </h3>
                            </div>
                          </Motion.div>
                        ))}
                      </div>
                    )}

                  </Motion.div>
                </div>
              </Motion.div>
            </div>
          </AnimatePresence>,
          document.body
        )}

      <style jsx>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </section>
  );
};

export default MyWorks;
