// Dos niveles. Las principales van con su badge visible; los cursos sueltos
// van en una lista compacta abajo para que no le compitan en peso.
//
// bg y fg son los colores de cada institución y no dependen del tema: se usan
// para la ficha de respaldo mientras no esté la imagen del badge.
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
    id: 'ibm',
    sigla: 'IBM',
    bg: '#E6EBF5',
    fg: '#0F62FE',
    nombre: 'Python for Data Science',
    organizacion: 'IBM',
    imagen: null,
    verificar:
      'https://www.credly.com/badges/9f93b5c9-a014-4631-996e-ee0af9a0e364',
  },
  {
    id: 'aws',
    sigla: 'AWS',
    bg: '#FDF0E0',
    fg: '#C77A1F',
    nombre: 'AWS Cloud Fundamentals',
    organizacion: 'Codigo Facilito',
    imagen: null,
    verificar: null,
  },
];

// Los nombres de curso son títulos propios y no se traducen.
export const cursos = [
  {
    id: 'alura-python-ds',
    nombre:
      'Python para Data Science: trabajar con funciones, estructuras de datos y excepciones',
    organizacion: 'Alura',
    detalle: { es: 'Curso · 8 h', en: 'Course · 8 h' },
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
    verificar:
      'https://app.aluracursos.com/user/domingogaby8/degree-programacion-primeros-pasos-15697/certificate',
  },
  {
    id: 'alura-logica-funciones',
    nombre: 'Lógica de programación: explorar funciones y listas',
    organizacion: 'Alura · Oracle ONE',
    detalle: { es: 'Curso · 8 h', en: 'Course · 8 h' },
    verificar:
      'https://app.aluracursos.com/user/domingogaby8/course/logica-programacion-explorar-funciones-listas/certificate',
  },
  {
    id: 'alura-git',
    nombre: 'Git y GitHub: repositorio, commit y versiones',
    organizacion: 'Alura · Oracle ONE',
    detalle: { es: 'Curso · 6 h', en: 'Course · 6 h' },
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
    verificar:
      'https://app.aluracursos.com/user/domingogaby8/degree-desarrollo-personal-grupo8-one-15913/certificate',
  },
];
