import React, { useState, useRef, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Play, Pause, Rewind, Volume2, VolumeX, Download, Loader2 } from 'lucide-react';

const Gallery = ({ mediaItems }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [isBuffering, setIsBuffering] = useState(false);

  const videoRef = useRef(null);
  const touchStartX = useRef(0);
  const autoplayRef = useRef(null);

  const currentMedia = mediaItems[currentIndex];
  const isVideo = currentMedia?.type === 'video';

  const goToNext = () => {
    setCurrentIndex(prev => (prev + 1) % mediaItems.length);
  };

  const goToPrev = () => {
    setCurrentIndex(prev => (prev === 0 ? mediaItems.length - 1 : prev - 1));
  };

  useEffect(() => {
    if (!isVideo && mediaItems.length > 1) {
      autoplayRef.current = setInterval(goToNext, 5000);
    } else {
      clearInterval(autoplayRef.current);
    }
    return () => clearInterval(autoplayRef.current);
  }, [currentIndex, isVideo, mediaItems.length]);

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    const touchEndX = e.changedTouches[0].clientX;
    const diff = touchStartX.current - touchEndX;
    if (diff > 50) goToNext();
    if (diff < -50) goToPrev();
  };

  // Video Controls
  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const rewind5s = () => {
    if (videoRef.current) {
      videoRef.current.currentTime = Math.max(0, videoRef.current.currentTime - 5);
    }
  };

  const handleTimeUpdate = () => {
    if (videoRef.current) {
      const { currentTime, duration } = videoRef.current;
      setProgress((currentTime / duration) * 100);
      setCurrentTime(currentTime);
      setDuration(duration || 0);
    }
  };

  const formatTime = (timeInSeconds) => {
    if (!timeInSeconds || isNaN(timeInSeconds)) return '0:00';
    const m = Math.floor(timeInSeconds / 60);
    const s = Math.floor(timeInSeconds % 60);
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  const handleSeek = (e) => {
    if (videoRef.current) {
      const rect = e.currentTarget.getBoundingClientRect();
      const pos = (e.clientX - rect.left) / rect.width;
      videoRef.current.currentTime = pos * videoRef.current.duration;
    }
  };

  if (!mediaItems || mediaItems.length === 0) return null;

  return (
    <div 
      className="gallery-container"
      style={{
        width: '100%',
        aspectRatio: '16 / 9',
        backgroundColor: '#000',
        position: 'relative',
        overflow: 'hidden',
        borderTopLeftRadius: '16px',
        borderTopRightRadius: '16px'
      }}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <div style={{
        display: 'flex',
        width: `${mediaItems.length * 100}%`,
        height: '100%',
        transition: 'transform 0.4s ease-in-out',
        transform: `translateX(-${(currentIndex / mediaItems.length) * 100}%)`
      }}>
        {mediaItems.map((media, idx) => (
          <div key={idx} style={{ width: `${100 / mediaItems.length}%`, height: '100%', position: 'relative' }}>
            {media.type === 'video' ? (
              <video
                ref={currentIndex === idx ? videoRef : null}
                src={media.src}
                style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                onTimeUpdate={handleTimeUpdate}
                onWaiting={() => setIsBuffering(true)}
                onPlaying={() => setIsBuffering(false)}
                onClick={togglePlay}
                loop
              />
            ) : (
              <img src={media.src} alt="Gallery" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            )}
          </div>
        ))}
      </div>

      {mediaItems.length > 1 && (
        <>
          <button className="gallery-nav left" onClick={goToPrev}>
            <ChevronLeft size={24} />
          </button>
          <button className="gallery-nav right" onClick={goToNext}>
            <ChevronRight size={24} />
          </button>

          <div className="gallery-dots">
            {mediaItems.map((_, idx) => (
              <div 
                key={idx} 
                className={`dot ${currentIndex === idx ? 'active' : ''}`}
                onClick={() => setCurrentIndex(idx)}
              />
            ))}
          </div>
        </>
      )}

      {isVideo && (
        <div className="video-controls">
          {/* Progress Bar */}
          <div className="progress-container" onClick={handleSeek}>
            <div className="progress-bar" style={{ width: `${progress}%` }}></div>
          </div>
          
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '8px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <button onClick={togglePlay} className="control-btn" title="Play/Pause">
                {isPlaying ? <Pause size={18} /> : <Play size={18} />}
              </button>
              <button onClick={rewind5s} className="control-btn" title="Rewind 5s">
                <Rewind size={18} />
              </button>
              <div className="control-btn vol-control" onClick={toggleMute} title="Mute/Unmute">
                {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
              </div>
              <span style={{ fontSize: '0.8rem', color: '#fff', fontVariantNumeric: 'tabular-nums' }}>
                {formatTime(currentTime)} / {formatTime(duration)}
              </span>
            </div>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              {isBuffering && <Loader2 size={18} className="spinner" style={{ color: 'var(--primary-sky)' }} />}
              <a href={currentMedia.src} download className="control-btn" title="Download">
                <Download size={18} />
              </a>
            </div>
          </div>
        </div>
      )}

      <style>{`
        .gallery-nav {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          background: rgba(0,0,0,0.4);
          color: white;
          padding: 8px;
          border-radius: 50%;
          backdrop-filter: blur(4px);
          transition: background 0.2s, transform 0.2s;
          z-index: 10;
        }
        .gallery-nav:hover {
          background: rgba(0,0,0,0.7);
        }
        .gallery-nav.left { left: 16px; }
        .gallery-nav.right { right: 16px; }

        .gallery-dots {
          position: absolute;
          bottom: 16px;
          left: 50%;
          transform: translateX(-50%);
          display: flex;
          gap: 8px;
          z-index: 10;
        }
        .dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: rgba(255,255,255,0.4);
          transition: all 0.3s;
          cursor: pointer;
        }
        .dot.active {
          width: 24px;
          border-radius: 4px;
          background: var(--primary-sky);
        }

        .video-controls {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          background: linear-gradient(transparent, rgba(0,0,0,0.8));
          padding: 24px 16px 12px;
          opacity: 0;
          transition: opacity 0.3s;
          z-index: 20;
        }
        .gallery-container:hover .video-controls {
          opacity: 1;
        }
        
        .progress-container {
          width: 100%;
          height: 4px;
          background: rgba(255,255,255,0.2);
          cursor: pointer;
          border-radius: 2px;
          overflow: hidden;
        }
        .progress-bar {
          height: 100%;
          background: var(--primary-purple);
          transition: width 0.1s linear;
        }

        .control-btn {
          color: white;
          opacity: 0.8;
          transition: all 0.2s;
        }
        .control-btn:hover {
          opacity: 1;
          transform: scale(1.1);
        }

        @keyframes spin {
          to { transform: rotate(360deg); }
        }
        .spinner {
          animation: spin 1s linear infinite;
        }

        @media (max-width: 640px) {
          .video-controls { opacity: 1; padding: 16px 12px 10px; }
          .control-btn { padding: 4px; }
        }
      `}</style>
    </div>
  );
};

export default Gallery;
