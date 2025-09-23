'use client';

import { useEffect, useState } from 'react';
import KaraokePlayer from '@/app/components/KaraokePlayerDavid';

export default function DavidPage() {
  const [showLyrics, setShowLyrics] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShowLyrics(true), 6000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <main className="flex flex-col items-center justify-center min-h-screen px-6 text-center bg-black">
      {!showLyrics ? (
        <div className="animate-fade-in space-y-4 max-w-md">
          <h1 className="text-3xl font-bold text-white">Fresita, esta es mi canción.</h1>
          <p className="text-lg text-white/90">
            Habla de recorrer distancias y de que ningún kilómetro puede ser una barrera.
          </p>
          <p className="text-base text-white/80">
            A mí siempre me da energía y alegría.  
            Espero que a ti también te haga sentir cerca de mí.
          </p>
          <p className="text-sm italic text-white/60">Escúchala ❤️</p>
        </div>
      ) : (
        <KaraokePlayer />
      )}
    </main>
  );
}
