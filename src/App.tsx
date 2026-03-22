import React, { useState, useRef, useEffect } from 'react';
import WelcomeScreen from './components/WelcomeScreen';
import MonogramScreen from './components/MonogramScreen';
import ScratchScreen from './components/ScratchScreen';
import CountdownScreen from './components/CountdownScreen';
import FinalScreen from './components/FinalScreen';
import AudioPlayer from './components/AudioPlayer';

export default function App() {
  const [isAudioPlaying, setIsAudioPlaying] = useState(false); // Wait for scroll
  const [isIntroDone, setIsIntroDone] = useState(false);
  const bgVideoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (bgVideoRef.current) {
      if (isIntroDone) {
        bgVideoRef.current.play().catch(e => console.log("BG Video play failed", e));
      } else {
        bgVideoRef.current.pause();
      }
    }
  }, [isIntroDone]);

  const toggleAudio = () => {
    setIsAudioPlaying(!isAudioPlaying);
  };

  const handleStart = () => {
    setIsAudioPlaying(true);
  };

  return (
    <div className="relative w-full text-[var(--color-primary)] overflow-x-hidden">
      {/* Global Background Video */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <video
          ref={bgVideoRef}
          className="absolute inset-0 w-full h-full object-cover"
          loop
          muted
          playsInline
          preload="auto"
          src="/assets/background.mp4"
        />
        {/* Light overlay to make the video subtle and not overpowering */}
        <div className="absolute inset-0 bg-[var(--color-beige)]/85 backdrop-blur-[2px]" />
      </div>

      {/* Global Royal Door/Arch Background (Optional subtle pattern) */}
      <div className="fixed inset-0 z-0 pointer-events-none flex items-center justify-center overflow-hidden opacity-[0.04]">
        <div className="w-[85%] max-w-md h-[90vh] border-[12px] border-[var(--color-gold)] rounded-t-[500px] flex items-center justify-center mt-10 bg-royal-pattern overflow-hidden">
           <div className="w-[90%] h-[96%] border-[4px] border-[var(--color-gold)] rounded-t-[400px]" />
        </div>
      </div>
      
      <div className="relative z-10">
        <AudioPlayer isPlaying={isAudioPlaying} onToggle={toggleAudio} />
        <WelcomeScreen onStart={handleStart} onComplete={() => setIsIntroDone(true)} />
        <MonogramScreen />
        <ScratchScreen />
        <CountdownScreen />
        <FinalScreen />
      </div>
    </div>
  );
}
