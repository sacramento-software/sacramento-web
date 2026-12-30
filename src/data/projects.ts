// Parte visual de cada proyecto (los textos viven en i18n). Orden = orden de t.projects.
// Logos: se centran con contain sobre su color de fondo (bg) con un padding (pad).
// url (opcional): sistema público; agrega el enlace "Ver sistema".
import cafe from '../assets/proyectos/cafe-costura-logo.png';
import statio from '../assets/proyectos/statio-logo.png';
import canotaje from '../assets/proyectos/canotaje-logo.jpg';
import fabbro from '../assets/proyectos/fabbro-logo.jpg';

interface ProjectVisual { img: ImageMetadata; bg: string; pad: string; url?: string }

export const projectVisuals: ProjectVisual[] = [
  { img: cafe, bg: '#FFFFFF', pad: '5%' },
  { img: statio, bg: '#0D1132', pad: '0', url: 'https://parking.sacramentosoftware.es/inicio' },
  { img: canotaje, bg: '#0268B3', pad: '0' },
  { img: fabbro, bg: '#FFFFFF', pad: '4%' },
];
