import React, { useState } from 'react';
import { TEAM_MEMBERS } from '../data';
import { TeamMember } from '../types';
import { Mail, Phone, BookOpen, Briefcase, GraduationCap, X, Sparkles, PhoneCall } from 'lucide-react';

interface TeamSectionProps {
  onOpenBooking: () => void;
}

export default function TeamSection({ onOpenBooking }: TeamSectionProps) {
  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);

  // Helper to align head positioning properly for each photograph
  const getObjectPosition = (id: string) => {
    switch(id) {
      case 'vicely-gamero-garcia':
        return 'object-[center_20%]';
      case 'anyelo-gascon-lopez':
        return 'object-[center_18%]';
      case 'isora-marquina-marquez':
        return 'object-[center_17%]';
      case 'ruben-rodriguez-lobo':
        return 'object-[center_15%]';
      case 'victor-julio-gamero-castro':
        return 'object-[center_16%]';
      case 'elizabeth-garcia-gamero':
        return 'object-[center_17%]';
      default:
        return 'object-center';
    }
  };

  return (
    <section id="equipo" className="py-24 bg-neutral-900 border-t border-b border-zinc-800/60 relative overflow-hidden">
      {/* Decorative abstract elements */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-gold-500/20 to-transparent" />
      <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-gold-500/20 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-gold-950/40 border border-gold-600/20 rounded-sm text-gold-400 text-xs tracking-widest uppercase font-mono mb-4">
            <BookOpen className="w-3.5 h-3.5" />
            <span>Nuestros Juristas</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-light text-white tracking-tight mb-4 font-sans">
            Abogados y Socios de la Firma
          </h2>
          <div className="h-[2px] w-20 bg-gold-500 mx-auto mb-6" />
          <p className="text-zinc-350 font-light text-base leading-relaxed font-sans max-w-2xl mx-auto">
            Profesionales de intachable solvencia moral, académica e institucional, dedicados a garantizarle el mayor blindaje estratégico.
          </p>
        </div>

        {/* Rectangular Modern Card Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {TEAM_MEMBERS.map((member) => (
            <div
              key={member.id}
              onClick={() => setSelectedMember(member)}
              className="group bg-zinc-950/90 border border-zinc-850/80 hover:border-gold-500/50 rounded-sm overflow-hidden transition-all duration-500 hover:-translate-y-2 cursor-pointer flex flex-col justify-between shadow-2xl relative"
            >
              {/* Gold Top line accent */}
              <div className="h-[2.5px] w-full bg-gradient-to-r from-gold-600 to-gold-450 z-20" />

              {/* Portrait container with rectangular geometry to prevent crops */}
              <div className="relative w-full h-80 overflow-hidden bg-neutral-900 border-b border-zinc-900 flex items-center justify-center">
                
                {/* Founder tag */}
                {member.isFounder && (
                  <div className="absolute top-3 right-3 px-2.5 py-1 bg-gold-950/95 border border-gold-500/35 text-gold-400 text-[9px] uppercase tracking-widest font-mono rounded-sm font-bold z-20 flex items-center gap-1.5 shadow-lg">
                    <Sparkles className="w-3.5 h-3.5 text-gold-400 animate-pulse" />
                    <span>Director Fundador</span>
                  </div>
                )}

                {/* Experience years tag */}
                <span className="absolute bottom-3 left-3 px-3 py-1 bg-zinc-950/95 border border-gold-600/35 text-[10px] text-gold-300 rounded-sm font-mono font-bold tracking-wider uppercase z-20 shadow-md">
                  +{member.experienceYears} años exp.
                </span>

                {member.imageUrl ? (
                  <img
                    src={member.imageUrl}
                    alt={member.name}
                    className={`w-full h-full object-cover transition-all duration-700 ease-out group-hover:scale-106 group-hover:brightness-[1.02] ${getObjectPosition(member.id)}`}
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  /* Elegant golden monogram card */
                  <div className="w-full h-full bg-gradient-to-tr from-neutral-950 via-zinc-900/60 to-neutral-950 flex flex-col items-center justify-center relative p-6">
                    <div className="absolute inset-4 border border-gold-500/10 rounded-sm" />
                    <div className="absolute inset-6 border border-dashed border-gold-500/5 rounded-sm" />
                    
                    <div className="w-20 h-20 rounded-full bg-gold-950/35 border border-gold-500/30 flex items-center justify-center mb-3 shadow-[0_0_20px_rgba(191,160,84,0.1)] group-hover:border-gold-400 group-hover:scale-105 transition-all duration-500">
                      <span className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-gold-300 via-gold-400 to-gold-500">
                        {member.name
                          .replace('Dr. ', '')
                          .replace('Abg. ', '')
                          .replace('Sra. ', '')
                          .split(' ')
                          .slice(0, 2)
                          .map((word) => word[0])
                          .join('')}
                      </span>
                    </div>
                    <span className="text-[10px] text-gold-450 font-mono tracking-widest uppercase text-center max-w-[85%] font-bold">
                      VJGamero &amp; Asociados
                    </span>
                  </div>
                )}
              </div>

              {/* Information compartment */}
              <div className="p-6 flex-grow flex flex-col justify-between bg-zinc-950/40">
                <div className="space-y-2 mb-6">
                  <h3 className="text-lg font-black text-white leading-snug tracking-tight group-hover:text-gold-400 transition-colors font-sans">
                    {member.name}
                  </h3>
                  <p className="text-[11px] text-gold-400 font-mono uppercase tracking-widest font-semibold block">
                    {member.role}
                  </p>
                  <p className="text-zinc-300 text-xs font-light leading-relaxed mb-1 line-clamp-3">
                    {member.about}
                  </p>
                </div>

                {/* Trajectory anchor line */}
                <div className="border-t border-zinc-900 pt-4 flex items-center justify-between text-xs font-mono uppercase tracking-widest text-gold-400 group-hover:text-gold-300 font-bold transition-all">
                  <span>Ver Trayectoria</span>
                  <span className="text-gold-500 group-hover:translate-x-1.5 transition-transform duration-300">→</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Detailed CV Drawer */}
        {selectedMember && (
          <div className="fixed inset-0 z-50 flex justify-end bg-neutral-950/80 backdrop-blur-md transition-opacity animate-fade-in">
            {/* Dark blocker */}
            <div className="absolute inset-0 -z-10" onClick={() => setSelectedMember(null)} />
            
            {/* Drawer */}
            <div className="w-full max-w-2xl bg-zinc-950 border-l border-gold-600/20 h-full flex flex-col justify-between shadow-2xl relative animate-slide-left overflow-hidden">
              
              <div className="h-1 bg-gradient-to-r from-gold-600 via-gold-400 to-cream-500 w-full" />
              
              <div className="p-6 sm:p-10 border-b border-zinc-950 flex-grow overflow-y-auto">
                <button
                  onClick={() => setSelectedMember(null)}
                  className="absolute top-6 right-6 p-2 text-zinc-400 hover:text-white hover:bg-zinc-900 rounded-full transition-colors cursor-pointer"
                  aria-label="Cerrar currículum"
                >
                  <X className="w-5 h-5" />
                </button>

                {/* Member Profile Hero */}
                <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 sm:gap-8 mb-8 pb-8 border-b border-zinc-900">
                  <div className="relative w-40 h-48 flex-shrink-0 bg-neutral-900 border border-gold-500/30 rounded-sm overflow-hidden shadow-2xl">
                    {selectedMember.imageUrl ? (
                      <img
                        src={selectedMember.imageUrl}
                        alt={selectedMember.name}
                        className={`w-full h-full object-cover ${getObjectPosition(selectedMember.id)}`}
                        referrerPolicy="no-referrer"
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-neutral-950 via-zinc-900 to-neutral-950 flex flex-col items-center justify-center p-4">
                        <div className="w-16 h-16 rounded-full bg-gold-950/50 border border-gold-500/35 flex items-center justify-center mb-2">
                          <span className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-gold-300 to-gold-500">
                            {selectedMember.name
                              .replace('Dr. ', '')
                              .replace('Abg. ', '')
                              .replace('Sra. ', '')
                              .split(' ')
                              .slice(0, 2)
                              .map((word) => word[0])
                              .join('')}
                          </span>
                        </div>
                        <span className="text-[9px] text-zinc-500 font-mono tracking-widest uppercase">Monograma</span>
                      </div>
                    )}
                  </div>
                  
                  <div className="text-center sm:text-left flex-grow">
                    <span className="text-xs text-gold-500 font-mono uppercase tracking-widest font-bold flex items-center justify-center sm:justify-start gap-1.5">
                      <Briefcase className="w-4 h-4" />
                      {selectedMember.role}
                    </span>
                    <h3 className="text-2xl font-black text-white mt-2 mb-1.5 font-sans">
                      {selectedMember.name}
                    </h3>
                    <p className="text-xs text-zinc-400 font-mono uppercase tracking-widest">
                      VJGamero &amp; Asociados Escritorio Jurídico
                    </p>
                    <div className="flex flex-wrap gap-2 justify-center sm:justify-start mt-4">
                      <span className="px-3 py-1 bg-gold-950/40 border border-gold-450/30 text-gold-300 text-xs rounded-sm font-mono font-bold uppercase tracking-wider">
                        +{selectedMember.experienceYears} Años de Trayectoria
                      </span>
                    </div>
                  </div>
                </div>

                {/* About member text */}
                <div className="mb-8 font-sans">
                  <h4 className="text-xs font-mono uppercase tracking-widest text-zinc-400 mb-2 font-bold">
                    Resumen Profesional
                  </h4>
                  <p className="text-zinc-300 text-sm font-light leading-relaxed">
                    {selectedMember.about}
                  </p>
                </div>

                {/* Curriculum Lists */}
                <div className="space-y-6">
                  {selectedMember.curriculum.map((section, idx) => (
                    <div key={idx} className="bg-zinc-900/30 border border-zinc-900/50 rounded p-5 sm:p-6 font-sans">
                      <h4 className="text-xs font-mono uppercase tracking-widest text-gold-400 mb-4 font-bold flex items-center gap-2">
                        {section.sectionTitle.includes('Educación') ? (
                          <GraduationCap className="w-4.5 h-4.5 text-gold-500" />
                        ) : (
                          <Briefcase className="w-4.5 h-4.5 text-gold-500" />
                        )}
                        {section.sectionTitle}
                      </h4>
                      <ul className="space-y-3">
                        {section.items.map((item, itemIdx) => (
                          <li key={itemIdx} className="flex items-start gap-2.5">
                            <div className="mt-2 h-1 w-1 bg-gold-500 rounded-full flex-shrink-0" />
                            <span className="text-zinc-300 text-xs sm:text-sm font-light leading-relaxed">
                              {item}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Quick Contacts */}
              <div className="bg-zinc-950 p-6 sm:p-8 border-t border-zinc-900 space-y-4">
                <p className="text-zinc-400 text-xs text-center font-mono uppercase tracking-wider">
                  Contactar Directamente a {selectedMember.name.split(' ')[0]}
                </p>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="flex flex-col gap-2">
                    {selectedMember.phones.map((phone, pIdx) => (
                      <a
                        key={pIdx}
                        href={`tel:${phone.replace(/-/g, '')}`}
                        className="flex items-center justify-center gap-2 p-2.5 bg-zinc-900 hover:bg-gold-950/20 border border-zinc-800 hover:border-gold-500/30 text-white hover:text-gold-300 transition-all rounded text-xs font-mono"
                      >
                        <PhoneCall className="w-4 h-4 text-gold-500" />
                        <span>Llamar: {phone}</span>
                      </a>
                    ))}
                  </div>

                  <a
                    href={`mailto:${selectedMember.email}`}
                    className="flex items-center justify-center gap-2 p-2.5 bg-zinc-900 hover:bg-gold-950/20 border border-zinc-800 hover:border-gold-500/30 text-white hover:text-gold-300 transition-all rounded text-xs font-mono truncate"
                  >
                    <Mail className="w-4 h-4 text-gold-500" />
                    <span>{selectedMember.email}</span>
                  </a>
                </div>

                <div className="pt-2">
                  <button
                    onClick={() => {
                      setSelectedMember(null);
                      onOpenBooking();
                    }}
                    className="w-full py-3 bg-gradient-to-r from-gold-700 to-gold-500 hover:from-gold-600 hover:to-gold-400 text-white transition-all uppercase tracking-widest text-xs font-bold rounded cursor-pointer text-center"
                  >
                    Agendar Cita Privada Presencial
                  </button>
                </div>
              </div>

            </div>
          </div>
        )}

      </div>
    </section>
  );
}
