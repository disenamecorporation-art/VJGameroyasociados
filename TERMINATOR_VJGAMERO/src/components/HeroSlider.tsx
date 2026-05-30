import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Scale, ShieldAlert, Award, Building2 } from 'lucide-react';

interface HeroSliderProps {
  onOpenBooking: () => void;
}

interface Slide {
  image: string;
  title: string;
  subtitle: string;
  badge: string;
  badgeIcon: React.ReactNode;
}

export default function HeroSlider({ onOpenBooking }: HeroSliderProps) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [animate, setAnimate] = useState(true);

  const slides: Slide[] = [
    {
      image: 'https://i.postimg.cc/xTGR13m2/Whats-App-Image-2026-05-28-at-20-27-34.jpg',
      title: 'Justicia Sólida y Defensa de Vanguardia',
      subtitle: 'Dirigido por el doctor Víctor Julio Gamero con 31 años de distinguida trayectoria en el Poder Judicial venezolano.',
      badge: 'Garantía & Experiencia Judicial',
      badgeIcon: <Scale className="w-4 h-4 text-gold-400" />
    },
    {
      image: 'https://i.postimg.cc/9FHb2nDc/Whats-App-Image-2026-05-28-at-20-26-58.jpg',
      title: 'Asesoría Multidisciplinaria Preventiva',
      subtitle: 'Protegemos corporaciones, patrimonios y libertades con una impecable formación ética y de gran prestigio académico.',
      badge: 'Defensa Jurídica de la Empresa',
      badgeIcon: <Award className="w-4 h-4 text-gold-400" />
    },
    {
      image: 'https://images.unsplash.com/photo-1450133064473-71024230f91b?auto=format&fit=crop&q=80&w=1920',
      title: 'Excelencia que Pasa de Generación en Generación',
      subtitle: 'Relaciones de confianza y ética profesional a largo plazo fundamentadas en resultados impecables.',
      badge: 'Prestigio & Responsabilidad',
      badgeIcon: <ShieldAlert className="w-4 h-4 text-gold-400" />
    }
  ];

  // Auto cyclic transition
  useEffect(() => {
    const interval = setInterval(() => {
      handleNext();
    }, 7000);
    return () => clearInterval(interval);
  }, [currentSlide]);

  const handleNext = () => {
    setAnimate(false);
    setTimeout(() => {
      setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
      setAnimate(true);
    }, 200);
  };

  const handlePrev = () => {
    setAnimate(false);
    setTimeout(() => {
      setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
      setAnimate(true);
    }, 200);
  };

  const scrollToSpecialties = () => {
    const element = document.getElementById('especialidades');
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="relative h-[115vh] sm:h-[105vh] min-h-[960px] w-full overflow-hidden bg-neutral-950 flex flex-col justify-center">
      {/* Background slide renderer */}
      <div className="absolute inset-0 z-0">
        <div
          className="absolute inset-0 bg-cover bg-center transition-all duration-1000 ease-in-out transform scale-102"
          style={{
            backgroundImage: `url('${slides[currentSlide].image}')`,
          }}
        />
        {/* Soft, mysterious overlay gradients for contrast */}
        <div className="absolute inset-0 bg-gradient-to-r from-neutral-950 via-neutral-950/75 to-neutral-900/50" />
        <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-transparent to-neutral-500/10" />
      </div>

      {/* Decorative luxury lines */}
      <div className="absolute left-6 top-1/2 -translate-y-1/2 h-44 w-[1px] bg-gradient-to-b from-transparent via-gold-500/40 to-transparent hidden xl:block" />
      <div className="absolute right-6 top-1/2 -translate-y-1/2 h-44 w-[1px] bg-gradient-to-b from-transparent via-gold-500/40 to-transparent hidden xl:block" />

      {/* Slide text contents */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex flex-col justify-center pt-28 pb-14">
        <div className="max-w-3xl">
          {/* Badge indicator */}
          <div
            className={`inline-flex items-center gap-2 mb-4 px-3 py-1.5 bg-gold-950/60 border border-gold-500/35 rounded-full text-gold-300 text-xs font-mono tracking-widest uppercase transition-all duration-700 transform ${
              animate ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-2'
            }`}
          >
            {slides[currentSlide].badgeIcon}
            <span>{slides[currentSlide].badge}</span>
          </div>

          {/* Heading */}
          <h1
            className={`text-3xl sm:text-5xl lg:text-[54px] xl:text-[60px] font-light text-white tracking-tight leading-tight mb-4 transition-all duration-700 ease-out transform ${
              animate ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            {slides[currentSlide].title.split(' ').map((word, i) => {
              // Highlight selected keywords in gold gradient
              const highlight = ['Justicia', 'Defensa', 'Vanguardia', 'Preventiva', 'Excelencia', 'Sólida'];
              const plainWord = word.replace(/[,.]/g, '');
              const needsHighlight = highlight.includes(plainWord);
              return (
                <span key={i} className="inline-block mr-2.5 sm:mr-3">
                  {needsHighlight ? (
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-300 via-gold-400 to-gold-500 font-medium font-bold">
                      {word}
                    </span>
                  ) : (
                    word
                  )}
                </span>
              );
            })}
          </h1>

          {/* Paragraph explanation */}
          <p
            className={`text-base sm:text-lg lg:text-xl text-zinc-300 font-light leading-relaxed mb-8 transition-all duration-700 delay-100 transform ${
              animate ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            {slides[currentSlide].subtitle}
          </p>

          {/* Buttons panel */}
          <div
            className={`flex flex-col sm:flex-row items-stretch sm:items-center gap-4 transition-all duration-700 delay-200 transform ${
              animate ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <button
              onClick={scrollToSpecialties}
              className="px-8 py-4.5 bg-gradient-to-r from-gold-700 via-gold-600 to-gold-500 hover:from-gold-600 hover:to-gold-400 text-white font-bold text-xs uppercase tracking-widest rounded-sm shadow-2xl shadow-gold-950/70 hover:shadow-gold-500/30 transform hover:-translate-y-1 transition-all text-center cursor-pointer duration-300"
            >
              Nuestras Especialidades
            </button>
            <button
              onClick={onOpenBooking}
              className="px-8 py-4.5 bg-transparent hover:bg-gold-500/10 text-gold-300 hover:text-white font-bold text-xs uppercase tracking-widest rounded-sm border-2 border-gold-500/40 hover:border-gold-400 backdrop-blur-md transition-all text-center cursor-pointer duration-350"
            >
              Hablar con un Abogado
            </button>
          </div>

          {/* Super Premium 3D Mock-Stylized Stats Badges */}
          <div
            className={`grid grid-cols-1 sm:grid-cols-3 gap-4 mt-12 max-w-4xl transition-all duration-1000 delay-300 transform ${
              animate ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            {/* Badge 1 */}
            <div className="group/card relative bg-zinc-950/85 hover:bg-zinc-900/90 border border-gold-500/20 hover:border-gold-400/50 rounded-xl p-4.5 shadow-[0_15px_35px_rgba(191,160,84,0.15)] hover:shadow-[0_25px_50px_rgba(191,160,84,0.3)] transition-all duration-300 hover:-translate-y-1 flex items-center gap-4 overflow-hidden">
              <div className="absolute -right-6 -bottom-6 w-16 h-16 bg-gold-500/5 rounded-full filter blur-xl group-hover/card:bg-gold-500/10 transition-all duration-300" />
              <div className="relative flex-shrink-0 w-11 h-11 rounded-lg bg-gradient-to-br from-zinc-800 to-zinc-950 p-[1px] shadow-[0_4px_10px_rgba(0,0,0,0.5),_inset_0_1px_2px_rgba(255,255,255,0.1)] border border-zinc-700/30">
                <div className="w-full h-full rounded-lg bg-gradient-to-tr from-gold-950/40 via-zinc-900 to-zinc-950 flex items-center justify-center text-gold-400">
                  <Award className="w-5.5 h-5.5 drop-shadow-[0_2px_4px_rgba(191,160,84,0.4)]" />
                </div>
              </div>
              <div>
                <h4 className="text-base font-black text-white leading-none font-sans">98% Éxito</h4>
                <p className="text-[10px] sm:text-[11px] text-zinc-400 font-medium font-sans mt-1">Casos de alta complejidad logrados</p>
              </div>
            </div>

            {/* Badge 2 */}
            <div className="group/card relative bg-zinc-950/85 hover:bg-zinc-900/90 border border-gold-500/20 hover:border-gold-400/50 rounded-xl p-4.5 shadow-[0_15px_35px_rgba(191,160,84,0.15)] hover:shadow-[0_25px_50px_rgba(191,160,84,0.3)] transition-all duration-300 hover:-translate-y-1 flex items-center gap-4 overflow-hidden">
              <div className="absolute -right-6 -bottom-6 w-16 h-16 bg-gold-500/5 rounded-full filter blur-xl group-hover/card:bg-gold-500/10 transition-all duration-300" />
              <div className="relative flex-shrink-0 w-11 h-11 rounded-lg bg-gradient-to-br from-zinc-800 to-zinc-950 p-[1px] shadow-[0_4px_10px_rgba(0,0,0,0.5),_inset_0_1px_2px_rgba(255,255,255,0.1)] border border-zinc-700/30">
                <div className="w-full h-full rounded-lg bg-gradient-to-tr from-gold-950/40 via-zinc-900 to-zinc-950 flex items-center justify-center text-gold-400">
                  <Scale className="w-5.5 h-5.5 drop-shadow-[0_2px_4px_rgba(191,160,84,0.4)]" />
                </div>
              </div>
              <div>
                <h4 className="text-base font-black text-white leading-none font-sans">45+ Años</h4>
                <p className="text-[10px] sm:text-[11px] text-zinc-400 font-medium font-sans mt-1">Prestigio de magistratura y rigor</p>
              </div>
            </div>

            {/* Badge 3 */}
            <div className="group/card relative bg-zinc-950/85 hover:bg-zinc-900/90 border border-gold-500/20 hover:border-gold-400/50 rounded-xl p-4.5 shadow-[0_15px_35px_rgba(191,160,84,0.15)] hover:shadow-[0_25px_50px_rgba(191,160,84,0.3)] transition-all duration-300 hover:-translate-y-1 flex items-center gap-4 overflow-hidden">
              <div className="absolute -right-6 -bottom-6 w-16 h-16 bg-gold-500/5 rounded-full filter blur-xl group-hover/card:bg-gold-500/10 transition-all duration-300" />
              <div className="relative flex-shrink-0 w-11 h-11 rounded-lg bg-gradient-to-br from-zinc-800 to-zinc-950 p-[1px] shadow-[0_4px_10px_rgba(0,0,0,0.5),_inset_0_1px_2px_rgba(255,255,255,0.1)] border border-zinc-700/30">
                <div className="w-full h-full rounded-lg bg-gradient-to-tr from-gold-950/40 via-zinc-900 to-zinc-950 flex items-center justify-center text-gold-400">
                  <Building2 className="w-5.5 h-5.5 drop-shadow-[0_2px_4px_rgba(191,160,84,0.4)]" />
                </div>
              </div>
              <div>
                <h4 className="text-base font-black text-white leading-none font-sans">2 Sedes</h4>
                <p className="text-[10px] sm:text-[11px] text-zinc-400 font-medium font-sans mt-1">La Lagunita & Guatire en físico</p>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Manual Left/Right navigational buttons */}
      <button
        onClick={handlePrev}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-25 p-2 bg-neutral-950/40 hover:bg-gold-600 text-white hover:text-neutral-950 border border-gold-500/20 rounded-full backdrop-blur-sm transition-all duration-300 hidden sm:flex items-center justify-center cursor-pointer"
        aria-label="Diapositiva Anterior"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>

      <button
        onClick={handleNext}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-25 p-2 bg-neutral-950/40 hover:bg-gold-600 text-white hover:text-neutral-950 border border-gold-500/20 rounded-full backdrop-blur-sm transition-all duration-300 hidden sm:flex items-center justify-center cursor-pointer"
        aria-label="Siguiente Diapositiva"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Bullet Dot Indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-25 flex items-center gap-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => {
              setAnimate(false);
              setTimeout(() => {
                setCurrentSlide(index);
                setAnimate(true);
              }, 200);
            }}
            className={`transition-all duration-300 cursor-pointer rounded-full ${
              currentSlide === index ? 'w-8 h-2 bg-gold-400' : 'w-2 h-2 bg-zinc-600/65 hover:bg-zinc-400'
            }`}
            aria-label={`Ir a diapositiva ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
