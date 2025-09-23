'use client';
import Link from 'next/link';

export default function HomePage() {
  return (
    <main className="h-screen w-screen flex flex-col md:flex-row">
      {/* Lado morado: Fresita (inspirado en Vienna) */}
      <Link
        href="/fresita"
        aria-label="Ir a la sección de Fresita"
        className="w-full md:w-1/2 h-1/2 md:h-full bg-purple-400 hover:bg-purple-500 active:bg-purple-600 transition-all flex items-center justify-center"
      >
        <div className="text-center px-6 py-12 max-w-md space-y-4">
          <p className="text-purple-900 text-2xl md:text-3xl font-semibold italic tracking-wide leading-snug font-serif">
            La vida no es una carrera, es un viaje
          </p>
          <p className="text-purple-800 text-base md:text-lg leading-relaxed font-light">
            Tómate tu tiempo, disfruta cada paso, el mundo te espera sin prisa.
          </p>
          <p className="text-purple-800 text-base md:text-lg leading-relaxed font-light">
            <i>“Vienna waits for you”</i>.
          </p>
        </div>
      </Link>

      {/* Lado negro: David (inspirado en Kilómetros) */}
      <Link
        href="/david"
        aria-label="Ir a la sección de David"
        className="w-full md:w-1/2 h-1/2 md:h-full bg-black hover:bg-gray-900 active:bg-gray-800 transition-all flex items-center justify-center"
      >
        <div className="text-center px-6 py-10 max-w-md space-y-4">
          <p className="text-white text-2xl md:text-3xl italic font-semibold tracking-wide leading-snug font-serif">
            No importan los kilómetros
          </p>
          <p className="text-white/90 text-base md:text-lg leading-relaxed font-light">
            La distancia se hace pequeña cuando hay motivos grandes.
          </p>
          <p className="text-white/80 text-base md:text-lg leading-relaxed font-light">
            El viaje vale la pena si al final nos acerca.
          </p>
        </div>
      </Link>
    </main>
  );
}
