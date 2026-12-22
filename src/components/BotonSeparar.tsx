'use client';

import type { ReactNode } from 'react';
import type { PlanId } from '@/data/sitio';
import { usePagina } from './Contexto';

export default function BotonSeparar({ plan, className = '', children }: { plan?: PlanId; className?: string; children: ReactNode }) {
  const { separar } = usePagina();
  return <button type="button" onClick={() => separar(plan)} className={`btn ${className}`}>{children}</button>;
}
