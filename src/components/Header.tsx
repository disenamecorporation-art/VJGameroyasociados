import React, { useState, useEffect } from 'react';
import { Menu, X, Calendar, PhoneCall, Award } from 'lucide-react';

interface HeaderProps {
  onOpenBooking: () => void;
  activeTab?: 'especialidades' | 'nosotros' | 'equipo' | 'sedes';
  onTabChange?: (tabId: 'especialidades' | 'nosotros' | 'equipo' | 'sedes') => void;
}

export default function Header({ onOpenBooking, activeTab, onTabChange }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setIsMobileMenuOpen(false);
    if (onTabChange && (id === 'especialidades' || id === 'nosotros' || id === 'equipo' || id === 'sedes')) {
      onTabChange(id);
    } else {
      const element = document.getElementById(id);
      if (element) {
        const offset = 80; // height of compressed header
        const bodyRect = document.body.getBoundingClientRect().top;
        const elementRect = element.getBoundingClientRect().top;
        const elementPosition = elementRect - bodyRect;
        const offsetPosition = elementPosition - offset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out ${
          isScrolled
            ? 'py-3 bg-neutral-950/90 border-b border-gold-600/25 shadow-xl backdrop-blur-md'
            : 'py-6 bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo area */}
            <div 
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} 
              className="flex items-center cursor-pointer group"
            >
              <img
                src="https://i.postimg.cc/153H4Q5K/logoweb.png"
                alt="VJGamero & Asociados"
                referrerPolicy="no-referrer"
                className={`w-auto object-contain transition-all duration-500 ease-in-out group-hover:scale-105 filter drop-shadow-[0_0_12px_rgba(191,160,84,0.25)] ${
                  isScrolled ? 'h-12 sm:h-16' : 'h-18 sm:h-24'
                }`}
                onError={(e) => {
                  // Fallback if logo fails to render
                  e.currentTarget.style.display = 'none';
                }}
              />
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              {['especialidades', 'nosotros', 'equipo', 'sedes'].map((section) => {
                const isActive = activeTab === section;
                return (
                  <button
                    key={section}
                    onClick={() => scrollToSection(section)}
                    className={`transition-colors duration-300 text-[13px] tracking-widest font-medium uppercase relative py-1 group cursor-pointer ${
                      isActive ? 'text-gold-400 font-semibold' : 'text-white/85 hover:text-gold-400'
                    }`}
                  >
                    {section === 'sedes' ? 'Sedes & Citas' : section}
                    <span className={`absolute bottom-0 left-0 h-0.5 bg-gold-500 transition-all duration-300 ${isActive ? 'w-full' : 'w-0 group-hover:w-full'}`}></span>
                  </button>
                );
              })}
            </nav>

            {/* CTA action buttons */}
            <div className="hidden lg:flex items-center gap-6">
              <a
                href="tel:+584166187965"
                className="flex items-center gap-2 text-zinc-300 hover:text-gold-400 transition-colors text-xs font-mono tracking-wider"
              >
                <PhoneCall className="w-4.5 h-4.5 text-gold-500 animate-pulse" />
                <span>+58 416-6187965</span>
              </a>
              <button
                onClick={onOpenBooking}
                className="px-5 py-2.5 bg-gradient-to-r from-gold-700 via-gold-600 to-gold-500 hover:from-gold-600 hover:to-gold-400 text-white font-medium text-xs uppercase tracking-widest rounded-sm shadow-lg shadow-gold-900/40 hover:shadow-gold-500/10 border border-gold-400/30 transform hover:-translate-y-0.5 transition-all duration-300 cursor-pointer flex items-center gap-2"
              >
                <Calendar className="w-4 h-4 text-white" />
                Agendar Consulta
              </button>
            </div>

            {/* Mobile menu indicator */}
            <div className="md:hidden flex items-center gap-4">
              <button
                onClick={onOpenBooking}
                className="p-2.5 bg-gold-600/30 text-gold-300 border border-gold-600/40 rounded-sm hover:bg-gold-600/50 transition-all cursor-pointer"
                title="Agendar Consulta"
              >
                <Calendar className="w-4 h-4" />
              </button>
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-2 text-zinc-300 hover:text-white transition-colors cursor-pointer"
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Overlay */}
      <div
        className={`fixed inset-0 z-40 bg-zinc-950/95 backdrop-blur-lg transform transition-transform duration-500 ease-in-out md:hidden flex flex-col justify-between p-8 pt-28 ${
          isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex flex-col gap-8">
          <div className="flex items-center gap-2 border-b border-zinc-800 pb-4">
            <Award className="w-6 h-6 text-gold-500" />
            <div className="flex flex-col">
              <span className="text-gold-400 font-bold text-sm tracking-widest uppercase">
                VJGamero &amp; Asociados
              </span>
              <span className="text-[10px] text-zinc-500 tracking-[0.2em] font-light">
                ESCRITORIO JURÍDICO Premium
              </span>
            </div>
          </div>

          <nav className="flex flex-col gap-6">
            {['especialidades', 'nosotros', 'equipo', 'sedes'].map((section) => {
              const isActive = activeTab === section;
              return (
                <button
                  key={section}
                  onClick={() => scrollToSection(section)}
                  className={`text-left transition-all duration-300 uppercase tracking-widest text-lg font-medium py-1 cursor-pointer ${
                    isActive ? 'text-gold-400 border-l-2 border-gold-500 pl-3 font-semibold' : 'text-zinc-300 hover:text-gold-400 pl-0'
                  }`}
                >
                  {section === 'sedes' ? 'Sedes & Citas' : section}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="flex flex-col gap-4 border-t border-zinc-900 pt-6">
          <p className="text-zinc-500 text-xs text-center uppercase tracking-widest font-mono">
            Contacto Inmediato
          </p>
          <div className="grid grid-cols-2 gap-4">
            <a
              href="tel:+584166187965"
              className="flex flex-col items-center justify-center p-3.5 bg-zinc-900 border border-zinc-800 rounded text-center text-zinc-300 hover:text-gold-400 transition-colors"
            >
              <span className="text-[10px] text-gold-500 uppercase tracking-wider mb-1">Llamada Urgente</span>
              <span className="text-xs font-mono font-medium">+58 416-6187965</span>
            </a>
            <a
              href="https://wa.me/584166187965"
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center justify-center p-3.5 bg-zinc-900 border border-zinc-800 rounded text-center text-zinc-300 hover:text-gold-400 transition-colors"
            >
              <span className="text-[10px] text-gold-500 uppercase tracking-wider mb-1">WhatsApp</span>
              <span className="text-xs font-mono font-medium">+58 416-6187965</span>
            </a>
          </div>

          <button
            onClick={() => {
              setIsMobileMenuOpen(false);
              onOpenBooking();
            }}
            className="w-full py-4 text-center bg-gradient-to-r from-gold-700 to-gold-500 hover:from-gold-600 hover:to-gold-400 text-white uppercase tracking-widest text-sm font-semibold rounded shadow-md border border-gold-400/25 transition-all"
          >
            Agendar Consulta Privada
          </button>
        </div>
      </div>
    </>
  );
}
