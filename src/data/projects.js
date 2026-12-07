// Proyectos, en el orden en que aparecen. Las capturas viven en public/capturas/<carpeta>/.
// Cada pantalla puede tener captura de escritorio, de celular o ambas.

const pantalla = (carpeta, archivo, nombre, alt, { escritorio = true, celular = true } = {}) => ({
  nombre,
  alt,
  escritorio: escritorio ? `/capturas/${carpeta}/${archivo}-escritorio.webp` : null,
  celular: celular ? `/capturas/${carpeta}/${archivo}-celular.webp` : null,
});

export const proyectos = [
  {
    id: 'turuta',
    nombre: 'TuRutaApp',
    tipo: 'Producto propio',
    estado: 'Rutas de reparto',
    color: 'cielo',
    resumen: 'Ordena el reparto del día: quién lleva qué, en qué orden y con foto de cada entrega como respaldo.',
    funciones: [
      'Panel del día con el avance de cada ruta y las últimas fotos de entrega.',
      'Vista del chofer en el celular: paradas en orden, llamar, abrir en Google Maps y confirmar con foto.',
      'Rutas, turnos y plantillas por zona. El orden de las paradas se optimiza con Google Maps.',
      'Módulos por suscripción: Bodega, para revisar el armado antes de cargar, y Pedidos desde Excel.',
    ],
    tecnologias: ['React', 'Vite', 'Node.js', 'Express', 'PostgreSQL', 'Cloudinary', 'Google Maps API', 'PWA'],
    enlace: null,
    pantallas: [
      pantalla('turuta', 'panel', 'Panel del día', 'Panel del administrador con el resumen de rutas, entregas y fotos del día'),
      pantalla('turuta', 'chofer-ruta', 'Vista del chofer', 'Ruta del chofer con paradas, una entrega confirmada con foto y el botón para confirmar la siguiente'),
      pantalla('turuta', 'detalle', 'Detalle de ruta', 'Detalle de una ruta con su flujo de estados y las paradas con foto de entrega'),
      pantalla('turuta', 'fotos', 'Fotos de entrega', 'Galería de fotos de entrega con cliente, dirección y hora'),
      pantalla('turuta', 'bodega-armado', 'Bodega', 'Módulo de bodega: checklist del armado de cada pedido de la ruta'),
      pantalla('turuta', 'suscripciones', 'Módulos', 'Pantalla del dueño para activar los módulos contratados por cada empresa'),
    ],
  },
  {
    id: 'operacionfruta',
    nombre: 'OperacionFruta',
    tipo: 'Cliente: Team Balance',
    estado: 'Gestión de bodega',
    color: 'poleron',
    resumen:
      'Reúne en una sola app los pedidos fijos de cada cliente, el armado diario y el inventario, pensada para usarse en el celular dentro de la bodega.',
    funciones: [
      'Pedidos fijos por cliente y día, cargados al calendario del mes de una vez y respetando feriados.',
      'Armado por ruta con checklist. Si se cae la señal, las marcas quedan guardadas y se envían solas al volver.',
      'Inventario por movimientos: recepción, merma en kilos o unidades, conteo físico y compra sugerida.',
      'Reportes de armado, merma y calidad por proveedor, con exportación a Excel.',
    ],
    tecnologias: ['React', 'Vite', 'PWA', 'Node.js', 'Express', 'PostgreSQL', 'Zod', 'ExcelJS', 'Vitest'],
    enlace: null,
    pantallas: [
      pantalla('fruta', 'armado-sinsenal', 'Armado sin señal', 'Checklist de armado sin conexión, con tres cambios en cola para enviarse al volver la señal'),
      pantalla('fruta', 'calendario', 'Calendario', 'Calendario del mes con pedidos fijos, ajustes, variables y feriados'),
      pantalla('fruta', 'merma', 'Merma', 'Registro de merma por producto en unidades o kilos, con motivo'),
      pantalla('fruta', 'reportes', 'Reportes', 'Reportes con pedidos armados, unidades preparadas, merma y gráfico por día'),
      pantalla('fruta', 'hoja', 'Hoja de preparación', 'Hoja de preparación imprimible por cliente, con checklist de productos'),
    ],
  },
  {
    id: 'teambalance',
    nombre: 'Web Team Balance',
    tipo: 'Cliente: Team Balance',
    estado: 'Rediseño en desarrollo',
    color: 'baranda',
    resumen:
      'El sitio nuevo de Team Balance, que lleva fruta y bienestar a empresas. Explica sus servicios y transforma visitas en solicitudes de cotización.',
    funciones: [
      'Cotizador paso a paso: tamaño del equipo, productos, cantidades y días de entrega. La solicitud llega por correo.',
      'Calendario de campañas del año para planificar fechas especiales con tiempo.',
      'SEO: páginas prerenderizadas, título y descripción por página y datos estructurados del negocio.',
    ],
    tecnologias: ['React', 'Vite', 'React Router', 'Prerender', 'Node.js', 'Express', 'Resend'],
    enlace: null,
    pantallas: [
      pantalla('tb', 'inicio', 'Inicio', 'Portada del sitio de Team Balance: fruta fresca y bienestar cada semana'),
      pantalla('tb', 'cotizador', 'Cotizador', 'Cotizador con el tamaño del equipo, el pedido semanal y el resumen'),
      pantalla('tb', 'calendario', 'Campañas', 'Calendario de campañas del año, de enero a diciembre'),
      pantalla('tb', 'servicios', 'Servicios', 'Lista de servicios: breaks de fruta, wellness, eventos y regalos'),
    ],
  },
  {
    id: 'appvisame',
    nombre: 'Appvisame',
    tipo: 'Producto propio',
    estado: 'En desarrollo · iOS y Android',
    color: 'sol',
    resumen:
      'Para quien se queda dormido o se pasa de estación: eliges tu estación o paradero en Santiago y la alarma suena cuando te acercas.',
    funciones: [
      'Busca estaciones de Metro y tren o paraderos de micro, también por código (ej. PA433).',
      'Suena aunque el teléfono esté bloqueado, gracias a geocercas y ubicación en segundo plano.',
      'Comparte tu ubicación en vivo con un link temporal. Quien lo recibe no necesita instalar nada.',
      'Radio de aviso ajustable, favoritos y alarmas recientes para repetir con un toque.',
    ],
    tecnologias: ['Expo', 'React Native', 'TypeScript', 'Expo Router', 'Supabase'],
    enlace: null,
    nota: 'Capturas tomadas de la versión web de prueba. En el teléfono, el mapa y la alarma funcionan de forma nativa.',
    pantallas: [
      pantalla('visame', 'inicio', 'Inicio', 'Inicio con una alarma activa a Baquedano y la distancia que falta', { escritorio: false }),
      pantalla('visame', 'nueva', 'Nueva alarma', 'Búsqueda de estaciones y paraderos para crear una alarma', { escritorio: false }),
      pantalla('visame', 'alarma', 'Alarma', 'Pantalla de alarma sonando al llegar a Baquedano', { escritorio: false }),
      pantalla('visame', 'compartir', 'Compartir', 'Pantalla para compartir la ubicación en vivo con un link temporal', { escritorio: false }),
    ],
  },
  {
    id: 'centro',
    nombre: 'Centro Psicológico Centenario',
    tipo: 'Cliente',
    estado: 'Publicado',
    color: 'lila',
    resumen:
      'Sitio de un centro de psicología en Maipú: presenta al equipo y permite pedir hora en línea. El centro administra reservas y horarios desde un panel.',
    funciones: [
      'Solicitud de hora en cuatro pasos: sesión, fecha, hora disponible y datos.',
      'Horario semanal por profesional, con pausas y fechas bloqueadas.',
      'Panel de administración con reservas por estado, búsqueda y cambio de estado.',
      'SEO local: título, descripción y URL canónica por página, más sitemap.',
    ],
    tecnologias: ['React', 'Vite', 'Bootstrap', 'Node.js', 'Express', 'Sequelize', 'PostgreSQL'],
    enlace: { texto: 'Visitar sitio', url: 'https://www.centropsicologicocentenario.cl' },
    pantallas: [
      pantalla('centro', 'inicio', 'Inicio', 'Portada del Centro Psicológico Centenario'),
      pantalla('centro', 'profesionales', 'Equipo', 'Página del equipo de psicólogas con botón para ver perfil y reservar'),
      pantalla('centro', 'reserva', 'Reserva', 'Pasos de fecha y hora de la reserva, con horas disponibles', { escritorio: false }),
      pantalla('centro', 'admin', 'Panel', 'Panel de administración con el resumen y la lista de reservas de prueba'),
      pantalla('centro', 'horarios', 'Horarios', 'Configuración del horario semanal de una profesional'),
    ],
  },
];
