import { useState } from 'react';

// El idioma sale de la URL: / es la versión en español y /en/ la versión en
// inglés. Cada una tiene su propio HTML con sus meta tags, así que el link que
// se comparte ya dice en qué idioma se abre. No se mira navigator.language: el
// público principal es Argentina y LATAM.
export const urlDe = { es: '/', en: '/en/' };

function idiomaDeLaUrl() {
  return window.location.pathname.startsWith('/en') ? 'en' : 'es';
}

export default function useIdioma() {
  const [idioma] = useState(idiomaDeLaUrl);
  return { idioma };
}
