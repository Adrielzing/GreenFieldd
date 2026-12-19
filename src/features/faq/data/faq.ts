import { siteConfig } from '@shared/config/site';
import { clients } from '@features/clients';
import type { FaqItem } from '../types';

const { location, contact, name, openingHours, areaServed, yearsInBusiness } = siteConfig;
const zones = `${areaServed.slice(0, -1).join(', ')} y ${areaServed.at(-1)}`;
const hours = openingHours.map((slot) => `${slot.label.toLowerCase()} de ${slot.opens} a ${slot.closes}`).join(' y ');
const clientNames = clients.slice(0, 3).map((client) => client.name).join(', ');

export const faq: FaqItem[] = [
  {
    question: `¿Dónde está ${name}?`,
    answer: `Estamos en ${location.address}, ${location.locality}, Ecuador. Puedes ver la ruta en Google Maps desde la sección Visítanos.`,
  },
  {
    question: '¿Cuál es el horario de atención?',
    answer: `Atendemos ${hours}. Los domingos está cerrado.`,
  },
  {
    question: '¿Hacen entregas a domicilio?',
    answer:
      `Sí. Entregamos a domicilio y hacemos fletes de plantas, macetas y materiales de jardín en ${zones}. Escríbenos por WhatsApp con la dirección y lo que necesitas, y te confirmamos el costo y el día de entrega.`,
  },
  {
    question: `¿Cuánto tiempo lleva ${name}?`,
    answer: `Llevamos ${yearsInBusiness} años vendiendo plantas en ${location.locality}, atendiendo a hogares y empresas.`,
  },
  {
    question: '¿Qué plantas venden?',
    answer:
      'Vendemos plantas de interior para casas y oficinas, y plantas de exterior: ornamentales, frutales y arbustos. Te ayudamos a elegir según la luz y el espacio que tengas.',
  },
  {
    question: '¿Venden pinos navideños?',
    answer:
      `Sí. En temporada de Navidad vendemos pinos de medio metro. Escríbenos por WhatsApp al ${contact.whatsappDisplay} para consultar disponibilidad y reservar el tuyo.`,
  },
  {
    question: '¿Hacen arreglo y limpieza de jardines?',
    answer:
      'Sí. Arreglamos, limpiamos y mantenemos jardines de casas y empresas en Guayaquil. Escríbenos por WhatsApp con fotos o una descripción del espacio y te damos una cotización.',
  },
  {
    question: '¿Trabajan con empresas?',
    answer: `Sí. Atendemos pedidos de plantas y cuidado de áreas verdes para empresas, y nos adaptamos a lo que cada una necesita. Han confiado en nosotros ${clientNames}, entre otras.`,
  },
  {
    question: '¿Cómo pido una cotización o hago un pedido?',
    answer: `Escríbenos por WhatsApp al ${contact.whatsappDisplay} o al correo ${contact.email}. Te respondemos de forma directa, sin formularios ni intermediarios.`,
  },
];
