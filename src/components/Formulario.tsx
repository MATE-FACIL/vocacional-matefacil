'use client';

import { useState, type SubmitEvent } from 'react';
import { areas, etapas, planes, sitio, whatsappLink, type PlanId } from '@/data/sitio';
import { usePagina } from './Contexto';
import Icono from './Icono';

type Errores = Partial<Record<'nombre' | 'etapa' | 'celular', string>>;

function Aviso({ id, texto }: { id: string; texto?: string }) {
  return texto ? <span id={id} className="mt-1 block text-sm leading-snug font-extrabold text-[#c0264f]">{texto}</span> : null;
}

export default function Formulario() {
  const { audiencia, plan, setPlan, area } = usePagina();
  const [errores, setErrores] = useState<Errores>({});
  const [enlace, setEnlace] = useState('');
  const esFamilia = audiencia === 'padres';
  const elegido = planes.find((p) => p.id === plan)!;

  const enviar = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    const datos = new FormData(e.currentTarget);
    const v = (k: string) => String(datos.get(k) ?? '').trim();
    const digitos = v('celular').replace(/\D/g, '');
    const fallos: Errores = {};
    if (v('nombre').length < 3) fallos.nombre = 'Escribe tu nombre y apellido.';
    if (!v('etapa')) fallos.etapa = 'Elige la etapa del estudiante.';
    if (digitos.length < 9 || digitos.length > 15) fallos.celular = 'Escribe un celular de 9 dígitos o con código de país.';
    setErrores(fallos);
    const primero = Object.keys(fallos)[0];
    if (primero) { document.getElementById(`f-${primero}`)?.focus(); return; }

    const interes = areas.find((a) => a.id === area)?.nombre;
    const url = whatsappLink([
      `Hola, vengo de la web de Orientación Vocacional y quiero separar un cupo con S/ ${sitio.separacion}.`,
      '',
      `Soy: ${esFamilia ? 'padre, madre o apoderado' : 'estudiante o egresado'}`,
      `Nombre: ${v('nombre')}`,
      `Etapa del estudiante: ${v('etapa')}`,
      `Celular: ${v('celular')}`,
      `Plan: ${elegido.nombre} (S/ ${elegido.precio})`,
      `Modalidad: ${v('modalidad')}`,
      ...(interes ? [`Área que le llama la atención: ${interes}`] : []),
    ].join('\n'));
    setEnlace(url);
    // Si el navegador bloquea la pestaña nueva, queda el enlace en la confirmación
    const pestana = window.open(url, '_blank');
    if (pestana) pestana.opener = null;
  };

  const invalido = (k: keyof Errores) => ({ 'aria-invalid': !!errores[k], 'aria-describedby': errores[k] ? `e-${k}` : undefined });

  return (
    <div id="formulario" className={`borde rounded-3xl bg-white p-5 sm:p-7 ${enlace ? 'shadow-[8px_8px_0_#2bb673]' : 'shadow-[8px_8px_0_#16213a]'}`}>
      <div role="status">
        {enlace && (
          <div className="entra grid justify-items-start gap-4">
            <span className="grid size-14 place-items-center rounded-full border-2 border-tinta bg-explorer text-white"><Icono nombre="whatsapp" className="size-7" /></span>
            <h2 className="text-3xl">Falta un paso: envía el mensaje en WhatsApp</h2>
            <p className="text-tinta-suave">Tus datos ya están escritos en el chat. Cuando lo envíes, te respondemos con horarios y las condiciones de pago.</p>
            <a href={enlace} target="_blank" rel="noopener" className="btn w-full bg-explorer">Abrir WhatsApp</a>
            <button type="button" onClick={() => setEnlace('')} className="font-extrabold underline underline-offset-4">Corregir mis datos</button>
          </div>
        )}
      </div>

      {/* Se oculta en vez de desmontarse: al corregir, los datos siguen escritos */}
      <form onSubmit={enviar} noValidate hidden={!!enlace} className="grid gap-3.5 [&[hidden]]:hidden">
        <div>
          <h2 className="text-[1.75rem]">Separa tu cupo</h2>
          <p className="mt-1.5 text-[.95rem] leading-snug text-tinta-suave">Reservas con S/ {sitio.separacion}, que se descuentan del total.</p>
        </div>

        <label className="block">
          <span className="mb-1 block text-[.9rem] font-extrabold">{esFamilia ? 'Nombre del padre, madre o apoderado' : 'Tu nombre'}</span>
          <input id="f-nombre" name="nombre" autoComplete="name" maxLength={80} className="campo" {...invalido('nombre')} />
          <Aviso id="e-nombre" texto={errores.nombre} />
        </label>

        <div className="grid gap-3.5 min-[420px]:grid-cols-2">
          <label className="block min-w-0">
            <span className="mb-1 block text-[.9rem] font-extrabold">{esFamilia ? 'Etapa de tu hijo' : 'Tu etapa'}</span>
            <select id="f-etapa" name="etapa" defaultValue="" className="campo" {...invalido('etapa')}>
              <option value="" disabled>Elige una</option>
              {etapas.map((x) => <option key={x}>{x}</option>)}
            </select>
            <Aviso id="e-etapa" texto={errores.etapa} />
          </label>
          <label className="block min-w-0">
            <span className="mb-1 block text-[.9rem] font-extrabold">Celular</span>
            <input id="f-celular" name="celular" type="tel" inputMode="tel" autoComplete="tel" maxLength={20} placeholder="999 999 999" className="campo placeholder:text-tinta-suave/70" {...invalido('celular')} />
            <Aviso id="e-celular" texto={errores.celular} />
          </label>
        </div>

        <label className="block">
          <span className="mb-1 block text-[.9rem] font-extrabold">Plan</span>
          <select name="plan" value={plan} onChange={(e) => setPlan(e.target.value as PlanId)} className="campo">
            {planes.map((p) => <option key={p.id} value={p.id}>{p.nombre} · S/ {p.precio}{p.recomendado ? ' (recomendado)' : ''}</option>)}
          </select>
        </label>

        <fieldset>
          <legend className="mb-1 text-[.9rem] font-extrabold">Modalidad</legend>
          <div className="grid grid-cols-2 gap-2">
            {['Virtual', 'Presencial'].map((m, i) => (
              <label key={m} className="relative flex min-h-11 items-center justify-center rounded-xl border-2 border-tinta font-extrabold has-checked:bg-amarillo has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-creator">
                <input type="radio" name="modalidad" value={m} defaultChecked={i === 0} className="sr-only" />{m}
              </label>
            ))}
          </div>
        </fieldset>

        <p className="text-[.9rem] text-tinta-suave">Antes de pagar, confirma por WhatsApp el plazo del saldo y qué ocurre con los S/ 50 si decides no continuar.</p>
        <button type="submit"  className="btn mt-1 bg-rosa px-3! py-4! text-[1.08rem] text-white"><Icono nombre="whatsapp" className="size-6" /> Separa tu cupo con S/ {sitio.separacion}</button>
        <p className="text-center text-[.85rem] leading-snug text-tinta-suave">
          {esFamilia ? 'Se abre WhatsApp con tu mensaje listo. Esta web no guarda tus datos.' : 'Se abre WhatsApp con tu mensaje listo. Si eres menor de edad, complétalo con tu apoderado.'}
        </p>
      </form>
    </div>
  );
}
