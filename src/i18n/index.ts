import { es, type Copy } from './es';
import { en } from './en';

export type Lang = 'es' | 'en';
export const dictionaries: Record<Lang, Copy> = { es, en };
export const getCopy = (lang: Lang): Copy => dictionaries[lang];
// Ruta de cada idioma (el español es el idioma por defecto, sin prefijo)
export const pathFor = (lang: Lang): string => (lang === 'es' ? '/' : '/en/');
