import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { differenceInDays, differenceInHours, differenceInMinutes, differenceInSeconds } from 'date-fns';
import { MapPin, ChevronLeft, ChevronRight } from 'lucide-react';

const TimeUnit = ({ value, label }: { value: number, label: string }) => (
  <div className="flex flex-col items-center justify-center w-16 h-20 md:w-24 md:h-28 bg-white/50 backdrop-blur-sm rounded-xl shadow-sm border border-[var(--color-gold)]/20">
    <motion.span
      key={value}
      initial={{ y: -5, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="font-serif text-3xl md:text-4xl text-[var(--color-primary)] font-medium mb-1"
    >
      {value.toString().padStart(2, '0')}
    </motion.span>
    <span className="font-sans text-[10px] md:text-xs uppercase tracking-widest text-[var(--color-gold)]">
      {label}
    </span>
  </div>
);

const VENUE_IMAGES = [
  "/assets/venue-1.jpg",
  "/assets/venue-2.jpg",
  "/assets/venue-3.jpg"
];

export default function CountdownScreen() {
  const targetDate = new Date('2026-05-03T10:00:00Z');
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % VENUE_IMAGES.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + VENUE_IMAGES.length) % VENUE_IMAGES.length);
  };

  useEffect(() => {
    const slideInterval = setInterval(nextImage, 4000);
    return () => clearInterval(slideInterval);
  }, []);

  const calculateTimeLeft = () => {
    const now = new Date();
    const totalSeconds = differenceInSeconds(targetDate, now);
    
    if (totalSeconds <= 0) {
      return { days: 0, hours: 0, minutes: 0, seconds: 0 };
    }

    const days = differenceInDays(targetDate, now);
    const hours = differenceInHours(targetDate, now) % 24;
    const minutes = differenceInMinutes(targetDate, now) % 60;
    const seconds = totalSeconds % 60;

    return { days, hours, minutes, seconds };
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative w-full min-h-screen flex flex-col items-center justify-center p-8 bg-transparent overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-64 bg-gradient-to-b from-white/40 to-transparent" />
      <div className="absolute bottom-0 left-0 w-full h-64 bg-gradient-to-t from-white/40 to-transparent" />
      
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1 }}
        className="z-10 flex flex-col items-center w-full max-w-lg bg-white/40 backdrop-blur-md p-8 md:p-12 rounded-3xl border border-white/50 shadow-xl"
      >
       
       <h2 className="font-script italic text-4xl md:text-5xl text-[var(--color-primary)] mb-16 text-center">
  Countdown Begins
</h2>

        <div className="flex gap-2 md:gap-4 mb-6">
          <TimeUnit value={timeLeft.days} label="Days" />
          <TimeUnit value={timeLeft.hours} label="Hours" />
          <TimeUnit value={timeLeft.minutes} label="Mins" />
          <TimeUnit value={timeLeft.seconds} label="Secs" />
        </div>

        <p className="font-script italic text-2xl md:text-3xl text-[var(--color-primary)] mb-16 text-center">
          until the big day
        </p>

        {/* Image Carousel */}
        <div className="relative w-full max-w-sm mx-auto mb-8 rounded-2xl overflow-hidden shadow-lg border-4 border-white h-48 md:h-56 group">
          <AnimatePresence mode="wait">
            <motion.img
              key={currentImageIndex}
              src={VENUE_IMAGES[currentImageIndex]}
              alt={`Venue image ${currentImageIndex + 1}`}
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8, ease: "easeInOut" }}
              className="absolute inset-0 w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </AnimatePresence>
          
          {/* Carousel Controls */}
          <div className="absolute inset-0 flex items-center justify-between px-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <button 
              onClick={prevImage}
              className="p-1 rounded-full bg-white/50 backdrop-blur-sm text-[var(--color-primary)] hover:bg-white transition-colors"
            >
              <ChevronLeft size={20} />
            </button>
            <button 
              onClick={nextImage}
              className="p-1 rounded-full bg-white/50 backdrop-blur-sm text-[var(--color-primary)] hover:bg-white transition-colors"
            >
              <ChevronRight size={20} />
            </button>
          </div>

          {/* Carousel Indicators */}
          <div className="absolute bottom-3 left-0 right-0 flex justify-center gap-1.5 z-10">
            {VENUE_IMAGES.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentImageIndex(idx)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  idx === currentImageIndex ? 'bg-white w-4' : 'bg-white/50'
                }`}
              />
            ))}
          </div>
        </div>

        <p className="font-sans text-xs md:text-sm tracking-[0.3em] uppercase text-[var(--color-gold)] font-bold mb-4 text-center">
          The Celebration Will Take Place At
        </p>

        <h2 className="font-script text-4xl md:text-5xl text-[var(--color-primary)] mb-2 text-center leading-tight">
         Orchha Palace Hotel & Convention Centre
        </h2>

        <p className="font-sans text-sm md:text-base tracking-[0.2em] uppercase text-[var(--color-primary)]/80 text-center mb-8">
          Orchha
        </p>

        <a 
          href=" https://maps.app.goo.gl/Zsmv5g2c5U5rW5kh7?g_st=iw" 
          target="_blank" 
          rel="noopener noreferrer"
          className="flex items-center gap-2 px-6 py-3 bg-[var(--color-gold)] text-white rounded-full font-sans text-xs tracking-widest uppercase hover:bg-[var(--color-primary)] transition-colors shadow-md"
        >
          <MapPin size={16} />
          View on Map
        </a>
      </motion.div>
    </div>
  );
}
