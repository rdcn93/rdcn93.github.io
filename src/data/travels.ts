// Fotos de viajes para el bloque "Fuera del código" (pila de polaroids).
// Para añadir una: copia la foto a src/assets/travels/, impórtala y agrégala a la lista.
// La primera de la lista queda arriba de la pila.
import type { L } from '../i18n/config';
import rio from '../assets/travels/rio-de-janeiro.jpg';
import machuPicchu from '../assets/travels/machu-picchu.jpg';
import amsterdam from '../assets/travels/amsterdam.jpg';
import munich from '../assets/background.jpg';

export type Travel = {
  photo: ImageMetadata;
  place: string;
  country: L;
  alt: L;
};

export const travels: Travel[] = [
  {
    photo: rio,
    place: 'Rio de Janeiro',
    country: { en: 'Brazil', es: 'Brasil', pt: 'Brasil' },
    alt: {
      en: 'Raúl with open arms below Christ the Redeemer in Rio de Janeiro',
      es: 'Raúl con los brazos abiertos bajo el Cristo Redentor en Río de Janeiro',
      pt: 'Raúl de braços abertos sob o Cristo Redentor no Rio de Janeiro',
    },
  },
  {
    photo: machuPicchu,
    place: 'Machu Picchu',
    country: { en: 'Peru', es: 'Perú', pt: 'Peru' },
    alt: {
      en: 'Machu Picchu ruins with Huayna Picchu under the clouds',
      es: 'Ruinas de Machu Picchu con el Huayna Picchu entre nubes',
      pt: 'Ruínas de Machu Picchu com o Huayna Picchu entre nuvens',
    },
  },
  {
    photo: amsterdam,
    place: 'Amsterdam',
    country: { en: 'Netherlands', es: 'Países Bajos', pt: 'Países Baixos' },
    alt: {
      en: 'Canal houses and bicycles along a canal in Amsterdam',
      es: 'Casas y bicicletas junto a un canal en Ámsterdam',
      pt: 'Casas e bicicletas ao longo de um canal em Amsterdã',
    },
  },
  {
    photo: munich,
    place: 'München',
    country: { en: 'Germany', es: 'Alemania', pt: 'Alemanha' },
    alt: {
      en: 'High-speed train at Munich central station',
      es: 'Tren de alta velocidad en la estación central de Múnich',
      pt: 'Trem de alta velocidade na estação central de Munique',
    },
  },
];
