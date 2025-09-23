'use client';

import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  SkipBack,
  SkipForward,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { viennaLyrics } from '@/app/data/viennaLyrics';

export default function KaraokePlayerFresita() {
  const lineRefs = useRef<(HTMLParagraphElement | null)[]>([]); // <- NUEVO
  const audioRef = useRef<HTMLAudioElement>(null);
  const [currentLine, setCurrentLine] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [volume, setVolume] = useState(1);

  // Auto-scroll a la línea actual (igual que en David)
  useEffect(() => {
    const el = lineRefs.current[currentLine];
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, [currentLine]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const onLoaded = () => setDuration(audio.duration);
    const onTimeUpdate = () => setCurrentTime(audio.currentTime);

    audio.addEventListener('loadedmetadata', onLoaded);
    audio.addEventListener('timeupdate', onTimeUpdate);
    return () => {
      audio.removeEventListener('loadedmetadata', onLoaded);
      audio.removeEventListener('timeupdate', onTimeUpdate);
    };
  }, []);

  useEffect(() => {
    let raf = 0;
    const tick = () => {
      const t = audioRef.current?.currentTime ?? 0;
      const idx = viennaLyrics.findIndex((line, i) => {
        const next = viennaLyrics[i + 1];
        return next ? t >= line.time && t < next.time : t >= line.time;
      });
      if (idx !== -1 && idx !== currentLine) setCurrentLine(idx);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [currentLine]);

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;
    isPlaying ? audio.pause() : audio.play();
    setIsPlaying(!isPlaying);
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseFloat(e.target.value);
    if (audioRef.current) {
      audioRef.current.currentTime = value;
      setCurrentTime(value);
    }
  };

  const handleVolume = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseFloat(e.target.value);
    setVolume(value);
    if (audioRef.current) audioRef.current.volume = value;
  };

  const formatTime = (time: number) => {
    const m = Math.floor(time / 60).toString().padStart(2, '0');
    const s = Math.floor(time % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  return (
    <div className="flex flex-col items-center w-full max-w-md mx-auto py-12 px-4 space-y-6 bg-purple-100 min-h-screen">
      <audio ref={audioRef} src="/audio/vienna.mp3" preload="metadata" />

      {/* Controles */}
      <div className="w-full flex flex-col gap-3 bg-white/40 p-6 rounded-xl shadow-md">
        <div className="flex items-center justify-center gap-6">
          <button onClick={() => (audioRef.current!.currentTime -= 10)}>
            <SkipBack className="w-6 h-6 text-purple-800" />
          </button>

          <button
            onClick={togglePlay}
            className="bg-purple-700 hover:bg-purple-800 text-white w-12 h-12 rounded-full flex items-center justify-center transition"
          >
            {isPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6" />}
          </button>

          <button onClick={() => (audioRef.current!.currentTime += 10)}>
            <SkipForward className="w-6 h-6 text-purple-800" />
          </button>
        </div>

        {/* Tiempo y progreso */}
        <div className="w-full flex flex-col items-center gap-1">
          <input
            type="range"
            min={0}
            max={duration}
            value={currentTime}
            onChange={handleSeek}
            className="w-full accent-purple-700"
          />
          <div className="text-sm text-purple-800 font-mono">
            {formatTime(currentTime)} / {formatTime(duration)}
          </div>
        </div>

        {/* Volumen */}
        <div className="w-full flex items-center gap-3">
          {volume === 0 ? (
            <VolumeX className="w-5 h-5 text-purple-800" />
          ) : (
            <Volume2 className="w-5 h-5 text-purple-800" />
          )}
          <input
            type="range"
            min={0}
            max={1}
            step={0.01}
            value={volume}
            onChange={handleVolume}
            className="w-full accent-purple-700"
          />
        </div>
      </div>

      {/* GIF */}
      <div className="mt-6">
        <img
          src="/images/hello-kiyty-cute.gif"
          alt="hello kitty"
          className="w-32 h-auto mx-auto rounded-xl"
        />
      </div>


      {/* Letras con scroll */}
      <div className="text-center mt-6 px-2 h-60 overflow-y-auto space-y-1">
        {viennaLyrics.map((line, index) => (
          <p
            key={index}
            ref={(el) => {
              lineRefs.current[index] = el; // <- NUEVO
            }}
            className={`transition-all duration-300 ${index === currentLine
                ? 'text-purple-900 font-bold text-lg'
                : 'text-purple-700/60 text-sm'
              }`}
          >
            {line.text}
          </p>
        ))}
      </div>
      {/* GIF */}
      <div className="mt-6">
        <img
          src="/images/kuromi-dance-melody-dance.gif"
          alt="hello kitty2"
          className="w-32 h-auto mx-auto rounded-xl"
        />
      </div>
    </div>
  );
}
