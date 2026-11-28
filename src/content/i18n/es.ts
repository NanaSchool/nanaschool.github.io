// Spanish is the source of the keys. en.ts must define every one of them.
export const es = {
  "skip.content": "Saltar al contenido",
  "nav.persona": "Perfiles",
  "nav.about": "Sobre la escuela",
  "nav.learner": "Estudiante",
  "nav.mentor": "Mentor",
  "nav.nana": "Nana",
  "nav.mentores": "Mentores",
  "blurb.learner": "La próxima tarea de Antonia y la página que va con ella.",
  "blurb.mentor": "Lo siguiente para el mentor: una foto por revisar y luego las guías.",
  "blurb.nana": "Una mirada tranquila a lo que viene y dónde hace falta ayuda.",
  "blurb.mentores": "Los mentores de cada asignatura y el borrador del Tutor bot.",
  "about.about": "Acerca de",
  "about.programs": "Programas",
  "about.journal": "Bitácora",
  "about.contact": "Contacto",
  "about.demos": "Demos anteriores",
  "footer.text":
    "NanaSchool es una escuela en casa. Texto de ejemplo para esta versión: no es el registro de estudiantes reales.",
  "toggle.user": "Usuario de ejemplo",
  "toggle.switchLabel": "Idioma de {name}: {language}. Cambiar.",
  "toggle.title": "Cambia el idioma de las pantallas.",
  "toggle.learnerHint": "Idioma de Antonia",
  "lang.es": "Español",
  "lang.en": "English",
  "banner.tinkerEnglish":
    "Las guías, páginas e impresos de Tinker Lab siguen en inglés.",
  "example.badge": "Datos de ejemplo",
  "example.callout":
    "Nada de esto es un plan real todavía: las unidades reales salen del Planner y de los mentores.",
  "mentores.title": "Mentores — NanaSchool",
  "mentores.description":
    "Cada asignatura con sus mentores. El Tutor bot solo redacta borradores de revisión. Datos de ejemplo.",
  "mentores.eyebrow": "Mentores",
  "mentores.h1": "Mentores",
  "mentores.intro":
    "Cada asignatura tiene sus mentores: quienes diseñan las unidades y las dan. Aquí se ve quién está con quién.",
  "mentores.none": "Sin mentor todavía",
  "mentores.role.mentor": "mentor",
  "mentores.role.maestro": "maestro",
  "mentores.course": "Curso",
  "mentores.botTitle": "El Tutor bot",
  "mentores.botBody":
    "El Tutor bot es un bot, no una persona. Lee la foto de una entrega y propone un nivel para cada criterio; el mentor confirma.",
  "mentores.botCta": "Ver el borrador de ejemplo",
  "mentores.botNote":
    "En esta versión no hay inicio de sesión ni Tutor bot en vivo.",
} as const;

export type MessageKey = keyof typeof es;
