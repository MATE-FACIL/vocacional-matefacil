// Configuración general. Aquí se cambian precios, enlaces y textos comerciales.

export const sitio = {
  nombre: 'Mate Fácil Academy',
  url: 'https://vocacional.matefacilacademy.org',
  academiaUrl: 'https://matefacilacademy.org',
  // WhatsApp en formato internacional, sin "+" ni espacios (el mismo de la web principal)
  whatsapp: '51992005096',
  separacion: 50,
};

export const whatsappLink = (texto = 'Hola, vengo de la web de Orientación Vocacional de Mate Fácil y quiero más información.') =>
  `https://wa.me/${sitio.whatsapp}?text=${encodeURIComponent(texto)}`;

// Botones «Separar» de los planes: van directo al WhatsApp
export const whatsappPlan = (nombre: string, precio: number) =>
  `https://wa.me/${sitio.whatsapp}?text=${encodeURIComponent(`Hola, quiero separar mi cupo en el ${nombre} (S/ ${precio}) de Orientación Vocacional.`)}`;

export const navegacion = [
  { id: 'sesiones', label: 'Las 4 sesiones' },
  { id: 'guias', label: 'Guías' },
  { id: 'metodo', label: 'Método' },
  { id: 'planes', label: 'Planes' },
  { id: 'preguntas', label: 'Preguntas' },
] as const;

export const enlacesAcademia = [
  { href: '/', label: 'Inicio de la academia', extra: 'Matemáticas, tecnología e IA', icono: 'casa', color: 'bg-mate' },
  { href: '/laboratorios', label: 'Laboratorios', extra: 'Python, Roblox, IA y más', icono: 'laboratorio', color: 'bg-innovator' },
  { href: '/verano-2027', label: 'Verano 2027', extra: 'Programas de vacaciones', icono: 'sol', color: 'bg-creator' },
  { href: '/zona-mate', label: 'Zona Mate', extra: 'Practica gratis en línea', icono: 'mate', color: 'bg-future' },
] as const;

export type Audiencia = 'padres' | 'jovenes';

export const audiencias: Record<Audiencia, {
  boton: string;
  /** Pregunta destacada sobre los párrafos de la portada */
  gancho?: string;
  bajada: string[];
  /** Banner 1440 × 600 bajo los botones de la portada */
  imagen?: { src: string; alt: string };
  tituloDudas: string;
  dudas: { p: string; r: string; sesion: string }[];
}> = {
  padres: {
    boton: 'Soy padre o madre',
    bajada: ['En sesiones de asesoría profesional vocacional con un psicólogo colegiado, tu hijo descubre qué carreras encajan con él, las verifica con información real y sale con un plan integral con alternativas claras de estudio.'],
    imagen: { src: '/img/hero-familia.webp', alt: 'Madre acompañando a su hijo adolescente mientras escribe en un cuaderno frente a una laptop' },
    tituloDudas: 'Lo que se pregunta toda familia antes de postular',
    dudas: [
      { p: '¿Y si elige mal?', r: 'Compara sus intereses, habilidades y valores con cinco a ocho carreras reales antes de quedarse con tres finalistas.', sesion: 'Se trabaja en las sesiones 2 y 3' },
      { p: '¿Y si no ingresa?', r: 'Sale con un plan A, B y C firmado. Si el resultado de admisión cambia el camino, la familia ya sabe cuál es el siguiente paso.', sesion: 'Se trabaja en la sesión 4' },
      { p: '¿Cuánto cuesta estudiar eso?', r: 'La familia conversa en casa sobre el costo y el financiamiento de cada opción, con las fichas de carrera en la mano.', sesion: 'Se trabaja entre las sesiones 3 y 4' },
    ],
  },
  jovenes: {
    boton: 'Soy estudiante o egresado',
    gancho: '¿Terminaste el colegio o estás en los primeros años de la universidad? ¿Aún tienes dudas sobre qué carrera elegir o no te sientes a gusto con la que estudias?',
    bajada: [
      'En el servicio de orientación vocacional de Mate Fácil Academy, un psicólogo colegiado te asesora de inicio a fin para elegir la carrera que va con tu perfil, tus potencialidades y tus habilidades. También toma en cuenta las carreras con demanda en el mercado y las carreras emergentes.',
      'Así sales con un plan integral y alternativas claras de estudio, que te dan la seguridad para tomar la mejor decisión para tu futuro profesional.',
    ],
    imagen: { src: '/img/hero-estudiante.webp', alt: 'Estudiante sonriente en su escritorio, con un cuaderno, una laptop y útiles de geometría' },
    tituloDudas: 'Lo que te preguntas cuando la carrera no convence',
    dudas: [
      { p: '¿Sigo, cambio o me traslado?', r: 'Primero se revisa el motivo de la duda. Después pones las tres salidas lado a lado, con lo que ganas y lo que cuesta cada una.', sesion: 'Se trabaja en las sesiones 1 y 4' },
      { p: '¿Perdí el tiempo?', r: 'Los cursos que disfrutaste y los que no son información. La entrevista los usa para armar tus primeras hipótesis vocacionales.', sesion: 'Se trabaja en la sesión 1' },
      { p: '¿Y si vuelvo a dudar?', r: 'Tienes plan B y C escritos. Además, hay un contacto de seguimiento para revisar cómo vas: a los 60 días con el Plan Ruta y a los 30 días con el Plan Ruta Plus.', sesion: 'Después de la sesión 4' },
    ],
  },
};

export const sesiones = [
  {
    n: 1, nombre: 'Conocernos', minutos: '90 min', color: 'explorer', icono: 'charla',
    que: 'Entrevista sobre sus gustos, experiencias, cursos y metas, un cuestionario de preparación para decidir y la lista de lo que más valora en un trabajo.',
    familia: 'La familia participa 15 min al inicio y 10 al cierre',
    producto: 'Primeras hipótesis vocacionales y plan de evaluación personalizado',
  },
  {
    n: 2, nombre: 'Evaluar', minutos: '120 min con una pausa', color: 'innovator', icono: 'grafico',
    que: 'Pruebas psicológicas estandarizadas de intereses, habilidades, hábitos de estudio y confianza para decidir.',
    familia: 'Solo el estudiante',
    producto: 'Perfil psicológico vocacional con puntajes',
  },
  {
    n: 3, nombre: 'Explorar', minutos: '90 min', color: 'creator', icono: 'lupa',
    que: 'Se presentan de cinco a ocho carreras afines, se investigan en fuentes oficiales y el estudiante elige tres finalistas.',
    familia: 'Solo el estudiante. La familia conversa en casa sobre costos',
    producto: 'Ranking de carreras y tareas de exploración',
  },
  {
    n: 4, nombre: 'Decidir', minutos: '90 min', color: 'future', icono: 'bandera',
    que: 'Se revisa lo aprendido, se comparan las tres opciones con una matriz de decisión, se explica el informe y se arma el plan de carrera.',
    familia: 'La familia participa en la segunda parte',
    producto: 'Informe psicológico firmado y plan A, B y C',
  },
] as const;

export const entregables = [
  { icono: 'informe', t: 'Informe psicológico firmado', d: 'El perfil con sus puntajes, explicado a la familia en la última sesión.' },
  { icono: 'ranking', t: 'Ranking de carreras', d: 'Sus opciones ordenadas, con tres finalistas.' },
  { icono: 'ficha', t: 'Fichas de cinco a ocho carreras', d: 'Con datos verificados en fuentes oficiales.' },
  { icono: 'ruta', t: 'Plan de carrera A, B y C', d: 'Firmado por el estudiante y la familia.' },
  { icono: 'calendario', t: 'Seguimiento al terminar', d: 'A los 60 días en el Plan Ruta y a los 30 días en el Plan Ruta Plus.' },
] as const;

// Principios tomados del índice del libro de metodología de la investigación (caps. 2, 10 y 12)
export const metodo = [
  { icono: 'escudo', t: 'Consentimiento informado', d: 'La familia sabe qué se evalúa y para qué antes de empezar. Si es menor de edad, el estudiante también da su asentimiento.' },
  { icono: 'regla', t: 'Pruebas con manual y baremos', d: 'Cada puntaje se compara con un grupo de referencia, y así se puede interpretar.' },
  { icono: 'triangulo', t: 'Triangulación', d: 'La entrevista, las pruebas y la exploración se contrastan entre sí. Una carrera sube en el ranking cuando coinciden.' },
  { icono: 'check', t: 'Fuentes que puedes revisar', d: 'Ponte en Carrera, Mi Carrera y los registros de licenciamiento de Sunedu y Minedu.' },
] as const;

export type PlanId = 'brujula' | 'ruta' | 'ruta-plus';

export const planes: {
  id: PlanId; nombre: string; precio: number; sesiones: string; detalle: string; para: string;
  color: string; recomendado?: boolean; pago: string; incluye: string[]; nota?: string; ficha: [string, string][];
}[] = [
  {
    id: 'brujula', nombre: 'Plan Brújula', precio: 420, sesiones: '3 sesiones online', detalle: '120, 120 y 90 minutos (cinco horas y media en total)', color: 'innovator',
    para: 'Su hijo ya tiene opciones claras y quiere confirmarlas.',
    pago: 'Saldo de S/ 370 después de la separación.',
    incluye: ['Entrevista psicológica', 'Tests psicológicos de orientación vocacional', 'Informe psicológico firmado', 'Ranking y fichas de carreras', 'Exploración como tarea en casa', 'Plan A, B y C'],
    ficha: [
      ['¿Cómo se investigan las carreras?', 'El estudiante lo hace en casa, como tarea'],
      ['¿Cuándo participan los padres?', 'Sesión 3'],
      ['Si la primera opción no resulta', 'No incluye sesión adicional'],
      ['Requisito', 'Que el cuestionario de la sesión 1 muestre que está listo para decidir'],
    ],
  },
  {
    id: 'ruta', nombre: 'Plan Ruta', precio: 550, sesiones: '4 sesiones online', detalle: '90, 120, 90 y 90 minutos (seis horas y media en total)', color: 'mate', recomendado: true,
    para: 'Su hijo todavía duda o quiere comparar carreras con ayuda. Es el plan indicado para la mayoría.',
    pago: 'Saldo de S/ 500 antes de la sesión 1, o en dos partes de S/ 250 (antes de la sesión 1 y antes de la sesión 3).',
    incluye: ['Entrevista psicológica', 'Tests psicológicos de orientación vocacional', 'Informe psicológico firmado', 'Ranking y fichas de carreras', 'Exploración guiada en sesión', 'Plan A, B y C', 'Seguimiento a los 60 días'],
    ficha: [
      ['¿Cómo se investigan las carreras?', 'En una sesión, junto con el psicólogo'],
      ['¿Cuándo participan los padres?', 'Sesión 1 y sesión 4'],
      ['Si la primera opción no resulta', 'No incluye sesión adicional'],
      ['Requisito', 'Ninguno'],
    ],
  },
  {
    id: 'ruta-plus', nombre: 'Plan Ruta Plus', precio: 690, sesiones: '4 sesiones online y 1 sesión adicional', detalle: 'Igual que el Plan Ruta, más la sesión adicional', color: 'future',
    para: 'Su familia quiere apoyo también durante la postulación.',
    pago: 'Saldo de S/ 640 después de la separación.',
    incluye: ['Entrevista psicológica', 'Tests psicológicos de orientación vocacional', 'Seguimiento a los 30 días', 'Todo lo demás del Plan Ruta', 'Una sesión incluida para activar el plan B o C', 'La familia puede participar en el replanteo'],
    ficha: [
      ['¿Cómo se investigan las carreras?', 'En una sesión, junto con el psicólogo'],
      ['¿Cuándo participan los padres?', 'Sesión 1, sesión 4 y sesión adicional si hace falta'],
      ['Si la primera opción no resulta', 'Incluye la sesión adicional para pasar a la segunda o tercera opción'],
      ['Requisito', 'Ninguno'],
    ],
  },
];

export const etapas = ['4.º de secundaria', '5.º de secundaria', 'Terminó el colegio', 'Ya estudia una carrera'];

// Áreas de la brújula. Las carreras se escriben dentro de ella: hasta seis por área y de unos 22 caracteres. Es una muestra para explorar, no una prueba.
export const areas = [
  { id: 'salud', nombre: 'Salud', color: '#d3611b', icono: 'corazon', carreras: ['Medicina', 'Enfermería', 'Odontología', 'Psicología', 'Nutrición', 'Obstetricia'] },
  { id: 'ingenieria', nombre: 'Ingeniería', color: '#59167d', icono: 'engranaje', carreras: ['Industrial', 'Sistemas', 'Civil', 'Mecatrónica', 'Ambiental', 'Electrónica'] },
  { id: 'negocios', nombre: 'Negocios', color: '#a86b00', icono: 'grafico', carreras: ['Administración', 'Contabilidad', 'Negocios internacionales', 'Economía', 'Marketing', 'Finanzas'] },
  { id: 'arte', nombre: 'Arte y diseño', color: '#8e44ad', icono: 'pincel', carreras: ['Arquitectura', 'Diseño gráfico', 'Diseño de interiores', 'Audiovisual', 'Música', 'Diseño de modas'] },
  { id: 'sociedad', nombre: 'Sociales', color: '#a3420c', icono: 'balanza', carreras: ['Derecho', 'Comunicaciones', 'Trabajo social', 'Turismo', 'Sociología', 'Ciencia política'] },
  { id: 'educacion', nombre: 'Educación', color: '#2a0b3f', icono: 'libro', carreras: ['Educación inicial', 'Primaria', 'Matemática', 'Idiomas', 'Educación especial', 'Educación física'] },
] as const;

export const faqs = [
  { p: '¿Cuánto cuesta la orientación vocacional en Mate Fácil Academy?', r: 'El Plan Brújula cuesta S/ 420 por tres sesiones y requiere una evaluación inicial de preparación. Ruta cuesta S/ 550 por cuatro sesiones y Ruta Plus, S/ 690 con una sesión adicional de replanteo. Con S/ 50.00 separas tu primera sesión y ese monto se descuenta del plan que elijas.' },
  { p: '¿En qué se diferencia de un test vocacional gratis?', r: 'Un test en línea entrega una lista de áreas en unos minutos y sirve para empezar a pensar. El programa de orientación vocacional de Mate Fácil Academy incluye entrevista, pruebas estandarizadas y todo lo que viene después.' },
  { p: '¿Las sesiones son virtuales o presenciales?', r: 'Por ahora son virtuales, por Google Meet o Zoom. Por el momento no hay sesiones presenciales. Coordinamos los horarios por WhatsApp.' },
  { p: '¿Cuánto dura todo el proceso?', r: 'Todo el proceso dura alrededor de un mes, de tres a cuatro semanas. Las tres primeras sesiones son una por semana, y la cuarta llega una o dos semanas después de la tercera. En el Plan Ruta son unas seis horas y media de atención directa.' },
  { p: '¿Cómo funciona la separación de S/ 50.00?', r: 'Con S/ 50.00 separas tu primera sesión. Ese monto es parte del pago: se descuenta del precio total del plan que elijas. Antes de que pagues te enviamos por WhatsApp las condiciones por escrito: plazo para el saldo y qué ocurre con la separación si decides no continuar.' },
  { p: '¿Cuándo participan los padres?', r: 'En la sesión 1, al inicio y al cierre, y en la segunda parte de la sesión final, cuando se entrega el informe y se arma el plan. Si el joven es mayor de edad, la participación de la familia se acuerda con él.' },
  { p: '¿Quién atiende las sesiones?', r: 'Un psicólogo colegiado. Puedes pedirnos su nombre y número de colegiatura por WhatsApp antes de separar tu cupo.' },
  { p: '¿Qué pasa si mi hijo sigue con dudas al terminar?', r: 'Todos los planes incluyen alternativas B y C por escrito. Además, hay un contacto de seguimiento a los 60 días con el Plan Ruta y a los 30 días con el Plan Ruta Plus, que también incluye una sesión adicional para replantear.' },
];
