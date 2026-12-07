// Textos generales del sitio. Para cambiar un texto, edítalo aquí.

export const persona = {
  nombre: 'Marco Pastene Santander',
  nombreCorto: 'Marco Pastene',
  rol: 'Desarrollador full stack freelance',
  ubicacion: 'Santiago, Chile',
  foto: '/mifoto.webp',
  fotoAlt: 'Marco Pastene en un mirador de Santiago, con la cordillera nevada de fondo',
};

export const contacto = {
  whatsapp: '56947142634', // solo dígitos, con código de país
  whatsappVisible: '+56 9 4714 2634',
  email: 'mpastene1996@outlook.com',
  linkedin: 'https://www.linkedin.com/in/marcopastene',
  linkedinVisible: 'linkedin.com/in/marcopastene',
  github: 'https://github.com/marcopastene13',
  githubVisible: 'github.com/marcopastene13',
};

export const navegacion = [
  { id: 'proyectos', texto: 'Proyectos' },
  { id: 'como-trabajo', texto: 'Cómo trabajo' },
  { id: 'sobre-mi', texto: 'Sobre mí' },
  { id: 'contacto', texto: 'Contacto' },
];

export const portada = {
  etiqueta: 'Desarrollador full stack · Santiago, Chile',
  titulo: 'Hago sistemas y sitios web a medida para que tu empresa trabaje con más orden.',
  bajada:
    'Rutas de reparto, bodegas, reservas, cotizadores. Escucho cómo trabajas hoy y construyo la herramienta que te falta, de punta a punta.',
  botonPrincipal: 'Cuéntame tu proyecto',
  botonSecundario: 'Ver proyectos',
  accesosTitulo: 'Lo que he construido',
};

export const proyectosIntro = {
  titulo: 'Proyectos',
  bajada: 'Productos propios y trabajos para clientes. Las capturas son de cada app corriendo, con datos de prueba.',
};

export const comoTrabajo = {
  titulo: 'Cómo trabajo',
  bajada: 'Un proceso corto y claro, para que siempre sepas en qué va tu proyecto.',
  pasos: [
    {
      titulo: 'Conversamos',
      texto: 'Me cuentas cómo trabajas hoy, qué te complica y qué esperas lograr. Sin tecnicismos.',
    },
    {
      titulo: 'Maqueta y cotización',
      texto: 'Te muestro cómo se vería la solución y te envío una cotización con alcance y plazos.',
    },
    {
      titulo: 'Desarrollo con avances',
      texto: 'Construyo por etapas y te comparto avances para que los revises y pidas cambios a tiempo.',
    },
    {
      titulo: 'Puesta en marcha',
      texto: 'Publico, capacito a tu equipo y quedo disponible para mantención y mejoras.',
    },
  ],
};

export const sobreMi = {
  titulo: 'Sobre mí',
  parrafos: [
    'Soy Marco, desarrollador full stack. Me formé como Full Stack Software Developer en 4Geeks Academy (2025) y desde entonces construyo productos propios y sistemas para empresas.',
    'Antes trabajé en video y fotografía. De ahí viene mi obsesión por que las cosas se vean bien y se entiendan a la primera, también en una pantalla de bodega o en el celular de un chofer.',
  ],
  certificado: {
    texto: 'Ver certificado de 4Geeks Academy',
    url: 'https://certificate.4geeks.com/fddc2428702648eb09f20c6c4330ca64c80f91ea',
  },
  tecnologiasTitulo: 'Con lo que trabajo',
  tecnologias: [
    { grupo: 'Frontend', items: ['React', 'Vite', 'JavaScript', 'TypeScript', 'HTML y CSS', 'PWA'] },
    { grupo: 'Backend', items: ['Node.js', 'Express', 'PostgreSQL', 'Sequelize', 'APIs REST'] },
    { grupo: 'Móvil', items: ['React Native', 'Expo'] },
    { grupo: 'Servicios', items: ['Vercel', 'Render', 'Neon', 'Supabase', 'Cloudinary', 'Google Maps'] },
  ],
};

export const contactoSeccion = {
  titulo: 'Cuéntame tu proyecto',
  bajada: 'Escríbeme por donde te acomode. Si llenas el formulario, se abre WhatsApp con tu mensaje listo para enviar.',
  canalesTitulo: 'Contacto directo',
  formulario: {
    nombre: 'Tu nombre',
    necesidad: '¿Qué necesitas?',
    opciones: [
      'Un sitio web',
      'Un sistema a medida',
      'Una app móvil',
      'Mejorar algo que ya tengo',
      'Otra cosa',
    ],
    detalle: 'Cuéntame un poco más',
    detalleAyuda: 'Opcional. Por ejemplo: a qué se dedica tu empresa y qué te gustaría resolver.',
    boton: 'Enviar por WhatsApp',
    aviso: 'Se abre WhatsApp en una pestaña nueva. Nada se guarda en este sitio.',
  },
};

export const pie = {
  texto: 'Desarrollo web y de sistemas a medida desde Santiago, Chile.',
};

export const seo = {
  titulo: 'Marco Pastene · Desarrollador full stack freelance en Chile',
  descripcion:
    'Desarrollo sistemas y sitios web a medida para empresas y pymes en Chile: rutas de reparto, bodegas, reservas y cotizadores. Conversemos tu proyecto.',
};
