import type { Service } from '../types';

export const services: Service[] = [
  {
    id: 'plantas-interior',
    icon: 'interior',
    title: 'Plantas de interior',
    description: 'Especies que se adaptan a la luz y el espacio de tu hogar u oficina.',
  },
  {
    id: 'plantas-exterior',
    icon: 'exterior',
    title: 'Plantas de exterior y jardín',
    description: 'Ornamentales, frutales y arbustos sanos, listos para tu jardín.',
  },
  {
    id: 'arreglo-jardines',
    icon: 'jardin',
    title: 'Arreglo de jardines',
    description: 'Arreglamos, limpiamos y mantenemos jardines de casas y empresas en Guayaquil.',
  },
  {
    id: 'asesoria',
    icon: 'asesoria',
    title: 'Asesoría',
    description: 'Te ayudamos a elegir y cuidar cada planta según tu espacio.',
  },
];

export const upcomingServices: Service[] = [
  {
    id: 'plantas-para-regalar',
    icon: 'regalo',
    title: 'Plantas para regalar',
    description: 'Una planta lista para regalar, con su envoltura y una tarjeta, para cumpleaños, aniversarios o para agradecer.',
    soon: true,
  },
  {
    id: 'maceteros-de-madera',
    icon: 'madera',
    title: 'Maceteros y adornos de madera',
    description: 'Maceteros, jardineras y adornos de madera hechos para lucir tus plantas en casa o en el jardín.',
    soon: true,
  },
];
