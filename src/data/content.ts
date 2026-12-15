// Contenido del sitio. Los textos entre [corchetes] son datos pendientes de confirmar con la clínica.

export const site = {
  name: 'MEDICORE · Dr. Roger Cahuec',
  shortName: 'MEDICORE',
  tagline: 'Medicina general en San Cristóbal Verapaz, con cita previa.',
  // Título y descripción de la portada: lo que se ve en Google y al compartir.
  seoTitle: 'Medicina general en San Cristóbal Verapaz',
  description:
    'Medicina general en San Cristóbal Verapaz, Alta Verapaz: consulta, control prenatal, control de niño sano, vacunas y certificados. Atención con cita previa.',
  // Analítica sin cookies: copia ambos valores de Umami (Tracking code). Vacíos = sin script ni peticiones.
  analytics: { src: '', websiteId: '' },
  whatsapp: '50232806557',
  whatsappMessage: 'Hola, quisiera información sobre una cita en MEDICORE.',
  // Marcador provisional: reemplazar por la cuenta real o quitar el enlace.
  instagram: 'https://www.instagram.com/',
  instagramHandle: '[pendiente: @usuario de Instagram]',
  doctor: {
    title: 'Dr. Roger Cahuec',
    bioShort:
      'Médico general en San Cristóbal Verapaz. Cada consulta empieza escuchándote y las decisiones se toman contigo. [pendiente: años de experiencia]',
    bioLong: [
      'La atención está a cargo del Dr. Roger Neftalí Cahuec Morán, médico general.',
      'Cada consulta empieza con tu historial, tus síntomas y tus preguntas. Después te explica qué estudio o tratamiento conviene, para qué sirve y qué puede implicar, y decides con esa información.',
      '[dato médico pendiente: trayectoria profesional y áreas de interés]',
    ],
    credentials: [
      '[dato médico pendiente: título de médico y cirujano y universidad]',
      '[dato médico pendiente: número de colegiado]',
      '[dato médico pendiente: formación de posgrado o cursos, con institución y año]',
    ],
  },
};

/** `short` es la etiqueta de la barra inferior móvil. */
export const nav = [
  { label: 'Inicio', short: 'Inicio', href: '/' },
  { label: 'Servicios', short: 'Servicios', href: '/servicios/' },
  { label: 'Visítanos', short: 'Visítanos', href: '/visitanos/' },
  { label: 'Solicitar cita', short: 'Agendar', href: '/agendar/' },
];

export const home = {
  eyebrow: 'MEDICORE · San Cristóbal Verapaz, Alta Verapaz',
  h1: 'Medicina general en San Cristóbal Verapaz',
  lead: 'Consulta de medicina general, control prenatal y control de niño sano, con cita previa. Te explicamos cada indicación antes de que decidas.',
  ctaPrimary: 'Solicitar mi cita',
  ctaSecondary: 'Escribir por WhatsApp',
  ctaTertiary: 'Ver servicios',
  location: 'San Cristóbal Verapaz, Alta Verapaz · Atención con cita previa',
  h1Treatments: 'Servicios de medicina general',
  approach: {
    title: 'Cómo trabajamos',
    intro: 'Cuatro principios guían cada consulta.',
    pillars: [
      { title: 'Escucha antes de indicar', text: 'Empezamos por tu historial, tus síntomas y tus preguntas.' },
      { title: 'Criterio médico', text: 'Te explicamos la razón de cada estudio, medicamento o tratamiento que indicamos.' },
      { title: 'Expediente ordenado', text: 'Tu historial queda guardado en un expediente clínico digital. Cada consulta parte de lo anterior.' },
      { title: 'Seguimiento', text: 'Revisamos tus resultados y acordamos el siguiente control.' },
    ],
  },
  difference: {
    title: 'Cómo es tu atención',
    intro: 'Así es cada paso, desde que solicitas tu cita hasta el seguimiento.',
    items: [
      {
        title: 'Valoración con tu historial',
        text: 'Antes de cualquier indicación revisamos tus enfermedades previas, tus medicamentos y tus alergias.',
      },
      {
        title: 'Explicación antes de decidir',
        text: 'Te decimos para qué sirve cada estudio o tratamiento y qué puede implicar. Decides con esa información.',
      },
      {
        title: 'Recetas firmadas a mano',
        text: 'Las recetas se imprimen en el consultorio y el médico las firma a mano.',
      },
      {
        title: 'Costo informado de antemano',
        text: 'Antes de un servicio te decimos cuánto cuesta. [pendiente: lista de precios]',
      },
      {
        title: 'Atención con cita previa',
        text: 'Solicitas tu cita en línea o por WhatsApp, y el consultorio confirma tu hora.',
      },
      {
        title: 'Dudas antes de reservar',
        text: 'Escríbenos por WhatsApp al +502 3280 6557 y te orientamos. [pendiente: tiempo de respuesta]',
      },
    ],
    cta: 'Solicitar mi cita',
  },
  doctorTeaser: {
    title: 'Quién te atiende',
    text: 'El Dr. Roger Cahuec es médico general en San Cristóbal Verapaz. Te escucha, explica cada opción y decide contigo. [dato médico pendiente: años de experiencia]',
    cta: 'Leer más sobre el doctor',
  },
  treatmentsTeaser: {
    seoTitle: 'Servicios médicos en San Cristóbal Verapaz',
    metaDescription:
      'Consulta general, control prenatal, niño sano, vacunas, curaciones y certificados médicos en San Cristóbal Verapaz. Con cita previa.',
    title: 'Servicios',
    intro: 'Las consultas se reservan en línea o por WhatsApp. Los demás servicios se agendan por WhatsApp o en consulta.',
  },
  faqTeaser: {
    title: 'Preguntas frecuentes',
  },
};

export type Treatment = {
  slug: string;
  number: string;
  name: string;
  short: string;
  seoTitle: string;
  metaDescription: string;
  imageAlt: string;
  /** Información general con fuentes: es lo que Google y los buscadores con IA pueden citar. */
  about: { title: string; paragraphs: string[]; sources: { label: string; url: string }[] };
  intro: string;
  forWho: string[];
  whatToExpect: { step: string; text: string }[];
  facts: { label: string; value: string }[];
  faq: { q: string; a: string }[];
  beforeDeciding: string[];
};

const beforeDeciding = [
  'Cada indicación se decide en consulta, con tu historial.',
  'Dinos tus medicamentos y alergias antes de empezar.',
  'Puedes llevar tus estudios anteriores o pedir una segunda opinión.',
];

const sources = [
  { label: 'OMS: Organización Mundial de la Salud', url: 'https://www.who.int/' },
  { label: 'OPS: Organización Panamericana de la Salud', url: 'https://www.paho.org/' },
];

// El encabezado "Antes de decidir" lo pone la plantilla.
// Los slugs deben existir también como clave en src/data/images.ts (treatmentImage lanza error si falta).
export const treatments: Treatment[] = [
  {
    slug: 'consulta-general',
    number: '01',
    name: 'Consulta de medicina general',
    short: 'Revisión de tu salud, tus molestias y tus dudas, con explicación de cada indicación.',
    seoTitle: 'Médico general en San Cristóbal Verapaz',
    metaDescription:
      'Consulta de medicina general con cita previa en San Cristóbal Verapaz. Revisamos tu historial y tus síntomas antes de indicar estudios o tratamientos.',
    imageAlt: 'Manos de una persona con bata blanca que sostienen un estetoscopio',
    about: {
      title: 'Qué es la consulta de medicina general',
      paragraphs: [
        'Es la atención inicial para revisar molestias, dar seguimiento a condiciones de salud conocidas y decidir si hacen falta estudios o un tratamiento.',
        'La consulta empieza con tu historial: enfermedades previas, medicamentos, alergias y antecedentes familiares. Con eso se decide la exploración y los estudios que corresponden a tu caso.',
        'Si tienes dolor de pecho, dificultad para respirar, pérdida del conocimiento o sangrado abundante, acude a un servicio de urgencias sin esperar tu cita.',
      ],
      sources,
    },
    intro:
      'Revisamos tu salud, tus molestias y tus dudas. Empezamos por tu historial y después decidimos juntos qué estudio o tratamiento conviene.',
    forWho: [
      'Quienes tienen molestias o síntomas que no se explican solos.',
      'Quienes necesitan seguimiento de una condición de salud.',
      'Quienes quieren una revisión general y resolver dudas de salud.',
    ],
    whatToExpect: [
      { step: 'Historial', text: 'Revisamos tus enfermedades previas, tus medicamentos, tus alergias y tus antecedentes familiares.' },
      { step: 'Exploración', text: 'Según tu caso, hacemos una exploración física. Puedes preguntar o pedir una pausa en cualquier momento.' },
      {
        step: 'Plan',
        text: 'Te explicamos qué indicamos, para qué sirve y qué esperar. [pendiente: tiempo de entrega de resultados de laboratorio]',
      },
      { step: 'Receta', text: 'Si corresponde, la receta se imprime y el médico la firma a mano.' },
    ],
    facts: [
      { label: 'Duración', value: '[pendiente: duración de la consulta]' },
      { label: 'Sesiones', value: 'Una consulta, con control según tu caso' },
      { label: 'Precio', value: '[pendiente: precio de la consulta]' },
    ],
    faq: [
      {
        q: '¿Qué debo llevar a la consulta?',
        a: 'Tus estudios anteriores si los tienes, la lista de medicamentos que tomas y tus preguntas por escrito.',
      },
      {
        q: '¿Cuándo debo ir a urgencias en vez de esperar mi cita?',
        a: 'Si tienes dolor de pecho, dificultad para respirar, sangrado abundante o te desmayas, acude a urgencias de inmediato.',
      },
      {
        q: '¿Es confidencial lo que hablo?',
        a: 'Sí. Tu expediente es confidencial y solo se comparte con tu autorización o cuando la ley lo exige.',
      },
    ],
    beforeDeciding,
  },
  {
    slug: 'seguimiento',
    number: '02',
    name: 'Consulta de seguimiento',
    short: 'Revisión de un problema de salud ya atendido, para ver cómo vas y ajustar el plan.',
    seoTitle: 'Control de seguimiento en Alta Verapaz',
    metaDescription:
      'Consulta de seguimiento con cita previa en San Cristóbal Verapaz, Alta Verapaz. Revisamos tus resultados y cómo vas con el tratamiento indicado.',
    imageAlt: 'Toma de la presión arterial con brazalete y manómetro en el brazo de un paciente',
    about: {
      title: 'Para qué sirve la consulta de seguimiento',
      paragraphs: [
        'Es el control posterior a una consulta anterior: revisamos cómo evolucionó una molestia o una condición de salud y si el tratamiento indicado está funcionando.',
        'Los intervalos entre controles dependen de cada condición. Te indicamos cuándo volver y qué señales requieren consulta antes de esa fecha.',
        'Lleva tus estudios recientes y la lista de medicamentos que tomas.',
      ],
      sources,
    },
    intro: 'Revisamos cómo vas después de una consulta anterior y ajustamos el plan si hace falta.',
    forWho: [
      'Quienes tuvieron una consulta reciente y deben volver a revisarse.',
      'Quienes siguen un tratamiento y necesitan ver si funciona.',
      'Quienes tienen resultados de laboratorio o estudios por revisar.',
    ],
    whatToExpect: [
      { step: 'Revisión', text: 'Revisamos tus síntomas desde tu última consulta, tus medicamentos y tus resultados.' },
      { step: 'Exploración', text: 'Si corresponde, hacemos una exploración física.' },
      {
        step: 'Ajuste',
        text: 'Decidimos si seguir igual, cambiar el tratamiento o pedir otros estudios, y te explicamos por qué.',
      },
      {
        step: 'Siguiente control',
        text: 'Te indicamos cuándo volver. [pendiente: intervalo habitual de control por condición]',
      },
    ],
    facts: [
      { label: 'Duración', value: '[pendiente: duración de la consulta]' },
      { label: 'Sesiones', value: 'Una consulta, con los controles que indique tu caso' },
      { label: 'Precio', value: '[pendiente: precio de la consulta de seguimiento]' },
    ],
    faq: [
      {
        q: '¿Necesito consulta de seguimiento si ya me sentí mejor?',
        a: 'Depende de tu caso. Si el médico te indicó un control, conviene asistir. Si tienes dudas, escríbenos por WhatsApp.',
      },
      {
        q: '¿Qué pasa si aparece un síntoma nuevo?',
        a: 'Escríbenos por WhatsApp y te orientamos. Si el síntoma es grave, acude a urgencias sin esperar tu cita.',
      },
      {
        q: '¿Puedo pedir mi receta en la consulta de seguimiento?',
        a: 'Si tu tratamiento lo requiere, la receta se emite en consulta y se imprime con la firma del médico.',
      },
    ],
    beforeDeciding,
  },
  {
    slug: 'control-prenatal',
    number: '03',
    name: 'Control prenatal',
    short: 'Seguimiento de tu embarazo, con controles periódicos y cada visita registrada.',
    seoTitle: 'Control prenatal en San Cristóbal Verapaz',
    metaDescription:
      'Control prenatal con cita previa en San Cristóbal Verapaz, Alta Verapaz. Seguimiento ordenado de tu embarazo, con cada control registrado en tu expediente.',
    imageAlt: 'Mujer embarazada sostiene sobre su vientre la imagen impresa de un ultrasonido',
    about: {
      title: 'Qué incluye el control prenatal',
      paragraphs: [
        'Es el seguimiento médico del embarazo: se revisan la salud de la madre, la evolución del embarazo y los estudios que corresponden en cada etapa.',
        'Los controles se espacian según la etapa y tu caso. Conviene empezar el control en cuanto sepas que estás embarazada.',
        'Cada control queda en tu expediente, para que el historial del embarazo esté completo en cada consulta.',
        'Si tienes sangrado, dolor abdominal intenso, fiebre o salida de líquido por la vagina, acude a urgencias sin esperar tu control.',
      ],
      sources: [sources[0]],
    },
    intro:
      'Acompañamos tu embarazo con controles periódicos. En cada cita revisamos cómo va y resolvemos tus preguntas.',
    forWho: [
      'Quienes están embarazadas y quieren un seguimiento ordenado.',
      'Quienes tienen antecedentes que requieren un control más cercano.',
      'Quienes quieren resolver dudas sobre su embarazo antes de la siguiente cita.',
    ],
    whatToExpect: [
      { step: 'Historial', text: 'Revisamos tu historia obstétrica, la fecha de tu última regla si la sabes y tu salud general.' },
      {
        step: 'Control',
        text: 'Revisamos signos vitales, la evolución del embarazo y tus preguntas. [pendiente: estudios de laboratorio por trimestre]',
      },
      { step: 'Plan', text: 'Te indicamos los estudios y cuidados que corresponden a tu etapa.' },
      { step: 'Seguimiento', text: 'Acordamos la fecha del siguiente control según la etapa de tu embarazo.' },
    ],
    facts: [
      { label: 'Duración', value: '[pendiente: duración de la consulta prenatal]' },
      { label: 'Seguimiento', value: 'Controles periódicos según la etapa del embarazo' },
      { label: 'Precio', value: '[pendiente: precio del control prenatal]' },
    ],
    faq: [
      {
        q: '¿Desde cuándo debo empezar mis controles?',
        a: 'Lo ideal es consultar en cuanto sabes que estás embarazada, para empezar a tiempo. Si tienes dudas sobre el momento, escríbenos por WhatsApp.',
      },
      {
        q: '¿Puedo venir acompañada?',
        a: 'Sí. Puedes venir con una persona de tu confianza. Si prefieres hablar a solas en algún momento, también lo respetamos.',
      },
      {
        q: '¿Qué pasa después del parto?',
        a: 'Escríbenos por WhatsApp para agendar tu revisión posparto. [pendiente: confirmar si el consultorio ofrece control posparto y su plazo]',
      },
    ],
    beforeDeciding,
  },
  {
    slug: 'nino-sano',
    number: '04',
    name: 'Control de niño sano',
    short: 'Revisión del crecimiento y desarrollo de tu hijo, con espacio para tus dudas.',
    seoTitle: 'Control de niño sano en Alta Verapaz',
    metaDescription:
      'Control de niño sano con cita previa en San Cristóbal Verapaz, Alta Verapaz. Revisamos el crecimiento y el desarrollo según la edad y resolvemos tus dudas.',
    imageAlt: 'Una médica ausculta con estetoscopio el pecho de un bebé sentado en la camilla',
    about: {
      title: 'Qué revisa el control de niño sano',
      paragraphs: [
        'Es la revisión periódica de un niño sin enfermedad aguda: se mide y se pesa, se revisa su crecimiento y se observa su desarrollo según su edad.',
        'En el control también se hablan las dudas de la familia sobre alimentación, sueño y conducta. Cada niño tiene su ritmo, y la evaluación se hace según su edad.',
        'La aplicación de vacunas se agenda como servicio aparte. Consulta su disponibilidad por WhatsApp.',
        'Si el niño tiene fiebre alta, dificultad para respirar o está muy decaído, acude a urgencias.',
      ],
      sources: [sources[0]],
    },
    intro: 'Revisamos el crecimiento y el desarrollo de tu hijo o hija, y respondemos tus dudas como familia.',
    forWho: [
      'Familias que quieren una revisión periódica del crecimiento de su hijo.',
      'Familias con dudas sobre alimentación, sueño o desarrollo.',
      'Familias que quieren revisar el carné de vacunas en consulta.',
    ],
    whatToExpect: [
      { step: 'Historia', text: 'Nos cuentas cómo ha estado el niño desde su último control, su alimentación y su sueño.' },
      { step: 'Medición', text: 'Medimos peso y talla y revisamos cómo van según su edad.' },
      { step: 'Exploración', text: 'Hacemos una exploración física adecuada a su edad. Puedes preguntar en cualquier momento.' },
      {
        step: 'Plan',
        text: 'Te explicamos lo que observamos y cuándo volver. [pendiente: calendario de controles por edad]',
      },
    ],
    facts: [
      { label: 'Duración', value: '[pendiente: duración de la consulta]' },
      { label: 'Sesiones', value: 'Una consulta, con controles según la edad del niño' },
      { label: 'Precio', value: '[pendiente: precio del control de niño sano]' },
    ],
    faq: [
      {
        q: '¿Desde qué edad se hace el control de niño sano?',
        a: 'Desde los primeros meses de vida. Te indicamos cuándo volver en cada consulta, según la edad del niño.',
      },
      {
        q: '¿Debo llevar el carné de vacunas?',
        a: 'Sí, si lo tienes. Nos ayuda a revisar lo aplicado y lo que falta. La aplicación de vacunas se consulta por WhatsApp.',
      },
      {
        q: '¿Qué hago si mi hijo tiene fiebre antes de la cita?',
        a: 'Si la fiebre es alta, dura o viene con otros síntomas, no esperes la cita: acude a urgencias o escríbenos por WhatsApp.',
      },
    ],
    beforeDeciding,
  },
  {
    slug: 'vacunas',
    number: '05',
    name: 'Aplicación de vacuna',
    short: 'Aplicación de vacunas en el consultorio. La disponibilidad se consulta por WhatsApp.',
    seoTitle: 'Vacunas en San Cristóbal Verapaz',
    metaDescription:
      'Aplicación de vacunas en San Cristóbal Verapaz, Alta Verapaz. Consulta la disponibilidad por WhatsApp y agenda tu cita.',
    imageAlt: 'Una niña sentada en la camilla mientras le cubren el brazo después de una vacuna',
    about: {
      title: 'Cómo funciona la aplicación de vacunas',
      paragraphs: [
        'Las vacunas protegen contra enfermedades prevenibles. Su esquema depende de la edad y de cada vacuna, y lo define el programa de vacunación vigente.',
        'Antes de aplicar una vacuna revisamos el carné, las vacunas ya aplicadas y si hay una contraindicación o un motivo para esperar.',
        'Después de la aplicación, es normal que el brazo o el sitio de la inyección duela o se enrojezca un poco. Si aparece fiebre alta o una reacción que te preocupa, consulta.',
      ],
      sources: [sources[0]],
    },
    intro:
      'Aplicamos vacunas en consulta. Antes de agendar, consulta por WhatsApp qué vacunas hay disponibles en este momento.',
    forWho: [
      'Personas que tienen vacunas pendientes.',
      'Familias que quieren revisar el carné de vacunas de sus hijos.',
      'Quienes quieren saber si su esquema está al día.',
    ],
    whatToExpect: [
      { step: 'Carné', text: 'Te preguntamos por tu carné y por las vacunas que ya tienes aplicadas.' },
      { step: 'Revisión', text: 'Revisamos si hay contraindicaciones o un motivo para esperar.' },
      {
        step: 'Aplicación',
        text: 'Se aplica la vacuna indicada según tu edad y tu esquema. [pendiente: vacunas disponibles en el consultorio]',
      },
      {
        step: 'Registro',
        text: 'Anotamos la aplicación en tu expediente y te indicamos la siguiente dosis, si corresponde.',
      },
    ],
    facts: [
      { label: 'Duración', value: '[pendiente: tiempo de la aplicación]' },
      { label: 'Sesiones', value: 'Según la vacuna y el esquema. Se agenda por vacuna.' },
      { label: 'Precio', value: '[pendiente: precio por vacuna]' },
    ],
    faq: [
      {
        q: '¿Qué vacunas hay disponibles?',
        a: 'Consúltalo por WhatsApp al +502 3280 6557. La disponibilidad cambia, y te confirmamos antes de agendar.',
      },
      {
        q: '¿Necesito cita para vacunarme?',
        a: 'Sí. Agéndala por WhatsApp o en consulta. Las vacunas no se reservan en línea.',
      },
      {
        q: '¿Qué hago si tengo fiebre o malestar después de la vacuna?',
        a: 'Es común tener molestias leves. Si la fiebre es alta, dura o te preocupa, escríbenos o acude a urgencias.',
      },
    ],
    beforeDeciding,
  },
  {
    slug: 'curaciones-y-suturas',
    number: '06',
    name: 'Curación, sutura y retiro de puntos',
    short: 'Limpieza y cuidado de heridas, sutura cuando hace falta y retiro de puntos.',
    seoTitle: 'Curaciones y suturas en San Cristóbal Verapaz',
    metaDescription:
      'Curación de heridas, sutura y retiro de puntos en San Cristóbal Verapaz, Alta Verapaz. Agenda por WhatsApp o en consulta.',
    imageAlt: 'Manos con guantes vendan la mano de un paciente',
    about: {
      title: 'Cuidado de heridas y puntos',
      paragraphs: [
        'Una herida se limpia y se cubre para favorecer su cicatrización. Si es profunda o sus bordes están muy separados, puede requerir sutura: cerrarla con puntos.',
        'Los puntos se retiran cuando la herida ya cerró lo suficiente. El momento depende de la zona del cuerpo y del tipo de herida, y lo indica el médico.',
        'Acude a urgencias si la herida sangra sin control, se abre, tiene pus, enrojecimiento que avanza o si tienes fiebre.',
      ],
      sources: [sources[0]],
    },
    intro:
      'Atendemos curaciones, suturas y retiro de puntos. Se agendan por WhatsApp o en consulta.',
    forWho: [
      'Personas con una herida que necesita limpieza y cuidado.',
      'Personas con una herida que requiere puntos.',
      'Personas que ya tienen puntos y deben retirarlos.',
    ],
    whatToExpect: [
      { step: 'Valoración', text: 'Revisamos la herida, cuándo ocurrió y si hay señales de infección.' },
      { step: 'Curación', text: 'Limpiamos la herida y la cubrimos. Te explicamos cómo cuidarla en casa.' },
      {
        step: 'Sutura',
        text: 'Si hace falta, cerramos la herida con puntos. Te explicamos el procedimiento antes de empezar. [pendiente: uso de anestesia local]',
      },
      {
        step: 'Seguimiento',
        text: 'Te indicamos cuándo volver a revisar la herida o retirar los puntos. [pendiente: fecha habitual de retiro de puntos]',
      },
    ],
    facts: [
      { label: 'Duración', value: '[pendiente: duración de cada procedimiento]' },
      { label: 'Sesiones', value: 'Una curación o una sutura, con control según la herida' },
      { label: 'Precio', value: '[pendiente: precio de curación, sutura y retiro de puntos]' },
    ],
    faq: [
      {
        q: '¿Duele la sutura?',
        a: 'Te explicamos el procedimiento antes de empezar y cómo se maneja la molestia. [pendiente: manejo de molestias]',
      },
      {
        q: '¿Cuándo me retiran los puntos?',
        a: 'Cuando la herida ya cerró lo suficiente. El momento depende de la zona y del tipo de herida, y lo indica el médico.',
      },
      {
        q: '¿Cuándo debo ir a urgencias?',
        a: 'Si la herida sangra sin control, se abre, tiene pus, enrojecimiento que avanza o fiebre, acude a urgencias.',
      },
    ],
    beforeDeciding,
  },
  {
    slug: 'certificados',
    number: '07',
    name: 'Certificado médico',
    short: 'Constancia de consulta, de reposo o de estado de salud, firmada por el médico.',
    seoTitle: 'Certificado médico en San Cristóbal Verapaz',
    metaDescription:
      'Certificado médico en San Cristóbal Verapaz, Alta Verapaz. El médico lo emite y lo firma cuando puede certificar lo que dice. Agenda por WhatsApp o en consulta.',
    imageAlt: 'Mano que escribe en un documento sobre el escritorio, junto a un estetoscopio',
    about: {
      title: 'Qué es un certificado médico',
      paragraphs: [
        'Es un documento firmado por el médico que deja constancia de una consulta, de un reposo o del estado de salud de una persona, para un trámite o una institución.',
        'El médico lo emite solo cuando puede certificar lo que dice el documento. Por eso, en algunos casos, necesita revisarte antes.',
        'El certificado describe lo que el médico observó o indicó. Al agendar, dinos para qué lo necesitas y qué formato pide la institución.',
      ],
      sources: [],
    },
    intro:
      'Emitimos constancias de consulta, de reposo y de estado de salud cuando el médico puede certificarlas.',
    forWho: [
      'Personas que necesitan una constancia de consulta para su trabajo o sus estudios.',
      'Personas a quienes el médico indicó un reposo.',
      'Personas que necesitan un certificado de salud para un trámite.',
    ],
    whatToExpect: [
      { step: 'Solicitud', text: 'Dinos para qué lo necesitas y qué formato pide la institución.' },
      { step: 'Revisión', text: 'Si hace falta, el médico te revisa para poder certificar lo que dice el documento.' },
      { step: 'Emisión', text: 'Se imprime en el consultorio y el médico lo firma a mano.' },
      { step: 'Entrega', text: 'Te entregamos el certificado impreso y firmado. [pendiente: costo y plazo de entrega]' },
    ],
    facts: [
      { label: 'Duración', value: '[pendiente: duración de la consulta, si se necesita revisión]' },
      { label: 'Sesiones', value: 'Una consulta, si el médico lo requiere' },
      { label: 'Precio', value: '[pendiente: precio del certificado]' },
    ],
    faq: [
      {
        q: '¿Me dan certificado sin consulta?',
        a: 'Solo cuando el médico puede certificar lo que dice el documento. Si no es posible, te lo explicamos y te indicamos qué sigue.',
      },
      {
        q: '¿Qué datos necesito dar?',
        a: 'Tu nombre completo, tu fecha de nacimiento y el motivo del certificado. Si la institución pide un formato, tráelo.',
      },
      {
        q: '¿Puedo pedirlo por WhatsApp?',
        a: 'Puedes pedirlo por WhatsApp, pero si el certificado requiere revisión, el médico te atiende en consulta.',
      },
    ],
    beforeDeciding,
  },
];

export const faq = [
  {
    q: '¿Qué pasa en la primera consulta?',
    a: 'Revisamos tu historial clínico, tus medicamentos y tus alergias. Escuchamos tus síntomas y tus preguntas, y después decidimos qué estudios o tratamientos conviene hacer.',
  },
  {
    q: '¿Puedo venir con alguien a la consulta?',
    a: 'Sí. Puedes venir con una persona de tu confianza. Si prefieres hablar a solas en algún momento, también lo respetamos.',
  },
  {
    q: '¿Mi información es confidencial?',
    a: 'Sí. Tu expediente es confidencial y solo se comparte con tu autorización o cuando la ley lo exige.',
  },
  {
    q: '¿Qué hago si tengo una urgencia?',
    a: 'No esperes tu cita. Si tienes dolor de pecho, dificultad para respirar, sangrado abundante o pérdida del conocimiento, acude a un servicio de urgencias de inmediato.',
  },
  {
    q: '¿Cómo reservo mi cita?',
    a: 'Solicítala en línea desde esta página o escríbenos por WhatsApp. El consultorio confirma la fecha y la hora. [pendiente: tiempo de respuesta]',
  },
  {
    q: '¿Cuánto cuesta la consulta?',
    a: 'Los costos se informan antes de cualquier servicio. [pendiente: precio de la consulta de medicina general y de los demás servicios]',
  },
  {
    q: '¿Dónde está el consultorio?',
    a: 'En 2.ª Avenida 3-42, zona 1, Barrio Santa Ana, San Cristóbal Verapaz, Alta Verapaz. Atendemos con cita previa.',
  },
  {
    q: '¿Qué servicios ofrecen?',
    a: 'Consulta de medicina general, consulta de seguimiento, control prenatal, control de niño sano, aplicación de vacunas, curación, sutura, retiro de puntos y certificado médico.',
  },
];

/**
 * Servicios que se pueden reservar en línea, con su nombre exacto en Bichitech: el formulario pide el
 * id a la API (`/services`) por ese nombre. `slug`: el servicio del sitio que lleva a cada uno
 * (`/agendar/?tratamiento=<slug>` lo deja elegido).
 */
export const bookableServices = [
  { name: 'Consulta de medicina general', slug: 'consulta-general', hint: 'Revisión general, molestias o dudas' },
  { name: 'Consulta de seguimiento', slug: 'seguimiento', hint: 'Control de un problema ya atendido' },
  { name: 'Control prenatal', slug: 'control-prenatal', hint: 'Seguimiento de tu embarazo' },
  { name: 'Control de niño sano', slug: 'nino-sano', hint: 'Crecimiento y desarrollo del niño' },
];

export const visit = {
  title: 'Visítanos',
  seoTitle: 'Dirección y horario en San Cristóbal Verapaz',
  metaDescription:
    'Dirección y cómo llegar a MEDICORE en 2.ª Avenida 3-42, zona 1, San Cristóbal Verapaz, Alta Verapaz. Atención con cita previa.',
  intro: 'Te esperamos con cita previa. Confirma tu hora antes de llegar.',
  // Una línea por renglón en la tarjeta de Visítanos. Sin dato, la línea queda como marcador.
  address: ['2.ª Avenida 3-42, zona 1', 'Barrio Santa Ana', 'San Cristóbal Verapaz, Alta Verapaz'],
  mapsQuery: 'MEDICORE, 2.ª Avenida 3-42, zona 1, San Cristóbal Verapaz, Alta Verapaz',
  // [pendiente: confirmar horario con el médico]. Mientras no esté confirmado, el sitio no lo publica.
  hours: [
    {
      day: 'Lunes a viernes',
      time: '9:00 a. m. – 5:00 p. m. [pendiente: confirmar horario con el médico]',
      opens: '09:00',
      closes: '17:00',
      days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    },
    {
      day: 'Sábado',
      time: '9:00 a. m. – 1:00 p. m. [pendiente: confirmar horario con el médico]',
      opens: '09:00',
      closes: '13:00',
      days: ['Saturday'],
    },
  ],
  contactNote: 'Para cambios de cita, escríbenos por WhatsApp al +502 3280 6557.',
  postalCode: '[pendiente: código postal]',
  geo: { latitude: 15.367447, longitude: -90.477676 },
  phone: '[pendiente: teléfono fijo]',
  email: '[pendiente: correo]',
};

export const booking = {
  title: 'Solicita tu cita',
  seoTitle: 'Solicita tu cita en San Cristóbal Verapaz',
  metaDescription:
    'Elige día y hora para tu cita en MEDICORE, San Cristóbal Verapaz, Alta Verapaz. El consultorio revisa tu solicitud y te confirma la cita.',
  intro: 'Elige el servicio, el día y la hora que prefieras y déjanos tus datos. Revisamos tu solicitud y te confirmamos la cita.',
  picker: {
    serviceLegend: 'Elige el servicio',
    serviceMissing: 'Este servicio no está disponible en línea por ahora. Escríbenos por WhatsApp y te ayudamos.',
    dayLegend: 'Elige el día',
    timeLegend: 'Elige la hora',
    detailsLegend: 'Déjanos tus datos',
    timezone: 'Los horarios están en hora de Guatemala.',
    loading: 'Cargando horarios disponibles…',
    noScript: 'Para ver los horarios necesitas JavaScript. También puedes escribirnos por WhatsApp.',
    loadError: 'No pudimos cargar los horarios. Inténtalo de nuevo o escríbenos por WhatsApp.',
    retry: 'Reintentar',
    empty: 'Por ahora no hay horarios disponibles. Escríbenos por WhatsApp y te ayudamos.',
    prevMonth: 'Mes anterior',
    nextMonth: 'Mes siguiente',
    selected: 'Tu solicitud:',
    pendingNote: 'La cita queda confirmada cuando el consultorio la acepte.',
    extras: 'Agregar comentario (opcional)',
    stepOf: 'Paso {n} de 4:',
  },
  form: {
    name: 'Nombre completo',
    phone: 'Teléfono o WhatsApp',
    email: 'Correo electrónico (recomendado)',
    emailHint: 'Con tu correo recibes la confirmación, un recordatorio y la opción de cancelar.',
    followup: 'Una semana después de mi cita, recuérdenme agendar mi control.',
    treatment: 'Servicio',
    message: 'Motivo de tu cita (opcional)',
    submit: 'Solicitar mi cita',
    sending: 'Enviando tu solicitud…',
    error: 'No pudimos enviar tu solicitud. Inténtalo de nuevo o escríbenos por WhatsApp.',
    slotTaken: 'Esa hora se acaba de ocupar. Elige otra, por favor.',
    rateLimited: 'Recibimos varias solicitudes con estos datos. Escríbenos por WhatsApp y te ayudamos.',
    offline:
      'Sin conexión. Tu solicitud no se envió. Intenta de nuevo cuando vuelvas a estar en línea o escríbenos por WhatsApp.',
    privacy: 'Usamos tus datos solo para agendar tu cita. La información médica se revisa en consulta, con confidencialidad.',
    verifyTitle: 'Confirma tu teléfono',
    verifySent: 'Te enviamos un código de 6 dígitos por WhatsApp al {phone}. Escríbelo aquí para enviar tu solicitud.',
    verifyLabel: 'Código de WhatsApp',
    verifySubmit: 'Confirmar y enviar solicitud',
    verifyChecking: 'Confirmando…',
    verifyResend: 'Enviar otro código',
    verifyResent: 'Te enviamos un código nuevo.',
    verifyWrong: 'El código no coincide o ya venció. Revísalo o pide otro.',
    verifyFormat: 'Escribe los 6 dígitos del código.',
    verifySendFailed: 'No pudimos enviarte el código por WhatsApp. Escríbenos por WhatsApp y te ayudamos.',
    verifyHuman: 'No pudimos comprobar que la solicitud la haces tú. Inténtalo de nuevo o escríbenos por WhatsApp.',
  },
  confirmation: {
    title: 'Recibimos tu solicitud',
    pending: 'Aún no está confirmada: apartamos la hora mientras el consultorio la revisa.',
    nextTitle: 'Qué sigue',
    next: [
      'El consultorio revisa tu solicitud.',
      'Te avisamos si la cita queda confirmada o si hace falta otra hora.',
      'Si se confirma, te esperamos en el consultorio. Te enviamos la dirección con la confirmación.',
    ],
    contactEmail: 'Te escribiremos a {email}.',
    contactPhone: 'Te escribiremos al {phone}.',
    whatsapp: 'Escribir por WhatsApp',
    whatsappMessage: 'Hola, soy {name}. Acabo de solicitar una cita para el {when}.',
    directions: 'Cómo llegar',
    again: 'Solicitar otra cita',
  },
  validation: {
    required: 'Este campo es obligatorio.',
    slot: 'Elige un día y una hora.',
    email: 'Escribe un correo válido, por ejemplo nombre@correo.com.',
    phone: 'Escribe un número de 8 dígitos, por ejemplo 5555 5555.',
  },
  whatsappAlt: '¿Prefieres hablar primero? Escríbenos por WhatsApp.',
};

export const footer = {
  hours: 'Lunes a viernes, 9:00 a. m. a 5:00 p. m. · Sábado, 9:00 a. m. a 1:00 p. m. [pendiente: confirmar horario con el médico]',
  note: 'Medicina general en San Cristóbal Verapaz, con atención confidencial.',
  legal: '© 2026 MEDICORE · Dr. Roger Cahuec',
  // Cada línea solo se publica completa: sin el número no dice nada.
  credentials: [
    'Médico responsable: colegiado activo n.º [pendiente: número de colegiado].',
    'Licencia sanitaria MSPAS n.º [pendiente: número de licencia sanitaria].',
  ],
  privacyLink: 'Aviso de privacidad',
};

// Borrador de aviso de privacidad. Debe revisarlo un abogado antes de darlo por final.
// Incluye datos de salud.
export const privacy = {
  title: 'Aviso de privacidad',
  intro: 'Te explicamos qué datos pedimos, para qué los usamos y cómo puedes pedir que los corrijamos o los borremos.',
  updated: 'Última actualización: diciembre de 2026. [pendiente: revisión legal]',
  sections: [
    {
      title: 'Quién es responsable de tus datos',
      paragraphs: [
        'MEDICORE · Dr. Roger Cahuec, con domicilio en 2.ª Avenida 3-42, zona 1, Barrio Santa Ana, San Cristóbal Verapaz, Alta Verapaz. Para cualquier asunto sobre tus datos escríbenos a [pendiente: correo], llámanos al [pendiente: teléfono] o contáctanos por WhatsApp al +502 3280 6557.',
      ],
    },
    {
      title: 'Qué datos pedimos',
      paragraphs: [
        'Al reservar tu cita te pedimos nombre, teléfono o WhatsApp y, si quieres, correo electrónico, el servicio y un motivo de consulta. Te recomendamos no escribir información médica detallada en el formulario: la revisamos contigo en consulta.',
        site.analytics.websiteId
          ? 'Contamos visitas y clics con Umami, sin cookies y sin identificarte. Este sitio no usa cookies publicitarias.'
          : 'Este sitio no usa herramientas de analítica ni cookies publicitarias.',
      ],
    },
    {
      title: 'Para qué los usamos',
      paragraphs: [
        'Solo para confirmar, cambiar o recordarte tu cita y preparar tu consulta y, si lo autorizas en el formulario, para recordarte agendar tu control. No vendemos ni cedemos tus datos, y no te enviaremos publicidad sin tu permiso.',
      ],
    },
    {
      title: 'Servicios que nos ayudan',
      paragraphs: [
        'Las solicitudes de cita y el expediente clínico digital se guardan en Bichitech, el sistema de gestión del consultorio. La información está cifrada y separada de la de otros consultorios, y solo accede el personal autorizado. Los avisos pueden llegarte por correo o WhatsApp. El proveedor que aloja este sitio puede registrar datos técnicos, como la dirección IP, para su funcionamiento y seguridad.',
      ],
    },
    {
      title: 'Cuánto tiempo los guardamos',
      paragraphs: [
        'Los datos de una solicitud se conservan mientras sean necesarios para atenderte. [pendiente: plazo de conservación]',
        'Tu expediente clínico se maneja aparte, con la confidencialidad y el secreto profesional que exige la práctica médica.',
      ],
    },
    {
      title: 'Tus derechos',
      paragraphs: [
        'Puedes pedirnos en cualquier momento ver, corregir o borrar tus datos de reserva. Respondemos tu solicitud por el mismo medio por el que nos escribas.',
      ],
    },
  ],
};
