// Adorno navideño: copos y estrellitas en colores de la marca que caen despacio detrás del contenido.
// Solo CSS (la animación "caer" está en app/globals.css). Con "reducir movimiento" no se muestra.

const COLORES = ["var(--naranja)", "var(--menta)", "var(--coral)", "var(--durazno)"];

// Valores fijos por posición (no aleatorios) para que el servidor y el navegador pinten lo mismo.
const PIEZAS = Array.from({ length: 22 }, (_, i) => ({
  izquierda: (i * 37) % 100,
  tamano: 14 + ((i * 7) % 16),
  duracion: 11 + ((i * 5) % 9),
  retraso: -((i * 13) % 20),
  deriva: ((i % 5) - 2) * 18,
  color: COLORES[i % COLORES.length],
  estrella: i % 3 === 0,
}));

function Copo() {
  return (
    <svg viewBox="0 0 24 24" className="size-full" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <path d="M12 2v20M3.3 7l17.4 10M3.3 17 20.7 7M9 4l3 3 3-3M9 20l3-3 3 3" />
    </svg>
  );
}

function Estrella() {
  return (
    <svg viewBox="0 0 24 24" className="size-full" fill="currentColor">
      <path d="M12 0c.6 6.5 5.5 11.4 12 12-6.5.6-11.4 5.5-12 12-.6-6.5-5.5-11.4-12-12C6.5 11.4 11.4 6.5 12 0Z" />
    </svg>
  );
}

export function Nieve({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden className={`pointer-events-none absolute inset-0 overflow-hidden motion-reduce:hidden ${className}`}>
      {PIEZAS.map((p, i) => (
        <span
          key={i}
          className="absolute -top-8 block opacity-85 [animation:caer_linear_infinite]"
          style={{
            left: `${p.izquierda}%`,
            width: p.tamano,
            height: p.tamano,
            color: p.color,
            animationDuration: `${p.duracion}s`,
            animationDelay: `${p.retraso}s`,
            ["--deriva" as string]: `${p.deriva}px`,
          }}
        >
          {p.estrella ? <Estrella /> : <Copo />}
        </span>
      ))}
    </div>
  );
}
