// Dos niveles. Arriba las credenciales principales; abajo los cursos sueltos,
// con su certificado a la vista pero en tamaño chico para que no compitan.
//
// bg y fg son los colores de cada institución y no dependen del tema: se usan
// para la ficha de respaldo cuando no hay imagen del certificado.
export const principales = [
  {
    id: 'uade',
    sigla: 'UADE',
    bg: '#EDE8FE',
    fg: '#7C5CF0',
    nombre: {
      es: 'Tecnicatura en Desarrollo de Software',
      en: 'Software Development Degree',
    },
    organizacion: { es: 'UADE · +75% completada', en: 'UADE · 75%+ completed' },
    imagen: null,
    verificar: null,
  },
  {
    id: 'google',
    sigla: 'G',
    bg: '#E8F0FE',
    fg: '#4285F4',
    nombre: {
      es: 'Google Advanced Data Analytics Professional Certificate (En curso)',
      en: 'Google Advanced Data Analytics Professional Certificate (In progress)',
    },
    organizacion: 'Google + Coursera',
    imagen: null,
    verificar: null,
  },
  {
    id: 'google-ads-busqueda',
    sigla: 'G',
    bg: '#E8F0FE',
    fg: '#4285F4',
    nombre: {
      es: 'Certificación en Búsqueda de Google Ads',
      en: 'Google Ads Search Certification',
    },
    organizacion: 'Google · Skillshop',
    imagen: '/certificados/google-ads-busqueda.png',
    verificar:
      'https://skillshop.credential.net/d38eccb2-71f8-497a-96c8-7d64c4e984f7',
  },
  {
    id: 'google-ads-display',
    sigla: 'G',
    bg: '#E8F0FE',
    fg: '#4285F4',
    nombre: {
      es: 'Certificación en Display de Google Ads',
      en: 'Google Ads Display Certification',
    },
    organizacion: 'Google · Skillshop',
    imagen: '/certificados/google-ads-display.png',
    verificar:
      'https://skillshop.credential.net/e096ee7c-3c33-46d3-824f-7bbee96a240e',
  },
  {
    id: 'ibm',
    sigla: 'IBM',
    bg: '#E6EBF5',
    fg: '#0F62FE',
    nombre: 'Python for Data Science',
    organizacion: 'IBM',
    imagen: '/certificados/ibm-python-data-science.png',
    verificar:
      'https://www.credly.com/badges/9f93b5c9-a014-4631-996e-ee0af9a0e364',
  },
  {
    id: 'aws',
    sigla: 'AWS',
    bg: '#FDF0E0',
    fg: '#C77A1F',
    nombre: { es: 'Fundamentos de AWS', en: 'AWS Fundamentals' },
    organizacion: 'Código Facilito',
    imagen: '/certificados/aws-fundamentos.png',
    verificar: null,
  },
];

// Los nombres de curso son títulos propios y no se traducen. Los dos de
// Coursera van primero: son los cursos aprobados del programa de Google.
export const cursos = [
  {
    id: 'google-foundations',
    nombre: 'Foundations of Data Science',
    organizacion: 'Google · Coursera',
    detalle: { es: 'Curso · abr 2026', en: 'Course · Apr 2026' },
    imagen: '/certificados/google-foundations-data-science.png',
    verificar:
      'https://www.coursera.org/account/accomplishments/verify/4S9ARTHDQA94',
  },
  {
    id: 'google-go-beyond',
    nombre: 'Go Beyond the Numbers: Translate Data into Insights',
    organizacion: 'Google · Coursera',
    detalle: { es: 'Curso · may 2026', en: 'Course · May 2026' },
    imagen: '/certificados/google-go-beyond-numbers.png',
    verificar:
      'https://www.coursera.org/account/accomplishments/verify/0Z6ZS8161LYG',
  },
  {
    id: 'google-power-statistics',
    nombre: 'The Power of Statistics',
    organizacion: 'Google · Coursera',
    detalle: { es: 'Curso · sep 2026', en: 'Course · Sep 2026' },
    imagen: '/certificados/google-power-of-statistics.png',
    verificar:
      'https://www.coursera.org/account/accomplishments/verify/5WX8SDBAO6L1',
  },
  {
    id: 'alura-python-ds',
    nombre:
      'Python para Data Science: trabajar con funciones, estructuras de datos y excepciones',
    organizacion: 'Alura',
    detalle: { es: 'Curso · 8 h', en: 'Course · 8 h' },
    imagen: '/certificados/alura-python-data-science.png',
    verificar:
      'https://app.aluracursos.com/user/domingogaby8/course/python-data-science-trabajar-funciones-estructuras-datos-excepciones/certificate',
  },
  {
    id: 'alura-formacion-js',
    nombre: 'Lógica de programación con JavaScript',
    organizacion: 'Alura',
    detalle: {
      es: 'Formación · 3 cursos · 24 h',
      en: 'Track · 3 courses · 24 h',
    },
    imagen: '/certificados/alura-logica-javascript.png',
    verificar:
      'https://app.aluracursos.com/user/domingogaby8/degree-programacion-primeros-pasos-15697/certificate',
  },
  {
    id: 'alura-git',
    nombre: 'Git y GitHub: repositorio, commit y versiones',
    organizacion: 'Alura · Oracle ONE',
    detalle: { es: 'Curso · 6 h', en: 'Course · 6 h' },
    imagen: '/certificados/alura-git-github.png',
    verificar:
      'https://app.aluracursos.com/user/domingogaby8/course/git-github-repositorio-commit-versiones/certificate',
  },
  {
    id: 'alura-desarrollo-personal',
    nombre: 'Desarrollo Personal G8 - ONE',
    organizacion: 'Alura · Oracle ONE',
    detalle: {
      es: 'Formación · 4 cursos · 35 h',
      en: 'Track · 4 courses · 35 h',
    },
    imagen: '/certificados/alura-desarrollo-personal.png',
    verificar:
      'https://app.aluracursos.com/user/domingogaby8/degree-desarrollo-personal-grupo8-one-15913/certificate',
  },
  {
    id: 'alura-logica-funciones',
    nombre: 'Lógica de programación: explorar funciones y listas',
    organizacion: 'Alura · Oracle ONE',
    detalle: { es: 'Curso · 8 h', en: 'Course · 8 h' },
    imagen: null,
    verificar:
      'https://app.aluracursos.com/user/domingogaby8/course/logica-programacion-explorar-funciones-listas/certificate',
  },
];
