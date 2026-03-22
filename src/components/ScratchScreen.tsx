import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import confetti from 'canvas-confetti';
import { Landmark } from 'lucide-react';

const ScratchCard = ({ revealText, onScratchComplete }: { revealText: string, onScratchComplete: () => void }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isScratched, setIsScratched] = useState(false);
  const isDrawing = useRef(false);
  const lastPos = useRef<{x: number, y: number} | null>(null);

  // Dynamic completion tracking
  const scratchedCells = useRef(new Set<string>());
  const scratchStart = useRef<number>(0);
  const scratchDistance = useRef<number>(0);
  const GRID_COLS = 8;
  const GRID_ROWS = 10;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // CRITICAL FIX: Reset composite operation for React Strict Mode double-invocation
    ctx.globalCompositeOperation = 'source-over';
    ctx.globalAlpha = 1;

    // Create premium metallic gradient
    const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    gradient.addColorStop(0, '#BF953F');
    gradient.addColorStop(0.25, '#FCF6BA');
    gradient.addColorStop(0.5, '#B38728');
    gradient.addColorStop(0.75, '#FBF5B7');
    gradient.addColorStop(1, '#AA771C');

    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Add subtle shine instead of noisy texture
    const shine = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    shine.addColorStop(0, 'rgba(255,255,255,0)');
    shine.addColorStop(0.5, 'rgba(255,255,255,0.3)');
    shine.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = shine;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Add "SCRATCH" text overlay
    ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
    ctx.font = 'bold 22px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.letterSpacing = '2px';
    ctx.fillText('SCRATCH', canvas.width / 2, canvas.height / 2);

    // Setup for scratching
    ctx.globalCompositeOperation = 'destination-out';
    ctx.lineWidth = 60; // Thicker brush for easier and faster scratching
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
  }, []);

  const getCoordinates = (e: any, canvasElement: HTMLCanvasElement) => {
    const target = (canvasElement && typeof canvasElement.getBoundingClientRect === 'function') 
      ? canvasElement 
      : (e.currentTarget || e.target) as HTMLCanvasElement;
      
    if (!target || typeof target.getBoundingClientRect !== 'function') {
      return { x: 0, y: 0 };
    }

    const rect = target.getBoundingClientRect();
    const scaleX = target.width / rect.width;
    const scaleY = target.height / rect.height;
    let clientX = 0, clientY = 0;

    if (e.touches && e.touches.length > 0) {
      clientX = e.touches[0].clientX;
      clientY = e.touches[0].clientY;
    } else if (e.changedTouches && e.changedTouches.length > 0) {
      clientX = e.changedTouches[0].clientX;
      clientY = e.changedTouches[0].clientY;
    } else if (e.clientX !== undefined && e.clientY !== undefined) {
      clientX = e.clientX;
      clientY = e.clientY;
    }

    return {
      x: (clientX - rect.left) * scaleX,
      y: (clientY - rect.top) * scaleY
    };
  };

  const markCell = (x: number, y: number, canvas: HTMLCanvasElement) => {
    const col = Math.floor((x / canvas.width) * GRID_COLS);
    const row = Math.floor((y / canvas.height) * GRID_ROWS);
    if (col >= 0 && col < GRID_COLS && row >= 0 && row < GRID_ROWS) {
      scratchedCells.current.add(`${col}-${row}`);
    }
  };

  const startDrawing = (e: any) => {
    if (isScratched) return;
    isDrawing.current = true;
    
    if (scratchStart.current === 0) {
      scratchStart.current = Date.now();
    }

    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const pos = getCoordinates(e, canvas);
    lastPos.current = pos;

    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.beginPath();
      ctx.arc(pos.x, pos.y, ctx.lineWidth / 2, 0, Math.PI * 2);
      ctx.fill();
    }
    markCell(pos.x, pos.y, canvas);
  };

  const stopDrawing = () => {
    isDrawing.current = false;
    lastPos.current = null;
    checkCompletion();
  };

  const handleScratch = (e: any) => {
    if (!isDrawing.current || isScratched) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const currentPos = getCoordinates(e, canvas);
    
    if (lastPos.current) {
      ctx.beginPath();
      ctx.moveTo(lastPos.current.x, lastPos.current.y);
      ctx.lineTo(currentPos.x, currentPos.y);
      ctx.stroke();

      // Track distance for speed calculation
      const dx = currentPos.x - lastPos.current.x;
      const dy = currentPos.y - lastPos.current.y;
      scratchDistance.current += Math.sqrt(dx * dx + dy * dy);
    }

    lastPos.current = currentPos;
    markCell(currentPos.x, currentPos.y, canvas);
    
    // Check completion periodically (approx 10% of frames) to keep it responsive
    if (Math.random() > 0.9) {
      checkCompletion();
    }
  };

  const checkCompletion = () => {
    if (isScratched) return;
    const canvas = canvasRef.current;
    if (!canvas) return;

    const density = scratchedCells.current.size / (GRID_COLS * GRID_ROWS);

    // Require only 12% density for a smoother, faster reveal.
    const threshold = 0.12;

    if (density > threshold) {
      setIsScratched(true);
      onScratchComplete();
      // Smoothly clear the rest
      canvas.style.transition = 'opacity 0.8s ease-out';
      canvas.style.opacity = '0';
    }
  };

  // Custom coin cursor SVG
  const coinCursor = `url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32"><circle cx="16" cy="16" r="14" fill="%23FFD700" stroke="%23DAA520" stroke-width="2"/><circle cx="16" cy="16" r="10" fill="none" stroke="%23DAA520" stroke-width="1" stroke-dasharray="2 2"/><text x="16" y="21" font-family="serif" font-size="14" font-weight="bold" fill="%23DAA520" text-anchor="middle">₹</text></svg>') 16 16, pointer`;

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="relative w-28 h-28 md:w-36 md:h-36 rounded-full overflow-hidden shadow-[0_10px_30px_-10px_rgba(0,0,0,0.2)] border-[6px] border-white bg-white group">
        <div className="absolute inset-0 flex items-center justify-center bg-[var(--color-beige)] text-[var(--color-primary)] font-serif text-5xl md:text-6xl font-bold shadow-inner">
          {revealText}
        </div>
        <canvas
          ref={canvasRef}
          width={200}
          height={200}
          className={`absolute inset-0 w-full h-full touch-none z-10 ${isScratched ? 'pointer-events-none' : ''}`}
          style={{ cursor: isScratched ? 'default' : coinCursor }}
          onMouseDown={startDrawing}
          onMouseUp={stopDrawing}
          onMouseMove={handleScratch}
          onMouseLeave={stopDrawing}
          onTouchStart={startDrawing}
          onTouchEnd={stopDrawing}
          onTouchMove={handleScratch}
        />
      </div>
    </div>
  );
};

export default function ScratchScreen() {
  const [scratchedCount, setScratchedCount] = useState(0);
  const [isRevealed, setIsRevealed] = useState(false);

  const triggerReveal = () => {
    setIsRevealed(true);
    
    // Elegant, slow-falling gold confetti from the top
    const defaults = {
      colors: ['#C5A059', '#D4AF37', '#F3E5AB', '#FFFFFF'],
      ticks: 400, // Last longer on screen
      gravity: 0.5, // Fall slower
      decay: 0.94, // Float more naturally
      scalar: 1.2, // Slightly larger flakes
      zIndex: 50
    };

    // Left gentle burst from top
    confetti({
      ...defaults,
      particleCount: 50,
      angle: 270,
      spread: 90,
      origin: { x: 0.2, y: -0.1 }
    });

    // Right gentle burst from top
    confetti({
      ...defaults,
      particleCount: 50,
      angle: 270,
      spread: 90,
      origin: { x: 0.8, y: -0.1 }
    });

    // Center slow pop from top
    setTimeout(() => {
      confetti({
        ...defaults,
        particleCount: 80,
        angle: 270,
        spread: 120,
        origin: { x: 0.5, y: -0.1 },
        gravity: 0.3, // Even slower fall for the center
      });
    }, 500);
  };

  const handleScratchComplete = () => {
    setScratchedCount(prev => {
      const newCount = prev + 1;
      if (newCount === 3) {
        triggerReveal();
      }
      return newCount;
    });
  };

  return (
    <div className="relative w-full min-h-screen flex flex-col items-center justify-center p-8 text-center bg-transparent overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-64 bg-gradient-to-b from-white/40 to-transparent" />
      <div className="absolute bottom-0 left-0 w-full h-64 bg-gradient-to-t from-white/40 to-transparent" />
      
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1 }}
        className="mb-16 z-10 flex flex-col items-center"
      >
        <p className="font-sans text-xs md:text-sm tracking-[0.2em] uppercase text-[var(--color-gold)] font-bold mb-8">
          Scratch all three circles to continue
        </p>
        <img 
          src="/assets/logo.png" 
          alt="Monogram Logo" 
          className="w-32 h-32 md:w-48 md:h-48 mb-6 object-contain mix-blend-multiply drop-shadow-md"
          referrerPolicy="no-referrer"
        />
        <h3 className="font-script text-5xl md:text-6xl text-[var(--color-primary)] mb-4">
          Reveal
        </h3>
        <h2 className="font-sans text-xs md:text-sm tracking-[0.3em] uppercase text-[var(--color-gold)] font-bold">
          Scratch To Discover The Date
        </h2>
      </motion.div>

      <div className="flex gap-4 md:gap-8 mb-16 z-10">
        <ScratchCard revealText="03" onScratchComplete={handleScratchComplete} />
        <ScratchCard revealText="May" onScratchComplete={handleScratchComplete} />
        <ScratchCard revealText="2026" onScratchComplete={handleScratchComplete} />
      </div>

      <div className="h-40 flex items-center justify-center z-10 mt-4">
        {isRevealed && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="relative flex flex-col items-center px-4 py-8"
          >
            <motion.h1 
              animate={{ scale: [1, 1.02, 1] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="font-script italic text-6xl md:text-8xl text-[var(--color-gold)] text-center leading-tight drop-shadow-lg"
            >
              We're Getting <br className="md:hidden" />
              Married!
            </motion.h1>
          </motion.div>
        )}
      </div>
    </div>
  );
}
