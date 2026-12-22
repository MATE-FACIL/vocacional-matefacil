import Link from 'next/link';

export default function NoEncontrada() {
  return (
    <main className="fondo-hero grid min-h-dvh place-items-center p-6 text-center">
      <div>
        <h1 className="titulo">Esta página no existe</h1>
        <p className="mt-4 mb-7 text-tinta-suave">El enlace cambió o está mal escrito.</p>
        <Link href="/" className="btn bg-rosa text-white">Ir a Orientación Vocacional</Link>
      </div>
    </main>
  );
}
