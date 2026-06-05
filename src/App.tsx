import React, { useState } from 'react';
import Header from './components/Header';
import HeroSlider from './components/HeroSlider';
import SpecialtiesGrid from './components/SpecialtiesGrid';
import TeamSection from './components/TeamSection';
import AboutAccordion from './components/AboutAccordion';
import CtaBanner from './components/CtaBanner';
import TrustSection from './components/TrustSection';
import ScrollParallaxDecoration from './components/ScrollParallaxDecoration';
import ContactSection from './components/ContactSection';
import BookingModal from './components/BookingModal';
import { Scale, ShieldCheck, Users, MapPin, Mail, ArrowUp } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [activeTab, setActiveTab] = useState<'especialidades' | 'nosotros' | 'equipo' | 'sedes'>('especialidades');
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

  const handleTabChange = (tabId: 'especialidades' | 'nosotros' | 'equipo' | 'sedes') => {
    setActiveTab(tabId);
    setTimeout(() => {
      const container = document.getElementById('tabs-navigation-bar');
      if (container) {
        const offset = 80; // height of sticking compressed header
        const bodyRect = document.body.getBoundingClientRect().top;
        const containerRect = container.getBoundingClientRect().top;
        const position = containerRect - bodyRect - offset;
        window.scrollTo({
          top: position,
          behavior: 'smooth'
        });
      }
    }, 100);
  };

  const handleOpenBooking = () => {
    setIsBookingModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-neutral-950 font-sans antialiased text-zinc-300 relative selection:bg-gold-500 selection:text-neutral-950">
      
      {/* 3D Scroll Parallax Background elements */}
      <ScrollParallaxDecoration />

      {/* Transparent / Sticky Glass Header navigation */}
      <Header onOpenBooking={handleOpenBooking} activeTab={activeTab} onTabChange={handleTabChange} />

      <main>
        {/* Full Slider Screen Hero Carousel */}
        <HeroSlider onOpenBooking={handleOpenBooking} />

        {/* Custom Luxury Navigation Tabs */}
        <div 
          id="tabs-navigation-bar" 
          className="sticky top-[73px] sm:top-[85px] z-30 w-full bg-neutral-950/85 backdrop-blur-md border-b border-zinc-900 py-3 sm:py-4 transition-all"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <span className="text-[10px] font-mono uppercase tracking-widest text-gold-500 font-bold hidden md:inline">
                Sectores de Navegación Profesional:
              </span>
              <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center justify-center gap-2 w-full md:w-auto">
                {([
                  { id: 'especialidades', label: 'Especialidades', icon: Scale },
                  { id: 'nosotros', label: 'Nosotros', icon: ShieldCheck },
                  { id: 'equipo', label: 'El Equipo', icon: Users },
                  { id: 'sedes', label: 'Sedes & Citas', icon: MapPin }
                ] as const).map((tab) => {
                  const IconComponent = tab.icon;
                  const isActive = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => handleTabChange(tab.id)}
                      className={`relative px-3.5 sm:px-5 py-2.5 rounded-sm text-[11px] sm:text-xs font-mono uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-2 group cursor-pointer ${
                        isActive
                          ? 'bg-gold-950/30 text-gold-400 border border-gold-500/40 shadow-[0_0_15px_rgba(191,160,84,0.1)]'
                          : 'bg-zinc-950/45 text-zinc-400 border border-zinc-900 hover:text-white hover:border-zinc-800'
                      }`}
                    >
                      <IconComponent className={`w-3.5 h-3.5 ${isActive ? 'text-gold-400' : 'text-zinc-500 group-hover:text-gold-400'} transition-colors`} />
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Tab Content Panel with Premium Smooth Page Animations */}
        <div className="relative z-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
            >
              {activeTab === 'especialidades' && (
                <>
                  <div id="especialidades" className="scroll-mt-28">
                    <SpecialtiesGrid />
                  </div>
                  <TrustSection onOpenBooking={handleOpenBooking} />
                </>
              )}

              {activeTab === 'nosotros' && (
                <div id="nosotros" className="scroll-mt-28">
                  <AboutAccordion />
                </div>
              )}

              {activeTab === 'equipo' && (
                <div id="equipo" className="scroll-mt-28">
                  <TeamSection onOpenBooking={handleOpenBooking} />
                </div>
              )}

              {activeTab === 'sedes' && (
                <div id="sedes" className="scroll-mt-28">
                  <ContactSection />
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Dynamic High-Impact Designed Home Banner */}
        <CtaBanner onOpenBooking={handleOpenBooking} />
      </main>

      {/* Elite Corporate Footer representing VJGamero&Asociados */}
      <footer className="bg-neutral-950 border-t border-zinc-900 text-zinc-400 py-16 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 mb-12">
            
            {/* Column A: Logo / Identity statement */}
            <div className="md:col-span-5 space-y-5">
              <div className="flex items-center">
                <img
                  src="https://i.postimg.cc/153H4Q5K/logoweb.png"
                  alt="Escritorio Jurídico VJGamero & Asociados"
                  className="h-24 sm:h-32 w-auto object-contain filter drop-shadow-[0_0_15px_rgba(191,160,84,0.15)] hover:scale-105 transition-transform duration-300"
                  referrerPolicy="no-referrer"
                />
              </div>
              <p className="text-xs text-zinc-400 font-light leading-relaxed max-w-sm select-text">
                Prestación de servicios de asesoria y consultoría jurídica con los más altos estándares de excelencia, moralidad y trayectoria en los fueros penal, civil, inmobiliario, laboral y mercantil de Venezuela.
              </p>
              <div className="flex items-center gap-2.5 text-xs text-zinc-500 select-text">
                <span>RIF: J-40003291-7</span>
                <span>•</span>
                <span>Fundado desde junio de 2011</span>
              </div>
            </div>

            {/* Column B: Practice Shortcuts */}
            <div className="md:col-span-3 space-y-4">
              <h4 className="text-xs font-mono uppercase tracking-widest text-gold-400 font-bold">
                Especialidades
              </h4>
              <ul className="space-y-2 text-xs">
                {[
                  'Derecho Penal',
                  'Litigios Civiles & Mercantiles',
                  'Derecho Inmobiliario',
                  'Familia & Sucesiones',
                  'Derecho del Trabajo',
                  'Sociedades'
                ].map((item) => (
                  <li key={item}>
                    <button
                      onClick={() => handleTabChange('especialidades')}
                      className="text-zinc-400 hover:text-gold-400 transition-colors text-left cursor-pointer"
                    >
                      {item}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column C: Office directories */}
            <div className="md:col-span-4 space-y-4">
              <h4 className="text-xs font-mono uppercase tracking-widest text-gold-400 font-bold">
                Contactos y Despacho Miranda
              </h4>
              <p className="text-xs text-zinc-400 font-light leading-relaxed select-text">
                Central Lomas de La Lagunita, El Hatillo y Buenaventura, Guatire.
              </p>
              <p className="text-xs text-zinc-350 select-text flex items-center gap-2 font-mono">
                📞 <a href="tel:+584166187965" className="hover:text-gold-400 transition-colors font-bold">+58 416-6187965</a>
              </p>
              <p className="text-xs text-zinc-350 select-text flex items-center gap-2 font-mono">
                💬 <a href="https://wa.me/584166187965" target="_blank" rel="noopener noreferrer" className="hover:text-gold-400 transition-colors font-bold">Enviar WhatsApp</a>
              </p>
              <div className="pt-1">
                <a
                  href="mailto:vjgameroyasociados@hotmail.com"
                  className="inline-flex items-center gap-2 text-xs text-gold-500 hover:text-gold-400 transition-all font-mono"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>vjgameroyasociados@hotmail.com</span>
                </a>
              </div>
            </div>
          </div>

          {/* Copyright division */}
          <div className="border-t border-zinc-900 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] text-zinc-500">
            <p className="text-center sm:text-left select-all">
              © {new Date().getFullYear()} VJGamero&amp;Asociados Escritorio Jurídico. Hecho por Legaint Corporation. Todos los derechos reservados.
            </p>
            <div className="flex items-center gap-6">
              <button
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="flex items-center gap-1 hover:text-gold-400 transition-colors cursor-pointer"
              >
                <span>Volver al inicio</span>
                <ArrowUp className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Premium Booking Modal Popup */}
      <BookingModal isOpen={isBookingModalOpen} onClose={() => setIsBookingModalOpen(false)} />
    </div>
  );
}
