import { business } from '../data/site';

/** Arma un enlace wa.me con el texto ya codificado. */
export function waLink(mensaje: string): string {
  return `https://wa.me/${business.whatsappNumber}?text=${encodeURIComponent(mensaje.trim())}`;
}

/** Texto por defecto del CTA principal. */
export const MENSAJE_GENERAL =
  'Hola, los encontré en la web y quiero hacer una consulta sobre ';
