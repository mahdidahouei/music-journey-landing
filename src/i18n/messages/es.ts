import type { Messages } from '.';

const es: Messages = {
  common: {
    skip: 'Saltar al contenido',
    menu: 'Menú',
    close: 'Cerrar',
    language: 'Idioma',
    getTheApp: 'Descargar la app',
    learnMore: 'Más información',
    comingSoon: 'Próximamente',
    appStore: 'App Store',
    googlePlay: 'Google Play',
    read: 'Leer',
    nav: {
      students: 'Para alumnos y padres',
      teachers: 'Para profesores',
      schools: 'Para escuelas',
      pricing: 'Precios',
      help: 'Ayuda',
      legal: 'Legal',
      metronome: 'Metrónomo',
    },
    footer: {
      about: 'Un hogar para aprender música: práctica, clases, profesores y escuelas de música.',
      product: 'Music Journey',
      help: 'Ayuda',
      legal: 'Legal',
      helpCentre: 'Centro de ayuda',
      questions: 'Preguntas y respuestas',
      contact: 'Contacto',
      copyright: '(c) 2026 Music Journey',
    },
    languageNote: 'La página se abre en el idioma de su navegador. Su elección se guarda solo para este sitio.',
    languageEnglishNames: {
      en: 'Inglés',
      es: 'Español',
      nl: 'Neerlandés',
      tr: 'Turco',
      ru: 'Ruso',
      fa: 'Persa',
    },
    stillNeedHelp: '¿Todavía necesita ayuda?',
    stillNeedHelpText:
      'Escriba a support@musicjourney.app. Respondemos en los seis idiomas, normalmente en dos días laborables.',
    questions: 'Preguntas',
    allQuestions: 'Todas las preguntas y respuestas',
  },

  meta: {
    siteName: 'Music Journey',
    home: {
      title: 'Music Journey: un hogar para aprender música',
      description:
        'Practique cada día, encuentre una escuela de música cerca y tenga clases, profesores y familia en una sola app. Empezar es gratis.',
    },
    students: {
      title: 'Para alumnos y padres',
      description: 'Temporizador, registro de práctica y metrónomo para alumnos, y un espacio Family para padres.',
    },
    teachers: {
      title: 'Para profesores',
      description: 'Sus alumnos, clases, deberes y comentarios en un solo lugar.',
    },
    schools: {
      title: 'Music Journey for Schools',
      description: 'Gestione su escuela de música desde un solo lugar: aulas, horarios, profesores, alumnos y cursos.',
    },
    pricing: {
      title: 'Precios',
      description: 'Empezar es gratis. Student Premium, Teacher Premium y planes para escuelas de música.',
    },
    help: { title: 'Centro de ayuda', description: 'Respuestas sobre Music Journey, Premium, escuelas y su cuenta.' },
    questions: { title: 'Preguntas y respuestas', description: '40 preguntas sobre Music Journey, con respuesta.' },
    contact: { title: 'Contacto', description: 'Escriba al equipo de Music Journey.' },
    getApp: { title: 'Descargar la app', description: 'Music Journey para iPhone, iPad y Android.' },
    legal: { title: 'Documentos legales', description: 'Condiciones, privacidad y los demás documentos de Music Journey.' },
    notFound: { title: 'Página no encontrada', description: 'Esta página no existe.' },
    open: { title: 'Abrir en la app', description: 'Abre este enlace en la app Music Journey.' },
    metronome: {
      title: 'Metronome by Music Journey',
      description:
        'Un metrónomo mecánico que puede tocar, con la precisión de uno digital. Gratis, sin conexión, sin anuncios y sin cuenta.',
    },
  },

  home: {
    eyebrow: 'Music Journey',
    title: 'Un hogar para aprender música',
    lead: 'Practique cada día, encuentre una escuela de música cerca y tenga clases, profesores y familia en una sola app. Empezar es gratis.',
    audiencesTitle: 'Hecha para todos los que participan en las clases de música',
    audiences: {
      students: {
        title: 'Para alumnos y padres',
        text: 'Practique, siga sus clases y vea la semana de sus hijos. Espacios Learn y Family.',
      },
      teachers: {
        title: 'Para profesores',
        text: 'Sus alumnos, clases, deberes y comentarios en un solo lugar. Espacio Teach.',
      },
      schools: {
        title: 'Para escuelas',
        text: 'Aulas, horarios, profesores, alumnos y cursos. Music Journey for Schools.',
      },
    },
    practice: {
      eyebrow: 'Práctica',
      title: 'Una práctica que se queda',
      text: 'Un temporizador, un registro y un plan de lo que toca practicar. Las rachas y los gráficos semanales le mantienen en marcha.',
      points: [
        'Funciona por su cuenta, sin necesidad de profesor',
        'Un metrónomo que puede tocar, incluido',
        'Su profesor ve lo que ha practicado',
      ],
      imageAlt: 'El temporizador de práctica en la app Music Journey',
    },
    discover: {
      eyebrow: 'Descubrir',
      title: 'Todas las escuelas de música de su ciudad',
      text: 'Todas las escuelas están en el mapa, incluso antes de unirse. Compare instrumentos, cursos y opiniones, y reserve una clase de prueba.',
      imageAlt: 'El mapa de escuelas de música en la app Music Journey',
    },
    family: {
      eyebrow: 'Family',
      title: 'Los padres ven la semana de un vistazo',
      text: 'Clases, práctica y deberes de cada hijo. Los niños pequeños abren su propio espacio en su teléfono.',
      imageAlt: 'La pantalla de inicio de Family en la app Music Journey',
    },
    featuresTitle: 'Todo en una sola app',
    features: [
      { icon: 'timer', title: 'Registro y temporizador de práctica', text: 'Anote minutos y piezas, con notas y grabaciones.' },
      { icon: 'local_fire_department', title: 'Rachas y gráficos', text: 'Vea su semana, su mes y su año de práctica.' },
      { icon: 'assignment', title: 'Clases y deberes', text: 'Objetivos de su profesor, para la próxima clase.' },
      {
        icon: 'nest_clock_farsight_analog',
        title: 'Un metrónomo de verdad',
        text: 'Un metrónomo mecánico que puede tocar, con un sonido preciso a nivel de muestra.',
      },
      { icon: 'translate', title: 'Seis idiomas', text: 'English, Español, Nederlands, Türkçe, Русский y فارسی.' },
      { icon: 'shield', title: 'Privada desde el diseño', text: 'Sin anuncios ni rastreo. Los perfiles de los niños nunca son públicos.' },
    ],
    startTitle: 'Empiece su viaje musical',
    startText:
      'Gratis en iPhone, iPad y Android. Premium lo desbloquea todo, y las escuelas empiezan con 1 mes de prueba gratis.',
    forSchools: 'Para escuelas',
  },

  students: {
    eyebrow: 'Para alumnos y padres',
    title: 'Practique mejor y vea toda la semana',
    lead: 'Learn es su espacio de práctica. Family es donde los padres siguen a cada hijo. Una cuenta, una app.',
    learn: {
      eyebrow: 'Learn',
      title: 'Su práctica, a su manera',
      text: 'Úsela solo o con un profesor o una escuela. La app le muestra qué practicar a continuación y mantiene su racha.',
      points: [
        'Temporizador, registro y notas de práctica',
        'Deberes y objetivos de su profesor',
        'Clases, cancelaciones y recuperaciones',
        'Gráficos, rachas y un metrónomo de verdad',
      ],
      imageAlt: 'La pantalla de inicio de Learn en la app Music Journey',
    },
    family: {
      eyebrow: 'Family',
      title: 'Para padres',
      text: 'Vea las clases, la práctica y los deberes de cada hijo, apruebe sus registros y deje que los niños pequeños usen su propio espacio en su teléfono.',
      points: [
        'Apruebe la cuenta de su hijo',
        'Un resumen semanal por correo electrónico',
        'Un segundo tutor, con su permiso',
        'Los perfiles de los niños nunca son públicos',
      ],
      imageAlt: 'La pantalla de inicio de Family en la app Music Journey',
    },
    questions: ['free', 'need-teacher', 'child-approval', 'languages'],
  },

  teachers: {
    eyebrow: 'Para profesores',
    title: 'Sus alumnos y clases en un solo lugar',
    lead: 'Teach es su espacio para sus alumnos particulares y las escuelas donde trabaja.',
    teach: {
      eyebrow: 'Teach',
      title: 'Un día de clases, organizado',
      text: 'Su horario, la asistencia y notas de cada clase, y deberes que sus alumnos ven al instante.',
      points: [
        'Horario del día y de la semana para todas sus escuelas',
        'Asistencia y notas de clase',
        'Objetivos y deberes para la próxima clase',
        'Vea y comente la práctica',
      ],
      imageAlt: 'La pantalla de inicio de Teach en la app Music Journey',
    },
    invite: {
      eyebrow: 'Alumnos',
      title: 'Traiga a sus propios alumnos',
      text: 'Invite a sus alumnos particulares con un enlace o por correo electrónico. Los alumnos también pueden invitarle, incluso antes de que tenga una cuenta.',
      imageAlt: 'La lista de alumnos en la app Music Journey',
    },
    hiring: {
      eyebrow: 'Trabajo',
      title: 'Encuentre escuelas que buscan profesores',
      text: 'Las escuelas que contratan muestran una insignia en el mapa. Envíe su solicitud en la app y siga sus solicitudes.',
    },
  },

  schools: {
    eyebrow: 'Music Journey for Schools',
    title: 'Gestione su escuela de música desde un solo lugar',
    lead: 'El panel para propietarios, administradores y recepcionistas, en el navegador de cualquier ordenador, tableta o teléfono. Los profesores y alumnos usan la app.',
    startTrial: 'Empezar el mes de prueba gratis',
    claim: 'Reclamar su escuela',
    imageAlt: 'El panel de Music Journey for Schools',
    featuresTitle: 'Todo lo que necesita una escuela',
    features: [
      { icon: 'map', title: 'El plano de su escuela', text: 'Edificios, plantas y aulas en un plano en vivo, una lista, una línea de tiempo o un calendario.' },
      {
        icon: 'calendar_month',
        title: 'Horarios sin choques',
        text: 'Las reservas dobles se bloquean; las plazas, los cierres y los vecinos ruidosos se avisan.',
      },
      { icon: 'groups', title: 'Profesores y alumnos', text: 'Listas, invitaciones, recepcionistas y roles.' },
      { icon: 'library_music', title: 'Cursos y paquetes', text: 'Cursos particulares, de grupo y talleres, paquetes de clases y reglas de recuperación.' },
      { icon: 'campaign', title: 'Avisos', text: 'Llegue a profesores, alumnos y padres en la app.' },
      { icon: 'payments', title: 'Dinero', text: 'Pagos registrados en recepción, cargos pendientes, recibos y ganancias de los profesores.' },
    ],
    directory: {
      eyebrow: 'Ya en la lista',
      title: 'Seguramente su escuela ya está en el mapa',
      text: 'Incluimos todas las escuelas de música de una ciudad a partir de datos públicos. Reclame la suya para editarla, mostrar sus cursos y recibir reservas de clases de prueba.',
      imageAlt: 'Reclamar la ficha de una escuela en el panel',
    },
    trial: {
      title: 'Lo básico gratis, Premium cuando crezca',
      text: 'El plano, las aulas, los horarios, las personas y los cursos son gratis. El School plan empieza con 1 mes gratis cuando añade una tarjeta. No se cobra nada antes de que termine y puede cancelar en cualquier momento.',
      start: 'Empezar la prueba gratis',
      pricing: 'Ver precios',
    },
  },

  pricing: {
    eyebrow: 'Precios',
    title: 'Gratis para empezar, Premium cuando quiera más',
    lead: 'Elija quién es para ver sus planes. Precios en euros; la app muestra el precio en su moneda antes de comprar.',
    audienceLabel: 'Planes para',
    audiences: { students: 'Alumnos y padres', teachers: 'Profesores', schools: 'Escuelas' },
    periodLabel: 'Periodo de pago',
    periods: { month: 'Mensual', quarter: '3 meses', year: 'Anual' },
    per: { month: 'al mes', quarter: 'por 3 meses', year: 'al año' },
    perMonth: '{price} al mes',
    save: 'Ahorre un {n}%',
    saveUpTo: 'hasta un {n}% menos',
    forever: 'para siempre',
    mostChosen: 'El más elegido',
    trialPeople: '2 meses gratis de prueba. Se renueva hasta que lo cancele.',
    trialSchools: '1 mes gratis al añadir una tarjeta. Sin IVA.',
    extraBranch: '{price} por cada sede más, por el mismo periodo.',
    terms: 'Condiciones de la Suscripción Premium',
    schoolTerms: 'Condiciones para Escuelas',
    termsNote: 'Las suscripciones se renuevan al final de cada periodo hasta que las cancele. Consulte las',
    verifiedTitle: '¿Aprende con un profesor o una escuela?',
    verifiedText: 'Cuando su profesor tiene Teacher Premium o su escuela tiene un plan de pago, pueden verificarle y usted recibe Premium gratis.',
    plans: {
      free: {
        name: 'Gratis',
        text: 'Para aprender por su cuenta y con una escuela.',
        points: ['Temporizador y registro de práctica', 'Metrónomo', 'Escuelas en el mapa', 'Clases con su escuela o profesor'],
        cta: 'Descargar la app',
      },
      student: {
        name: 'Student Premium',
        text: 'Todo para aprender, en todos los espacios de su cuenta y para los niños que gestiona.',
        points: [
          'Historial completo y gráficos anuales',
          'Grabaciones y archivos adjuntos ilimitados',
          'Todos los sonidos y maderas del metrónomo',
          'Exportar la práctica',
        ],
        cta: 'Obtener Premium',
      },
      teacherFree: {
        name: 'Gratis',
        text: 'Para enseñar a sus propios alumnos, todo el tiempo que quiera.',
        points: ['Sus alumnos y su práctica', 'Clases, asistencia y notas', 'Deberes y comentarios', 'Ofertas de empleo en escuelas'],
        cta: 'Descargar la app',
      },
      teacher: {
        name: 'Teacher Premium',
        text: 'Todo lo de Student Premium, más herramientas para profesores particulares.',
        points: [
          'Premium gratis para hasta 40 de sus alumnos',
          'Grabaciones ilimitadas en comentarios y deberes',
          'Sus propios libros con PDF',
          'El progreso de todos sus alumnos',
        ],
        cta: 'Obtener Teacher Premium',
      },
      schoolFree: {
        name: 'Gratis',
        text: 'Lo básico para dirigir su escuela, gratis todo el tiempo que quiera.',
        points: ['Su edificio, aulas y plano', 'Horario semanal con control de conflictos', 'Profesores, alumnos y cursos', 'Su ficha en el mapa'],
        cta: 'Reclamar su escuela',
      },
      school: {
        name: 'School plan',
        text: 'Todo lo de Gratis, más:',
        points: [
          'Premium gratis para todos sus alumnos',
          'Buscar aula, estadísticas, inventario y la pantalla de recepción',
          'Lista de renovaciones, recordatorios y reserva de salas de estudio',
          'Prioridad en el mapa y sus propios colores',
        ],
        cta: 'Empezar la prueba gratis',
      },
      team: {
        name: 'School Team',
        text: 'Todo lo del School plan, más Teacher Premium para sus profesores:',
        points: [
          'Teacher Premium para hasta 20 profesores',
          'Sus profesores verifican a sus propios alumnos particulares',
          'Premium gratis para todos sus alumnos',
          'Elija quién recibe una plaza, o cubra a los nuevos profesores automáticamente',
        ],
        cta: 'Empezar la prueba gratis',
      },
    },
    questions: ['cancel', 'cover-children', 'verified-free', 'school-teachers', 'school-trial'],
  },

  help: {
    eyebrow: 'Ayuda',
    title: '¿Cómo podemos ayudarle?',
    topicsTitle: 'Temas',
    topics: [
      { id: 'getting-started', icon: 'rocket_launch', title: 'Primeros pasos', text: 'Cuentas, inicio de sesión, espacios' },
      { id: 'practice', icon: 'timer', title: 'Práctica', text: 'Temporizador, registro, metrónomo, rachas' },
      { id: 'parents', icon: 'family_restroom', title: 'Family', text: 'Hijos, aprobación, vista infantil' },
      { id: 'teachers', icon: 'piano', title: 'Enseñanza', text: 'Alumnos, clases, deberes' },
      { id: 'schools', icon: 'apartment', title: 'Escuelas', text: 'Panel, aulas, horarios, reclamar' },
      { id: 'premium', icon: 'workspace_premium', title: 'Premium y pagos', text: 'Planes, renovación, reembolsos' },
      { id: 'privacy', icon: 'shield', title: 'Privacidad y seguridad', text: 'Sus datos, denunciar, bloquear' },
      { id: 'problems', icon: 'help', title: 'Problemas', text: 'Correo de inicio de sesión, países, actualizaciones' },
    ],
    popularTitle: 'Preguntas frecuentes',
    popular: ['child-approval', 'cancel', 'claim', 'no-email', 'delete-account'],
    contact: 'Contacto',
  },

  article: {
    breadcrumb: ['Ayuda', 'Family'],
    title: '¿Cómo apruebo la cuenta de mi hijo?',
    updated: 'Actualizado el 28 de diciembre de 2026 | 2 minutos de lectura',
    intro:
      'Cuando un niño por debajo de la edad de consentimiento de su país se registra, enviamos un correo al padre o la madre que ha indicado. Su cuenta espera hasta que usted la apruebe.',
    steps: [
      'Abra el correo "Apruebe la cuenta de su hijo" y toque Revisar.',
      'Inicie sesión o cree su cuenta con el mismo correo electrónico.',
      'Compruebe el nombre y la fecha de nacimiento de su hijo y toque Aprobar. Pasará a ser su padre o madre en el espacio Family.',
    ],
    outro:
      'Si no hace nada, el registro se elimina a los 14 días. Puede retirar su aprobación en cualquier momento en Family, luego su hijo y luego Ajustes.',
    related: 'Relacionado',
    relatedLinks: { childView: 'La vista infantil en su teléfono', guardian: 'Añadir un segundo tutor', legal: 'Niños y Padres (legal)' },
  },

  questions: {
    eyebrow: 'Ayuda',
    title: 'Preguntas y respuestas',
    topicsTitle: 'Temas',
    groups: [
      {
        id: 'getting-started',
        icon: 'rocket_launch',
        title: 'Primeros pasos',
        items: [
          {
            id: 'what-is',
            q: '¿Qué es Music Journey?',
            a: 'Una app para aprender música. Los alumnos registran su práctica, siguen sus clases y encuentran escuelas de música en un mapa. Los padres siguen a sus hijos, los profesores organizan sus clases y las escuelas lo gestionan todo en Music Journey for Schools, el panel en el navegador.',
          },
          {
            id: 'free',
            q: '¿Music Journey es gratis?',
            a: 'Sí. Todos pueden usar las funciones gratuitas: el temporizador y el registro de práctica, el metrónomo, el mapa de escuelas de música y las clases con su escuela o profesor. Premium desbloquea funciones extra y abarca todos los espacios de su cuenta y a los niños que gestiona. En algunas versiones de Music Journey todo es gratis; entonces no hay nada que comprar y la app se lo indica.',
          },
          {
            id: 'no-account',
            q: '¿Puedo probarla sin cuenta?',
            a: 'Sí. Toque Omitir en la pantalla de bienvenida. Puede ver el mapa, usar el metrónomo y practicar. Cuando cree una cuenta más adelante, la app le ofrece añadir la práctica guardada en su teléfono.',
          },
          {
            id: 'sign-in',
            q: '¿Cómo inicio sesión? ¿Hay contraseña?',
            a: 'No hay contraseña. Introduzca su correo electrónico y le enviamos un código, o use Iniciar sesión con Apple o Google.',
          },
          {
            id: 'spaces',
            q: '¿Qué son los espacios?',
            a: 'Una cuenta, varios espacios: Learn para alumnos, Family para padres, Teach para profesores y School para el personal de escuelas. Añada un espacio en Ajustes cuando quiera; su nombre y su foto son los mismos en todos los espacios. Family, Teach y School son solo para adultos.',
          },
          {
            id: 'languages',
            q: '¿Qué idiomas y dispositivos?',
            a: 'English, Español, Nederlands, Türkçe, Русский y فارسی. La app funciona en iPhone, iPad y teléfonos y tabletas Android, también plegables. Music Journey for Schools funciona en el navegador de cualquier ordenador, tableta o teléfono.',
          },
          {
            id: 'share-device',
            q: '¿Puede mi familia compartir un teléfono o una tableta?',
            a: 'Sí. Puede haber hasta 5 cuentas con la sesión iniciada en el mismo dispositivo, cada una con sus propios datos. Los niños pequeños sin acceso propio usan la vista infantil en el teléfono de un padre o una madre.',
          },
        ],
      },
      {
        id: 'practice',
        icon: 'timer',
        title: 'Práctica',
        items: [
          {
            id: 'need-teacher',
            q: '¿Necesito un profesor o una escuela?',
            a: 'No. Music Journey funciona por su cuenta. Cuando se una a una escuela o invite a un profesor más adelante, su historial de práctica ya estará ahí.',
          },
          {
            id: 'what-log',
            q: '¿Qué puedo registrar?',
            a: 'Fecha, instrumento, duración (con el temporizador o a mano), notas y lo que ha practicado, por ejemplo "Escalas, do mayor" con los minutos de cada punto. Puede adjuntar grabaciones, fotos y documentos.',
          },
          {
            id: 'who-sees',
            q: '¿Quién puede ver mi práctica?',
            a: 'Solo usted, sus padres si es menor, y los profesores y escuelas con los que aprende. La práctica de los niños nunca es pública.',
          },
          {
            id: 'metronome',
            q: '¿Hay un metrónomo?',
            a: 'Sí. Un metrónomo mecánico que puede tocar, con un sonido preciso a nivel de muestra. El botón de práctica de cada pantalla lo abre, y una barra de práctica queda visible mientras suena. También es una app gratuita independiente.',
          },
          {
            id: 'invite-teacher',
            q: '¿Puedo invitar a mi profesor?',
            a: 'Sí, aunque su profesor todavía no tenga cuenta. Comparta una invitación desde su teléfono o deje que enviemos un correo por usted.',
          },
        ],
      },
      {
        id: 'parents',
        icon: 'family_restroom',
        title: 'Padres e hijos',
        items: [
          {
            id: 'child-approval',
            q: '¿Mi hijo necesita mi aprobación?',
            a: 'Los niños por debajo de la edad de consentimiento digital de su país necesitan que un padre o una madre apruebe su cuenta, por ejemplo menores de 18 años en Türkiye, de 16 en los Países Bajos y de 14 en Austria. Enviamos al padre o la madre un enlace para aprobar o rechazar. Si nadie aprueba en 14 días, la cuenta y sus datos se eliminan.',
          },
          {
            id: 'child-no-email',
            q: 'Mi hijo no tiene correo electrónico. ¿Qué hago?',
            a: 'Cree un perfil gestionado en Family. Su hijo inicia sesión en un dispositivo con un código o un código QR, o usa su teléfono en la vista infantil. Su práctica y sus deberes cuentan para él.',
          },
          {
            id: 'second-parent',
            q: '¿Puede unirse otro padre o madre?',
            a: 'Sí. Invite hasta 4 tutores por hijo, como gestor que puede cambiar cosas o como observador que solo puede ver.',
          },
          {
            id: 'see-everything',
            q: '¿Puedo ver todo lo que escribe mi hijo?',
            a: 'Si es menor de 13 años, sí. A partir de los 13, un niño puede marcar una nota o una grabación como "Solo para mí": usted sigue viendo que hubo práctica, pero no la nota ni la grabación.',
          },
          {
            id: 'withdraw',
            q: '¿Puedo retirar mi aprobación?',
            a: 'Sí, en cualquier momento en Family. Su hijo cierra sesión al instante y los datos se eliminan a los 30 días. Cuando un niño con su propio acceso alcanza la edad de consentimiento digital, la decisión es suya.',
          },
          {
            id: 'child-safe',
            q: '¿Está seguro mi hijo en Music Journey?',
            a: 'Los perfiles de los niños nunca son públicos y no aparecen en las búsquedas. No hay chat privado entre adultos y niños, no hay publicidad y no vendemos datos. Los profesores y las escuelas solo ven a los niños que aprenden con ellos.',
          },
        ],
      },
      {
        id: 'teachers',
        icon: 'piano',
        title: 'Profesores',
        items: [
          {
            id: 'private-students',
            q: '¿Puedo usar Music Journey con alumnos particulares?',
            a: 'Sí. El espacio Teach sirve para alumnos particulares y para cada escuela en la que enseña. Invite a sus alumnos con un enlace o por correo electrónico.',
          },
          {
            id: 'homework',
            q: '¿Cómo funcionan los deberes y los objetivos?',
            a: 'Elija puntos de práctica, una fecha límite (normalmente la próxima clase), un objetivo opcional de minutos semanales e instrucciones. Sus alumnos los ven al instante y usted ve lo que han practicado.',
          },
          {
            id: 'teaching-work',
            q: '¿Cómo encuentro trabajo como profesor?',
            a: 'Las escuelas que contratan muestran una insignia en el mapa. Envíe su solicitud en la app con sus instrumentos, su experiencia y su disponibilidad, y siga sus solicitudes en Mis solicitudes.',
          },
        ],
      },
      {
        id: 'schools',
        icon: 'apartment',
        title: 'Escuelas de música',
        items: [
          {
            id: 'on-map',
            q: 'Mi escuela está en el mapa, pero nunca nos registramos. ¿Por qué?',
            a: 'Incluimos escuelas de música a partir de información pública para que los alumnos puedan encontrar todas las escuelas de su ciudad. Puede reclamar la ficha, pedirnos que la corrijamos o pedirnos que la eliminemos.',
          },
          {
            id: 'claim',
            q: '¿Cómo reclamo mi escuela?',
            a: 'Busque su escuela y toque Reclamar. Revisamos cada reclamación antes de aprobarla y podemos pedir una prueba, como una inscripción mercantil o una dirección de correo en el propio dominio de su escuela.',
          },
          {
            id: 'school-trial',
            q: '¿Cómo funciona la prueba para escuelas?',
            a: 'Un mes de prueba gratis empieza cuando añade un método de pago. Le avisamos antes de que termine. Si no cancela, empieza el plan de pago, que se renueva cada mes, cada 3 meses o cada año hasta que lo cancele.',
          },
          {
            id: 'who-uses',
            q: '¿Quién usa Music Journey for Schools?',
            a: 'Los propietarios, administradores y recepcionistas usan el panel; los profesores y alumnos usan la app. El propietario invita al personal y cada uno usa su propia cuenta.',
          },
          {
            id: 'data-owner',
            q: '¿De quién son los datos de mis alumnos?',
            a: 'Su escuela es la responsable de los datos que añade sobre alumnos, padres y personal, y nosotros somos su encargado del tratamiento. Nuestro Acuerdo de Tratamiento de Datos forma parte de las Condiciones para Escuelas.',
          },
          {
            id: 'payments-at-desk',
            q: '¿Pueden las familias pagar a la escuela en la app?',
            a: 'Por ahora no. Las familias pagan a su escuela en recepción, en efectivo, con tarjeta o por transferencia, y usted lo registra en Music Journey. Music Journey no recibe ni guarda ese dinero y no cobra ninguna comisión por él.',
          },
          {
            id: 'close-school',
            q: '¿Qué pasa si falla un pago o cerramos la escuela?',
            a: 'Tras un pago fallido lo intentamos de nuevo y le avisamos; a los 14 días la escuela puede volver a las funciones gratuitas, y sus datos se conservan. Si cierra la escuela, descargue antes sus datos; los eliminamos en un plazo de 30 días.',
          },
        ],
      },
      {
        id: 'premium',
        icon: 'workspace_premium',
        title: 'Premium y pagos',
        items: [
          {
            id: 'premium-includes',
            q: '¿Qué incluye Premium?',
            a: 'La app muestra qué funciones forman parte de Premium antes de comprar. Una suscripción abarca todos los espacios de su cuenta.',
          },
          {
            id: 'price',
            q: '¿Cuánto cuesta?',
            a: 'Student Premium y Teacher Premium cuestan cada uno €4,99 al mes, €12,99 por 3 meses o €39,99 al año, todos con 2 meses gratis de prueba. La app muestra el precio en su moneda, con IVA, antes de comprar. Los precios pueden variar según el país.',
          },
          {
            id: 'cover-children',
            q: '¿Un Premium cubre a mis hijos?',
            a: 'Sí. Premium abarca todos los espacios de su cuenta y a los niños que gestiona en Family.',
          },
          {
            id: 'verified-free',
            q: '¿Premium es gratis si aprendo con un profesor o una escuela?',
            a: 'Sí. Cuando su profesor tiene Teacher Premium y le verifica, o su escuela tiene un School plan y vincula su cuenta, tiene Premium gratis mientras aprenda con ellos.',
          },
          {
            id: 'school-teachers',
            q: '¿Los profesores de una escuela pagan Teacher Premium?',
            a: 'No, si la escuela tiene el plan School Team: da Teacher Premium a hasta 20 de sus profesores. Los profesores pueden comprarlo igualmente para sus alumnos particulares.',
          },
          {
            id: 'cancel',
            q: '¿Cómo cancelo?',
            a: 'iPhone y iPad: Ajustes, su nombre, Suscripciones, Music Journey. Android: Google Play, Perfil, Pagos y suscripciones. Conserva Premium hasta el final del periodo pagado, y sus datos se mantienen.',
          },
          {
            id: 'delete-cancels',
            q: '¿Borrar la app o mi cuenta cancela Premium?',
            a: 'No. Cancele también la suscripción en el App Store o en Google Play.',
          },
          {
            id: 'refund',
            q: '¿Cómo obtengo un reembolso?',
            a: 'Las compras en la app pasan por Apple o Google, que gestionan los reembolsos: reportaproblem.apple.com, o Historial de pedidos en Google Play.',
          },
        ],
      },
      {
        id: 'privacy',
        icon: 'shield',
        title: 'Privacidad y su cuenta',
        items: [
          { id: 'ads', q: '¿Muestran anuncios o venden mis datos?', a: 'No. No mostramos publicidad y nunca vendemos datos.' },
          { id: 'download', q: '¿Puedo descargar mis datos?', a: 'Sí. Ajustes y luego Descargar mis datos.' },
          {
            id: 'delete-account',
            q: '¿Cómo elimino mi cuenta?',
            a: 'Ajustes, Cuenta, Eliminar cuenta. Sin la app, escriba a privacy@musicjourney.app desde la dirección de su cuenta. Puede cambiar de opinión durante 30 días; después, sus datos personales se eliminan.',
          },
          {
            id: 'report',
            q: '¿Cómo denuncio un problema o un comportamiento peligroso?',
            a: 'Use Denunciar en el menú de cualquier perfil, mensaje o contenido. Las denuncias sobre niños se atienden primero. También puede escribir a safety@musicjourney.app.',
          },
          {
            id: 'cookies',
            q: '¿Usan cookies?',
            a: 'Solo las cookies necesarias para mantener su sesión iniciada. Ninguna cookie de publicidad ni de seguimiento, por eso no hay aviso de cookies.',
          },
        ],
      },
      {
        id: 'problems',
        icon: 'help',
        title: 'Problemas',
        items: [
          {
            id: 'no-email',
            q: 'No he recibido el correo de inicio de sesión',
            a: 'Revise la carpeta de spam y que la dirección esté bien escrita, espere un minuto y pida un código nuevo. ¿Sigue sin llegar? Escriba a support@musicjourney.app.',
          },
          {
            id: 'country',
            q: 'La app dice que no está disponible en mi país',
            a: 'Music Journey se abre país por país. Si todavía no está disponible donde vive, la app se lo indica; estamos añadiendo países.',
          },
          {
            id: 'update',
            q: 'La app me pide que la actualice',
            a: 'Hace falta una versión nueva para seguir funcionando con nuestros servidores. Actualícela en el App Store o en Google Play.',
          },
        ],
      },
    ],
  },

  contact: {
    eyebrow: 'Ayuda',
    title: 'Contacto',
    lead: 'Respuestas en English, Español, Nederlands, Türkçe, Русский y فارسی.',
    name: 'Su nombre',
    optional: 'opcional',
    email: 'Su correo electrónico',
    emailHelp: 'Le respondemos a esta dirección.',
    topic: 'Tema',
    topics: [
      { value: 'app', label: 'Ayuda con la app' },
      { value: 'family', label: 'Familia e hijos' },
      { value: 'teaching', label: 'Enseñanza' },
      { value: 'schools', label: 'Escuelas de música' },
      { value: 'premium', label: 'Premium' },
      { value: 'other', label: 'Otra cosa' },
    ],
    message: 'Mensaje',
    messageHelp: 'Al menos 10 caracteres.',
    note: 'Usamos su nombre, correo y mensaje solo para responderle. Más detalles en la',
    send: 'Enviar mensaje',
    sending: 'Enviando...',
    sentTitle: 'Mensaje enviado',
    sentText: 'Gracias. Solemos responder en un plazo de dos días laborables, desde support@musicjourney.app.',
    another: 'Enviar otro mensaje',
    errorInvalid: 'Revise su dirección de correo y escriba un mensaje de al menos 10 caracteres.',
    errorTooMany: 'Demasiados mensajes desde su conexión. Inténtelo más tarde.',
    errorFailed: 'No se ha podido enviar su mensaje.',
    errorFallback: 'Inténtelo de nuevo o escríbanos directamente:',
    otherTitle: 'Otras formas',
    other: [
      { icon: 'mail', title: 'support@musicjourney.app', text: 'Ayuda con la app y su cuenta' },
      { icon: 'shield', title: 'privacy@musicjourney.app', text: 'Sus datos y sus derechos' },
      { icon: 'report', title: 'safety@musicjourney.app', text: 'Preocupaciones sobre la seguridad de un niño' },
      { icon: 'flag', title: 'Denunciar un problema de seguridad', text: 'En la app: el menú de cualquier perfil o mensaje y luego Denunciar' },
    ],
  },

  getApp: {
    title: 'Descargue Music Journey',
    text: 'Music Journey llega a iPhone, iPad y Android. Las apps se abren país por país; esta página enlazará a las tiendas en cuanto estén disponibles.',
    schoolsTitle: 'Music Journey for Schools',
    schoolsText: 'El panel funciona en el navegador. Se abre a la vez que las apps.',
    metronomeTitle: 'Ya disponible: el Metrónomo',
    metronomeText: 'Nuestro metrónomo mecánico gratuito, sin conexión y sin anuncios.',
    metronomeCta: 'Ver el Metrónomo',
  },

  open: {
    title: 'Abrir en la app',
    leads: {
      generic: 'Este enlace abre la app Music Journey.',
      signIn: 'Este enlace inicia tu sesión en la app Music Journey, en el teléfono o la tableta donde lo pediste.',
      invite: 'Este enlace abre tu invitación en la app Music Journey.',
    },
    openButton: 'Abrir Music Journey',
    phoneHint: 'Abre el enlace en el teléfono o la tableta donde tienes instalada Music Journey.',
    getTitle: '¿Aún no tienes la app?',
    getText: 'Descarga Music Journey en la tienda y vuelve a abrir el enlace.',
    staffTitle: '¿Trabajas en una escuela de música?',
    staffText: 'Propietarios, administradores y recepcionistas también pueden trabajar en Music Journey for Schools, en el navegador.',
    staffCta: 'Abrir Music Journey for Schools',
  },

  notFound: {
    code: '404',
    title: 'Esta página no existe',
    text: 'Puede que el enlace sea antiguo o que la página se haya movido.',
    home: 'Ir a la página de inicio',
  },

  legal: {
    eyebrow: 'Legal',
    title: 'Documentos legales',
    lead: 'Los mismos documentos que en la app, en los seis idiomas. Última actualización: 28 de diciembre de 2026.',
    everyone: 'Para todos',
    schools: 'Para escuelas de música',
    documents: 'Documentos',
    docs: {
      terms: { title: 'Condiciones del Servicio', text: 'Normas para usar Music Journey' },
      privacy: { title: 'Política de Privacidad', text: 'Qué recogemos, por qué y sus derechos' },
      children: { title: 'Niños y Padres', text: 'Reglas de edad y aprobación de los padres' },
      community: { title: 'Normas de la Comunidad', text: 'Qué está permitido, denunciar y bloquear' },
      childSafety: { title: 'Normas de Seguridad Infantil', text: 'Tolerancia cero, cómo actuamos' },
      premiumTerms: { title: 'Condiciones de la Suscripción Premium', text: 'Precio, renovación, cancelación, reembolsos' },
      deleteAccount: { title: 'Eliminar su cuenta y sus datos', text: 'Cómo funciona la eliminación, qué se conserva' },
      cookies: { title: 'Política de Cookies', text: 'Solo las cookies necesarias para iniciar sesión' },
      legalNotice: { title: 'Aviso legal', text: 'Quién gestiona Music Journey, contacto' },
      schoolTerms: { title: 'Condiciones para Escuelas', text: 'Para escuelas de música que usan Music Journey' },
      dpa: { title: 'Acuerdo de Tratamiento de Datos', text: 'Cómo tratamos los datos de las escuelas' },
    },
  },

  metronome: {
    eyebrow: 'Metronome by Music Journey',
    title: 'Un metrónomo que puede tocar',
    lead: 'Un metrónomo mecánico con la precisión de uno digital. Agarre la pesa, balancee la varilla, dé cuerda a la llave. Gratis, sin conexión, sin anuncios y sin cuenta.',
    getIt: 'Disponible en Google Play',
    imageAlt: 'La app Metrónomo con su péndulo de madera',
    featuresTitle: 'Todo lo que un músico necesita para llevar el tempo',
    features: [
      {
        icon: 'touch_app',
        title: 'Se siente como uno de verdad',
        text: 'Deslice la pesa a cada marca de Maelzel, aparte la varilla para empezar y atrápela para parar.',
      },
      {
        icon: 'graphic_eq',
        title: 'Precisión a nivel de muestra',
        text: 'Cada clic se coloca en el reloj de audio, nunca tarde, incluso a 208 BPM.',
      },
      {
        icon: 'music_note',
        title: 'Cualquier compás y acento',
        text: 'De 1 a 16 pulsos, unidades de pulso de 1/2 a 1/16, y pulsos fuertes, normales, débiles o en silencio.',
      },
      {
        icon: 'stacked_line_chart',
        title: 'Subdivisiones y polirritmias',
        text: 'Corcheas, tresillos, swing, galope y más, además de una capa de polirritmia.',
      },
      { icon: 'trending_up', title: 'Entrenadores', text: 'Aumento de tempo, compases en silencio y silencios al azar para un pulso interno firme.' },
      { icon: 'bookmarks', title: 'Ajustes guardados y temporizador', text: 'Guarde sus tempos, ponga un temporizador de parada y vea su tiempo de práctica.' },
      { icon: 'translate', title: 'Seis idiomas', text: 'English, Español, Nederlands, Türkçe, Русский y فارسی, en modo claro y oscuro.' },
      { icon: 'wifi_off', title: 'Privado y sin conexión', text: 'Sin cuenta, sin anuncios, sin rastreo. Sus ajustes se quedan en su dispositivo.' },
    ],
    privacyTitle: 'Su privacidad',
    privacyText:
      'El Metrónomo funciona totalmente sin conexión. Si algo falla, la app puede enviar un informe técnico de error sin datos personales, para que podamos corregirlo.',
    legalTitle: 'Documentos del Metrónomo',
    privacyPolicy: 'Política de Privacidad del Metrónomo',
    terms: 'Condiciones de Uso del Metrónomo',
    partOf: 'Parte de Music Journey',
    partOfText: 'El Metrónomo también está integrado en la app Music Journey, junto al temporizador y el registro de práctica.',
  },
};

export default es;
