'use client';

import { useEffect, useState } from 'react';
import KaraokePlayer from '@/app/components/KaraokePlayerFresita';

export default function FresitaPage() {
  const [showLyrics, setShowLyrics] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShowLyrics(true), 6000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <main className="flex flex-col items-center justify-center min-h-screen px-6 text-center bg-purple-100">
      {!showLyrics ? (
        <div className="animate-fade-in space-y-4 max-w-md">
          <h1 className="text-3xl font-bold text-purple-900">
            Fresita, esta es tu canción.
          </h1>
          <p className="text-lg text-purple-800">
            La que te llena de sonrisas y te recuerda lo bonito que es sentir alegría.  
            Y aunque no lo imaginaba, me sorprende lo rápido que llegaste a importarme tanto.
          </p>
          <p className="text-sm italic text-purple-700/70">
            Ojalá siempre te acompañe así.
          </p>
        </div>
      ) : (
        <KaraokePlayer />
      )}
    </main>
  );
}
