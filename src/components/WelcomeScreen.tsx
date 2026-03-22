import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { ChevronDown } from 'lucide-react';

export default function WelcomeScreen({ onStart, onComplete }: { onStart: () => void, onComplete: () => void }) {
  const [hasStarted, setHasStarted] = useState(false);
  const [isFadingOut, setIsFadingOut] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.defaultMuted = true;
      videoRef.current.muted = true;
    }
  }, []);

  useEffect(() => {
    if (hasStarted) {
      if (videoRef.current) {
        videoRef.current.play().catch(e => console.log("Video play failed", e));
      }
    } else {
      document.body.style.overflow = 'hidden';
      window.scrollTo(0, 0);
    }
  }, [hasStarted]);

  useEffect(() => {
    if (isHidden) {
      document.body.style.overflow = 'auto';
    }
  }, [isHidden]);

  useEffect(() => {
    if (hasStarted) return;
    let isTriggered = false;

    const handleStart = () => {
      if (!isTriggered) {
        isTriggered = true;
        setHasStarted(true);
        onStart();
      }
    };

    const handleWheel = (e: WheelEvent) => {
      if (e.deltaY > 0) {
        handleStart();
      }
    };

    let touchStartY = 0;
    const handleTouchStart = (e: TouchEvent) => {
      touchStartY = e.touches[0].clientY;
    };
    
    const handleTouchMove = (e: TouchEvent) => {
      const touchY = e.touches[0].clientY;
      if (touchStartY - touchY > 20) { // Swiped up (scrolled down)
        handleStart();
      }
    };

    window.addEventListener('wheel', handleWheel, { passive: false });
    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: false });
    window.addEventListener('click', handleStart);

    return () => {
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('click', handleStart);
    };
  }, [hasStarted, onStart]);

  const handleVideoEnded = () => {
    setIsFadingOut(true);
    onComplete();
    setTimeout(() => {
      setIsHidden(true);
    }, 1000);
  };

  if (isHidden) return null;

  return (
    <div 
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-black transition-opacity duration-1000 ${isFadingOut ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
    >
      <video
        ref={videoRef}
        className="absolute inset-0 w-full h-full object-cover"
        playsInline
        muted // Muted to allow autoplay on scroll without strict interaction constraints
        onEnded={handleVideoEnded}
        preload="auto"
        src="/assets/background.mp4"
      />

      {/* Overlay gradient for better text visibility */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/60 pointer-events-none" />

      {/* Scroll Indicator (only show when not started) */}
      {!hasStarted && (
        <motion.div
          animate={{ opacity: [0.5, 1, 0.5], y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-30 z-20 flex flex-col items-center text-white cursor-pointer"
        >
          <span className="font-sans text-xs tracking-[0.3em] uppercase mb-2 font-bold bg-black/50 px-6 py-2 rounded-full backdrop-blur-md border border-white/20">
            Tap To Play
          </span>
          <ChevronDown className="bg-black/50 rounded-full p-1 backdrop-blur-md mt-2 border border-white/20" size={32} />
        </motion.div>
      )}

      {/* Skip Button */}
      {hasStarted && !isFadingOut && (
        <button 
          onClick={handleVideoEnded}
          className="absolute top-8 right-8 z-20 text-white/70 hover:text-white font-sans text-xs tracking-widest uppercase bg-black/30 px-4 py-2 rounded-full backdrop-blur-sm border border-white/10 transition-colors"
        >

        </button>
      )}
    </div>
  );
}
