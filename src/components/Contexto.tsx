'use client';

import { createContext, useCallback, useContext, useMemo, useState, useSyncExternalStore, type ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import type { Audiencia, PlanId } from '@/data/sitio';

interface Valor {
  audiencia: Audiencia;
  setAudiencia: (a: Audiencia) => void;
  plan: PlanId;
  setPlan: (p: PlanId) => void;
  area: string | null;
  setArea: (a: string) => void;
  separar: (p?: PlanId) => void;
}

const Contexto = createContext<Valor | null>(null);

// Las campañas para jóvenes enlazan a /?para=jovenes y la página abre con su mensaje.
const sinCambios = () => () => {};
const leerUrl = (): Audiencia => (new URLSearchParams(window.location.search).get('para') === 'jovenes' ? 'jovenes' : 'padres');

export function Proveedor({ children }: { children: ReactNode }) {
  const deUrl = useSyncExternalStore<Audiencia>(sinCambios, leerUrl, () => 'padres');
  const [elegida, setAudiencia] = useState<Audiencia | null>(null);
  const [plan, setPlan] = useState<PlanId>('ruta');
  const [area, setArea] = useState<string | null>(null);

  const router = useRouter();

  // Lleva al formulario con el plan ya elegido
  const separar = useCallback((p?: PlanId) => {
    if (p) setPlan(p);
    const formulario = document.getElementById('formulario');
    // Las guías no tienen formulario: se va al de la portada
    if (!formulario) { router.push('/#formulario'); return; }
    formulario.scrollIntoView({ block: 'center' });
    document.getElementById('f-nombre')?.focus({ preventScroll: true });
  }, [router]);

  const audiencia = elegida ?? deUrl;
  const valor = useMemo(() => ({ audiencia, setAudiencia, plan, setPlan, area, setArea, separar }), [audiencia, plan, area, separar]);
  return <Contexto value={valor}>{children}</Contexto>;
}

export function usePagina() {
  const v = useContext(Contexto);
  if (!v) throw new Error('usePagina necesita <Proveedor>');
  return v;
}
