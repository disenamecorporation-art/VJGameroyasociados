import React, { useState } from 'react';
import { FAQS } from '../data';
import { ShieldCheck, Plus, Minus, Scale, Award, Heart, HelpCircle, GraduationCap } from 'lucide-react';

export default function AboutAccordion() {
  const [activeTab, setActiveTab] = useState<'somos' | 'mision' | 'vision' | 'valores'>('somos');
  const [openFaq, setOpenFaq] = useState<string | null>(null);

  const toggleFaq = (id: string) => {
    setOpenFaq(openFaq === id ? null : id);
  };

  const getTabIcon = (tab: string) => {
    switch (tab) {
      case 'somos':
        return <GraduationCap className="w-5 h-5" />;
      case 'mision':
        return <Award className="w-5 h-5" />;
      case 'vision':
        return <Scale className="w-5 h-5" />;
      case 'valores':
        return <Heart className="w-5 h-5" />;
      default:
        return <ShieldCheck className="w-5 h-5" />;
    }
  };

  return (
    <section id="nosotros" className="py-20 bg-neutral-950 text-white relative overflow-hidden">
      {/* Visual backgrounds */}
      <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-gold-600/5 rounded-full filter blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Core Layout Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start mb-24">
          
          {/* Side A: Philosophy & Creed (Tabs) */}
          <div className="lg:col-span-6 space-y-8">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-gold-500 font-bold">
                Nuestra Esencia
              </span>
              <h2 className="text-3xl sm:text-4xl font-light text-white tracking-tight mt-1.5 leading-tight">
                Filosofía y Principios Rectores
              </h2>
              <div className="h-[2px] w-16 bg-gold-400 mt-4 mb-2" />
            </div>

            {/* Interactive Tab Selectors */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 bg-zinc-900/50 p-2 rounded border border-zinc-800">
              {(['somos', 'mision', 'vision', 'valores'] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`py-4 px-2 rounded text-center font-mono text-[11px] sm:text-xs uppercase tracking-wider font-bold transition-all duration-300 flex flex-col items-center gap-2 cursor-pointer ${
                    activeTab === tab
                      ? 'bg-gradient-to-r from-gold-700 to-gold-600 text-white shadow-md'
                      : 'text-zinc-400 hover:text-white hover:bg-zinc-800/50'
                  }`}
                >
                  {getTabIcon(tab)}
                  <span>{tab === 'somos' ? 'Quiénes Somos' : tab === 'mision' ? 'Misión' : tab === 'vision' ? 'Visión' : 'Valores'}</span>
                </button>
              ))}
            </div>

            {/* Tab Contents Frame */}
            <div className="bg-zinc-900/30 border border-zinc-900 rounded-sm p-8 sm:p-12 relative overflow-hidden min-h-[300px]">
              {/* Internal abstract emblem watermark */}
              <div className="absolute right-4 bottom-4 text-zinc-800/10 pointer-events-none">
                <Scale className="w-36 h-36" />
              </div>

              {activeTab === 'somos' && (
                <div className="space-y-6 animate-fade-in select-text">
                  <h3 className="text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-gold-300 to-cream-400 font-sans">
                    VJGamero &amp; Asociados Escritorio Jurídico
                  </h3>
                  <p className="text-zinc-200 font-light text-base sm:text-lg leading-relaxed">
                    Nuestra firma nace de una profunda vocación de servicio el <span className="text-gold-400 font-bold font-mono">23 de junio de 2011</span>. El Dr. Víctor Julio Gamero Castro consolidó sus cimientos tras una distinguida andadura de <span className="text-gold-400 font-bold">31 años de labor incansable</span> en las entrañas del Sistema de Justicia Penal de Venezuela. 
                  </p>
                  <p className="text-zinc-350 font-light text-sm sm:text-base leading-relaxed">
                    Esa herencia de disciplina institucional, rigor formal de ley y prestigio académico impregna cada defense, consultoría y representación mercantil que coordinamos el día de hoy, conformando un despacho de élite nacional.
                  </p>
                </div>
              )}

              {activeTab === 'mision' && (
                <div className="space-y-6 animate-fade-in select-text">
                  <h3 className="text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-gold-300 to-cream-400 font-sans flex items-center gap-2">
                    <Award className="w-6 h-6 text-gold-500" />
                    Nuestra Misión
                  </h3>
                  <p className="text-zinc-200 font-light text-base sm:text-lg leading-relaxed">
                    Prestar una asesoría jurídica integral, ética y tecnológicamente avanzada que brinde soluciones idóneas y eficientes frente al entorno macroeconómico y procesal cambiante.
                  </p>
                  <p className="text-zinc-350 font-light text-sm sm:text-base leading-relaxed">
                    A través de nuestra sólida e ininterrumpida formación y amplia experiencia litigante, superamos las expectativas de nuestros patrocinados brindándoles un escudo legal inviolable.
                  </p>
                </div>
              )}

              {activeTab === 'vision' && (
                <div className="space-y-6 animate-fade-in select-text">
                  <h3 className="text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-gold-300 to-cream-400 font-sans flex items-center gap-2">
                    <Scale className="w-6 h-6 text-gold-500" />
                    Nuestra Visión
                  </h3>
                  <p className="text-zinc-200 font-light text-base sm:text-lg leading-relaxed">
                    Posicionarse como la firma jurídica familiar más prestigiosa e influyente de Venezuela, traspasando el legado académico y de excelencia de generación en generación.
                  </p>
                  <p className="text-zinc-350 font-light text-sm sm:text-base leading-relaxed">
                    Aspiramos a que cada miembro realice aportes sustantivos a la doctrina y jurisprudencia nacional, modelando pautas de confianza sustentadas en relaciones de largo aliento con corporaciones e individuos.
                  </p>
                </div>
              )}

              {activeTab === 'valores' && (
                <div className="space-y-6 animate-fade-in select-text">
                  <h3 className="text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-gold-300 to-cream-400 font-sans flex items-center gap-2">
                    <Heart className="w-6 h-6 text-gold-500" />
                    Compromiso de Honor
                  </h3>
                  <p className="text-zinc-200 font-light text-base sm:text-lg leading-relaxed">
                    En VJGamero&amp;Asociados el cliente es la mayor preocupación. Conducimos con rigor solemne cada caso bajo cinco pilares éticos fundamentales:
                  </p>
                  <div className="grid grid-cols-2 gap-4 text-sm font-mono font-bold tracking-wide uppercase text-zinc-300 pt-2">
                    <span className="flex items-center gap-2 text-gold-400">⚖️ Honestidad</span>
                    <span className="flex items-center gap-2 text-gold-400">🤝 Compromiso</span>
                    <span className="flex items-center gap-2 text-gold-400">🛡️ Honorabilidad</span>
                    <span className="flex items-center gap-2 text-gold-400">👔 Profesionalismo</span>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Side B: Accordion FAQs */}
          <div className="lg:col-span-6 space-y-8">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-gold-500 font-bold">
                Inquietudes Comunes
              </span>
              <h2 className="text-3xl sm:text-4xl font-light text-white tracking-tight mt-1.5 leading-tight">
                Preguntas Frecuentes FAQ
              </h2>
              <div className="h-[2px] w-16 bg-gold-400 mt-4 mb-2" />
            </div>

            {/* Accordion Lists */}
            <div className="space-y-4">
              {FAQS.map((faq) => {
                const isOpen = openFaq === faq.id;
                return (
                  <div
                    key={faq.id}
                    className="border border-zinc-800 rounded bg-zinc-900/35 overflow-hidden transition-colors"
                  >
                    <button
                      onClick={() => toggleFaq(faq.id)}
                      className="w-full py-5 px-6 flex items-center justify-between text-left hover:bg-zinc-900 transition-colors focus:outline-none cursor-pointer group"
                    >
                      <div className="flex items-start gap-3">
                        <span className="px-2 py-0.5 bg-gold-950/40 border border-gold-600/35 text-gold-400 text-[9px] font-mono rounded tracking-widest uppercase mt-1">
                          {faq.category}
                        </span>
                        <span className="text-white font-medium text-sm sm:text-[15px] group-hover:text-gold-400 transition-colors">
                          {faq.question}
                        </span>
                      </div>
                      <div className="ml-4 flex-shrink-0 text-gold-500">
                        {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                      </div>
                    </button>

                    {/* Expandable answer panel */}
                    <div
                      className={`transition-all duration-300 ease-in-out overflow-hidden ${
                        isOpen ? 'max-h-72 border-t border-zinc-800/80 p-6 bg-neutral-950 select-text' : 'max-h-0'
                      }`}
                    >
                      <p className="text-zinc-300 text-xs sm:text-sm font-light leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>

        {/* Multi CTA Trust Info Banner */}
        <div className="relative mt-16 p-8 sm:p-12 bg-gradient-to-br from-zinc-900 to-neutral-950 border border-gold-500/15 rounded-sm flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl">
          <div className="absolute top-0 right-1/4 w-32 h-32 bg-gold-600/5 rounded-full filter blur-2xl pointer-events-none" />
          <div className="space-y-2 max-w-2xl text-center md:text-left">
            <h4 className="text-lg sm:text-xl font-bold font-sans text-white">
              ¿Listo para blindar jurídicamente su patrimonio o su libertad?
            </h4>
            <p className="text-zinc-400 text-xs sm:text-sm font-light leading-relaxed">
              Consiga el amparo procesal más robusto, dirigido de forma directa y presencial por nuestro Socio Fundador Doctor Víctor Julio Gamero Castro.
            </p>
          </div>
          <button
            onClick={() => {
              const contactElement = document.getElementById('sedes');
              if (contactElement) {
                contactElement.scrollIntoView({ behavior: 'smooth' });
              }
            }}
            className="px-8 py-3.5 bg-gradient-to-r from-gold-600 to-gold-500 hover:from-gold-500 hover:to-gold-400 text-white font-bold text-xs uppercase tracking-widest rounded-sm border border-gold-500/25 transition-all text-center cursor-pointer"
          >
            Solicitar Asesoria Privada
          </button>
        </div>

      </div>
    </section>
  );
}
