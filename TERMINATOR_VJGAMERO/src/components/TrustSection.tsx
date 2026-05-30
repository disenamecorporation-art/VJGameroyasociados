import React from 'react';
import { Shield, ShieldCheck, Scale, Award, Sparkles, PhoneCall, ExternalLink, Users, CalendarDays, CheckCircle2 } from 'lucide-react';

interface TrustSectionProps {
  onOpenBooking: () => void;
}

export default function TrustSection({ onOpenBooking }: TrustSectionProps) {
  return (
    <section className="py-24 bg-gradient-to-b from-neutral-900 to-neutral-950 text-white relative overflow-hidden border-t border-zinc-800/60">
      {/* Absolute high-end gold background light flows */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-gold-600/5 rounded-full filter blur-[150px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-gold-500/5 rounded-full filter blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Section Header */}
        <div className="text-center max-w-4xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-gold-950/50 border border-gold-500/30 rounded-full text-gold-400 text-xs tracking-widest uppercase font-mono mb-4">
            <ShieldCheck className="w-4 h-4 text-gold-400" />
            <span>Garantía Inviolable de Élite</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-light text-white tracking-tight leading-tight mb-6">
            ¿Por qué <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-300 via-gold-400 to-gold-500 font-medium">VJGamero &amp; Asociados</span>?
          </h2>
          <div className="h-[2px] w-28 bg-gradient-to-r from-transparent via-gold-400 to-transparent mx-auto mb-6" />
          <p className="text-zinc-350 font-light text-lg sm:text-xl leading-relaxed">
            Unimos la máxima jerarquía del Sistema de Justicia Penal venezolano con el dinamismo corporativo de vanguardia para tejer un cortafuegos legal indestructible a su alrededor.
          </p>
        </div>

        {/* High impact 3-columns features grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-10 mb-20">
          
          {/* Card 1: Maximum Confidentiality */}
          <div className="group relative bg-zinc-950/80 border border-zinc-800/70 hover:border-gold-500/50 rounded-sm p-10 transition-all duration-500 hover:-translate-y-2 flex flex-col justify-between shadow-2xl">
            <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-gold-500/5 to-transparent rounded-tr-sm pointer-events-none" />
            <div className="space-y-6">
              <div className="h-14 w-14 rounded-sm bg-gold-950/60 border border-gold-500/30 flex items-center justify-center text-gold-400 group-hover:bg-gold-500 group-hover:text-neutral-950 transition-all duration-500">
                <Shield className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-light tracking-tight text-white group-hover:text-gold-400 transition-colors">
                Blindaje de Confidencialidad
              </h3>
              <p className="text-zinc-300 text-sm sm:text-base font-light leading-relaxed">
                Todo asunto confiado a la firma es respaldado por un estricto acuerdo solemne de secreto profesional absoluto. Sus activos, situación personal u operaciones comerciales descansan bajo reserva incondicional.
              </p>
            </div>
            <div className="border-t border-zinc-900 pt-6 mt-8 flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-gold-500 font-bold">
              <span>Protocolo de Seguridad Activo</span>
            </div>
          </div>

          {/* Card 2: Ex-Judges & Prosecutors */}
          <div className="group relative bg-zinc-950/80 border border-zinc-800/70 hover:border-gold-500/50 rounded-sm p-10 transition-all duration-500 hover:-translate-y-2 flex flex-col justify-between shadow-2xl">
            <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-gold-500/5 to-transparent rounded-tr-sm pointer-events-none" />
            <div className="space-y-6">
              <div className="h-14 w-14 rounded-sm bg-gold-950/60 border border-gold-500/30 flex items-center justify-center text-gold-400 group-hover:bg-gold-500 group-hover:text-neutral-950 transition-all duration-500">
                <Scale className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-light tracking-tight text-white group-hover:text-gold-400 transition-colors">
                Perspectiva de Magistratura
              </h3>
              <p className="text-zinc-300 text-sm sm:text-base font-light leading-relaxed">
                Habiendo ejercido roles clave como Fiscal y Juez en el fuero penal, nuestro socio director conoce a la perfección el funcionamiento estratégico, los criterios de decisión penal y la forma exacta de invalidar acusaciones fiscales complejas.
              </p>
            </div>
            <div className="border-t border-zinc-900 pt-6 mt-8 flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-gold-500 font-bold">
              <span>Sólida Litigación de Tribunales</span>
            </div>
          </div>

          {/* Card 3: 100% Custom Strategy */}
          <div className="group relative bg-zinc-950/80 border border-zinc-800/70 hover:border-gold-500/50 rounded-sm p-10 transition-all duration-500 hover:-translate-y-2 flex flex-col justify-between shadow-2xl">
            <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-gold-500/5 to-transparent rounded-tr-sm pointer-events-none" />
            <div className="space-y-6">
              <div className="h-14 w-14 rounded-sm bg-gold-950/60 border border-gold-500/30 flex items-center justify-center text-gold-400 group-hover:bg-gold-500 group-hover:text-neutral-950 transition-all duration-500">
                <Award className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-light tracking-tight text-white group-hover:text-gold-400 transition-colors">
                Estrategia en Mesa Redonda
              </h3>
              <p className="text-zinc-300 text-sm sm:text-base font-light leading-relaxed">
                No creemos en plantillas prefabricadas. Su expediente es meticulosamente analizado en mesa redonda por todos nuestros socios para trazar un plan multifuncional que resuelva el litigio en tiempo récord y con los menores costos.
              </p>
            </div>
            <div className="border-t border-zinc-900 pt-6 mt-8 flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-gold-500 font-bold">
              <span>Resolución Táctica de Conflictos</span>
            </div>
          </div>

        </div>

        {/* Large dual-column showcase panel with high density content */}
        <div className="bg-zinc-950 border border-zinc-800 rounded-sm p-8 sm:p-14 mb-16 relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 left-0 w-2 h-full bg-gradient-to-b from-gold-700 via-gold-500 to-gold-400" />
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            <div className="lg:col-span-7 space-y-6">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-gold-400">
                Liderazgo de Jurisprudencia de Venezuela
              </span>
              <h3 className="text-2xl sm:text-3xl font-light text-white tracking-tight leading-tight font-sans">
                ¿Enfrentando un Conflicto Crítico o Necesita Respuestas de Inmediato?
              </h3>
              <p className="text-zinc-300 font-light text-base sm:text-lg leading-relaxed select-text font-sans">
                En VJGamero &amp; Asociados abrimos canales de alta prioridad para dar respuestas rápidas en situaciones de apremio nacional y reclamos complejos de índole Penal, Familiar o Transacciones Comerciales críticas.
              </p>
              
              <div className="space-y-4 pt-2">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-gold-400 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="text-white font-bold text-sm sm:text-base font-sans">Análisis de Mérito Inicial</h4>
                    <p className="text-xs sm:text-sm text-zinc-400 font-light font-sans">Escrutinio minucioso del caso antes de iniciar cualquier cobro.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-gold-400 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="text-white font-bold text-sm sm:text-base font-sans">Soporte en Múltiples Ciudades</h4>
                    <p className="text-xs sm:text-sm text-zinc-400 font-light font-sans">Oficinas físicas en La Lagunita (Caracas) y Guatire (Estado Miranda).</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-gold-400 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="text-white font-bold text-sm sm:text-base font-sans">Coordinación Especial de Juicio</h4>
                    <p className="text-xs sm:text-sm text-zinc-400 font-light font-sans">Representatividad directa ante las máximas instancias del Tribunal Supremo.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Powerful Call-to-actions column */}
            <div className="lg:col-span-5 bg-neutral-900 border border-zinc-800 p-8 rounded-sm text-center shadow-xl flex flex-col justify-between h-full space-y-6">
              <div className="space-y-2">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-gold-500">Agende su Cita Hoy</span>
                <h4 className="text-lg sm:text-xl font-light text-white font-sans">Canal de Consulta Directo</h4>
                <p className="text-xs sm:text-sm text-zinc-400 font-light font-sans">Atención prioritaria y confidencialidad jurídica garantizada.</p>
              </div>

              <div className="space-y-3">
                {/* Master Appointment Trigger Buttons */}
                <button
                  onClick={onOpenBooking}
                  className="w-full py-4 bg-gradient-to-r from-gold-700 via-gold-600 to-gold-500 hover:from-gold-600 hover:to-gold-400 text-white font-bold text-xs uppercase tracking-widest rounded-sm shadow-xl hover:-translate-y-0.5 transition-all cursor-pointer flex items-center justify-center gap-2 border border-gold-450/40"
                >
                  <CalendarDays className="w-4 h-4 text-white" />
                  <span>Agendar Consulta Inmediata</span>
                </button>
                
                <a
                  href="tel:02129625972"
                  className="w-full py-3.5 bg-zinc-950/80 hover:bg-zinc-900 border border-zinc-800 hover:border-gold-500/40 text-gold-300 hover:text-white font-bold text-xs uppercase tracking-widest rounded-sm transition-all text-center flex items-center justify-center gap-2 cursor-pointer"
                >
                  <PhoneCall className="w-4 h-4 text-gold-500" />
                  <span>Llamar al Despacho: La Lagunita</span>
                </a>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
