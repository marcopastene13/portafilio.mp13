// Un objeto por proyecto. bg/ink/soft son los colores de su franja.
// shots: { src, alt, label, phone? }. phone: true lo muestra dentro de un teléfono.
export const projects = [
  {
    id: 'turutaapp',
    name: 'TuRutaApp',
    kind: 'Producto propio, aplicación web instalable',
    bg: '#efeae0', ink: '#15231c', soft: '#4a5a51', demo: true,
    lead: 'Rutas de reparto de principio a fin: la oficina planifica, el chofer entrega y cada entrega queda con foto.',
    points: [
      'Panel del día con el avance de cada ruta y chofer',
      'Paradas que se reordenan arrastrando o se optimizan con Google Maps',
      'Vista del chofer pensada para el celular, con fotos comprimidas antes de subir',
      'Módulos que se activan por empresa según su suscripción',
    ],
    stack: 'React, Node.js, Express, PostgreSQL, Cloudinary, Google Maps',
    shots: [
      { src: 'tr-admin', label: 'Panel del día', alt: 'Panel de TuRutaApp con cuatro rutas y su avance de entregas' },
      { src: 'tr-m-route', label: 'Vista del chofer', alt: 'Ruta en el celular del chofer con entregas confirmadas', phone: true },
      { src: 'tr-det', label: 'Detalle de ruta', alt: 'Detalle de una ruta con sus seis paradas' },
      { src: 'tr-sch', label: 'Turnos', alt: 'Tabla semanal de turnos por chofer y ruta' },
    ],
  },
  {
    id: 'operacionfruta',
    name: 'OperacionFruta',
    kind: 'Gestión de bodega, para Team Balance',
    bg: '#215c43', ink: '#ffffff', soft: '#cde3d6', demo: true,
    lead: 'El trabajo de una bodega de fruta, que se llevaba en papel, convertido en una app que se usa de pie y con una mano.',
    points: [
      'Los pedidos fijos del mes se cargan de una vez y se ajustan cada semana',
      'Armado por ruta con checklist que sigue funcionando aunque se caiga la señal',
      'Inventario con recepción, merma y conteo, que nunca queda en negativo',
      'Reportes con exportación a Excel',
    ],
    stack: 'React, PWA, Node.js, Express, PostgreSQL, pruebas con Vitest',
    shots: [
      { src: 'of-m-armado', label: 'Armado de pedidos', alt: 'Checklist de armado de un pedido en el celular', phone: true },
      { src: 'of-rep', label: 'Reportes', alt: 'Reporte con unidades preparadas por día y merma' },
      { src: 'of-cal', label: 'Calendario', alt: 'Calendario mensual de pedidos' },
    ],
  },
  {
    id: 'teambalance',
    name: 'Web Team Balance',
    kind: 'Sitio corporativo, rediseño en desarrollo',
    bg: '#e3ede6', ink: '#15231c', soft: '#3f5247',
    lead: 'Rediseño completo del sitio de una empresa que lleva fruta y bienestar a oficinas de Santiago.',
    points: [
      'Cotizador que arma el pedido semanal y llega por correo a la empresa',
      'Cada página se genera como HTML completo para que Google la lea bien',
      'Calendario de campañas y una página por servicio',
    ],
    stack: 'React, Vite, CSS, Node.js, Express, Resend',
    shots: [
      { src: 'tb', label: 'Portada', alt: 'Portada del sitio de Team Balance' },
      { src: 'tb-m', label: 'En el celular', alt: 'Portada de Team Balance en el celular', phone: true },
    ],
  },
  {
    id: 'appvisame',
    name: 'Appvisame',
    kind: 'Producto propio, app para iOS y Android en desarrollo',
    bg: '#a32e1b', ink: '#ffffff', soft: '#f8dcd5',
    lead: 'Una alarma que suena por lugar y no por hora: te despierta antes de tu estación o paradero.',
    points: [
      'Más de 12.000 paraderos y estaciones de Santiago, con búsqueda sin conexión',
      'Vigila la ubicación en segundo plano, con la pantalla bloqueada',
      'Comparte tu ubicación en vivo con alguien de confianza',
      'Modo claro y oscuro',
    ],
    stack: 'React Native, Expo, TypeScript, Supabase',
    trio: true,
    shots: [
      { src: 'av-home-light', label: 'Alarma activa', alt: 'Alarma activa a 3,7 km de Tobalaba', phone: true },
      { src: 'av-alarm-light', label: 'Llegando', alt: 'Pantalla de alarma: estás llegando a Tobalaba', phone: true },
      { src: 'av-new-light', label: 'Buscar destino', alt: 'Lista de estaciones y paraderos cercanos', phone: true },
    ],
  },
  {
    id: 'centro-psicologico',
    name: 'Centro Psicológico Centenario',
    kind: 'Sitio con reserva de horas, publicado',
    bg: '#f6f3ec', ink: '#15231c', soft: '#4a5a51',
    lead: 'Sitio de un centro de atención psicológica en Maipú donde el paciente elige profesional y reserva su hora.',
    points: [
      'Perfil de cada profesional con sus horas disponibles',
      'Panel privado para administrar horarios y reservas',
      'Aviso por correo con cada reserva',
    ],
    stack: 'React, Bootstrap, Node.js, Express, PostgreSQL',
    url: 'https://www.centropsicologicocentenario.cl',
    urlLabel: 'Visitar el sitio',
    shots: [
      { src: 'cp', label: 'Portada', alt: 'Portada del Centro Psicológico Centenario' },
      { src: 'cp-m', label: 'En el celular', alt: 'Portada del centro en el celular', phone: true },
    ],
  },
]
