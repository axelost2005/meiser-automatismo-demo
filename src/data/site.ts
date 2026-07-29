/**
 * Fuente única de datos del sitio.
 *
 * Todo lo que está acá salió de la página pública de Facebook de Meiser Automatismo
 * (facebook.com/portones.electricidad.cortinas). Lo que no se pudo verificar está
 * marcado en PENDIENTES y NO se afirma en ninguna parte de la web.
 */

export const business = {
  name: 'Meiser Automatismo',
  /** Descripción textual publicada por la empresa en su página de Facebook. */
  fbDescription:
    'Automatización y Servicio Técnico de Portones Automáticos, Cortinas metálicas y domiciliarias. Servicio de Electricidad. Servicio de Herrería. Taller de Electrónica.',
  /** Campo "Área de servicio" declarado en Facebook. */
  serviceArea: 'Mar del Plata, Provincia de Buenos Aires, Argentina',
  city: 'Mar del Plata',
  region: 'Provincia de Buenos Aires',
  country: 'AR',
  /** Campo "Celular" declarado en Facebook. */
  phoneDisplay: '0223 688-6748',
  phoneHref: 'tel:+542236886748',
  /** Campo "WhatsApp" declarado en Facebook. */
  whatsappDisplay: '+54 9 223 688-6748',
  whatsappNumber: '5492236886748',
  /** Campo "Correo electrónico" declarado en Facebook. */
  email: 'alanquirogaluis.aq@gmail.com',
  facebook: 'https://www.facebook.com/portones.electricidad.cortinas',
} as const;

export const seo = {
  title: 'Meiser Automatismo | Portones y cortinas en Mar del Plata',
  shortTitle: 'Meiser Automatismo',
  description:
    'Automatización y servicio técnico de portones automáticos, cortinas metálicas y domiciliarias en Mar del Plata. Electricidad, herrería y taller de electrónica propio. Consultá por WhatsApp.',
  ogImage: 'og-meiser-automatismo.jpg',
  locale: 'es_AR',
} as const;

/* ------------------------------------------------------------------ *
 * Selector de necesidad — cada opción abre WhatsApp con su propio texto
 * ------------------------------------------------------------------ */
export type Necesidad = {
  id: string;
  titulo: string;
  detalle: string;
  cta: string;
  mensaje: string;
  icono: IconName;
};

export const necesidades: Necesidad[] = [
  {
    id: 'porton-falla',
    titulo: 'Mi portón dejó de funcionar',
    detalle: 'No abre, no cierra, se traba a mitad de camino o el motor hace ruido y no mueve.',
    cta: 'Consultar por mi portón',
    mensaje:
      'Hola, les escribo por un portón automático que dejó de funcionar. Les cuento qué pasa: ',
    icono: 'alerta',
  },
  {
    id: 'automatizar-porton',
    titulo: 'Quiero automatizar mi portón',
    detalle: 'Hoy lo abrís a mano y querés pasarlo a motor con control remoto.',
    cta: 'Cotizar la automatización',
    mensaje:
      'Hola, quiero automatizar un portón que hoy abro a mano. El portón es (corredizo / levadizo / batiente) y mide aproximadamente: ',
    icono: 'motor',
  },
  {
    id: 'cortina-comercio',
    titulo: 'La cortina del local no anda',
    detalle: 'Cortina metálica trabada, que baja sola, que hace fuerza de más o que no sube.',
    cta: 'Consultar por la cortina',
    mensaje:
      'Hola, tengo un problema con la cortina metálica de mi local. Lo que pasa es: ',
    icono: 'cortina',
  },
  {
    id: 'cortina-domiciliaria',
    titulo: 'Cortinas de mi casa',
    detalle: 'Reparación o automatización de cortinas domiciliarias.',
    cta: 'Consultar por cortinas domiciliarias',
    mensaje:
      'Hola, consulto por cortinas domiciliarias. Necesito (reparación / automatización) y son ',
    icono: 'casa',
  },
  {
    id: 'electricidad',
    titulo: 'Necesito un trabajo eléctrico',
    detalle: 'Alimentación del sistema, tablero, cableado o una instalación a revisar.',
    cta: 'Consultar por electricidad',
    mensaje: 'Hola, consulto por un trabajo de electricidad. Necesito: ',
    icono: 'rayo',
  },
  {
    id: 'herreria',
    titulo: 'Necesito herrería',
    detalle: 'Adecuaciones y trabajos de herrería sobre el portón, la guía o la estructura.',
    cta: 'Consultar por herrería',
    mensaje: 'Hola, consulto por un trabajo de herrería. Se trata de: ',
    icono: 'soldadura',
  },
];

/* ------------------------------------------------------------------ *
 * Servicios verificados
 * ------------------------------------------------------------------ */
export type Servicio = {
  id: string;
  numero: string;
  titulo: string;
  bajada: string;
  problema: string;
  cliente: string;
  items: string[];
  cta: string;
  mensaje: string;
  imagen: string;
  imagenAlt: string;
};

export const servicios: Servicio[] = [
  {
    id: 'portones',
    numero: '01',
    titulo: 'Portones automáticos',
    bajada:
      'Automatización de portones manuales y servicio técnico sobre sistemas ya instalados.',
    problema: 'El portón no responde, se mueve mal o todavía se abre a mano.',
    cliente: 'Viviendas, cocheras, edificios y accesos de comercios.',
    items: [
      'Automatización de portones que hoy se abren a mano',
      'Diagnóstico de la falla antes de reemplazar componentes',
      'Servicio técnico sobre motores y centrales ya instaladas',
      'Revisión del control remoto, los sensores y el comando',
      'Revisión de la parte mecánica: guías, cremallera, ruedas y topes',
    ],
    cta: 'Consultar por un portón',
    mensaje: 'Hola, consulto por un portón automático. Necesito: ',
    imagen: 'trabajos/accesos-cocheras.jpg',
    imagenAlt: 'Portón seccional cerrado en el acceso vehicular de un edificio',
  },
  {
    id: 'cortinas',
    numero: '02',
    titulo: 'Cortinas metálicas y domiciliarias',
    bajada:
      'Cortinas de local a la calle y cortinas de vivienda: reparación y automatización.',
    problema: 'La cortina se traba, cuesta subirla, baja sola o el motor no responde.',
    cliente: 'Comercios, depósitos, consorcios y viviendas.',
    items: [
      'Servicio técnico de cortinas metálicas de comercio',
      'Servicio técnico de cortinas domiciliarias',
      'Automatización de cortinas que hoy se accionan a mano',
      'Revisión de eje, resortes, guías y sistema de accionamiento',
      'Diagnóstico de la parte eléctrica y del comando',
    ],
    cta: 'Consultar por una cortina',
    mensaje: 'Hola, consulto por una cortina. Necesito: ',
    imagen: 'trabajos/cortina-comercio.jpg',
    imagenAlt: 'Cortina metálica enrollable cerrada en el frente de un local comercial',
  },
  {
    id: 'electricidad',
    numero: '03',
    titulo: 'Electricidad, herrería y electrónica',
    bajada:
      'Los tres oficios que sostienen a un sistema de acceso, resueltos por el mismo equipo.',
    problema:
      'La falla no siempre está en el motor: puede estar en la alimentación, en la estructura o en la placa.',
    cliente: 'Quien necesita resolver todo el trabajo con un solo interlocutor.',
    items: [
      'Servicio de electricidad vinculado al funcionamiento del sistema',
      'Servicio de herrería y adecuaciones sobre la estructura',
      'Taller de electrónica propio para revisar placas y comandos',
      'Evaluación de la reparación de la placa como alternativa al recambio',
    ],
    cta: 'Consultar por electricidad o herrería',
    mensaje: 'Hola, consulto por un trabajo de (electricidad / herrería / electrónica). Se trata de: ',
    imagen: 'trabajos/taller-electronica.jpg',
    imagenAlt: 'Manos revisando una placa electrónica sobre la mesa de trabajo del taller',
  },
];

/* ------------------------------------------------------------------ *
 * Diagnóstico: componentes de un sistema de acceso (contenido educativo)
 * ------------------------------------------------------------------ */
export const componentes = [
  {
    nombre: 'Alimentación eléctrica',
    sintoma: 'No enciende nada',
    texto: 'Una térmica saltada, un cable cortado o una toma sin tensión dejan todo el sistema muerto sin que el motor tenga nada roto.',
  },
  {
    nombre: 'Central electrónica',
    sintoma: 'Responde de forma errática',
    texto: 'Es el cerebro del sistema. Cuando falla, el portón hace cosas raras: arranca y para, ignora el control o invierte la marcha sin motivo.',
  },
  {
    nombre: 'Motor',
    sintoma: 'Suena pero no mueve',
    texto: 'El motor puede tener desgaste, un bobinado dañado o el capacitor agotado. Que haga ruido no significa que esté funcionando.',
  },
  {
    nombre: 'Control remoto',
    sintoma: 'A veces abre, a veces no',
    texto: 'Pila baja, pérdida del código grabado o interferencia. Es de las causas más frecuentes y de las más simples de descartar.',
  },
  {
    nombre: 'Sensores y fotocélulas',
    sintoma: 'No cierra o vuelve a abrir',
    texto: 'Si el par de fotocélulas está sucio, desalineado o con falla, el sistema interpreta que hay un obstáculo y frena por seguridad.',
  },
  {
    nombre: 'Finales de carrera',
    sintoma: 'Se pasa o corta antes',
    texto: 'Son los que le indican al sistema dónde termina el recorrido. Desajustados, el portón golpea o se detiene a mitad de camino.',
  },
  {
    nombre: 'Cableado',
    sintoma: 'Falla intermitente',
    texto: 'Humedad, roedores o cables sometidos a movimiento generan fallas que aparecen y desaparecen, difíciles de encontrar sin medir.',
  },
  {
    nombre: 'Cremallera y piñón',
    sintoma: 'Salta o patina',
    texto: 'Si el engranaje está gastado o mal alineado con la cremallera, el portón se mueve a los tirones y el desgaste se acelera.',
  },
  {
    nombre: 'Guías, ruedas y rieles',
    sintoma: 'Cuesta y hace ruido',
    texto: 'Suciedad, óxido o desnivel obligan al motor a trabajar de más. Muchos motores "quemados" en realidad venían forzados desde antes.',
  },
  {
    nombre: 'Accionamiento manual',
    sintoma: 'No se puede destrabar',
    texto: 'Todo sistema debería poder liberarse a mano ante un corte de luz. Si el desbloqueo no funciona, es un problema de seguridad.',
  },
] as const;

/* ------------------------------------------------------------------ *
 * Galería — todas las fotos son de referencia (ver README)
 * ------------------------------------------------------------------ */
export const trabajos = [
  { src: 'trabajos/cortina-comercio.jpg', alt: 'Cortina metálica enrollable cerrada en el frente de un local', rubro: 'Cortinas', pie: 'Cortina metálica de comercio' },
  { src: 'trabajos/porton-corredizo.jpg', alt: 'Portón metálico corredizo con estructura de rombos sobre riel', rubro: 'Portones', pie: 'Portón corredizo sobre riel' },
  { src: 'trabajos/accesos-cocheras.jpg', alt: 'Portón seccional en el acceso a cocheras de un edificio', rubro: 'Portones', pie: 'Accesos vehiculares' },
  { src: 'trabajos/taller-electronica.jpg', alt: 'Revisión de una placa electrónica sobre la mesa de trabajo', rubro: 'Electrónica', pie: 'Revisión de placa en taller' },
  { src: 'trabajos/reja-plegadiza.jpg', alt: 'Reja metálica plegadiza cerrada en el frente de un local', rubro: 'Herrería', pie: 'Reja plegadiza' },
  { src: 'trabajos/tablero-electrico.jpg', alt: 'Tablero eléctrico con térmicas y cableado ordenado', rubro: 'Electricidad', pie: 'Tablero y alimentación' },
  { src: 'trabajos/cortina-domiciliaria.jpg', alt: 'Cortina domiciliaria de lamas cerrada sobre una abertura', rubro: 'Cortinas', pie: 'Cortina domiciliaria' },
  { src: 'trabajos/alimentacion-electrica.jpg', alt: 'Detalle de llaves térmicas en un tablero eléctrico', rubro: 'Electricidad', pie: 'Protecciones del circuito' },
  { src: 'trabajos/cortinas-vivienda.jpg', alt: 'Cortinas de lamas cerradas sobre las aberturas de una vivienda', rubro: 'Cortinas', pie: 'Cortinas de vivienda' },
] as const;

/* ------------------------------------------------------------------ *
 * Proceso de consulta (propuesto para la demo — a confirmar)
 * ------------------------------------------------------------------ */
export const proceso = [
  { paso: '01', titulo: 'Contanos qué pasa', texto: 'Por WhatsApp, en tus palabras. No hace falta que sepas el nombre técnico de la pieza.' },
  { paso: '02', titulo: 'Mandá fotos o un video', texto: 'Del motor, de la central y del sistema moviéndose. Es lo que más acelera la respuesta.' },
  { paso: '03', titulo: 'Revisamos el caso', texto: 'Con eso ya se puede orientar de dónde viene la falla y qué tipo de trabajo requiere.' },
  { paso: '04', titulo: 'Coordinamos', texto: 'Diagnóstico en el lugar, presupuesto o visita, según lo que necesite el trabajo.' },
  { paso: '05', titulo: 'Se hace el trabajo', texto: 'Reparación, automatización o instalación, con el detalle de lo que se resolvió.' },
] as const;

/* ------------------------------------------------------------------ *
 * Mantenimiento preventivo — señales de alerta
 * ------------------------------------------------------------------ */
export const senales = [
  { titulo: 'Ruidos que antes no hacía', texto: 'Golpes secos, chillidos o un zumbido constante suelen anticipar un desgaste mecánico.' },
  { titulo: 'Movimiento irregular', texto: 'Arranques bruscos, tirones o un recorrido que ya no es parejo de punta a punta.' },
  { titulo: 'Tarda más que antes', texto: 'Si el mismo recorrido se hace más lento, algo le está ofreciendo resistencia al motor.' },
  { titulo: 'El control falla seguido', texto: 'Hay que insistir, acercarse mucho o probar varias veces para que responda.' },
  { titulo: 'Frena o vuelve sin motivo', texto: 'Suele apuntar a las fotocélulas, a los finales de carrera o a la lectura de esfuerzo.' },
  { titulo: 'El motor se calienta', texto: 'Trabajar forzado acorta la vida del equipo mucho antes de que deje de andar del todo.' },
] as const;

/* ------------------------------------------------------------------ *
 * Preguntas frecuentes
 * ------------------------------------------------------------------ */
export const faq = [
  {
    q: '¿Reparan portones automáticos?',
    a: 'Sí. El servicio técnico de portones automáticos es uno de los rubros principales de Meiser Automatismo, junto con la automatización de portones que hoy funcionan a mano.',
  },
  {
    q: '¿Automatizan un portón que hoy abro manualmente?',
    a: 'Sí, la automatización de portones es parte del servicio. Para orientarte conviene que nos mandes fotos del portón completo, del piso o riel por donde se mueve y de dónde llega la electricidad.',
  },
  {
    q: '¿Hacen servicio técnico de cortinas metálicas?',
    a: 'Sí, tanto de cortinas metálicas de comercio como de cortinas domiciliarias, incluida la automatización de cortinas.',
  },
  {
    q: '¿Trabajan con distintas marcas de motores?',
    a: 'Escribinos indicando la marca y el modelo del equipo, o mandanos una foto de la etiqueta del motor y de la central. Con ese dato te confirmamos si podemos tomar el trabajo.',
  },
  {
    q: '¿Qué información tengo que mandar para pedir un presupuesto?',
    a: 'Qué le pasa al sistema, si es portón o cortina, si es para una vivienda o un comercio, la marca del motor si la conocés, hace cuánto está instalado y tu localidad. Con fotos o un video corto del sistema en movimiento es todavía mejor.',
  },
  {
    q: '¿Hace falta que manden fotos o video?',
    a: 'No es obligatorio, pero acelera mucho la respuesta. Una foto del motor y de la central, más un video corto del sistema intentando moverse, evitan varias idas y vueltas.',
  },
  {
    q: '¿En qué zona trabajan?',
    a: 'La página de la empresa declara como área de servicio Mar del Plata, Provincia de Buenos Aires. Si estás en una localidad cercana, consultá antes por WhatsApp para confirmar la cobertura.',
  },
  {
    q: 'El portón quedó trabado y no puedo sacar el auto, ¿qué hago?',
    a: 'Casi todos los sistemas tienen un desbloqueo manual que permite mover el portón a mano; suele accionarse con una llave o una manija sobre el motor. Si no lo encontrás o no destraba, escribinos por WhatsApp contando el modelo y mandando una foto del motor.',
  },
  {
    q: '¿Trabajan con viviendas y con comercios?',
    a: 'Sí. Los servicios publicados incluyen tanto cortinas domiciliarias como cortinas metálicas de comercio, y portones para accesos de viviendas y locales.',
  },
  {
    q: '¿Hacen también electricidad y herrería?',
    a: 'Sí. La empresa publica servicio de electricidad, servicio de herrería y taller de electrónica, además de la automatización y el servicio técnico.',
  },
  {
    q: '¿Cuánto sale una reparación o una automatización?',
    a: 'Depende del sistema, de su estado y de lo que haya que hacer, así que no publicamos precios de referencia. Contanos el caso por WhatsApp y coordinamos el diagnóstico o el presupuesto.',
  },
] as const;

/* ------------------------------------------------------------------ *
 * Navegación
 * ------------------------------------------------------------------ */
export const nav = [
  { href: '#necesito', label: 'Qué necesito' },
  { href: '#servicios', label: 'Servicios' },
  { href: '#diagnostico', label: 'Diagnóstico' },
  { href: '#trabajos', label: 'Trabajos' },
  { href: '#consulta', label: 'Consulta' },
  { href: '#preguntas', label: 'Preguntas' },
  { href: '#contacto', label: 'Contacto' },
] as const;

export type IconName =
  | 'alerta' | 'motor' | 'cortina' | 'casa' | 'rayo' | 'soldadura'
  | 'whatsapp' | 'flecha' | 'telefono' | 'mail' | 'pin' | 'facebook'
  | 'menu' | 'cerrar' | 'chequeo' | 'mas';
