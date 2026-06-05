import React, { useState, useEffect } from 'react';
import { Mail, Phone, Calendar, CheckCircle2, ChevronRight, Printer, Sparkles, X, AlertTriangle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function BookingModal({ isOpen, onClose }: BookingModalProps) {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    phone: '',
    email: '',
    specialty: 'derecho-penal',
    office: 'La Lagunita (Oficina Principal)',
    briefCase: ''
  });

  const [receipt, setReceipt] = useState<{
    docketNumber: string;
    date: string;
    time: string;
    lawyerInCharge: string;
  } | null>(null);

  const [errors, setErrors] = useState<Record<string, string>>({});

  // Close on Escape key press
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
    // Clear error
    if (errors[name]) {
      setErrors((prev) => {
        const update = { ...prev };
        delete update[name];
        return update;
      });
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Simple validation
    const newErrors: Record<string, string> = {};
    if (!formData.firstName.trim()) newErrors.firstName = 'Ingrese su nombre';
    if (!formData.lastName.trim()) newErrors.lastName = 'Ingrese su apellido';
    if (!formData.phone.trim()) newErrors.phone = 'Ingrese su teléfono';
    if (!formData.email.trim()) newErrors.email = 'Ingrese su correo electrónico';
    if (!formData.briefCase.trim()) newErrors.briefCase = 'Por favor redacte una breve explicación de su situación';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // Success simulation: Create an elegant legal docket receipt
    const docketId = `EXP-VJA-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
    const curDate = new Date().toLocaleDateString('es-VE', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
    const curTime = new Date().toLocaleTimeString('es-VE', { hour: '2-digit', minute: '2-digit' });
    
    // Lawyer determination based on select practice
    let assignee = 'Dr. Víctor Julio Gamero Castro';
    if (formData.specialty === 'derecho-trabajo') assignee = 'Abg. Anyelo Gascón López';
    else if (formData.specialty === 'litigios-civiles') assignee = 'Abg. Vicely del Valle Gamero García';
    else if (formData.specialty === 'familia-sucesiones') assignee = 'Abg. Isora Consuelo Marquina Márquez';
    else if (formData.specialty === 'derecho-inmobiliario') assignee = 'Abg. Rubén Elías Rodríguez Lobo';
    else if (formData.specialty === 'sociedades') assignee = 'Abg. María José Hidalgo Marquina';

    setReceipt({
      docketNumber: docketId,
      date: curDate,
      time: curTime,
      lawyerInCharge: assignee
    });

    // Formatting elegant WhatsApp prefilled message
    const specTitle = getSpecialtyTitle(formData.specialty);
    const textMsg = `⚖️ *VJGAMERO & ASOCIADOS*\n*Análisis de Caso Confidencial*\n\n` +
      `• *Cliente:* ${formData.firstName.trim()} ${formData.lastName.trim()}\n` +
      `• *Teléfono:* ${formData.phone.trim()}\n` +
      `• *Correo:* ${formData.email.trim()}\n` +
      `• *Materia:* ${specTitle}\n` +
      `• *Sede:* ${formData.office}\n` +
      `• *Código Expediente:* ${docketId}\n\n` +
      `📝 *Resumen del Caso:*\n"${formData.briefCase.trim()}"`;

    const encodedText = encodeURIComponent(textMsg);
    const waUrl = `https://wa.me/584166187965?text=${encodedText}`;
    
    // Smooth popup/new window transition
    window.open(waUrl, '_blank');
  };

  const handlePrint = () => {
    window.print();
  };

  const handleReset = () => {
    setReceipt(null);
    setFormData({
      firstName: '',
      lastName: '',
      phone: '',
      email: '',
      specialty: 'derecho-penal',
      office: 'La Lagunita (Oficina Principal)',
      briefCase: ''
    });
  };

  // Human readable title mapping
  const getSpecialtyTitle = (key: string) => {
    switch (key) {
      case 'derecho-penal': return 'Derecho Penal';
      case 'litigios-civiles': return 'Litigios Civiles y Mercantiles';
      case 'derecho-inmobiliario': return 'Derecho Inmobiliario';
      case 'familia-sucesiones': return 'Derecho de Familia y Sucesiones';
      case 'derecho-trabajo': return 'Derecho del Trabajo';
      case 'sociedades': return 'Sociedades & Corporativo';
      default: return 'Garantía General';
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          
          {/* Sombreado de fondo / Backdrop overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-neutral-950/80 backdrop-blur-md"
          />

          {/* Caja principal del popup / Modal container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', duration: 0.5 }}
            className="relative w-full max-w-2xl bg-zinc-950/95 border border-zinc-800 p-6 sm:p-10 shadow-[0_30px_60px_rgba(0,0,0,0.85)] rounded-2xl overflow-y-auto max-h-[90vh] text-zinc-300 relative z-10 font-sans"
          >
            
            {/* Luces decorativas */}
            <div className="absolute -top-24 -left-20 w-48 h-48 bg-gold-500/10 rounded-full filter blur-3xl pointer-events-none" />
            <div className="absolute -bottom-24 -right-20 w-48 h-48 bg-cream-500/5 rounded-full filter blur-3xl pointer-events-none" />

            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-2 text-zinc-500 hover:text-white hover:bg-white/5 rounded-full transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {receipt ? (
              <div className="space-y-6 animate-fade-in relative z-10 pr-2">
                
                {/* Header Success visual */}
                <div className="flex items-center gap-3 bg-gold-950/30 border border-gold-500/25 p-4 rounded text-gold-300">
                  <CheckCircle2 className="w-6 h-6 flex-shrink-0 text-gold-400" />
                  <div>
                    <h4 className="font-bold font-sans text-sm sm:text-base">
                      Solicitud Registrada Exitosamente
                    </h4>
                    <p className="text-[11px] text-zinc-400 font-light mt-0.5">
                      Se ha generado formalmente un expediente de entrada para su caso y se ha abierto WhatsApp para enviarlo de inmediato.
                    </p>
                  </div>
                </div>

                {/* Printable receipt card */}
                <div className="bg-neutral-950 border border-zinc-800 p-5 sm:p-7 rounded-xl space-y-6 printable-receipt">
                  <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-zinc-800 pb-4">
                    <div className="flex items-center gap-2.5">
                      <img 
                        src="https://i.postimg.cc/153H4Q5K/logoweb.png" 
                        alt="VJGamero Logo"
                        className="h-10 w-auto object-contain" 
                      />
                      <div className="flex flex-col">
                        <span className="text-white font-bold text-xs tracking-widest font-sans">VJ GAMERO</span>
                        <span className="text-[8px] text-zinc-400 tracking-wider">&amp; ASOCIADOS</span>
                      </div>
                    </div>
                    <div className="text-center sm:text-right">
                      <span className="text-[10px] text-zinc-400 font-mono block">NÚMERO DE EXPEDIENTE:</span>
                      <span className="text-sm font-semibold font-mono tracking-wider text-gold-400 select-all font-bold">
                        {receipt.docketNumber}
                      </span>
                    </div>
                  </div>

                  {/* Summary lists */}
                  <table className="w-full text-xs">
                    <tbody>
                      <tr className="border-b border-zinc-800/60 pb-2">
                        <td className="py-2.5 text-zinc-500 font-mono">REPRESENTADO:</td>
                        <td className="py-2.5 text-right font-medium text-white">{formData.firstName} {formData.lastName}</td>
                      </tr>
                      <tr className="border-b border-zinc-800/60 pb-2">
                        <td className="py-2.5 text-zinc-500 font-mono">CONTACTO REGISTRADO:</td>
                        <td className="py-2.5 text-right text-white font-mono select-all font-mono">{formData.phone} | {formData.email}</td>
                      </tr>
                      <tr className="border-b border-zinc-800/60 pb-2">
                        <td className="py-2.5 text-zinc-500 font-mono">MATERIA DE CONSULTA:</td>
                        <td className="py-2.5 text-right font-medium text-gold-300">{getSpecialtyTitle(formData.specialty)}</td>
                      </tr>
                      <tr className="border-b border-zinc-800/60 pb-2">
                        <td className="py-2.5 text-zinc-500 font-mono">SEDE DESIGNADA:</td>
                        <td className="py-2.5 text-right font-medium text-white">{formData.office}</td>
                      </tr>
                      <tr className="border-b border-zinc-800/60 pb-2">
                        <td className="py-2.5 text-zinc-500 font-mono">FISCAL / ABOGADO DESIGNADO:</td>
                        <td className="py-2.5 text-right font-bold text-gold-400 flex items-center justify-end gap-1">
                          <Sparkles className="w-3 h-3 text-gold-500" />
                          <span>{receipt.lawyerInCharge}</span>
                        </td>
                      </tr>
                      <tr>
                        <td className="py-2.5 text-zinc-500 font-mono">FECHA DE REGISTRO:</td>
                        <td className="py-2.5 text-right text-zinc-400">{receipt.date} ({receipt.time})</td>
                      </tr>
                    </tbody>
                  </table>

                  {/* Client query notes */}
                  <div className="bg-neutral-900 p-4 border border-zinc-800/60 text-xs space-y-1">
                    <span className="text-[10px] text-zinc-400 font-mono font-bold uppercase block">Breve del caso:</span>
                    <p className="text-zinc-350 font-light italic leading-relaxed text-left line-clamp-4 select-text">
                      "{formData.briefCase}"
                    </p>
                  </div>
                </div>

                {/* WhatsApp manual fallback indicator */}
                <div className="text-center p-3.5 bg-zinc-950/80 border border-emerald-500/20 text-emerald-400 text-xs rounded-lg font-mono">
                  ¿No se abrió el chat de WhatsApp automáticamente?{' '}
                  <a
                    href={`https://wa.me/584166187965?text=${encodeURIComponent(
                      `⚖️ *VJGAMERO & ASOCIADOS*\n*Análisis de Caso Confidencial*\n\n` +
                      `• *Cliente:* ${formData.firstName.trim()} ${formData.lastName.trim()}\n` +
                      `• *Teléfono:* ${formData.phone.trim()}\n` +
                      `• *Correo:* ${formData.email.trim()}\n` +
                      `• *Materia:* ${getSpecialtyTitle(formData.specialty)}\n` +
                      `• *Sede:* ${formData.office}\n` +
                      `• *Código Expediente:* ${receipt.docketNumber}\n\n` +
                      `📝 *Resumen del Caso:*\n"${formData.briefCase.trim()}"`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline text-emerald-300 hover:text-white font-bold"
                  >
                    Haga clic aquí para enviar su expediente por WhatsApp
                  </a>
                </div>

                {/* Return actions */}
                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <button
                    onClick={handlePrint}
                    className="flex-1 py-3 bg-zinc-900 border border-zinc-800 hover:border-gold-500/40 text-zinc-200 hover:text-white rounded text-xs uppercase tracking-widest font-mono flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Printer className="w-4 h-4" />
                    <span>Imprimir Comprobante</span>
                  </button>
                  <button
                    onClick={handleReset}
                    className="flex-1 py-3 bg-gradient-to-r from-gold-700 to-gold-500 hover:from-gold-600 hover:to-gold-400 text-white rounded text-xs uppercase tracking-widest font-bold flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>Nueva Solicitud</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

              </div>
            ) : (
              
              /* Form design */
              <form onSubmit={handleFormSubmit} className="space-y-6 relative z-10">
                
                <div className="space-y-2">
                  <span className="text-[10px] text-gold-400 tracking-widest font-mono uppercase font-black">
                     Formulario de Citas Premium
                  </span>
                  <h3 className="text-2xl sm:text-3.5xl font-light text-white tracking-tight leading-tight">
                    Agendar por WhatsApp
                  </h3>
                  <p className="text-zinc-400 text-xs sm:text-sm font-light leading-relaxed">
                    Complete los datos del expediente. Al registrarse, se abrirá un chat de WhatsApp con el despacho jurídico oficial para procesar su consulta con máxima confidencialidad.
                  </p>
                </div>

                {/* Name */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-mono uppercase tracking-widest text-[#a1a1a6] font-semibold block">
                      Nombre *
                    </label>
                    <input
                      type="text"
                      name="firstName"
                      required
                      value={formData.firstName}
                      onChange={handleInputChange}
                      placeholder="Ej. Víctor"
                      className={`w-full bg-white/[0.03] border ${errors.firstName ? 'border-red-500/60' : 'border-white/10 hover:border-white/20 focus:border-gold-400'} p-3.5 text-white text-sm rounded-lg outline-none transition-all placeholder:text-zinc-650`}
                    />
                    {errors.firstName && <span className="text-[10px] text-red-500 font-mono block">{errors.firstName}</span>}
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-mono uppercase tracking-widest text-[#a1a1a6] font-semibold block">
                      Apellido *
                    </label>
                    <input
                      type="text"
                      name="lastName"
                      required
                      value={formData.lastName}
                      onChange={handleInputChange}
                      placeholder="Ej. Gamero"
                      className={`w-full bg-white/[0.03] border ${errors.lastName ? 'border-red-500/60' : 'border-white/10 hover:border-white/20 focus:border-gold-400'} p-3.5 text-white text-sm rounded-lg outline-none transition-all placeholder:text-zinc-650`}
                    />
                    {errors.lastName && <span className="text-[10px] text-red-500 font-mono block">{errors.lastName}</span>}
                  </div>
                </div>

                {/* Contact data */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-mono uppercase tracking-widest text-[#a1a1a6] font-semibold block">
                      Teléfono Móvil *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="Ej. +58 416-6187965"
                      className={`w-full bg-white/[0.03] border ${errors.phone ? 'border-red-500/60' : 'border-white/10 hover:border-white/20 focus:border-gold-400'} p-3.5 text-white text-sm rounded-lg outline-none transition-all placeholder:text-zinc-650`}
                    />
                    {errors.phone && <span className="text-[10px] text-red-500 font-mono block">{errors.phone}</span>}
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-mono uppercase tracking-widest text-[#a1a1a6] font-semibold block">
                      Correo Electrónico *
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="nombre@ejemplo.com"
                      className={`w-full bg-white/[0.03] border ${errors.email ? 'border-red-500/60' : 'border-white/10 hover:border-white/20 focus:border-gold-400'} p-3.5 text-white text-sm rounded-lg outline-none transition-all placeholder:text-zinc-650`}
                    />
                    {errors.email && <span className="text-[10px] text-red-500 font-mono block">{errors.email}</span>}
                  </div>
                </div>

                {/* Specialty and Office */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-mono uppercase tracking-widest text-[#a1a1a6] font-semibold block">
                      Materia Especializada
                    </label>
                    <select
                      name="specialty"
                      value={formData.specialty}
                      onChange={handleInputChange}
                      className="w-full bg-zinc-900 border border-white/10 hover:border-white/20 focus:border-gold-400 p-3.5 text-white text-sm rounded-lg outline-none transition-all cursor-pointer"
                    >
                      <option value="derecho-penal" className="bg-neutral-950 text-white">Derecho Penal</option>
                      <option value="litigios-civiles" className="bg-neutral-950 text-white">Litigios Civiles y Mercantiles</option>
                      <option value="derecho-inmobiliario" className="bg-neutral-950 text-white">Derecho Inmobiliario</option>
                      <option value="familia-sucesiones" className="bg-neutral-950 text-white">Derecho de Familia y Sucesiones</option>
                      <option value="derecho-trabajo" className="bg-neutral-950 text-white">Derecho del Trabajo</option>
                      <option value="sociedades" className="bg-neutral-950 text-white">Sociedades &amp; Corporativo</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-mono uppercase tracking-widest text-[#a1a1a6] font-semibold block">
                      Sede de Preferencia
                    </label>
                    <select
                      name="office"
                      value={formData.office}
                      onChange={handleInputChange}
                      className="w-full bg-zinc-900 border border-white/10 hover:border-white/20 focus:border-gold-400 p-3.5 text-white text-sm rounded-lg outline-none transition-all cursor-pointer"
                    >
                      <option value="La Lagunita (Oficina Principal)" className="bg-neutral-950 text-white">La Lagunita (Oficina Principal)</option>
                      <option value="CC Buenaventura Guatire" className="bg-neutral-950 text-white">CC Buenaventura Guatire</option>
                    </select>
                  </div>
                </div>

                {/* Brief case */}
                <div className="space-y-1.5 flex flex-col">
                  <label className="text-[10px] font-mono uppercase tracking-widest text-[#a1a1a6] font-semibold block">
                    Resumen del Caso / Líneas del asunto *
                  </label>
                  <textarea
                    name="briefCase"
                    required
                    value={formData.briefCase}
                    onChange={handleInputChange}
                    rows={3}
                    placeholder="Describa brevemente los hechos o controversias para asignárselo de inmediato al abogado especialista..."
                    className={`w-full bg-white/[0.03] border ${errors.briefCase ? 'border-red-500/60' : 'border-white/10 hover:border-white/20 focus:border-gold-400'} p-3.5 text-white text-sm rounded-lg outline-none transition-all placeholder:text-zinc-650 resize-none`}
                  />
                  {errors.briefCase && <span className="text-[10px] text-red-500 font-mono block">{errors.briefCase}</span>}
                </div>

                <button
                  type="submit"
                  className="w-full py-4 text-center bg-gradient-to-r from-gold-600 to-gold-550 hover:from-gold-500 hover:to-gold-450 text-white font-bold select-none uppercase tracking-widest text-xs rounded-lg border border-gold-400/20 shadow-lg shadow-gold-950/50 hover:shadow-gold-500/10 cursor-pointer flex items-center justify-center gap-2"
                >
                  <span>Registrar y Agendar por WhatsApp</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </form>
            )}

          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
