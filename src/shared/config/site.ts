const shopUrl: string = '';

export const siteConfig = {
  name: 'Vivero Campoverde',
  alternateName: 'Vivero Campoverde Guayaquil',
  url: 'https://viverocampoverde.netlify.app',
  title: 'Vivero Campoverde | Plantas y arreglo de jardines en Guayaquil',
  summary:
    'Vivero en Guayaquil con 30 años vendiendo plantas de interior y exterior. También arregla y limpia jardines y hace entregas a domicilio para hogares y empresas, con trato directo y a medida.',
  description: 'Vivero Campoverde en Guayaquil: plantas de interior y exterior, arreglo y limpieza de jardines para hogares y empresas.',
  lang: 'es',
  themeColor: '#f4f1ea',
  nav: [
    { label: 'Inicio', href: '#inicio' },
    { label: 'Servicios', href: '#servicios' },
    ...(shopUrl ? [{ label: 'Tienda', href: '#tienda' }] : []),
    { label: 'Navidad', href: '#navidad' },
    { label: 'Nosotros', href: '#nosotros' },
    { label: 'Visítanos', href: '#ubicacion' },
    { label: 'Contacto', href: '#contacto' },
  ],
  contact: {
    email: 'ga99buggi@gmail.com',
    phone: '' as string,
    whatsapp: '593984007967',
    whatsappDisplay: '+593 98 400 7967',
  },
  yearsInBusiness: 30,
  areaServed: ['Guayaquil', 'Samborondón', 'Vía a la Costa', 'Chongón'],
  openingHours: [
    { label: 'Lunes a viernes', days: ['lunes', 'martes', 'miércoles', 'jueves', 'viernes'], opens: '08:00', closes: '16:30' },
    { label: 'Sábados', days: ['sábado'], opens: '08:00', closes: '14:00' },
  ],
  offers: [
    'Venta de plantas de interior',
    'Venta de plantas de exterior: ornamentales, frutales y arbustos',
    'Arreglo de jardines',
    'Limpieza y mantenimiento de jardines',
    'Asesoría para elegir y cuidar plantas',
    'Pedidos de plantas para empresas',
    'Entrega a domicilio y fletes',
    'Pinos navideños de medio metro (temporada de Navidad)',
  ],
  googleBusiness: {
    profileUrl: 'https://www.google.com/maps?cid=6593165375427635133',
    shareUrl: 'https://share.google/cBrhZ07doAqjp9RoP',
  },
  verification: {
    google: 'KNdaW30zOObGF7DNILiVHEoIkslVB8T63BS_dGWQOys',
  },
  sameAs: [] as string[],
  shop: {
    url: shopUrl,
  },
  location: {
    address: 'Mz. 1 Villa 1, Coop. Quisquis',
    city: 'Guayaquil, Ecuador',
    locality: 'Guayaquil',
    region: 'Guayas',
    country: 'EC',
    postalCode: '090507',
    mapsQuery: 'Vivero Campoverde Campoverde Sixto Ivan',
    lat: -2.1613101,
    lng: -79.9193013,
    mapsUrl:
      'https://www.google.com/maps/place/Vivero+Campoverde+Campoverde+Sixto+Ivan/@-2.1613101,-79.9193013,17z/data=!4m6!3m5!1s0x902d7277e1ddaedf:0x5b7fa0fa13c4e7bd!8m2!3d-2.1613101!4d-79.9193013!16s%2Fg%2F11h2b3089_',
  },
} as const;

export type SiteConfig = typeof siteConfig;
