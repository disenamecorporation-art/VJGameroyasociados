import React, { useState } from 'react';
import { OFFICE_BRANCHES } from '../data';
import { Mail, Phone, MapPin, Clock, Calendar, CheckCircle2, ChevronRight, Share2, Printer, Instagram, HelpCircle, Sparkles } from 'lucide-react';

interface ContactSectionProps {
  showBookingForce?: boolean;
  onBookingSubmitted?: () => void;
}

export default function ContactSection({ showBookingForce }: ContactSectionProps) {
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
    else if (formData.specialty === 'familia-sucesiones') assignee = 'Abg. Isora Consuel Marquina Márquez';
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
      case 'sociedades': return 'Sociedades & Gobiernode Empresa';
      default: return 'Garantía General';
    }
  };

  return (
    <section id="sedes" className="py-20 bg-neutral-900 text-white relative overflow-hidden">
      
      {/* Decorative luxury gradient spot */}
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-gold-600/5 rounded-full filter blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-gold-950/40 border border-gold-600/20 rounded-sm text-gold-400 text-xs tracking-widest uppercase font-mono mb-4">
            <MapPin className="w-3.5 h-3.5" />
            <span>Presencia Física e Instancia</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-light text-white tracking-tight mb-4">
            Sedes Corporativas &amp; Citas
          </h2>
          <div className="h-[2px] w-20 bg-gold-400 mx-auto mb-6" />
          <p className="text-zinc-300 font-light text-base sm:text-lg leading-relaxed">
            Visítenos en cualquiera de nuestras oficinas para una atención y defensa presencial inigualable, o registre su caso en línea de forma inmediata.
          </p>
        </div>

        {/* Master layout grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Side A: Left side with office details, maps, email, socials */}
          <div className="lg:col-span-5 space-y-10">
            
            {/* Sede cards list */}
            <div className="space-y-6">
              <h3 className="text-xl font-light font-sans text-white border-b border-zinc-800 pb-3 flex items-center gap-2 select-text">
                Nuestras Oficinas En Venezuela
              </h3>
              
              <div className="grid grid-cols-1 gap-6">
                {OFFICE_BRANCHES.map((branch, index) => (
                  <div 
                    key={index}
                    className="relative bg-zinc-950/70 border border-zinc-800/80 rounded-sm hover:border-gold-500/30 transition-all group overflow-hidden flex flex-col md:flex-row"
                  >
                    {branch.imageUrl && (
                      <div className="md:w-36 h-28 md:h-auto overflow-hidden flex-shrink-0 relative border-b md:border-b-0 md:border-r border-zinc-900 bg-neutral-900">
                        <img 
                          src={branch.imageUrl} 
                          alt={branch.name}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                    )}
                    <div className="p-6 flex-grow space-y-4 relative">
                      <div className="absolute top-4 right-4 bg-gold-950/40 border border-gold-600/25 px-2 py-0.5 text-[9px] font-mono rounded text-gold-400 font-bold">
                        {index === 0 ? 'CENTRAL' : 'SUCURSAL'}
                      </div>

                      <h4 className="text-base sm:text-lg font-light text-transparent bg-clip-text bg-gradient-to-r from-gold-300 via-gold-400 to-gold-500 font-sans pr-16">
                        {branch.name}
                      </h4>

                      <div className="space-y-3">
                        <div className="flex items-start gap-2.5 select-text">
                          <MapPin className="w-5 h-5 text-gold-500 mt-1 flex-shrink-0" />
                          <span className="text-zinc-350 text-xs sm:text-sm font-light leading-relaxed">
                            {branch.address}
                          </span>
                        </div>

                        <div className="flex items-center gap-2.5">
                          <Phone className="w-4.5 h-4.5 text-gold-500 flex-shrink-0" />
                          <a 
                            href={branch.phoneLink} 
                            className="text-zinc-300 hover:text-gold-400 transition-colors text-xs sm:text-sm font-mono tracking-wider font-semibold"
                          >
                            {branch.phone}
                          </a>
                        </div>

                        <div className="flex items-center gap-2.5">
                          <Clock className="w-4.5 h-4.5 text-zinc-500 flex-shrink-0" />
                          <span className="text-zinc-400 text-xs font-mono font-light uppercase">
                            {branch.schedule}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Direct Digital Communications Block */}
            <div className="bg-zinc-950/50 p-6 border border-zinc-900 space-y-4 rounded-sm">
              <h4 className="text-sm font-mono uppercase tracking-wider text-gold-300 font-bold">
                Canales Digitales Directos
              </h4>
              
              <div className="space-y-3.5 mr-2 select-text">
                {/* Email Direct link */}
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-gold-950/60 border border-gold-500/20 text-gold-500 rounded">
                    <Mail className="w-4.5 h-4.5" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[10px] text-zinc-500 uppercase tracking-widest font-mono">Correo Electrónico Oficial</span>
                    <a 
                      href="mailto:Vjgameroyasociados@hotmail.com" 
                      className="text-zinc-200 hover:text-gold-400 transition-colors text-xs sm:text-sm font-mono select-all"
                    >
                      vjgameroyasociados@hotmail.com
                    </a>
                  </div>
                </div>

                {/* Instagram direct links */}
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-gradient-to-tr from-purple-900/30 to-rose-900/30 border border-rose-500/20 text-rose-400 rounded">
                    <Instagram className="w-4.5 h-4.5" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[10px] text-zinc-500 uppercase tracking-widest font-mono">Enlace Social Instagram</span>
                    <a 
                      href="https://instagram.com" 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="text-zinc-200 hover:text-gold-400 transition-colors text-xs sm:text-sm font-sans font-medium"
                    >
                      @vjgameroyasociados
                    </a>
                  </div>
                </div>
              </div>
            </div>

          </div>

          {/* Side B: Right side with Dynamic Appointment Booking or generated Receipt */}
          <div className="lg:col-span-7 bg-white/[0.02] backdrop-blur-xl border border-white/10 p-6 sm:p-10 shadow-[0_30px_60px_rgba(0,0,0,0.8),_inset_0_1px_1px_rgba(255,255,255,0.05)] rounded-2xl relative overflow-hidden transition-all">
            
            {/* Soft decorative background lights inside the glass card */}
            <div className="absolute -top-24 -left-20 w-48 h-48 bg-gold-500/10 rounded-full filter blur-3xl pointer-events-none animate-luxury-glow" />
            <div className="absolute -bottom-24 -right-20 w-48 h-48 bg-cream-500/5 rounded-full filter blur-3xl pointer-events-none animate-luxury-glow" />

            {/* Condition A: Render Printable Docket Receipt after submitting */}
            {receipt ? (
              <div className="space-y-6 animate-fade-in text-zinc-300 relative z-10">
                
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
                <div className="bg-neutral-950 border border-zinc-800 p-6 sm:p-8 rounded-xl space-y-6 printable-receipt">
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

                {/* WhatsApp manual fallback indicator if blocked */}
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

                {/* Print and share buttons */}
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
                    <span>Llenar Nueva Solicitud</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

              </div>
            ) : (
              
              /* Condition B: Render standard luxury form inputs */
              <form onSubmit={handleFormSubmit} className="space-y-6 relative z-10">
                
                <div className="space-y-2">
                  <span className="text-[10px] text-gold-400 tracking-widest font-mono uppercase font-black">
                     Formulario de Citas
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-light text-white tracking-tight leading-tight">
                    Agendar por WhatsApp
                  </h3>
                  <p className="text-zinc-400 text-xs sm:text-sm font-light leading-relaxed">
                    Complete los datos del expediente. Al hacer clic se abrirá un chat directo con el número oficial para procesar su consulta de forma prioritaria en menos de 2 horas.
                  </p>
                </div>

                {/* First and Last Name in row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.55">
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
                      className={`w-full bg-white/[0.03] border ${errors.firstName ? 'border-red-500/60' : 'border-white/10 hover:border-white/20 focus:border-gold-400'} p-3.5 text-white text-sm rounded-lg outline-none transition-all placeholder:text-zinc-600`}
                    />
                    {errors.firstName && <span className="text-[10px] text-red-500 font-mono block">{errors.firstName}</span>}
                  </div>

                  <div className="space-y-1.55">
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
                      className={`w-full bg-white/[0.03] border ${errors.lastName ? 'border-red-500/60' : 'border-white/10 hover:border-white/20 focus:border-gold-400'} p-3.5 text-white text-sm rounded-lg outline-none transition-all placeholder:text-zinc-600`}
                    />
                    {errors.lastName && <span className="text-[10px] text-red-500 font-mono block">{errors.lastName}</span>}
                  </div>
                </div>

                {/* Phone and Email in row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.55">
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

                  <div className="space-y-1.55">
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
                      className={`w-full bg-white/[0.03] border ${errors.email ? 'border-red-500/60' : 'border-white/10 hover:border-white/20 focus:border-gold-400'} p-3.5 text-white text-sm rounded-lg outline-none transition-all placeholder:text-zinc-600`}
                    />
                    {errors.email && <span className="text-[10px] text-red-500 font-mono block">{errors.email}</span>}
                  </div>
                </div>

                {/* Specialty Select and Office preferred */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.55">
                    <label className="text-[10px] font-mono uppercase tracking-widest text-[#a1a1a6] font-semibold block">
                      Materia Especializada
                    </label>
                    <select
                      name="specialty"
                      value={formData.specialty}
                      onChange={handleInputChange}
                      className="w-full bg-[#18181b]/95 border border-white/10 hover:border-white/20 focus:border-gold-400 p-3.5 text-white text-sm rounded-lg outline-none transition-all cursor-pointer"
                    >
                      <option value="derecho-penal" className="bg-neutral-950 text-white">Derecho Penal</option>
                      <option value="litigios-civiles" className="bg-neutral-950 text-white">Litigios Civiles y Mercantiles</option>
                      <option value="derecho-inmobiliario" className="bg-neutral-950 text-white">Derecho Inmobiliario</option>
                      <option value="familia-sucesiones" className="bg-neutral-950 text-white">Derecho de Familia y Sucesiones</option>
                      <option value="derecho-trabajo" className="bg-neutral-950 text-white">Derecho del Trabajo</option>
                      <option value="sociedades" className="bg-neutral-950 text-white">Sociedades &amp; Corporativo</option>
                    </select>
                  </div>

                  <div className="space-y-1.55">
                    <label className="text-[10px] font-mono uppercase tracking-widest text-[#a1a1a6] font-semibold block">
                      Sede de Preferencia
                    </label>
                    <select
                      name="office"
                      value={formData.office}
                      onChange={handleInputChange}
                      className="w-full bg-[#18181b]/95 border border-white/10 hover:border-white/20 focus:border-gold-400 p-3.5 text-white text-sm rounded-lg outline-none transition-all cursor-pointer"
                    >
                      <option value="La Lagunita (Oficina Principal)" className="bg-neutral-950 text-white">La Lagunita (Oficina Principal)</option>
                      <option value="CC Buenaventura Guatire" className="bg-neutral-950 text-white">CC Buenaventura Guatire</option>
                    </select>
                  </div>
                </div>

                {/* Case details textarea */}
                <div className="space-y-1.55 flex flex-col">
                  <label className="text-[10px] font-mono uppercase tracking-widest text-[#a1a1a6] font-semibold block">
                    Resumen del Caso / Líneas del asunto *
                  </label>
                  <textarea
                    name="briefCase"
                    required
                    value={formData.briefCase}
                    onChange={handleInputChange}
                    rows={4}
                    placeholder="Describa brevemente los hechos, citaciones o controversias para que el abogado titular tome conocimiento..."
                    className={`w-full bg-white/[0.03] border ${errors.briefCase ? 'border-red-500/60' : 'border-white/10 hover:border-white/20 focus:border-gold-400'} p-3.5 text-white text-sm rounded-lg outline-none transition-all placeholder:text-zinc-600 resize-none`}
                  />
                  {errors.briefCase && <span className="text-[10px] text-red-500 font-mono block">{errors.briefCase}</span>}
                </div>

                <button
                  type="submit"
                  className="w-full py-4 text-center bg-gradient-to-r from-gold-600 to-gold-550 hover:from-gold-500 hover:to-gold-400 text-white select-none uppercase tracking-widest text-xs font-bold rounded-lg border border-gold-400/20 shadow-lg shadow-gold-950/50 hover:shadow-gold-500/10 cursor-pointer flex items-center justify-center gap-2"
                >
                  <span>Registrar y Agendar por WhatsApp</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </form>
            )}

          </div>

        </div>

      </div>
    </section>
  );
}
