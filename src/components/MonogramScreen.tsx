import React from 'react';
import { motion } from 'motion/react';

export default function MonogramScreen() {
  return (
    <div className="relative w-full min-h-screen bg-transparent flex flex-col items-center justify-center py-20 px-4 overflow-hidden">
      
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-64 bg-gradient-to-b from-white/40 to-transparent pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-full h-64 bg-gradient-to-t from-white/40 to-transparent pointer-events-none" />

      {/* Monogram Container */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="relative w-64 h-48 md:w-80 md:h-64 mb-0 flex flex-col items-center justify-center"
      >
        <img 
          src="/assets/logo.png" 
          alt="M & A Monogram" 
          className="w-full h-full object-contain mix-blend-multiply drop-shadow-sm"
          referrerPolicy="no-referrer"
        />
      </motion.div>

      {/* Invitation Text */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.5 }}
        className="text-center max-w-2xl mx-auto z-10"
      >
        <p className="text-xs md:text-sm font-sans tracking-[0.3em] uppercase text-[var(--color-gold)] font-semibold mb-6">
          You Are Invited To Celebrate
        </p>
        <p className="text-xs md:text-sm font-sans tracking-[0.3em] uppercase text-[var(--color-gold)] font-semibold mb-8">
          The Wedding Of
        </p>
        
        <h1 className="font-script italic text-7xl md:text-8xl text-[var(--color-primary)] mb-8 leading-tight flex flex-col md:flex-row items-center justify-center gap-2 md:gap-6">
          <span>Martand</span>
          <span className="text-[var(--color-gold)] text-5xl md:text-6xl font-light">&amp;</span>
          <span>Anushka</span>
        </h1>
        
        <p className="font-serif italic text-lg md:text-xl leading-relaxed text-[var(--color-gold)] max-w-md mx-auto drop-shadow-sm">
          Your presence and blessings of our beloved elders will make this auspicious occasion even more special.
        </p>
        <br />
        <p className="font-serif italic text-lg md:text-xl leading-relaxed text-[var(--color-primary)] max-w-md mx-auto drop-shadow-sm">
        Please scroll down to continue
        </p>
      </motion.div>

    </div>
  );
}
