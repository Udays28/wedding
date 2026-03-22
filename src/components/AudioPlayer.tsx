import React, { useEffect, useRef } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

interface AudioPlayerProps {
  isPlaying: boolean;
  onToggle: () => void;
}

export default function AudioPlayer({ isPlaying, onToggle }: AudioPlayerProps) {
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        const playPromise = audioRef.current.play();
        if (playPromise !== undefined) {
          playPromise.catch(e => {
            console.log("Auto-play prevented by browser. Waiting for user interaction.", e);
            
            // If blocked, wait for the next physical interaction to try again
            const playOnInteract = () => {
              if (isPlaying && audioRef.current) {
                audioRef.current.play().catch(() => {});
              }
              window.removeEventListener('click', playOnInteract);
              window.removeEventListener('touchstart', playOnInteract);
            };
            
            window.addEventListener('click', playOnInteract);
            window.addEventListener('touchstart', playOnInteract);
          });
        }
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying]);

  return (
    <div className="fixed top-6 right-6 z-50">
      <button
        onClick={onToggle}
        className="p-3 rounded-full bg-white/50 backdrop-blur-md border border-[var(--color-gold)]/30 text-[var(--color-primary)] shadow-sm transition-all hover:bg-white/80"
        aria-label={isPlaying ? "Mute music" : "Play music"}
      >
        {isPlaying ? <Volume2 size={20} /> : <VolumeX size={20} />}
      </button>
      
      <audio
        ref={audioRef}
        src="/assets/background-music.mp3"
        loop
        preload="auto"
      />
    </div>
  );
}
