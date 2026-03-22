import React from 'react';
import { motion } from 'motion/react';
import { CalendarPlus, Heart } from 'lucide-react';

export default function FinalScreen() {
  const handleAddToCalendar = () => {
    const title = encodeURIComponent("Anushka & Martand Wedding");
    const details = encodeURIComponent("Join us to celebrate the auspicious occasion of our wedding!");
    const location = encodeURIComponent("Mediterranean Villa");
    const startDate = "20260503T100000Z";
    const endDate = "20260503T200000Z";
    
    const googleCalendarUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${startDate}/${endDate}&details=${details}&location=${location}`;
    
    window.open(googleCalendarUrl, '_blank');
  };

  const itemVariants = {
    hidden: { y: 40, opacity: 0 },
    visible: { 
      y: 0, 
      opacity: 1, 
      transition: { 
        duration: 1.2, 
        ease: [0.21, 0.47, 0.32, 0.98] as [number, number, number, number]
      } 
    }
  };

  return (
    <div className="relative w-full min-h-screen flex flex-col items-center justify-center p-8 text-center bg-[var(--color-beige)] overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-cream)]/20 via-transparent to-[var(--color-gold-light)]/20" />
      
      {/* Royal Filigree Corners */}
      <div className="absolute top-0 right-0 w-64 h-64 opacity-10 pointer-events-none transform rotate-90">
        <svg viewBox="0 0 200 200" className="w-full h-full text-[var(--color-gold)] fill-current">
          <path d="M0,0 L200,0 Q100,0 0,100 Z" />
          <path d="M20,20 Q100,20 20,100" fill="none" stroke="currentColor" strokeWidth="2" />
          <circle cx="30" cy="30" r="5" />
          <circle cx="60" cy="20" r="3" />
          <circle cx="20" cy="60" r="3" />
        </svg>
      </div>
      <div className="absolute bottom-0 left-0 w-64 h-64 opacity-10 pointer-events-none transform -rotate-90">
        <svg viewBox="0 0 200 200" className="w-full h-full text-[var(--color-gold)] fill-current">
          <path d="M0,0 L200,0 Q100,0 0,100 Z" />
          <path d="M20,20 Q100,20 20,100" fill="none" stroke="currentColor" strokeWidth="2" />
          <circle cx="30" cy="30" r="5" />
          <circle cx="60" cy="20" r="3" />
          <circle cx="20" cy="60" r="3" />
        </svg>
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1.5, ease: [0.21, 0.47, 0.32, 0.98] as [number, number, number, number] }}
        className="z-10 flex flex-col items-center glass-panel p-12 rounded-[3rem] shadow-2xl border border-[var(--color-gold)]/30 max-w-md w-full"
      >
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.2,
                delayChildren: 0.3,
              }
            }
          }}
          className="flex flex-col items-center w-full"
        >
          <motion.div variants={itemVariants}>
            <Heart className="text-[var(--color-gold)] w-12 h-12 mb-8 mx-auto" strokeWidth={1.5} />
          </motion.div>
          
          <motion.h2 variants={itemVariants} className="font-script italic text-4xl md:text-5xl text-[var(--color-primary)] mb-6 leading-tight flex flex-col items-center gap-3">
            <span>Save The Date</span>
            <span className="text-[var(--color-gold)] text-3xl md:text-4xl font-light">&amp;</span>
            <span className="text-3xl md:text-4xl">Celebrate With Us</span>
          </motion.h2>

          <motion.div variants={itemVariants} className="relative mb-12 group mt-4">
            {/* Background shadow/offset for stacked paper effect */}
            <div className="absolute inset-0 bg-[var(--color-gold)]/20 rounded-2xl transform rotate-3 translate-x-1 translate-y-1 transition-transform duration-500 group-hover:rotate-6 group-hover:translate-x-2 group-hover:translate-y-2"></div>
            
            {/* Main Calendar Card */}
            <div className="relative flex flex-col items-center bg-white rounded-2xl shadow-xl border border-[var(--color-gold)]/30 overflow-hidden w-48 md:w-56 transform -rotate-2 transition-transform duration-500 group-hover:rotate-0">
              {/* Calendar Header */}
              <div className="bg-[var(--color-primary)] w-full py-3 flex items-center justify-center border-b-2 border-[var(--color-gold)]">
                <span className="text-[var(--color-gold)] font-sans tracking-[0.3em] uppercase text-xs md:text-sm font-semibold">
                  May 2026
                </span>
              </div>
              
              {/* Calendar Body */}
              <div className="py-6 flex flex-col items-center justify-center bg-gradient-to-b from-white to-[var(--color-cream)] w-full">
                <span className="text-6xl md:text-7xl font-serif text-[var(--color-primary)] mb-2 drop-shadow-sm">
                  03
                </span>
                <div className="flex items-center gap-3">
                  <div className="h-[1px] w-6 bg-[var(--color-gold)]/50"></div>
                  <span className="text-xs md:text-sm font-sans tracking-widest text-[var(--color-primary)]/60 uppercase font-medium">
                    Sunday
                  </span>
                  <div className="h-[1px] w-6 bg-[var(--color-gold)]/50"></div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.button
            variants={itemVariants}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleAddToCalendar}
            className="group flex items-center justify-center gap-3 w-full px-8 py-4 bg-[var(--color-primary)] text-white rounded-full font-sans text-sm tracking-widest uppercase shadow-lg hover:shadow-xl transition-all"
          >
            <CalendarPlus size={18} className="text-[var(--color-gold)]" />
            Add To Calendar
          </motion.button>
        </motion.div>
      </motion.div>
    </div>
  );
}
