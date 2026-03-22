import React from 'react';
import { motion } from 'motion/react';

export default function InvitationScreen() {
  const containerVariants: any = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.4,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants: any = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  return (
    <div className="relative w-full min-h-screen flex flex-col items-center justify-center p-8 text-center bg-[var(--color-beige)] overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-64 bg-gradient-to-b from-[var(--color-cream)]/40 to-transparent" />
      <div className="absolute bottom-0 left-0 w-full h-64 bg-gradient-to-t from-[var(--color-gold-light)]/40 to-transparent" />
      
      {/* Royal Filigree Corners */}
      <div className="absolute top-0 left-0 w-64 h-64 opacity-20 pointer-events-none">
        <svg viewBox="0 0 200 200" className="w-full h-full text-[var(--color-gold)] fill-current">
          <path d="M0,0 L200,0 Q100,0 0,100 Z" />
          <path d="M20,20 Q100,20 20,100" fill="none" stroke="currentColor" strokeWidth="2" />
          <circle cx="30" cy="30" r="5" />
          <circle cx="60" cy="20" r="3" />
          <circle cx="20" cy="60" r="3" />
        </svg>
      </div>
      <div className="absolute bottom-0 right-0 w-64 h-64 opacity-20 pointer-events-none transform rotate-180">
        <svg viewBox="0 0 200 200" className="w-full h-full text-[var(--color-gold)] fill-current">
          <path d="M0,0 L200,0 Q100,0 0,100 Z" />
          <path d="M20,20 Q100,20 20,100" fill="none" stroke="currentColor" strokeWidth="2" />
          <circle cx="30" cy="30" r="5" />
          <circle cx="60" cy="20" r="3" />
          <circle cx="20" cy="60" r="3" />
        </svg>
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="z-10 max-w-lg mx-auto flex flex-col items-center glass-panel p-10 rounded-3xl shadow-xl border border-[var(--color-gold)]/30"
      >
        <motion.p variants={itemVariants} className="text-sm md:text-base font-sans tracking-[0.2em] uppercase text-[var(--color-gold)] mb-6 font-semibold">
          You Are Invited To Celebrate
        </motion.p>
        
        <motion.p variants={itemVariants} className="text-sm md:text-base font-sans tracking-[0.2em] uppercase text-[var(--color-gold)] mb-8 font-semibold">
          The Wedding Of
        </motion.p>

        <motion.h1 variants={itemVariants} className="font-script italic text-6xl md:text-7xl lg:text-8xl text-[var(--color-primary)] mb-8 leading-tight">
          Anushka<br />
          <span className="text-4xl md:text-5xl text-[var(--color-gold)]">&amp;</span><br />
          Martand
        </motion.h1>

        <motion.p variants={itemVariants} className="text-lg md:text-xl leading-relaxed text-[var(--color-primary)]/80 max-w-md mx-auto font-medium">
          Your Presence And Blessings Of Our Beloved Elders Will Make This Auspicious Occasion Even More Special.
        </motion.p>
      </motion.div>
    </div>
  );
}
