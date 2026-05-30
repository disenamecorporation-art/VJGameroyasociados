import React, { useState, useEffect } from 'react';
import { Award, Briefcase, GraduationCap, Users } from 'lucide-react';

export default function StatsBanner() {
  const [stats, setStats] = useState({
    successRate: 0,
    firmYears: 0,
    satisfiedClients: 0,
    judicialCareer: 0,
  });

  useEffect(() => {
    const duration = 2000; // 2 seconds animation
    const steps = 50;
    const stepTime = duration / steps;
    
    let currentStep = 0;

    const interval = setInterval(() => {
      currentStep++;
      
      setStats({
        successRate: Math.min(Math.round((98 / steps) * currentStep), 98),
        firmYears: Math.min(Math.round((15 / steps) * currentStep), 15),
        satisfiedClients: Math.min(Math.round((500 / steps) * currentStep), 500),
        judicialCareer: Math.min(Math.round((31 / steps) * currentStep), 31),
      });

      if (currentStep >= steps) {
        clearInterval(interval);
      }
    }, stepTime);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative z-20 -mt-10 sm:-mt-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Skewed container block */}
      <div className="relative overflow-hidden bg-gradient-to-r from-gold-800 via-gold-600 to-cream-500 rounded-sm shadow-2xl p-0.5">
        <div className="absolute inset-x-0 inset-y-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-white/15 via-transparent to-transparent pointer-events-none" />
        
        {/* Actual internal layout */}
        <div className="bg-neutral-950/95 grid grid-cols-2 lg:grid-cols-4 gap-y-8 gap-x-4 py-8 px-6 sm:py-10 sm:px-12 rounded-[2px]">
          
          {/* Stat Item 1 */}
          <div className="flex flex-col items-center text-center border-r border-zinc-800/60 last:border-0 lg:odd:border-r lg:even:border-r lg:[&:nth-child(3)]:border-r max-lg:even:border-r-0">
            <div className="p-3 bg-gold-950/50 border border-gold-400/20 rounded-full mb-3 text-gold-400">
              <Award className="w-5 h-5" />
            </div>
            <span className="text-4xl sm:text-6xl font-mono font-black text-transparent bg-clip-text bg-gradient-to-r from-gold-300 to-cream-400">
              {stats.successRate}%
            </span>
            <span className="text-xs sm:text-sm text-zinc-400 uppercase tracking-widest font-bold mt-1">
              Casos Ganados
            </span>
          </div>

          {/* Stat Item 2 */}
          <div className="flex flex-col items-center text-center border-r border-zinc-800/60 lg:border-r max-lg:border-r-0">
            <div className="p-3 bg-gold-950/50 border border-gold-400/20 rounded-full mb-3 text-gold-400">
              <Briefcase className="w-5 h-5" />
            </div>
            <span className="text-4xl sm:text-6xl font-mono font-black text-transparent bg-clip-text bg-gradient-to-r from-gold-300 to-cream-400">
              +{stats.firmYears} Años
            </span>
            <span className="text-xs sm:text-sm text-zinc-400 uppercase tracking-widest font-bold mt-1">
              De la Firma
            </span>
          </div>

          {/* Stat Item 3 */}
          <div className="flex flex-col items-center text-center border-r border-zinc-800/60 last:border-0 max-lg:even:border-r-0">
            <div className="p-3 bg-gold-950/50 border border-gold-400/20 rounded-full mb-3 text-gold-400">
              <Users className="w-5 h-5" />
            </div>
            <span className="text-4xl sm:text-6xl font-mono font-black text-transparent bg-clip-text bg-gradient-to-r from-gold-300 to-cream-400">
              +{stats.satisfiedClients}
            </span>
            <span className="text-xs sm:text-sm text-zinc-400 uppercase tracking-widest font-bold mt-1">
              Clientes Satisfechos
            </span>
          </div>

          {/* Stat Item 4 */}
          <div className="flex flex-col items-center text-center">
            <div className="p-3 bg-gold-950/50 border border-gold-400/20 rounded-full mb-3 text-gold-400">
              <GraduationCap className="w-5 h-5" />
            </div>
            <span className="text-4xl sm:text-6xl font-mono font-black text-transparent bg-clip-text bg-gradient-to-r from-gold-300 to-cream-400">
              {stats.judicialCareer} Años
            </span>
            <span className="text-xs sm:text-sm text-zinc-400 uppercase tracking-widest font-bold mt-1">
              Carrera Judicial Fundador
            </span>
          </div>

        </div>
      </div>
    </div>
  );
}
