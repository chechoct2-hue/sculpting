import React from 'react';

/**
 * SectionDivider3D (Restaurado)
 * Este componente fue restaurado para no romper la funcionalidad o estructura previa.
 */
export function SectionDivider3D({ className = '' }: { className?: string }) {
  return (
    <div className={`w-full h-16 md:h-24 bg-transparent flex items-center justify-center pointer-events-none relative z-10 ${className}`}>
      {/* Línea divisoria suave */}
      <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-coral/30 to-transparent" />
    </div>
  );
}
