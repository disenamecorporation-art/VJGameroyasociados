import { Specialty, TeamMember, OfficeBranch, FAQ } from './types';

export const SPECIALTIES: Specialty[] = [
  {
    id: 'derecho-penal',
    title: 'Derecho Penal',
    shortDescription: 'Asesoría y defensa experta dirigida por ex-Fiscales del Ministerio Público y ex-Jueces de Primera Instancia.',
    fullDescription: 'Contamos con una trayectoria distinguida en el Sistema de Justicia venezolano. Defendemos incansablemente los derechos de las víctimas y de los procesados, asegurando que se aplique la ley con rigor técnico, excelencia y ética profesional impecable en todas las fases del proceso penal.',
    iconName: 'gavel',
    details: [
      'Representación y querellas para víctimas de hechos punibles (personas naturales y jurídicas).',
      'Defensa técnica integral en fase preparatoria, de juicio, de ejecución y de recursos.',
      'Asesoría preventiva para evitar riesgos penales corporativos.',
      'Acompañamiento especializado en audiencias de presentación y medidas cautelares.',
      'Recursos de apelación y de casación penal ante el Tribunal Supremo de Justicia.'
    ]
  },
  {
    id: 'litigios-civiles',
    title: 'Litigios Civiles y Mercantiles',
    shortDescription: 'Resolución de disputas contractuales e inmobiliarias con alto nivel técnico, académico y estratégico.',
    fullDescription: 'Un área enfocada en la atención de controversias judiciales donde intervienen personas y corporaciones nacionales e internacionales. Nuestro compromiso nos guía a ofrecer además asesoría preventiva coordinada para evitar disputas de alto costo.',
    iconName: 'scale',
    details: [
      'Controversias societarias, contractuales e indemnizaciones.',
      'Procesos ejecutivos mercantiles, cobro de bolívares y juicios hipotecarios.',
      'Asuntos de propiedad, posesorios, deslindes y servidumbres.',
      'Negociación de contratos y arbitraje comercial extrajudicial.',
      'Cumplimiento y resolución de contratos civiles y mercantiles.'
    ]
  },
  {
    id: 'derecho-inmobiliario',
    title: 'Derecho Inmobiliario',
    shortDescription: 'Asesoría experta en transacciones, enajenación de inmuebles, urbanismos y contratos de arrendamiento.',
    fullDescription: 'Asesoramos e intervenimos en la negociación, preparación y celebración de todo tipo de operaciones inmobiliarias. Diseñamos soluciones que se adaptan con precisión a las inversiones tanto de particulares como de firmas constructoras.',
    iconName: 'building',
    details: [
      'Elaboración y revisión de contratos de arrendamiento (comerciales, residenciales e industriales).',
      'Asistencia legal en operaciones de compra-venta de bienes raíces.',
      'Constitución de condominios, regímenes de propiedad horizontal y usufructos.',
      'Administración jurídica de carteras inmobiliarias y protección propietaria.',
      'Asesoría en financiamientos inmobiliarios, hipotecas y fideicomisos.'
    ]
  },
  {
    id: 'familia-sucesiones',
    title: 'Derecho de Familia y Sucesiones',
    shortDescription: 'Acompañamiento sensible, profesional y reservado para proteger a su familia y asegurar su patrimonio.',
    fullDescription: 'Entendemos que la vida familiar enfrenta transiciones complejas que requieren tacto, humanidad y un blindaje legal riguroso. Nos enfocamos en proveerle tranquilidad procesal y de resolución amistosa en todo momento.',
    iconName: 'users',
    details: [
      'Divorcios y liquidación de comunidades conyugales o uniones estables de hecho.',
      'Regulación de pensión alimenticia, guarda, custodia y régimen de convivencia familiar.',
      'Juicios de interdicción y protección legal para personas con discapacidad.',
      'Planificación de testamentos, particiones y declaraciones sucesorales ante el SENIAT.',
      'Rectificación de actas de Registro Civil y autorizaciones para viaje de menores.'
    ]
  },
  {
    id: 'derecho-trabajo',
    title: 'Derecho del Trabajo',
    shortDescription: 'Consultoría preventiva de capital humano, auditorías laborales y litigios ante la Inspectoría de Trabajo.',
    fullDescription: 'Alineamos el capital humano de las empresas con la legalidad para mitigar riesgos. Ofrecemos defensa corporativa de primer nivel ante demandas individuales y colectivas, asegurando la viabilidad comercial de nuestros clientes.',
    iconName: 'briefcase',
    details: [
      'Redacción y revisión de contratos de trabajo individuales, confidencialidad y no competencia.',
      'Negociación y resolución de contratos colectivos con sindicatos.',
      'Auditoría preventiva de cumplimiento laboral para evitar contingencias judiciales o multas.',
      'Defensa judicial y administrativa en Inspectorías de Trabajo en despidos y reestructuraciones.',
      'Asesoría en el cálculo de prestaciones sociales, finiquitos e internados extranjeros.'
    ]
  },
  {
    id: 'sociedades',
    title: 'Sociedades y Derecho Corporativo',
    shortDescription: 'Constitución, actualización de libros, asambleas de socios e inscripciones registrales oportunas.',
    fullDescription: 'Brindamos un servicio integral de secretaría corporativa y gobernanza para mantener a las empresas en riguroso cumplimiento. Custodiamos el pilar societario para la expansión segura de sus negocios.',
    iconName: 'shield',
    details: [
      'Constitución de compañías anónimas, firmas personales, SRL y consorcios.',
      'Elaboración y protocolización de Actas de Asambleas de Accionistas ordinarias y extraordinarias.',
      'Apertura, regularización y firma de los Libros Obligatorios (Actas, Accionistas, Diario, Mayor y Balance).',
      'Gestión de Poderes Generales, Especiales y registros de comercio.',
      'Fusión, escisión, disolución y liquidación de entidades mercantiles.'
    ]
  }
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'victor-julio-gamero-castro',
    name: 'Dr. Víctor Julio Gamero Castro',
    role: 'Socio Director Fundador',
    phones: ['+58 416-6187965'],
    email: 'vjgameroyasociados@hotmail.com',
    experienceYears: 46,
    isFounder: true,
    avatarBgColor: 'bg-amber-950/40 text-amber-500 border border-amber-500/30',
    imageUrl: 'https://i.postimg.cc/k5hTqGT9/Whats-App-Image-2026-06-03-at-09-20-20.jpg',
    about: 'Fundador de VJGamero&Asociados, prestó servicios en el Sistema de Justicia Penal de Venezuela por un lapso consecutivo de 31 años, ejerciendo posiciones de máxima jerarquía como Fiscal del Ministerio Público y Juez de Primera Instancia en lo Penal. Con más de 15 años en el libre ejercicio profesional posterior, lidera la firma con un estándar incondicional de ética, mística y prestigio académico.',
    curriculum: [
      {
        sectionTitle: 'Educación Superior',
        items: [
          'Universidad Santa María. La Floresta. Caracas. Título obtenido: ABOGADO.',
          'Especialización en Derecho Procesal Penal por la Universidad Santa María.'
        ]
      },
      {
        sectionTitle: 'Experiencia Laboral (Como Juez Titular y de Apelaciones)',
        items: [
          'Abogado en el Libre Ejercicio de la Profesión. Director Principal del Escritorio Jurídico Financiero "V.J. Gamero y Asociados".',
          'Juez Jubilado de Primera Instancia Penal, según Resolución del Tribunal Supremo de Justicia (Marzo 2011).',
          'Juez Provisorio de la Corte de Apelaciones del I Circuito Judicial Penal del Área Metropolitana de Caracas.',
          'Juez Titular por concurso del Tribunal de Primera Instancia Penal Ordinario (Tribunal Supremo de Justicia).',
          'Juez Titular del Tribunal Tercero de Control del Circuito Judicial Penal del Estado Miranda.',
          'Juez Titular del Tribunal Segundo de Ejecución del Circuito Judicial Penal del Estado Miranda.',
          'Juez Cuarto de Control del Circuito Judicial Penal del Estado Miranda.',
          'Juez Coordinador del Circuito Judicial Penal del Estado Miranda.',
          'Juez Tercero de Ejecución del Circuito Judicial Penal del Estado Miranda.',
          'Juez Primero de Juicio del Circuito Judicial Penal del Estado Miranda.',
          'Juez Coordinador del Circuito Judicial Penal del Estado Miranda, Extensión Barlovento (4 años).',
          'Juez Segundo de Control del Circuito Judicial Penal del Estado Miranda, Extensión Barlovento, con sede en Guarenas (desde 11-07-2002 por traslado desde Caracas).',
          'Juez Vigésimo Cuarto de Primera Instancia en Funciones de Juicio del Circuito Judicial del Área Metropolitana de Caracas.',
          'Juez Décimo de Primera Instancia en Funciones de Control del Circuito Judicial del Área Metropolitana de Caracas.'
        ]
      },
      {
        sectionTitle: 'Experiencia como Fiscal del Ministerio Público',
        items: [
          'Fiscal Cuarto del Ministerio Público de la Circunscripción Judicial del Estado Miranda (Resolución N° 223 de fecha 24-10-96 hasta 28-02-2001, Renuncia del 27-01-2001).',
          'Segundo Suplente del Fiscal Superior del Ministerio Público de la Circunscripción Judicial del Estado Miranda (Resolución N° 106 de fecha 24-04-98).',
          'Fiscal Primero (Suplente Especial) del Estado Nueva Esparta (Resolución N° 51 de fecha 08-02-95).',
          'Primer Suplente del Fiscal Tercero del Ministerio Público de la Circunscripción Judicial del Estado Apure y Territorio Federal Amazonas, con sede en Puerto Ayacucho (Resolución N° 204 de fecha 13-06-94).',
          'Primer Suplente del Fiscal Séptimo del Ministerio Público de la Circunscripción Judicial del Estado Yaracuy (Resolución N° 113 de fecha 15-03-94).'
        ]
      },
      {
        sectionTitle: 'Historial en la Dirección General de Inspección y Asistencia Especializada',
        items: [
          'Abogado Adjunto 1 de la Dirección General de Inspección, Coordinador del Área de Inspección (Resolución N° 194 de fecha 29-06-95).',
          'Abogado Adjunto C de la Dirección General de Inspección (Resolución N° 372 de fecha 14-10-94).',
          'Abogado Adjunto A de la Dirección General de Inspección (Resolución N° 118 de fecha 15-03-94).',
          'Asistente de Asuntos Legales de la Fiscalía Vigésima Segunda del Ministerio Público de la Circunscripción Judicial del Área Metropolitana de Caracas (Ocupado en 1993).',
          'Asistente Administrativo de la Fiscalía Vigésima Segunda del Ministerio Público de la Circunscripción Judicial del Área Metropolitana de Caracas (Ocupado en 1991).',
          'Oficinista de la Fiscalía Vigésima Segunda del Ministerio Público de la Circunscripción Judicial del Área Metropolitana de Caracas (Ocupado en 1982).',
          'Mensajero (Suplente) de la Fiscalía Vigésima Segunda del Ministerio Público de la Circunscripción Judicial del Área Metropolitana de Caracas (1981).',
          'Mensajero (Suplente) de la Fiscalía Vigésima Octava del Ministerio Público de la Circunscripción Judicial del Área Metropolitana de Caracas (1981).'
        ]
      }
    ]
  },
  {
    id: 'vicely-gamero-garcia',
    name: 'Abg. Vicely del Valle Gamero García',
    role: 'Abogada Socia',
    phones: ['+58 416-6187965'],
    email: 'vjgameroyasociados@hotmail.com',
    experienceYears: 12,
    avatarBgColor: 'bg-neutral-900 border border-amber-500/20 text-yellow-600',
    imageUrl: 'https://i.postimg.cc/5tksbysC/Whats-App-Image-2026-06-03-at-09-17-55.jpg',
    about: 'Socia principal de la firma, especialista en Derecho Inmobiliario y Corporativo. Cuenta con una sólida trayectoria que fusiona el ámbito legal penal, habiéndose desempeñado como Abogada Adjunta en la Dirección Técnico Científica y de Investigaciones del Ministerio Público de Venezuela, con el área corporativa e inmobiliaria internacional, destacando su gerencia general en prestigiosas franquicias de bienes raíces de Panamá y su certificación oficial por la Cámara Inmobiliaria de Venezuela y la Universidad Católica Andrés Bello (UCAB).',
    curriculum: [
      {
        sectionTitle: 'Estudios & Especializaciones',
        items: [
          'Título de Abogada por la Universidad Santa María (Educación Superior aprobada, Período 2009-2014).',
          'Postgrado en Negocios Inmobiliarios dictado por la Cámara Inmobiliaria de Venezuela en convenio con la Universidad Católica Andrés Bello (UCAB, Mayo – Diciembre 2021). Título de Profesional Inmobiliario Certificado.'
        ]
      },
      {
        sectionTitle: 'Experiencia Penal y Judicial',
        items: [
          'Ministerio Público (Dirección Técnico Científica y de Investigaciones de Venezuela): Abogada Adjunta I (Año 2016) y Asistente Legal (Año 2015). Responsable del seguimiento, control e investigación penal y forense en Unidades Antiextorsión y Secuestro, Análisis Telefónicos, Criminalística de Campo y Enlaces con Organismos del Estado.',
          'Escritorio Jurídico V.J. Gamero & Asociados: Asistente Legal (Período 2014-2015). Encargada de atención directa al cliente, confección de contratos y minutas y coordinación de la agenda integral del bufete.'
        ]
      },
      {
        sectionTitle: 'Gerencia Corporativa & Inmobiliaria',
        items: [
          'Coldwell Banker Prime Realtors Panamá / Blue Habitat Real Estate: Gerente de Administración y Operaciones (Agosto 2016 - Febrero 2020). Redacción de contratos de trabajo, administración y pago corporativo, supervisión de políticas de Recursos Humanos, enlace con la banca nacional panameña para aprobaciones hipotecarias, cobros y administración de inmuebles y gestión legal de juntas directivas.',
          'Capacitaciones ACOBIR Panamá: Formación en NeuroVentas aplicadas al Real Estate, Ventanilla Virtual del Registro Público de Panamá, optimización inteligente del MLS y los "4 Poderes Irrefutables de la Venta".',
          'Capacitaciones Empresariales Pyme impartidas conjuntamente por Banistmo y Banesco Panamá.',
          'Manejo de herramientas avanzadas de CRM (Customer Relationship Management) y sistemas tecnológicos de gestión comercial y marketing digital.'
        ]
      },
      {
        sectionTitle: 'Cursos, Foros y Ponencias',
        items: [
          'Conversatorio "Oratoria Forense" y Taller sobre "Cadena de Custodia" en investigación penal.',
          'I Jornada en Materia contra la Corrupción, Taller de Delitos Informáticos y III Convención Nacional contra las Drogas.',
          'Curso Integral de Capacitación como Teleoperador Call Center y Programa Integral de Lectura (Pilve S.A.).'
        ]
      }
    ]
  },
  {
    id: 'isora-marquina-marquez',
    name: 'Abg. Isora Consuelo Marquina Márquez',
    role: 'Abogada Asociada',
    phones: ['+58 416-6187965'],
    email: 'vjgameroyasociados@hotmail.com',
    experienceYears: 40,
    avatarBgColor: 'bg-neutral-900 border border-amber-500/20 text-yellow-600',
    imageUrl: 'https://i.postimg.cc/8CnZNcZr/Whats-App-Image-2026-06-03-at-09-18-14.jpg',
    about: 'Juez de Primera Instancia Penal Titular Jubilada del Área Metropolitana de Caracas. Cuenta con una trayectoria ininterrumpida y sólida en la magistratura judicial de Venezuela que abarca desde juzgados de parroquia, distritos y de control, hasta funciones de Superior y Corte de Apelaciones en múltiples estados de la República. Combina esta insuperable experiencia en el Poder Judicial con su práctica actual en libre ejercicio de la abogacía, coach jurídico y relaciones de conciliación, mediación familiar y resolución extrajudicial de conflictos penales o civiles.',
    curriculum: [
      {
        sectionTitle: 'Estudios & Especialidades',
        items: [
          'Título de Abogada por la Universidad Católica del Táchira (San Cristóbal, Estado Táchira - 27 de septiembre de 1986).',
          'Especialista en Derecho Penal por la Universidad de Carabobo (08 de noviembre de 1996).',
          'Formación Avanzada en Constelaciones Familiares (Sistémica - Marzo 2024).',
          'Coach Jurídico Profesional (Marzo 2020).',
          'Especialista en Resolución de Conflictos Extrajudicial, Mediación y Conciliación (Julio 2017).'
        ]
      },
      {
        sectionTitle: 'Carrera Judicial (Como Jueza Titular y Superior)',
        items: [
          'Juez Titular de Primera Instancia Penal del Circuito Judicial del Área Metropolitana de Caracas en condición de Jubilada (Desde el 8 de junio de 2017).',
          'Juez de Primera Instancia Penal en Funciones de Juicio Vigésimo Séptimo (27°), Circuito Judicial Penal del Área Metropolitana de Caracas (08 de octubre de 2015 al 08 de Junio de 2017).',
          'Juez Superior Temporal de la Corte de Apelaciones del Circuito Judicial Penal de la Circunscripción Judicial del Estado Bolivariano de Miranda, Extensión Barlovento (03 de noviembre de 2014 al 07 de octubre de 2015).',
          'Jueza Presidenta Suplente del Circuito Judicial Penal de la Circunscripción Judicial del Estado Bolivariano de Miranda (25 de marzo de 2015).',
          'Juez de Primera Instancia Penal del Circuito Judicial Penal del Estado Miranda, Extensión Barlovento (03 de marzo de 2004 hasta 3 de noviembre de 2015).',
          'Jueza Superior Suplente del Circuito Judicial Penal de la Circunscripción Judicial del Estado Vargas (Febrero 2007).',
          'Juez Superior Suplente del Circuito Judicial Penal del Área Metropolitana de Caracas (03 de junio 2005).'
        ]
      },
      {
        sectionTitle: 'Carrera Judicial (Inicios y Tribunales Regionales)',
        items: [
          'Juez Temporal del Tribunal de Primera Instancia de la Sección de Adolescentes del Circuito Judicial Penal del Estado Apure, San Fernando de Apure (21 de agosto de 2003 hasta el 01 de marzo de 2004).',
          'Juez de Primera Instancia Penal en Funciones de Control del Circuito Judicial Penal del Estado Apure, Extensión Guasdualito, Municipio Páez, Estado Apure (2 de julio de 1998 hasta 3 de marzo de 2001).',
          'Juez Titular del Juzgado del Distrito Rómulo Gallegos del Estado Apure y Distrito Arismendi del Estado Barinas (21 de septiembre de 1993 hasta 1 de julio 1998).',
          'Juez Titular del Juzgado de la Parroquia Arismendi de la Circunscripción Judicial del Estado Táchira (28 de marzo de 1990 hasta 20 de septiembre 1993).'
        ]
      }
    ]
  },
  {
    id: 'ruben-rodriguez-lobo',
    name: 'Abg. Rubén Elías Rodríguez Lobo',
    role: 'Abogado Asociado',
    phones: ['+58 416-6187965'],
    email: 'vjgameroyasociados@hotmail.com',
    experienceYears: 29,
    avatarBgColor: 'bg-neutral-900 border border-amber-500/20 text-yellow-600',
    imageUrl: 'https://i.postimg.cc/rpYfMsfV/Whats-App-Image-2026-06-03-at-09-19-48.jpg',
    about: 'Socio consultor con una sobresaliente formación académica nacional e internacional y sólida práctica en el Poder Judicial. Ha desempeñado importantes funciones en la magistratura venezolana, ejerciéndose como Juez Accidental de la Corte Segunda de lo Contencioso Administrativo, Juez de Tribunal Superior Civil y como Abogado Asistente en la Sala Electoral del Tribunal Supremo de Justicia por un lapso consecutivo de 6 años. Asimismo, posee una dilatada carrera docente universitaria impartiendo la cátedra de Derecho Mercantil.',
    curriculum: [
      {
        sectionTitle: 'Educación Superior & Postgrados',
        items: [
          'Universidad Santa María. La Floresta. Caracas. Título obtenido: ABOGADO.',
          'Especialización en Derecho Procesal Civil por la Universidad Santa María.',
          'Especialización en Derecho Administrativo por la Universidad Santa María.',
          'Curso de Actualización Profesional en Procedimiento Administrativo por la Universidad Católica Andrés Bello (UCAB).',
          'Máster (Master) en Derecho Internacional y Relaciones Internacionales por Preston University (Wyoming, Cheyenne, USA).',
          'Doctorado (PhD) en Ciencia Política y Derecho (Political Science and Law) por Preston University (Wyoming, Cheyenne, USA).'
        ]
      },
      {
        sectionTitle: 'Experiencia Laboral, Judicial y Docente',
        items: [
          'Profesor de la Cátedra de Derecho Mercantil en la Universidad Santa María (Período 2008-2020).',
          'Abogado Asistente de la Sala Electoral del Tribunal Supremo de Justicia (Servicio ininterrumpido 2005-2011).',
          'Juez Accidental de la Corte Segunda de lo Contencioso Administrativo (Según Resolución N° 2007-0027 dictada por la Sala Plena del Tribunal Supremo de Justicia el 6 de junio de 2007).',
          'Juez Asociado del Juzgado Superior Cuarto en lo Civil, Mercantil y del Tránsito de la Circunscripción Judicial del Área Metropolitana de Caracas, conociendo de Recurso de Queja (Año 2002).',
          'Abogado adscrito a la Dirección de Prisiones del Ministerio de Relaciones Interiores, Retén Penitenciario Yare I (Año 1998).',
          'Secretario Accidental del Juzgado del Municipio San Juan de Capistrano, Circunscripción Judicial del Estado Anzoátegui, sede en Boca de Uchire (Año 1997).'
        ]
      }
    ]
  },
  {
    id: 'jose-chivico-rojas',
    name: 'Abg. José Alexander Chivico Rojas',
    role: 'Abogado Asociado',
    phones: ['+58 416-6187965'],
    email: 'vjgameroyasociados@hotmail.com',
    experienceYears: 37,
    avatarBgColor: 'bg-neutral-900 border border-amber-500/20 text-yellow-600',
    imageUrl: 'https://i.postimg.cc/0NHVPjVN/Whats-App-Image-2026-06-03-at-09-19-03.jpg',
    about: 'Socio de la firma con una sobresaliente trayectoria en la Fiscalía General de la República y el Poder Judicial. Ejerció funciones de máxima confianza en juzgados de lo contencioso administrativo y como Fiscal titular de la circunscripción judicial del Estado Miranda por un lapso consecutivo de 10 años, además de actuar como Juez Accidental de la Corte de Apelaciones. Combina su práctica actual en libre ejercicio penal y civil con una distinguida trayectoria en docencia universitaria y de oficiales del Estado (EFOFAC).',
    curriculum: [
      {
        sectionTitle: 'Experiencia Laboral & Judicial',
        items: [
          'Abogado en el Libre Ejercicio de la Profesión. Abogado Asociado en VJGamero & Asociados.',
          'Juez Accidental en la Corte de Apelaciones del Estado Miranda (Año 2006).',
          'Fiscal 8º del Ministerio Público de la Circunscripción Judicial del Estado Miranda (Desde el 18/11/1996 hasta el 08/02/2006).',
          'Fiscal Auxiliar de Investigaciones en la Fiscalía Superior del Estado Nueva Esparta (Año 2018).',
          'Abogado Adjunto "B" de la Fiscalía Primera ante la Corte Primera de lo Contencioso Administrativo (01/07/1995 al 31/10/1997).',
          'Asistente de Asuntos Legales V de la Fiscalía Segunda ante la Corte Primera de lo Contencioso Administrativo (01/01/1993 al 30/06/1995).',
          'Asistente de Asuntos Legales II de la Fiscalía ante el Juzgado Superior Primero en lo Civil y Contencioso Administrativo (01/04/1991 al 31/12/1992).',
          'Oficinista II de la Fiscalía 86ª de la Circunscripción Judicial del Área Metropolitana de Caracas (01/10/1990 al 31/03/1991).',
          'Mensajero I de la Fiscalía 36ª de la Circunscripción Judicial del Área Metropolitana de Caracas (Fiscalía General de la República - 15/02/1989 al 30/09/1990).'
        ]
      },
      {
        sectionTitle: 'Experiencia Docente & Academia',
        items: [
          'Docente Académico en la Escuela de Formación de Oficiales de la Guardia Nacional (EFOFAC).',
          'Programa de Formación Inicial de Jueces, dictado por la Escuela Nacional de la Magistratura (ENM) del Tribunal Supremo de Justicia (Caracas, Período 2006-2009).',
          'Curso de Capacitación de Docencia en Educación Superior dictado en la Universidad José María Vargas (Caracas, Diciembre, 2003).'
        ]
      },
      {
        sectionTitle: 'Cursos & Conocimientos Penales',
        items: [
          'Curso sobre Visión Panorámica del Proceso Penal, dictado en el Instituto de Estudios Superiores del Ministerio Público (Caracas, Mayo 2005).',
          'Taller LOPNA y sus implicaciones en el desempeño docente, Colegio de Profesores de Venezuela (Guatire, Junio, 2004).',
          'Curso de Hurto y Robo de Vehículos Automotores, Instituto de Estudios Superiores de la Fiscalía General de la República (Caracas, Julio, 2004).',
          'Curso Mal Praxis Médica, Instituto de Estudios Superiores del Ministerio Público (Caracas, Octubre 2002 a Septiembre 2003).',
          'Taller Escena del Crimen, dictado en el Instituto de Estudios Superiores del Ministerio Público (Caracas, Noviembre, 2003).',
          'Jornada de Actualización de Derecho Procesal Penal por el Tribunal Supremo de Justicia (Caracas, Junio de 2003).',
          'Curso Sobre Materia Indígena y Ambiental, Instituto de Estudios de la Fiscalía General de la República (Caracas, Julio de 2003).',
          'Curso Aspectos Jurídicos y Técnicos en Materia Penal por el Instituto de Estudios Superiores del Ministerio Público (Caracas, Abril de 2003).',
          'Taller sobre la Actualización del Código Orgánico Procesal Penal, Circuito Judicial Penal del Estado Miranda (Guarenas, Agosto de 2002).',
          'Curso Ministerio Público y Materias Conexas (IESMP, Junio de 2002).',
          'Taller de Medios Alternos de Resolución de Conflictos, Consorcio Justicia (Ateneo de Caracas, Junio de 2002).',
          'Educación Avanzada en Aplicación de Técnicas de Juicio Oral por Fiscales Federales de los EE.UU. (Diciembre de 1999) y Módulos del IESMP (Enero-Febrero 2001).',
          'Seminario sobre Lavado de Dinero y Bienes Provenientes del Delito (CONACUID, Caracas, Febrero de 2002).',
          'La Justicia Constitucional y Acción de Amparo por el TSJ y el Circuito Judicial Penal de Miranda (Diciembre de 2001).',
          'Cursos de Visión Panorámica e Interpretación del Código Orgánico Procesal Penal (IESMP, Caracas, 1998 y 1999).',
          'Estudio de Comunicación y Retórica Forense (Programa de la FGR en la Universidad Central de Venezuela, CCS, Junio de 1998).'
        ]
      }
    ]
  },
  {
    id: 'maria-hidalgo-marquina',
    name: 'Abg. María José Hidalgo Marquina',
    role: 'Abogada Asociada',
    phones: ['+58 416-6187965'],
    email: 'vjgameroyasociados@hotmail.com',
    experienceYears: 11,
    avatarBgColor: 'bg-neutral-900 border border-amber-500/20 text-yellow-600',
    imageUrl: 'https://i.postimg.cc/TwLCwxs3/Whats-App-Image-2026-06-03-at-09-16-23.jpg',
    about: 'Socia asociada con una destacada práctica en derecho migratorio, societario y corporativo internacional. Cuenta con experiencia en firmas legales pioneras en Santiago de Chile y Caracas, asesorando en constitución de sociedades, reorganizaciones mercantiles, liquidaciones concursales, recursos de amparo migratorio y cobro de boletas de garantías contractuales. Asimismo, es la fundadora de la iniciativa de consultoría "Migrando Juntos".',
    curriculum: [
      {
        sectionTitle: 'Educación & Proyectos',
        items: [
          'Universidad Central de Venezuela: Licenciada en Derecho, Título obtenido: ABOGADA (Enero 2010 - Diciembre 2015).',
          'Pontificia Universidad Católica / Universidad Andrés Bello (Santiago, Chile): Cursos de educación superior complementarios (Noviembre 2021 - Junio 2022).',
          'Estudio de Idiomas: Inglés - Nivel básico / Formación de idiomas en Políglota (Actualmente cursando).',
          'Iniciativa "Migrando Juntos": Creadora y Directora del programa de consultoría integral y asesoría especialista en Derecho Migratorio.'
        ]
      },
      {
        sectionTitle: 'Experiencia Laboral & Corporativa (Chile)',
        items: [
          'SANDAV BPO SPA (Santiago, Chile): Abogada Consultora (Marzo 2022 - Octubre 2022). Constitución, modificación y disolución de sociedades, asesoramiento jurídico en el área laboral, migratorio, corporativo y civil.',
          'Juicio Chile (Santiago de Chile): Consultora Legal especialista en Extranjería (Noviembre 2021 - Junio 2022). Elaboración de Recursos de Amparo y de Protección Constitucional y asesoría en Derecho Migratorio.',
          'Corredoras de Seguros Grupo Insuex (Santiago, Chile): Especialista en Gestión Legal (Julio 2021 - Febrero 2022). Cobranza y cobro regular de boletas de garantía a beneficiarios y dirección jurídica en liquidaciones de siniestros.',
          'Conejeos & Cia (Santiago, Chile): Asistente de Liquidaciones (Septiembre 2020 - Junio 2021). Asistencia técnica integral en procedimientos de Liquidación Voluntaria de Personas Naturales y Jurídicas chilenas.',
          'Cobgestión / Tanner Financieros (Santiago, Chile): Coordinadora de Cartera Legal (Agosto 2019 - Noviembre 2019). Dirección del procedimiento ejecutivo de cobro de pagarés y control de medidas cautelares de incautaciones de vehículos.'
        ]
      },
      {
        sectionTitle: 'Carrera Profesional (Venezuela)',
        items: [
          'Estudio Jurídico Tamayo-Tamayo (Caracas, Venezuela): Abogada Litigante (Enero 2015 - Diciembre 2016). Defensa de causas y representación judicial penal ante tribunales bajo las normas del sistema acusatorio venezolano.'
        ]
      }
    ]
  },
  {
    id: 'anyelo-gascon-lopez',
    name: 'Abg. Anyelo Moisés Gascón López',
    role: 'Abogado Asociado',
    phones: ['+58 416-6187965'],
    email: 'vjgameroyasociados@hotmail.com',
    experienceYears: 12,
    avatarBgColor: 'bg-neutral-900 border border-amber-500/20 text-yellow-600',
    imageUrl: 'https://i.postimg.cc/0NHVPjV5/Whats-App-Image-2026-06-03-at-09-19-28.jpg',
    about: 'Socio de la firma con una vasta formación multidisciplinaria que combina la ingeniería de sistemas y el derecho corporativo. Se desempeña en la actualidad como Abogado Asociado y profesional inmobiliario liderando el agente de bienes raíces de la firma, InmobiliaDreams. Cuenta con una amplia experiencia comercial, de gerencia y de consultoría inmobiliaria y de negocios a nivel nacional e internacional.',
    curriculum: [
      {
        sectionTitle: 'Educación Superior & Formación Académica',
        items: [
          'Universidad Santa María: Título de Abogado en Derecho (Período 2009-2014).',
          'Universidad Metropolitana: Cursado III Semestre de Ingeniería de Sistemas (Período 2007-2009).'
        ]
      },
      {
        sectionTitle: 'Experiencia Profesional & Inmobiliaria',
        items: [
          'Escritorio Jurídico V.J. Gamero & Asociados e InmobiliaDreams: Desempeñándose como Abogado Asociado y Profesional Inmobiliario en el libre ejercicio (Periodo 2021 - Actualidad 2024).',
          'Rápidos de Panamá: Coordinador y Asesor de Ventas (Período 2016-2020).',
          'Coldwell Banker Prime Realtors Panamá: Asesor de Negocios y Bienes Raíces (Período 2016-2018).',
          'Inversiones ANGELA´S: Asesor Inmobiliario Externo (Período 2009-2016).',
          'Westlight: Supervisor de Ventas (Período 2014-2016).',
          'Electro 600 C.A.: Encargado de ventas al mayor y detal (Período 2014-2016) y anteriormente como Almacenista, Jefe de Almacén, Chofer y Despachador (Período 2010-2012).',
          'Inversiones ALEXCAR: Gerente de Ventas (Período 2012-2013).',
          'Mayorista Pascucci: Vendedor en diversas áreas comerciales (Período 2009-2010).',
          'Embutidos Restrepo: Almacenista y Vendedor Externo (Período 2007-2009).'
        ]
      },
      {
        sectionTitle: 'Habilidades Directivas & Cursos',
        items: [
          'Capacitación ACOBIR Panamá: Estrategias de NeuroVentas aplicadas al Real Estate.',
          'Formación en Importaciones directas desde China.',
          'Curso Avanzado SENIAT con mención en Derecho Tributario.',
          'Curso de Derecho Privado con mención Registral y Notarial.',
          'Curso de Criminalística enfocado en la Víctima y Sitio de Suceso.',
          'Habilidades Destacadas: Comunicación eficaz para la integración y eficiencia laboral, resolución de problemas y orientación al logro.',
          'Capacitación de formación de líderes de equipo, dicción básica, teleoperador de Call Center y servicio al cliente.',
          'Formación complementaria en tecnología LED, fotografía básica, manejo web, redes sociales y oratoria pública.'
        ]
      }
    ]
  },
  {
    id: 'elizabeth-garcia-gamero',
    name: 'Lcda. Elizabeth García de Gamero',
    role: 'Administradora Socia',
    phones: ['+58 416-6187965'],
    email: 'vjgameroyasociados@hotmail.com',
    experienceYears: 37,
    avatarBgColor: 'bg-neutral-900 border border-amber-500/20 text-yellow-600',
    imageUrl: 'https://i.postimg.cc/SKtgkRgN/Whats-App-Image-2026-06-03-at-09-18-35.jpg',
    about: 'Socia administradora de la firma, licenciada en Administración Comercial por la Universidad Santa María, con más de 35 años de trayectoria gerencial, financiera y comercial. Ha dirigido departamentos de tesorería y compras internacionales de grandes corporaciones retail (con negociaciones presenciales directas en EE.UU., España, México, Colombia y Perú) y posee certificación oficial como asesora inmobiliaria.',
    curriculum: [
      {
        sectionTitle: 'Estudios & Formación Universitaria',
        items: [
          'Licenciada en Administración Comercial por la Universidad Santa María (Período Académico 1982-1987).',
          'Asesora Inmobiliaria Certificada (RIV BR El Cafetal, Junio 2024).'
        ]
      },
      {
        sectionTitle: 'Experiencia Laboral & Directiva',
        items: [
          'Administradora General en el Escritorio Jurídico VJGamero y Asociados (Desde el año 2011 hasta la actualidad).',
          'Asesora Inmobiliaria Certificada en RIV BR El Cafetal (Junio 2024 - Actualidad).',
          'Directora General de Inversiones Bebieli 05 C.A. (Período 2022 - Actualidad).',
          'Directora y Propietaria de Inversiones Pegar 1800, C.A.: Venta al detal de productos de hogar, C.C. Plaza Las Américas, El Cafetal (Período 2004 - 2024).',
          'Jefe de Finanzas en Centro Beco, C.A. (Año 2003 - Año 2004): Supervisión directa de las áreas de Tesorería, presupuestos y control de cuentas por pagar nacionales e internacionales.',
          'Jefe de Compras en Centro Beco, C.A. (Abril 1999 - Julio 2003): Supervisión de personal de compradores, estadísticas mensuales, negociaciones y compras en el exterior (Perú, Colombia, España, E.E.U.U., México), captación de nuevos proveedores y desarrollo de planes estratégicos de ventas.',
          'Compradora Sénior en Centro Beco, C.A. (Julio 1994 - Abril 1999): Negociación nacional e internacional, desarrollo de líneas textiles, presupuestos, rebajas, inventarios e inspección del surtido en tiendas.',
          'Administradora en Bio Tours GBS, C.A. (Febrero 1989 - Julio 1994): Pago de gastos operacionales y administrativos, manejo de cuentas bancarias bimonetarias (Bolívares y Dólares), elaboración de flujos de caja proyectados, cobranzas y presupuestos anuales.'
        ]
      },
      {
        sectionTitle: 'Cursos & Adiestramiento de Campo',
        items: [
          'Curso Introductorio a los Bienes Raíces (CIBIR) en la Cámara Inmobiliaria Metropolitana (30 horas académicas, Mayo 2024).',
          'Taller de Introducción al Catastro Urbano (Mayo 2024) y Desarrollo Inmobiliario en el Sector Turístico (Carlos Pérez Schael, Mayo 2024).',
          'Técnicas Presupuestarias y Flujo de Caja Proyectado por Ldeprocop (16 horas, Septiembre 2003).',
          'Taller de Auditoría Interna (Centro de Adiestramiento de Ejecutivos, 1990 - 20 horas) y Curso de Presupuestos y Control Presupuestario (CAE, 1990 - 20 horas).',
          'Seminario sobre Verificación de Importaciones y Control Cambiario (Consecomercio, Agosto 2003) y Curso de Logística Internacional (Y.S.A. Business World & Asociados C.A.).',
          'Cursos INCE de Legislación Laboral (1996 - 20 horas) y Dirección de Reuniones (1996 - 20 horas).',
          'Administración de Compras (Codado, 1996 - 24 horas) e Habilidades para Negociar - Yo Gano Tu Ganas (Inested, 1996 - 24 horas).',
          'Programas de Supervisión de Liderazgo (D.Hoy, 1996), Administración del Tiempo, Formación de Equipos (Rebolledo, Pinto & Asociados, 1996) e Interpretación de Mercadeo Visual (Caracas - New York, 1999).',
          'Supervisión Proactiva y Gerencia Integral (Centro Beco, Mayo 1998) y Análisis de Problemas e Hipótesis de Toma de Decisiones (Dorth, 1996 - 16 horas).'
        ]
      }
    ]
  }
];

export const OFFICE_BRANCHES: OfficeBranch[] = [
  {
    name: 'Sede Principal (La Lagunita - El Hatillo)',
    address: 'Centro Comercial Lomas de La Lagunita, Piso 1, Oficina 01-5, La Lagunita, Municipio El Hatillo, Estado Miranda, Venezuela.',
    phone: '+58 416-6187965',
    phoneLink: 'tel:+584166187965',
    schedule: 'Lunes a Viernes: 8:30 AM - 5:00 PM',
    imageUrl: 'https://i.postimg.cc/9FHb2nDc/Whats-App-Image-2026-05-28-at-20-26-58.jpg'
  },
  {
    name: 'Sede Guatire (Buenaventura - Plaza)',
    address: 'Centro Comercial Buenaventura, Sector Expoventura, Piso 1, Local CD1-4, Guatire, Municipio Plaza, Estado Miranda, Venezuela.',
    phone: '+58 416-6187965',
    phoneLink: 'tel:+584166187965',
    schedule: 'Lunes a Viernes: 8:30 AM - 5:00 PM',
    imageUrl: 'https://i.postimg.cc/xTGR13m2/Whats-App-Image-2026-05-28-at-20-27-34.jpg'
  }
];

export const FAQS: FAQ[] = [
  {
    id: 'faq-1',
    category: 'Trayectoria',
    question: '¿Qué experiencia respalda a VJGamero&Asociados?',
    answer: 'Nuestra firma se fundó el 23 de junio de 2011, tras un legado excepcional de su fundador, el Dr. Víctor Julio Gamero Castro, quien prestó servicio en los más altos niveles del Poder Judicial Penal venezolano por 31 años (ocupando roles como Juez de Primera Instancia y Fiscal de la República). Sumando más de 15 años en el ejercicio independiente, el escritorio ostenta un bagaje jurídico consolidado e inquebrantable de más de 45 años de práctica combinada.'
  },
  {
    id: 'faq-2',
    category: 'Consultas',
    question: '¿Cómo agencio una cita de asesoría con un especialista de la firma?',
    answer: 'Puede reservar una cita directamente utilizando nuestro formulario web en tiempo real en la sección "Agendar Consulta", llamando directamente a nuestro número de atención urgente (+58 416-6187965) o enviando sus inquietudes por vía electrónica al correo de contacto oficial (vjgameroyasociados@hotmail.com). Evaluaremos su situación con absoluta confidencialidad y le asignaremos al especialista idóneo.'
  },
  {
    id: 'faq-3',
    category: 'Penal',
    question: '¿Por qué es crucial contar con un defensor con trayectoria en el Ministerio Público?',
    answer: 'Entender el funcionamiento interno, los plazos, la formulación de actas y la presentación técnica de pruebas desde la perspectiva procesal permite diseñar estrategias de defensa robustas y de alto impacto. Nuestro fundador, habiendo desempeñado cargos como Fiscal titular del Ministerio Público, dota al equipo de un entendimiento minucioso e invaluable para hacer respetar a cabalidad cada derecho garantizado por la Constitución.'
  },
  {
    id: 'faq-4',
    category: 'Empresarial',
    question: '¿Qué servicios preventivos ofrecen para el sector comercial?',
    answer: 'La mayoría de los litigios costosos pueden evitarse con una adecuada estructuración inicial. Brindamos consultoría corporativa preventiva que abarca auditorías laborales periódicas para evitar demandas, elaboración minuciosa de contratos comerciales, resguardo de asambleas sociales de accionistas en el Registro Mercantil y asesoramiento inquilinario con el objeto de que se fijen pautas balanceadas, justas y seguras.'
  },
  {
    id: 'faq-5',
    category: 'Confidencialidad',
    question: '¿Cómo garantizan el secreto profesional en asuntos altamente delicados?',
    answer: 'El secreto profesional no es solo un deber ético consignado por la ley, sino un pilar fundamental de nuestra firma VJGamero&Asociados. Todo el equipo y personal administrativo firma acuerdos solemnes de estricta confidencialidad. Desde la primera llamada telefónica explicativa, su información es tratada bajo los más altos estándares de resguardo moral, ético e institucional.'
  }
];
