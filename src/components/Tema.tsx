'use client';

export default function Tema(){
  return <button className="tema" type="button" onClick={()=>{
    const root=document.documentElement;
    const tema=root.dataset.tema==='oscuro'?'claro':'oscuro';
    root.dataset.tema=tema;
    try {localStorage.setItem('tema',tema)} catch {}
  }}>
    <span className="luna"><span aria-hidden="true">☾</span><span className="sr-only">Activar modo oscuro</span></span>
    <span className="sol"><span aria-hidden="true">☀</span><span className="sr-only">Activar modo claro</span></span>
  </button>
}
