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
    phones: ['0416-6187965', '0412-5734662'],
    email: 'vjgameroyasociados@hotmail.com',
    experienceYears: 46,
    isFounder: true,
    avatarBgColor: 'bg-amber-950/40 text-amber-500 border border-amber-500/30',
    imageUrl: 'https://i.postimg.cc/90FG4dVj/Whats-App-Image-2026-05-28-at-20-31-14.jpg',
    about: 'Fundador de VJGamero&Asociados, prestó servicios en el Sistema de Justicia Penal de Venezuela por un lapso consecutivo de 31 años, ejerciendo posiciones de máxima jerarquía como Fiscal del Ministerio Público y Juez de Primera Instancia en lo Penal. Con más de 15 años en el libre ejercicio profesional posterior, lidera la firma con un estándar incondicional de ética, mística y prestigio académico.',
    curriculum: [
      {
        sectionTitle: 'Educación & Títulos',
        items: [
          'Abogado de la República de Venezuela (Universidad de Los Andes / Universidad Central de Venezuela).',
          'Especialista en Ciencias Penales y Criminológicas.',
          'Diplomados en Litigación Oral, Procedimiento Constitucional y Derechos Humanos.'
        ]
      },
      {
        sectionTitle: 'Trayectoria Profesional',
        items: [
          'Juez de Primera Instancia en el Circuito Judicial Penal (Jubilado).',
          'Fiscal del Ministerio Público de la República (Jubilado).',
          '31 años de servicio consagrado en el Poder Judicial venezolano.',
          'Socio Director Fundador de VJGamero&Asociados desde el 23 de junio de 2011.'
        ]
      },
      {
        sectionTitle: 'Área de Asesoría Clave',
        items: [
          'Diseño de estrategias de Defensa Penal de alta complejidad.',
          'Asesoría integral a víctimas de delitos financieros y corporativos.',
          'Interposición de recursos extraordinarios de Casación ante el TSJ.',
          'Consultoría preventiva en riesgos corporativos de índole penal.'
        ]
      }
    ]
  },
  {
    id: 'vicely-gamero-garcia',
    name: 'Abg. Vicely del Valle Gamero García',
    role: 'Abogada Socia',
    phones: ['0212-9625972'],
    email: 'vjgameroyasociados@hotmail.com',
    experienceYears: 16,
    avatarBgColor: 'bg-neutral-900 border border-amber-500/20 text-yellow-600',
    imageUrl: 'https://i.postimg.cc/nrcvs4ZF/Whats-App-Image-2026-05-28-at-20-32-30-(3).jpg',
    about: 'Socia clave de la firma, especialista en estructuramento contractual y litigio de alto nivel. Destaca por su agudeza analítica coordinando defensas comerciales complejas y asesoría inmobiliaria de alta gama.',
    curriculum: [
      {
        sectionTitle: 'Especializaciones',
        items: [
          'Especialista en Derecho Procesal Civil, Mercantil y de Contratos.',
          'Redacción de convenios societarios complejos, fideicomisos y planeación de activos familiares.'
        ]
      },
      {
        sectionTitle: 'Destrezas del Cargo',
        items: [
          'Dirección del área de Litigio Civil y solución extrajudicial de conflictos comerciales.',
          'Estructuración legal de condominios y grandes desarrollos inmobiliarios.',
          'Asesoría a empresas extranjeras para inversiones productivas en el país.'
        ]
      }
    ]
  },
  {
    id: 'isora-marquina-marquez',
    name: 'Abg. Isora Consuel Marquina Márquez',
    role: 'Abogada Asociada',
    phones: ['0212-9625972'],
    email: 'vjgameroyasociados@hotmail.com',
    experienceYears: 18,
    avatarBgColor: 'bg-neutral-900 border border-amber-500/20 text-yellow-600',
    imageUrl: 'https://i.postimg.cc/gjkvwVdG/Whats-App-Image-2026-05-28-at-20-32-30-(1).jpg',
    about: 'Abogada litigante de alto calibre enfocada en resolver conflictos de índole familiar y penal. Se destaca por una interacción empática con el cliente y un estricto rigor en la búsqueda de soluciones integrales sustentadas en códigos éticos.',
    curriculum: [
      {
        sectionTitle: 'Especializaciones',
        items: [
          'Derecho de Familia, Sucesiones y Protección de Niños, Niñas y Adolescentes (LOPNNA).',
          'Defensa en juicio penal ordinario y procedimientos de violencia de género.'
        ]
      },
      {
        sectionTitle: 'Práctica Profesional',
        items: [
          'Gestión de divorcios contenciosos y mutuo acuerdo.',
          'Representación técnica en procesos sucesorales, particiones patrimoniales e intestados.',
          'Interposición de amparos familiares y medidas de protección.'
        ]
      }
    ]
  },
  {
    id: 'ruben-rodriguez-lobo',
    name: 'Abg. Rubén Elías Rodríguez Lobo',
    role: 'Abogado Asociado',
    phones: ['0212-3810315'],
    email: 'vjgameroyasociados@hotmail.com',
    experienceYears: 14,
    avatarBgColor: 'bg-neutral-900 border border-amber-500/20 text-yellow-600',
    imageUrl: 'https://i.postimg.cc/QCxpBQsh/Whats-App-Image-2026-05-28-at-20-32-30-(2).jpg',
    about: 'Especializado en litigio comercial e inmobiliario, coordina las disputas patrimoniales y la recuperación judicial de activos. Integra la visión preventiva en materia corporativa para neutralizar costos legales.',
    curriculum: [
      {
        sectionTitle: 'Especializaciones',
        items: [
          'Derecho Corporativo, Inquilinario, Fianzas y Seguros.',
          'Gestión de juicios de cobro de bolívares e hipotecarios con alto índice de resolución.'
        ]
      },
      {
        sectionTitle: 'Práctica Profesional',
        items: [
          'Patrocinio judicial frente a instituciones de seguros y reaseguros.',
          'Defensa corporativa en materia de arrendamientos comerciales y desalojos.',
          'Elaboración de planes estratégicos de refinanciamiento de endeudamientos complejos.'
        ]
      }
    ]
  },
  {
    id: 'jose-chivico-rojas',
    name: 'Abg. José Alexander Chivico Rojas',
    role: 'Abogado Asociado',
    phones: ['0416-6187965'],
    email: 'vjgameroyasociados@hotmail.com',
    experienceYears: 15,
    avatarBgColor: 'bg-neutral-900 border border-amber-500/20 text-yellow-600',
    about: 'Abogado penalista de campo con amplia destreza en audiencias. Dedicado a asegurar que se respeten con celo absoluto los derechos constitucionales de sus representados frente al poder punitivo estatal.',
    curriculum: [
      {
        sectionTitle: 'Especializaciones',
        items: [
          'Derecho Procesal Penal y Litigación Oral del proceso penal.',
          'Especialista en resguardo de garantías fundamentales de detenidos e investigados.'
        ]
      },
      {
        sectionTitle: 'Práctica Profesional',
        items: [
          'Atención inmediata en detenciones y fases preliminares de imputación.',
          'Desarrollo de estrategias probatorias complejas de descargos penales.',
          'Gestión procesal en tribunales de control, juicio y ejecución penal en el territorio nacional.'
        ]
      }
    ]
  },
  {
    id: 'maria-hidalgo-marquina',
    name: 'Abg. María José Hidalgo Marquina',
    role: 'Abogada Asociada',
    phones: ['0212-9625972'],
    email: 'vjgameroyasociados@hotmail.com',
    experienceYears: 10,
    avatarBgColor: 'bg-neutral-900 border border-amber-500/20 text-yellow-600',
    about: 'Especializada en derecho societario y secretariado legal de corporaciones. Asegura el mantenimiento pulcro de libros de actas de asambleas, auditoría de constitución y actualización registral permanente.',
    curriculum: [
      {
        sectionTitle: 'Especializaciones',
        items: [
          'Derecho Societario, Registro Mercantil e Impuestos Corporativos.',
          'Gestión y resguardo de la legalidad de libros oficiales de accionistas.'
        ]
      },
      {
        sectionTitle: 'Práctica Profesional',
        items: [
          'Tramitación de ampliaciones de capital, venta de acciones y otorgamiento de poderes mercantiles.',
          'Constitución de sociedades con adecuaciones para la protección del inversionista.',
          'Coordinación ante notarios públicos de la protocolización rápida y segura de actas.'
        ]
      }
    ]
  },
  {
    id: 'anyelo-gascon-lopez',
    name: 'Abg. Anyelo Gascón López',
    role: 'Abogado Asociado',
    phones: ['0212-3810315'],
    email: 'vjgameroyasociados@hotmail.com',
    experienceYears: 12,
    avatarBgColor: 'bg-neutral-900 border border-amber-500/20 text-yellow-600',
    imageUrl: 'https://i.postimg.cc/BbQx8Tsq/Whats-App-Image-2026-05-28-at-20-32-30.jpg',
    about: 'Especialista en la materia laboral de las empresas y el talento humano. Ofrece consultoría preventiva para evitar contingencias judiciales costosas e interviene con solvencia técnica en la Inspectoría laboral.',
    curriculum: [
      {
        sectionTitle: 'Especializaciones',
        items: [
          'Derecho Laboral Colectivo e Individual, Seguridad Social y Amparos de Trabajo.',
          'Cálculo analítico, auditorías administrativas laborales y contratos de expatriados.'
        ]
      },
      {
        sectionTitle: 'Práctica Profesional',
        items: [
          'Defensa en audiencias de la Inspectoría del Trabajo y de Tribunales de Juicio Laboral.',
          'Implementación de planes de retribución, jubilaciones negociadas y egresos de personal.',
          'Asesoría en inspecciones reglamentarias de seguridad industrial y comisiones mixtas.'
        ]
      }
    ]
  },
  {
    id: 'elizabeth-garcia-gamero',
    name: 'Sra. Elizabeth García de Gamero',
    role: 'Socia Administradora',
    phones: ['0212-9625972'],
    email: 'vjgameroyasociados@hotmail.com',
    experienceYears: 22,
    avatarBgColor: 'bg-neutral-900 border border-amber-500/20 text-yellow-600',
    imageUrl: 'https://i.postimg.cc/1X5pgGPR/Whats-App-Image-2026-05-28-at-20-34-11.jpg',
    about: 'Encargada del pilar administrativo y financiero de la firma. Su visión gerencial garantiza la optimización de los servicios de cara a las expectativas comerciales, asegurando transparencia absoluta en el manejo operativo.',
    curriculum: [
      {
        sectionTitle: 'Especializaciones',
        items: [
          'Administración de Empresas Jurídicas, Relaciones Institucionales y Presupuestos.',
          'Atención personalizada y protocolar a clientes corporativos premium.'
        ]
      },
      {
        sectionTitle: 'Práctica Directiva',
        items: [
          'Coordinación de operaciones en las sedes de La Lagunita y Guatire.',
          'Gestión y auditoría del capital humano interno del escritorio jurídico.',
          'Planeación presupuestaria e inversión en tecnología de digitalización legal.'
        ]
      }
    ]
  }
];

export const OFFICE_BRANCHES: OfficeBranch[] = [
  {
    name: 'Sede Principal (La Lagunita - El Hatillo)',
    address: 'Centro Comercial Lomas de La Lagunita, Piso 1, Oficina 01-5, La Lagunita, Municipio El Hatillo, Estado Miranda, Venezuela.',
    phone: '0212-9625972',
    phoneLink: 'tel:02129625972',
    schedule: 'Lunes a Viernes: 8:30 AM - 5:00 PM',
    imageUrl: 'https://i.postimg.cc/9FHb2nDc/Whats-App-Image-2026-05-28-at-20-26-58.jpg'
  },
  {
    name: 'Sede Guatire (Buenaventura - Plaza)',
    address: 'Centro Comercial Buenaventura, Sector Expoventura, Piso 1, Local CD1-4, Guatire, Municipio Plaza, Estado Miranda, Venezuela.',
    phone: '0212-3810315',
    phoneLink: 'tel:02123810315',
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
    answer: 'Puede reservar una cita directamente utilizando nuestro formulario web en tiempo real en la sección "Agendar Consulta", llamando directamente a nuestras oficinas centrales (La Lagunita: 0212-9625972, Guatire: 0212-3810315) o enviando sus inquietudes por vía electrónica al correo de contacto oficial (vjgameroyasociados@hotmail.com). Evaluaremos su situación con absoluta confidencialidad y le asignaremos al especialista idóneo.'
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
