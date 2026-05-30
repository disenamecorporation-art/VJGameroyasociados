import React, { useState } from 'react';
import { SPECIALTIES } from '../data';
import { Specialty } from '../types';
import { ChevronRight, ArrowUpRight, Scale, Gavel, Building, ShieldCheck, FileCheck, CircleDot, Sparkles, X } from 'lucide-react';

export default function SpecialtiesGrid() {
  const [selectedSpecialty, setSelectedSpecialty] = useState<Specialty | null>(null);

  // Custom fine-line SVGs based on iconName
  const renderFineLineSVG = (iconName: string) => {
    const baseClass = "w-12 h-12 text-gold-600 transition-colors duration-300 group-hover:text-gold-400";
    
    switch (iconName) {
      case 'gavel': // Penal
        return (
          <svg className={baseClass} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 21h18M14 9V5a2 2 0 00-2-2H8a2 2 0 00-2 2v4m10 0V5a2 2 0 00-2-2m-4 12V9m0 6H7m5 0h5M11 9H7m4 0h4M8 15v4m0-4V9m8 6v4m0-4V9" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 21H12M9.5 21l.5-4h4l.5 4" />
            {/* Custom gavel mallet draft */}
            <rect x="14" y="6" width="6" height="3" rx="1" transform="rotate(-30 14 6)" />
            <line x1="15" y1="8" x2="19" y2="15" />
          </svg>
        );
      case 'scale': // Civiles
        return (
          <svg className={baseClass} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v17M12 5h-7m7 0h7M5 5l1.5 4h-3L5 5zm14 0l1.5 4h-3l1.5-4zM5 9c0 2 1.5 3 3.5 3s3.5-1 3.5-3m1.5 0c0 2 1.5 3 3.5 3s3.5-1 3.5-3M12 21h4m-8 0h4" />
          </svg>
        );
      case 'building': // Inmobiliario
        return (
          <svg className={baseClass} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
          </svg>
        );
      case 'users': // Familia
        return (
          <svg className={baseClass} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 11c0 2.206-1.794 4-4 4s-4-1.794-4-4 1.794-4 4-4 4 1.794 4 4zm4 0c0 1.657-1.343 3-3 3M16 11c0-1.657-1.343-3-3-3m-5 8c-3.313 0-6 2.687-6 6h12c0-3.313-2.687-6-6-6zm8.5 6a5.5 5.5 0 00-5.5-5.5h1" />
          </svg>
        );
      case 'briefcase': // Trabajo
        return (
          <svg className={baseClass} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m12 11h-12a2 2 0 01-2-2V8a2 2 0 012-2h12a2 2 0 012 2v7a2 2 0 01-2 2z" />
          </svg>
        );
      case 'shield': // Sociedades / Corporativo
        return (
          <svg className={baseClass} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
          </svg>
        );
      default:
        return <Scale className={baseClass} />;
    }
  };

  return (
    <section id="especialidades" className="py-20 bg-neutral-950 relative overflow-hidden">
      {/* Decorative ambient background */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-gold-600/5 rounded-full filter blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-cream-500/5 rounded-full filter blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-4xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-gold-950/40 border border-gold-600/20 rounded-sm text-gold-400 text-xs tracking-widest uppercase font-mono mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Nuestra Competencia</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-light text-white tracking-tight mb-4">
            Áreas de Especialización Jurídica
          </h2>
          <div className="h-[2px] w-24 bg-gold-400 mx-auto mb-6" />
          <p className="text-zinc-300 font-light text-base sm:text-lg leading-relaxed">
            Brindamos soluciones integrales fundamentadas en la excelencia técnica, la rigurosidad procesal y una vasta experiencia en el ámbito de litigación e institucional venezolano.
          </p>
        </div>

        {/* Practice Areas Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {SPECIALTIES.map((spec) => (
            <div
              key={spec.id}
              onClick={() => setSelectedSpecialty(spec)}
              className="group relative bg-zinc-90 w-full bg-zinc-900/45 hover:bg-neutral-900 border border-zinc-800 hover:border-gold-500/50 rounded-sm p-8 sm:p-10 transition-all duration-500 hover:-translate-y-2.5 shadow-2xl flex flex-col justify-between cursor-pointer overflow-hidden"
            >
              {/* Subtle line background glow on hover */}
              <div className="absolute top-0 left-0 w-1.5 h-0 bg-gradient-to-b from-gold-450 to-gold-600 transition-all duration-500 group-hover:h-full" />
              
              <div>
                {/* SVG Icon Box */}
                <div className="mb-8 inline-block p-4.5 bg-zinc-950 border border-zinc-800/80 rounded-sm group-hover:bg-gold-950/30 group-hover:border-gold-500/40 transition-all duration-300">
                  {renderFineLineSVG(spec.iconName)}
                </div>

                <h3 className="text-xl sm:text-2xl font-light text-white tracking-tight mb-4 font-sans group-hover:text-gold-400 transition-colors">
                  {spec.title}
                </h3>
                
                <p className="text-zinc-350 text-sm sm:text-base font-light leading-relaxed mb-8">
                  {spec.shortDescription}
                </p>
              </div>

              <div className="flex items-center gap-2 text-xs sm:text-sm font-mono font-bold uppercase tracking-wider text-gold-400 group-hover:text-gold-300 transition-colors">
                <span>Explorar Cobertura</span>
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </div>
            </div>
          ))}
        </div>

        {/* Detailed Modal Overlay for Selected Specialty */}
        {selectedSpecialty && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/80 backdrop-blur-md transition-opacity animate-fade-in">
            <div className="bg-zinc-900 border border-gold-600/30 w-full max-w-3xl rounded-sm shadow-2xl relative overflow-hidden flex flex-col max-h-[90vh]">
              
              {/* Top ambient luxury bar */}
              <div className="h-1 bg-gradient-to-r from-gold-600 via-gold-400 to-cream-500 w-full" />
              
              {/* Close Button */}
              <button
                onClick={() => setSelectedSpecialty(null)}
                className="absolute top-4 right-4 p-2 text-zinc-400 hover:text-white hover:bg-zinc-800 rounded-full transition-colors cursor-pointer"
                aria-label="Cerrar detalles"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Modal Contents */}
              <div className="p-6 sm:p-10 overflow-y-auto">
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-3 bg-gold-950/30 border border-gold-500/20 rounded-sm">
                    {renderFineLineSVG(selectedSpecialty.iconName)}
                  </div>
                  <div>
                    <span className="text-[10px] text-gold-500 font-mono uppercase tracking-widest">
                      Derecho y Consultoría
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-bold font-sans text-white">
                      {selectedSpecialty.title}
                    </h3>
                  </div>
                </div>

                <p className="text-zinc-300 text-sm sm:text-base font-light leading-relaxed mb-8">
                  {selectedSpecialty.fullDescription}
                </p>

                <div className="border-t border-zinc-800/80 pt-6">
                  <h4 className="text-sm font-mono uppercase tracking-wider text-gold-400 mb-4 font-bold flex items-center gap-2">
                    <CircleDot className="w-4 h-4 text-gold-500" />
                    Procedimientos y Servicios Incluidos:
                  </h4>
                  
                  <ul className="space-y-3.5">
                    {selectedSpecialty.details.map((detail, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <div className="mt-1.5 h-1.5 w-1.5 rounded-full bg-gold-500 flex-shrink-0" />
                        <span className="text-zinc-300 text-sm font-light leading-relaxed">
                          {detail}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Footer action */}
              <div className="bg-zinc-950 p-6 border-t border-zinc-800 flex flex-col sm:flex-row items-center justify-between gap-4">
                <p className="text-zinc-500 text-xs text-center sm:text-left">
                  ¿Requiere un análisis confidencial de su caso en esta materia?
                </p>
                <button
                  onClick={() => {
                    setSelectedSpecialty(null);
                    const bookingElement = document.getElementById('sedes');
                    if (bookingElement) {
                      bookingElement.scrollIntoView({ behavior: 'smooth' });
                    }
                  }}
                  className="px-6 py-2.5 bg-gold-600 hover:bg-gold-500 text-white font-semibold text-xs uppercase tracking-widest rounded-sm transition-all cursor-pointer flex items-center gap-2"
                >
                  Agendar Cita Privada
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

            </div>
          </div>
        )}

      </div>
    </section>
  );
}
