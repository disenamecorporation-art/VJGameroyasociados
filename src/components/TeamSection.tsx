import React, { useState } from 'react';
import { TEAM_MEMBERS } from '../data';
import { TeamMember } from '../types';
import { Mail, PhoneCall, Gift, Briefcase, GraduationCap, Sparkles, Star, Trophy, Bookmark } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface TeamSectionProps {
  onOpenBooking: () => void;
}

export default function TeamSection({ onOpenBooking }: TeamSectionProps) {
  const [activeMemberId, setActiveMemberId] = useState<string>(TEAM_MEMBERS[0].id);

  const activeMember = TEAM_MEMBERS.find((m) => m.id === activeMemberId) || TEAM_MEMBERS[0];

  // Helper to align head positioning properly for each photograph if needed
  const getObjectPosition = (id: string, isCircle: boolean = false) => {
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
        return 'object-[center_20%]';
      default:
        return 'object-center';
    }
  };

  return (
    <section id="equipo" className="py-24 bg-neutral-900 border-t border-b border-zinc-800/60 relative overflow-hidden font-sans">
      {/* Background radial spotlights */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gold-950/5 rounded-full filter blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-gold-950/40 border border-gold-600/20 rounded-sm text-gold-450 text-xs tracking-widest uppercase font-mono mb-4">
            <Sparkles className="w-3.5 h-3.5 text-gold-450" />
            <span>Firma Corporativa de Élite</span>
          </div>
          <h2 className="text-3xl sm:text-4.5xl font-light text-white tracking-tight leading-tight mb-4">
            Abogados y Socios del Escritorio
          </h2>
          <p className="text-zinc-400 font-light text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
            Haga clic en cada pestaña personalizada para conocer el currículum, la educación y la dilatada trayectoria de nuestros especialistas.
          </p>
        </div>

        {/* Persistent luxury circular layout for member selection */}
        <div className="mb-14 flex flex-wrap items-center justify-center gap-y-10 gap-x-6 sm:gap-x-10 px-4 md:px-8 select-none">
          {TEAM_MEMBERS.map((member) => {
            const isActive = member.id === activeMemberId;
            return (
              <button
                key={member.id}
                onClick={() => {
                  setActiveMemberId(member.id);
                  // Gentle smooth scroll to curriculum layout
                  setTimeout(() => {
                    const el = document.getElementById('curriculum-detalle');
                    if (el) {
                      el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                    }
                  }, 50);
                }}
                className="group flex flex-col items-center focus:outline-none cursor-pointer transition-all duration-300 w-24 sm:w-32 text-center"
              >
                {/* Round Avatar Container with dynamic highlights */}
                <div className="relative">
                  <div
                    className={`w-18 h-18 sm:w-24 sm:h-24 rounded-full overflow-hidden border-2 transition-all duration-300 relative flex items-center justify-center ${
                      isActive
                        ? 'border-gold-400 scale-105 shadow-[0_0_25px_rgba(197,160,89,0.35)] ring-4 ring-gold-500/10'
                        : 'border-zinc-800/80 bg-zinc-950/45 hover:border-zinc-600 opacity-75 hover:opacity-100 scale-100'
                    }`}
                  >
                    {member.imageUrl ? (
                      <img
                        src={member.imageUrl}
                        alt={member.name}
                        className={`w-full h-full object-cover transition-transform duration-500 rounded-full ${
                          isActive ? 'scale-105 grayscale-0' : 'grayscale-[40%] group-hover:grayscale-0 group-hover:scale-105'
                        } ${getObjectPosition(member.id, true)}`}
                        referrerPolicy="no-referrer"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-zinc-950 text-gold-450 font-bold text-base rounded-full">
                        {member.name
                          .replace('Dr. ', '')
                          .replace('Abg. ', '')
                          .replace('Sra. ', '')
                          .replace('Lcda. ', '')
                          .split(' ')
                          .slice(0, 2)
                          .map((w) => w[0])
                          .join('')}
                      </div>
                    )}
                  </div>

                  {/* Top founder star check overlay */}
                  {member.isFounder && (
                    <span className="absolute -top-1 -right-1 p-0.5 bg-gold-950 border border-gold-500/50 rounded-full shadow-lg">
                      <Star className="w-2.5 h-2.5 text-gold-400 fill-current" />
                    </span>
                  )}
                </div>

                {/* Typography labels centered beneath circle */}
                <div className="mt-3.5 flex flex-col items-center transition-all duration-300">
                  <span
                    className={`text-xs font-semibold tracking-tight transition-colors duration-300 line-clamp-2 leading-tight ${
                      isActive ? 'text-gold-400 font-bold' : 'text-zinc-300 group-hover:text-white'
                    }`}
                  >
                    {member.name.split(' ').slice(0, 2).join(' ')}
                  </span>
                  <span
                    className={`text-[8px] sm:text-[9px] font-mono uppercase tracking-wider mt-1 transition-colors ${
                      isActive ? 'text-gold-500/80 font-semibold' : 'text-zinc-500'
                    }`}
                  >
                    {member.role.replace('Abogado ', 'Abg. ').replace('Abogada ', 'Abg. ')}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Personalized Active Member Tab Page with animations */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeMemberId}
            id="curriculum-detalle"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 bg-zinc-950/40 backdrop-blur-md border border-white/[0.05] p-6 sm:p-10 rounded-2xl relative overflow-hidden shadow-[0_30px_60px_rgba(0,0,0,0.8)] scroll-mt-24"
          >
            {/* Top gold strip banner */}
            <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-gold-600 via-gold-450 to-cream-400" />

            {/* Column A: Portrait and Quick contact buttons */}
            <div className="lg:col-span-4 flex flex-col items-center lg:items-stretch gap-6 relative z-10">
              
              {/* Premium Portrait */}
              <div className="relative w-full aspect-[4/5] max-w-[280px] lg:max-w-none bg-neutral-900 border border-white/10 rounded-xl overflow-hidden shadow-[0_20px_45px_rgba(0,0,0,0.6)]">
                {activeMember.imageUrl ? (
                  <img
                    src={activeMember.imageUrl}
                    alt={activeMember.name}
                    className={`w-full h-full object-cover ${getObjectPosition(activeMember.id)}`}
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-b from-neutral-950 via-zinc-900 to-neutral-950 flex flex-col items-center justify-center p-6 text-center">
                    <div className="w-24 h-24 rounded-full bg-gold-950/50 border border-gold-500/30 flex items-center justify-center mb-4">
                      <span className="text-4xl font-extralight text-gold-400">
                        {activeMember.name
                          .replace('Dr. ', '')
                          .replace('Abg. ', '')
                          .replace('Sra. ', '')
                          .replace('Lcda. ', '')
                          .split(' ')
                          .slice(0, 2)
                          .map((w) => w[0])
                          .join('')}
                      </span>
                    </div>
                    <span className="text-xs text-zinc-500 uppercase font-mono tracking-widest">Monograma Firma</span>
                  </div>
                )}

                {/* Real-time Experience overlay */}
                <div className="absolute bottom-4 left-4 bg-zinc-950/90 backdrop-blur-sm border border-gold-500/30 px-3.5 py-1.5 rounded text-[10px] font-mono font-bold text-gold-400 tracking-wider uppercase shadow-md">
                   +{activeMember.experienceYears} AÑOS DE EXPERIENCIA
                </div>
              </div>

              {/* Identity labels for mobile when collapsed */}
              <div className="text-center lg:text-left space-y-2 lg:hidden">
                <h3 className="text-2xl font-black text-white">{activeMember.name}</h3>
                <span className="text-xs uppercase font-mono tracking-widest text-gold-450 font-semibold">{activeMember.role}</span>
              </div>

              {/* Custom micro-actions */}
              <div className="w-full space-y-3.5 pt-2">
                <span className="text-[10px] font-mono tracking-widest text-[#a1a1a6] uppercase block font-semibold text-center lg:text-left">
                  Canales de Contacto Directo:
                </span>
                
                {/* Telephone loops */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {activeMember.phones.map((p, idx) => (
                    <a
                      key={idx}
                      href={`tel:${p.replace(/\s+/g, '')}`}
                      className="flex items-center justify-center gap-2 px-3 py-3 bg-white/[0.03] hover:bg-gold-500/10 border border-white/5 hover:border-gold-500/30 text-zinc-300 hover:text-gold-400 text-xs rounded-lg font-mono transition-colors cursor-pointer text-center"
                    >
                      <PhoneCall className="w-3.5 h-3.5 text-gold-500" />
                      <span>{p}</span>
                    </a>
                  ))}
                </div>

                {/* Email line */}
                <a
                  href={`mailto:${activeMember.email}`}
                  className="flex items-center justify-center gap-2.5 px-4 py-3 bg-white/[0.03] hover:bg-gold-500/10 border border-white/5 hover:border-gold-500/30 text-zinc-300 hover:text-gold-400 text-xs rounded-lg font-mono transition-colors cursor-pointer text-center max-w-full truncate"
                >
                  <Mail className="w-3.5 h-3.5 text-gold-500 flex-shrink-0" />
                  <span className="truncate">{activeMember.email}</span>
                </a>
              </div>

            </div>

            {/* Column B: Full Resume / Curriculum contents */}
            <div className="lg:col-span-8 space-y-6 relative z-10">
              
              {/* Header Titles */}
              <div className="hidden lg:block space-y-2 pb-6 border-b border-zinc-800/60">
                <div className="flex items-center gap-2 text-gold-450">
                  <Bookmark className="w-4 h-4 text-gold-500" />
                  <span className="text-xs uppercase font-mono tracking-widest font-bold">Pestaña de Especialista Autetificado</span>
                </div>
                <h3 className="text-3xl font-light text-white leading-tight">
                  {activeMember.name}
                </h3>
                <p className="text-xs text-zinc-500 font-mono uppercase tracking-widest">
                  {activeMember.role} • VJGamero &amp; Asociados escritorio jurídico
                </p>
              </div>

              {/* Bio description */}
              <div className="space-y-2">
                <span className="text-[10px] font-mono tracking-widest text-[#a1a1a6] uppercase block font-semibold">
                  Resumen Jurídico Profesional:
                </span>
                <p className="text-zinc-350 text-xs sm:text-sm font-light leading-relaxed select-text">
                  {activeMember.about}
                </p>
              </div>

              {/* Curriculum Cards blocks */}
              <div className="space-y-5 pt-2">
                <span className="text-[10px] font-mono tracking-widest text-[#a1a1a6] uppercase block font-semibold mb-3">
                  Currículum de {activeMember.name.split(' ').slice(-2, -1)[0] || 'Especialista'}:
                </span>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {activeMember.curriculum.map((section, sIdx) => {
                    const isEdu = section.sectionTitle.toLowerCase().includes('educación') || section.sectionTitle.toLowerCase().includes('estudios');
                    return (
                      <div
                        key={sIdx}
                        className="bg-zinc-950/70 border border-white/[0.03] rounded-xl p-5 hover:border-gold-500/20 transition-all flex flex-col justify-between"
                      >
                        <div className="space-y-4">
                          <h4 className="text-xs font-semibold uppercase tracking-widest text-gold-400 flex items-center gap-2 border-b border-zinc-900 pb-2">
                            {isEdu ? (
                              <GraduationCap className="w-4.5 h-4.5 text-gold-500" />
                            ) : (
                              <Trophy className="w-4.5 h-4.5 text-gold-500" />
                            )}
                            {section.sectionTitle}
                          </h4>
                          
                          <ul className="space-y-3.5">
                            {section.items.map((item, iIdx) => (
                              <li key={iIdx} className="flex items-start gap-2.5">
                                <div className="mt-1.5 h-1.5 w-1.5 bg-gold-500 rounded-full flex-shrink-0" />
                                <span className="text-zinc-300 text-[11px] sm:text-xs font-light leading-normal select-text">
                                  {item}
                                </span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Call to action */}
              <div className="pt-4 border-t border-zinc-800/60 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="text-center sm:text-left">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-500 block">Atención Prioritaria</span>
                  <p className="text-[11px] text-zinc-400 font-light mt-0.5">Contacte a un socio titular directamente para blindar su caso penales o mercantiles.</p>
                </div>
                <button
                  onClick={onOpenBooking}
                  className="px-6 py-3 bg-gradient-to-r from-gold-600 to-gold-550 hover:from-gold-500 hover:to-gold-450 text-white font-bold text-[10px] uppercase tracking-wider rounded-lg border border-gold-400/20 transition-all duration-300 transform cursor-pointer text-center"
                >
                  Agendar Consulta Directa por WhatsApp
                </button>
              </div>

            </div>

          </motion.div>
        </AnimatePresence>

      </div>
    </section>
  );
}
