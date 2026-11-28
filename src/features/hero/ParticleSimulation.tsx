/**
 * @file ParticleSimulation.tsx
 * @description HTML5 canvas PM2.5 particle density simulation with motion reduction and visibility gating.
 */

'use client';

import type React from 'react';
import { useRef } from 'react';

import { useParticleAnimation } from './useParticleAnimation';

interface ParticleSimulationProps {
  readonly pm25: number;
  readonly className?: string;
}

/**
 * Canvas particle simulator displaying floating particulate matter suspended in air.
 */
export function ParticleSimulation({
  pm25,
  className = '',
}: ParticleSimulationProps): React.JSX.Element {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useParticleAnimation(canvasRef, pm25);

  return (
    <div
      aria-hidden="true"
      className={`absolute inset-0 pointer-events-none w-full h-full ${className}`}
    >
      <canvas ref={canvasRef} className="w-full h-full block" />
    </div>
  );
}
