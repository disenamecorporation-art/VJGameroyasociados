import React from 'react';
import { ShieldCheck, PhoneCall, Sparkles, Scale, ArrowRight } from 'lucide-react';

interface CtaBannerProps {
  onOpenBooking: () => void;
}

export default function CtaBanner({ onOpenBooking }: CtaBannerProps) {
  return (
    <div className="py-12 bg-neutral-950 relative overflow-hidden">
      {/* Dynamic graphic lighting */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-gold-550/5 rounded-full filter blur-[100px] pointer-events-none" />
      <div className="absolute -bottom-20 -left-10 w-80 h-80 bg-amber-500/5 rounded-full filter blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Beautiful designed 3D-feeling banner container */}
        <div className="relative rounded-2xl bg-linear-to-b from-zinc-900 to-zinc-950 border border-gold-500/20 shadow-[0_30px_70px_rgba(191,160,84,0.12)] overflow-hidden p-8 sm:p-12 lg:p-16 flex flex-col lg:flex-row items-center justify-between gap-10">
          
          {/* Subtle gold decorative stripes simulating 3D depth lines */}
          <div className="absolute inset-0 bg-[linear-gradient(45deg,rgba(191,160,84,0.03)_1px,transparent_1px)] bg-[size:30px_30px] opacity-60" />
          
          {/* Neon side indicator */}
          <div className="absolute top-0 left-0 h-1 w-full bg-gradient-to-r from-gold-600 via-gold-400 to-cream-300" />
          
          <div className="relative z-10 space-y-5 max-w-2xl text-center lg:text-left">
            {/* 3D Glass Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-gold-950/60 border border-gold-500/30 rounded-full text-gold-300 text-[10px] font-mono tracking-widest uppercase mb-1">
              <Sparkles className="w-3.5 h-3.5 text-gold-400 animate-pulse" />
              <span>Protección Premium de Alto Nivel</span>
            </div>

            {/* Title with slightly smaller, high-end font and gold emphasis */}
            <h3 className="text-2xl sm:text-4xl font-light text-white tracking-tight leading-tight font-sans">
              Estrategia Procesal de Élite <br className="hidden sm:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-300 via-gold-400 to-gold-500 font-normal">
                &amp; Defensa Inviolable
              </span>
            </h3>

            {/* Shortened, fresh description */}
            <p className="text-zinc-300 text-sm sm:text-base font-light leading-relaxed max-w-xl mx-auto lg:mx-0">
              Reserve hoy una sesión técnica presencial para examinar su expediente directamente con el Dr. Víctor Julio Gamero, ex-Juez y ex-Fiscal de la República.
            </p>

            {/* Small 3D Trust indicators */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-y-2 gap-x-6 text-[11px] text-zinc-400 font-mono font-semibold pt-2">
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-gold-400" /> Confidencialidad Absoluta
              </span>
              <span className="flex items-center gap-1.5">
                <Scale className="w-4 h-4 text-gold-400" /> Garantía Jurisprudencial
              </span>
            </div>
          </div>

          {/* Call to action active area with interactive layout */}
          <div className="relative z-10 flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full lg:w-auto">
            {/* Primary Booking Button with 3D shadow hover */}
            <button
              onClick={onOpenBooking}
              className="group/btn px-8 py-5.5 bg-gradient-to-r from-gold-700 via-gold-600 to-gold-500 hover:from-gold-600 hover:to-gold-400 text-white font-bold text-xs uppercase tracking-widest rounded-sm shadow-[0_15px_30px_rgba(191,160,84,0.3)] hover:shadow-[0_20px_45px_rgba(191,160,84,0.5)] transform hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Agendar Análisis Cerrado</span>
              <ArrowRight className="w-4 h-4 text-white group-hover/btn:translate-x-1 transition-transform" />
            </button>

            {/* Secondary Direct Call Button */}
            <a
              href="tel:+584166187965"
              className="px-8 py-5.5 bg-zinc-950 hover:bg-zinc-900 text-gold-300 hover:text-white font-bold text-xs uppercase tracking-widest rounded-sm border-2 border-gold-500/30 hover:border-gold-400/65 backdrop-blur-md transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer text-center"
            >
              <PhoneCall className="w-4 h-4 text-gold-500 animate-pulse" />
              <span>Llamada Urgente: +58 416-6187965</span>
            </a>
          </div>

        </div>
      </div>
    </div>
  );
}
