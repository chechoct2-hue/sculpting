import React from 'react';

/**
 * SectionDivider
 * 
 * ¿Por qué esta técnica es mejor para el rendimiento que usar imágenes pesadas (PNG/WebP)?
 * 1. Cero solicitudes de red: No hay archivos de imagen que descargar, reduciendo el peso de la página y mejorando el LCP (Largest Contentful Paint).
 * 2. Aceleración por hardware: Las propiedades CSS como `linear-gradient` y `mask-image` son procesadas nativamente por la GPU, garantizando 60 FPS sin afectar el hilo principal de JavaScript.
 * 3. Escalabilidad infinita: A diferencia de una imagen rasterizada que se pixela, los gradientes matemáticos son perfectos en cualquier resolución y pantalla (Retina/4K).
 * 4. Flexibilidad dinámica: Puede heredar los colores actuales de Tailwind de forma dinámica sin necesitar generar un nuevo asset gráfico para cada combinación de colores.
 */
export function SectionDivider({ className = '' }: { className?: string }) {
  return (
    <div 
      className={`relative w-full h-24 md:h-40 z-20 pointer-events-none -mt-12 md:-mt-20 ${className}`}
      aria-hidden="true"
    >
      <div 
        // El degradado va de transparente (para dejar ver la sección anterior) hacia el color de fondo (ink),
        // sin líneas duras gracias al mask-image.
        className="absolute inset-0 w-full h-full bg-[linear-gradient(to_bottom,transparent,var(--ink))]"
        style={{
          // Usamos una máscara elíptica para que no sea una línea recta horizontal aburrida,
          // sino que se sienta como un desvanecimiento orgánico y curvo.
          maskImage: 'radial-gradient(ellipse 100% 100% at 50% 100%, black 0%, transparent 100%)',
          WebkitMaskImage: 'radial-gradient(ellipse 100% 100% at 50% 100%, black 0%, transparent 100%)',
        }}
      />
    </div>
  );
}
