// VivreCard.tsx
'use client';

import { useEffect, useState } from 'react';
import { Slider } from '@/components/ui/slider';
import clsx from 'clsx';
import '@/styles/vivre-effects.css';



export default function VivreCard({ nombre = 'Vivre Card' }: { nombre?: string }) {
  const [energy, setEnergy] = useState(100);

  useEffect(() => {
    const stored = localStorage.getItem(`vivre-energy-${nombre}`);
    if (stored) setEnergy(parseInt(stored));
  }, [nombre]);

  useEffect(() => {
    localStorage.setItem(`vivre-energy-${nombre}`, energy.toString());
  }, [energy, nombre]);

  const getStatusMessage = (value: number) => {
    if (value > 70) return 'Encendida';
    if (value > 40) return 'Ardiendo lentamente';
    if (value > 10) return 'Casi consumida';
    return 'Apagada';
  };

  return (
    <section
      className={clsx(
        'vivre-paper p-6 space-y-4 relative text-center text-lg font-semibold text-black dark:text-white',
        {
          'burn-normal': energy > 70,
          'burn-middle': energy <= 70 && energy > 40,
          'burn-low': energy <= 40 && energy > 10,
          'burn-dead': energy <= 10,
        }
      )}
    >
      <h2 className="text-xl md:text-2xl font-semibold">{nombre}</h2>
      <Slider
        defaultValue={[energy]}
        max={100}
        step={1}
        onValueChange={([val]) => setEnergy(val)}
      />
      <p className="text-sm md:text-base font-medium italic">
        {getStatusMessage(energy)}
      </p>

      {/* Cenizas animadas */}
      {Array.from({ length: 10 }).map((_, i) => (
        <div key={i} className={`ash ash-${i}`} />
      ))}
    </section>
  );
}