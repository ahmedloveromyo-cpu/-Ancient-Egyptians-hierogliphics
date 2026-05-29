export type Language = 'en' | 'ar' | 'es' | 'fr';

export interface TranslationDictionary {
  app_title: string;
  app_subtitle: string;
  sign_in: string;
  exit: string;
  daily_target: string;
  proverb_title: string;
  chisel_rating: string;
  excellent_status: string;
  achievements: string;
  leaderboard: string;
  reset_confirm: string;
  reset_tooltip: string;
  hearts: string;
  xp: string;
  streak: string;
  settings_title: string;
  theme_label: string;
  theme_white: string;
  theme_black: string;
  language_label: string;
  close: string;
  save_changes: string;
  ach_unlocked: string;
  ach_locked: string;
  goal_met: string;
  goal_desc: string;
  level_apprentice: string;
  level_scholar: string;
  level_scribe: string;
  level_master: string;
  module_indicator: string;
  start_lesson: string;
  completed_lesson: string;
  enter_scriptorium: string;
  enroll_scholar: string;
  slider_label: string;
}

export const TRANSLATIONS: Record<Language, TranslationDictionary> = {
  en: {
    app_title: "Scribe Academy",
    app_subtitle: "👑 Royal Hieroglyphic Court",
    sign_in: "Sign In",
    exit: "Exit Scriptorium",
    daily_target: "Daily Scribe Target",
    proverb_title: "Scribe's Proverb",
    chisel_rating: "CHISEL RATING",
    excellent_status: "EXCELLENT STATUS",
    achievements: "Unlocked Trophies",
    leaderboard: "Scholar Leaderboard",
    reset_confirm: "Are you certain you wish to reset all lessons, streak days, and XP?",
    reset_tooltip: "Reset All Academy Stats",
    hearts: "Hearts",
    xp: "XP",
    streak: "Streak",
    settings_title: "Scriptorium Settings",
    theme_label: "Scriptorium Theme",
    theme_white: "Papyrus Light",
    theme_black: "Imperial Obsidian",
    language_label: "Academy Language",
    close: "Close",
    save_changes: "Save Changes",
    ach_unlocked: "Unlocked",
    ach_locked: "Locked",
    goal_met: "Goal achieved today!",
    goal_desc: "XP needed today to fulfill scribal obligations.",
    level_apprentice: "Apprentice",
    level_scholar: "Court Scholar",
    level_scribe: "Royal Scribe",
    level_master: "Master Scribe",
    module_indicator: "Module",
    start_lesson: "Begin Scribing",
    completed_lesson: "Scribed",
    enter_scriptorium: "Enter Scriptorium",
    enroll_scholar: "Enroll as Scribe",
    slider_label: "Theme Color Tint (Hue):"
  },
  ar: {
    app_title: "أكاديمية الكاتب",
    app_subtitle: "👑 البلاط الهيروغليفي الملكي",
    sign_in: "تسجيل الدخول",
    exit: "مغادرة الصومعة",
    daily_target: "هدف الكاتب اليومي",
    proverb_title: "حكمة الكاتب",
    chisel_rating: "تقييم الإزميل",
    excellent_status: "حالة ممتازة ✨",
    achievements: "الأوسمة المفتوحة",
    leaderboard: "لوحة الشرف للعلماء",
    reset_confirm: "هل أنت متأكد تمامًا من رغبتك في إعادة تعيين جميع الدروس والنقاط؟",
    reset_tooltip: "إعادة تعيين كافة الإحصائيات",
    hearts: "قلوب",
    xp: "نقاط خبرة",
    streak: "يوم متتالي",
    settings_title: "إعدادات الصومعة",
    theme_label: "مظهر الصومعة",
    theme_white: "بردي فاتح",
    theme_black: "أوبسيديان إمبراطوري",
    language_label: "لغة الأكاديمية",
    close: "إغلاق",
    save_changes: "حفظ التغييرات",
    ach_unlocked: "تم الفتح",
    ach_locked: "مغلق",
    goal_met: "تم تحقيق الهدف اليوم!",
    goal_desc: "نقاط خبرة مطلوبة اليوم لتأدية فروض الكتابة.",
    level_apprentice: "مبتدئ",
    level_scholar: "عالم البلاط",
    level_scribe: "كاتب ملكي",
    level_master: "كبير الكتبة",
    module_indicator: "القسم",
    start_lesson: "ابدأ التدوين",
    completed_lesson: "مكتمل",
    enter_scriptorium: "دخول الصومعة",
    enroll_scholar: "التسجيل ككاتب",
    slider_label: "صبغة لون المظهر (درجة):"
  },
  es: {
    app_title: "Academia del Escriba",
    app_subtitle: "👑 Corte Real de Jeroglíficos",
    sign_in: "Iniciar Sesión",
    exit: "Salir del Scriptorium",
    daily_target: "Meta Diaria de Escriba",
    proverb_title: "Proverbio del Escriba",
    chisel_rating: "ESTADO DEL CINCEL",
    excellent_status: "ESTADO EXCELENTE",
    achievements: "Trofeos Desbloqueados",
    leaderboard: "Clasificación de Eruditos",
    reset_confirm: "¿Está seguro de que desea restablecer todas las lecciones, días de racha y XP?",
    reset_tooltip: "Restablecer Estadísticas",
    hearts: "Vidas",
    xp: "XP",
    streak: "Racha",
    settings_title: "Ajustes del Scriptorium",
    theme_label: "Tema del Scriptorium",
    theme_white: "Papiro Real",
    theme_black: "Obsidiana Imperial",
    language_label: "Idioma de la Academia",
    close: "Cerrar",
    save_changes: "Guardar",
    ach_unlocked: "Desbloqueado",
    ach_locked: "Bloqueado",
    goal_met: "¡Meta cumplida hoy!",
    goal_desc: "XP requerida hoy para cumplir tus obligaciones.",
    level_apprentice: "Aprendiz",
    level_scholar: "Erudito real",
    level_scribe: "Escriba Real",
    level_master: "Gran Escriba",
    module_indicator: "Módulo",
    start_lesson: "Comenzar Lección",
    completed_lesson: "Completado",
    enter_scriptorium: "Entrar al Scriptorium",
    enroll_scholar: "Registrarse como Escriba",
    slider_label: "Tono de Color del Tema:"
  },
  fr: {
    app_title: "Académie du Scribe",
    app_subtitle: "👑 Cour Royale d'Hiéroglyphes",
    sign_in: "Se Connecter",
    exit: "Quitter le Scriptorium",
    daily_target: "Objectif du Scribe",
    proverb_title: "Proverbe du Scribe",
    chisel_rating: "QUALITÉ DU CISEAU",
    excellent_status: "STATUT EXCELLENT",
    achievements: "Trophées Obtenus",
    leaderboard: "Classement des Érudits",
    reset_confirm: "Êtes-vous certain de vouloir réinitialiser toutes vos leçons, XP et séries?",
    reset_tooltip: "Réinitialiser les Statistiques",
    hearts: "Cœurs",
    xp: "XP",
    streak: "Série",
    settings_title: "Paramètres du Scriptorium",
    theme_label: "Thème du Scriptorium",
    theme_white: "Papyrus Clair",
    theme_black: "Obsidienne Impériale",
    language_label: "Langue de l'Académie",
    close: "Fermer",
    save_changes: "Enregistrer",
    ach_unlocked: "Débloqué",
    ach_locked: "Verrouillé",
    goal_met: "Objectif atteint !",
    goal_desc: "XP requis aujourd'hui pour honorer votre devoir de scribe.",
    level_apprentice: "Apprenti",
    level_scholar: "Érudit de la Cour",
    level_scribe: "Scribe Royal",
    level_master: "Maître Scribe",
    module_indicator: "Module",
    start_lesson: "Commencer à Écrire",
    completed_lesson: "Complété",
    enter_scriptorium: "Entrer au Scriptorium",
    enroll_scholar: "Devenir Scribe",
    slider_label: "Teinte de Couleur (Axe) :"
  }
};

// FULL STATIC LESSON LOCALIZATION MAPS
const CORE_TRANSLATED_LESSONS: Record<string, Record<Language, {
  title: string;
  subtitle: string;
  funFacts: { title: string; meaning: string; description: string; mnemonic: string }[];
  questions: { instructions: string; options?: string[]; correctAnswer: string; explanation?: string; optionsPool?: string[]; correctSequence?: string[] }[];
}>> = {
  basics_1: {
    en: {
      title: 'Basics 1',
      subtitle: 'Bird Signs',
      funFacts: [
        {
          title: 'The Wise Owl',
          description: 'In ancient Egyptian, the Owl symbol represents the sound "m". It is a pre-alphabetic consonant. Ancient scribes drew thousands of owls to write everything from "in" to "temple"!',
          meaning: 'Owl / Consonant M',
          mnemonic: '🦉 The Owl \'𓅓\' stands straight, making a vibrating "Mmmmm!" sound!'
        },
        {
          title: 'The Mighty Vulture',
          description: 'The Egyptian Vulture represents an "aleph" sound, which historians pronounce like an "ah" sound. Look closely at its hunchbacked shape!',
          meaning: 'Vulture / Consonant A',
          mnemonic: '🦅 The hunchbacked Vulture \'𓄿\' lets out a disappointed sigh of "Ahhhh!"'
        },
        {
          title: 'The Royal Falcon',
          description: 'The Falcon represents Horus, the god of sky and kingship. It stands for the soul "Ba" and royal commands.',
          meaning: 'Falcon / Ba (Soul)',
          mnemonic: '🦅 The proud Falcon \'𓅡\' protects the pharaoh\'s soul, shouting "BAAA!"'
        },
        {
          title: 'The Swift Swallow',
          description: 'The Swallow glyph represents greatness, size, or wide flight paths in Egyptian writing.',
          meaning: 'Swallow / Symbol for Great',
          mnemonic: '🐦 The split-tail Swallow \'𓅨\' is "great", making a "Whirrrr!" sound.'
        }
      ],
      questions: [
        { instructions: 'What phonetic sound does the Owl (𓅓) represent?', options: ['m', 'wr', 'ꜣ (a)', 'b'], correctAnswer: 'm', explanation: 'Excellent! Owl when scared makes "Mmmmm" (m)!' },
        { instructions: 'What is the meaning of the Swallow (𓅨) sign?', options: ['Small', 'Great / Big', 'River', 'Pharaoh'], correctAnswer: 'Great / Big', explanation: 'Correct! Great swallows "Whirrrr" through the Egyptian sky.' },
        { instructions: 'Match the hieroglyphic bird signs with their correct phonetic values:', correctAnswer: 'Matches correctly', explanation: 'Spot on! You successfully mapped the aviary of sounds using your funny memories.' },
        { instructions: 'Translate this pharaonic combination: "A Great Vulture" (Hint: Literal order is Vulture + Great)', optionsPool: ['Vulture', 'Great', 'A', 'Mighty', 'Owl', 'Water'], correctSequence: ['A', 'Great', 'Vulture'], correctAnswer: 'A Great Vulture', explanation: 'Wonderful! Adjectives usually come after the noun, so Vulture (Ah) + Great (Whir) reads "A Great Vulture".' },
        { instructions: 'Identify the Vulture symbol:', options: ['𓅓', '𓄿', '𓅨', '𓅡'], correctAnswer: '𓄿', explanation: 'Splendid! 𓄿 goes "Ahhhh!" because its posture is terrible.' }
      ]
    },
    ar: {
      title: 'الأساسيات ١',
      subtitle: 'رموز الطيور',
      funFacts: [
        {
          title: 'البومة الحكيمة',
          description: 'في الهيروغليفية القديمة، يمثل رمز البومة المقطع الصوتي وحرف الميم "m". رسم كتبة الفراعنة آلاف رموز البوم لكتابة كل الكلمات من "في" حتى "المعبد"!',
          meaning: 'بومة / حرف الميم',
          mnemonic: '🦉 البومة الساكنة 𓅓 تقف هادئة، دائمًا ما تهمس "ممممم!" بصوت مسموع!'
        },
        {
          title: 'النسر العظيم',
          description: 'النسر المصري يمثل صوت الألف الـ "Aleph" الذي يتفق المؤرخون على نطقه مثل "آه". وقفته المنحية دالة وحاسمة.',
          meaning: 'نسر / حرف الألف',
          mnemonic: '🦅 نسر المقابر 𓄿 ينظر من الأعلى ويتنهد بحسرة قائلاً "آآه!"'
        },
        {
          title: 'الصقر الملكي',
          description: 'يمثل الصقر الإله حورس، إله السماء وحق الملوك الإلهي. يُكتب للدلالة على الروح "با" والقرارات الإمبراطورية.',
          meaning: 'صقر / الروح (با)',
          mnemonic: '🦅 الصقر المحلق 𓅡 يحرس الروح الحية للفرعون ويهتف بصوت قوي "بـااا!"'
        },
        {
          title: 'السنونو السريع',
          description: 'طائر السندباد أو السنونو رمز للمساحة الكبيرة والسيادة والعظمة في مصر القديمة.',
          meaning: 'السنونو / رمز العظمة والكبر',
          mnemonic: '🐦 السنونو الصغير 𓅨 يطير سريعًا لدرجة أن أجنحته تحدث صوت دوران "ويرر" (wr)!'
        }
      ],
      questions: [
        { instructions: 'ما هو الصوت الصوتي الذي يمثله رمز البومة (𓅓)؟', options: ['m', 'wr', 'ꜣ (a)', 'b'], correctAnswer: 'm', explanation: 'رائع! صوت البومة يرمز دائمًا للحرف الفونيمي الميم!' },
        { instructions: 'ما هو معنى رمز طائر السنونو (𓅨)؟', options: ['صغير', 'عظيم / كبير', 'نهر', 'فرعون'], correctAnswer: 'عظيم / كبير', explanation: 'مذهل! السنونو يرمز دائمًا إلى الكبر والعظمة.' },
        { instructions: 'طابق رموز الطيور الهيروغليفية مع قيمها الصوتية الصحيحة:', correctAnswer: 'Matches correctly', explanation: 'أحسنت التطابق! لقد حددت عائلة الطيور والأصوات في البلاط بحكمة!' },
        { instructions: 'ترجم هذا التركيب الفرعوني: "نسر عظيم" (تلميح: الترتيب الهيروغليفي يبدأ بالاسم ثم الصفة: نسر + عظيم)', optionsPool: ['نسر', 'عظيم', 'الـ', 'قوي', 'بومة', 'ماء'], correctSequence: ['عظيم', 'نسر'], correctAnswer: 'عظيم نسر', explanation: 'عبقري! يسبق الموصوف الصفة، نسر (𓄿) + عظيم (𓅨) يقرأ نسر عظيم.' },
        { instructions: 'حدد رمز النسر المصري:', options: ['𓅓', '𓄿', '𓅨', '𓅡'], correctAnswer: '𓄿', explanation: 'رائع! رمز النسر هو 𓄿 المنحني الظهر.' }
      ]
    },
    es: {
      title: 'Básico 1',
      subtitle: 'Signos de Aves',
      funFacts: [
        {
          title: 'El Búho Sabio',
          description: 'En el antiguo egipcio, el símbolo del Búho representa el sonido "m". Es una consonante pre-alfabética. ¡Los antiguos escribas dibujaron miles de búhos para escribir todo!',
          meaning: 'Búho / Consonante M',
          mnemonic: '🦉 El Búho \'𓅓\' se para erguido emitiendo un sonido "Mmmmm!"'
        },
        {
          title: 'El Buitre Poderoso',
          description: 'El buitre representa un sonido "aleph" que los historiadores pronuncian como una "ah". ¡Mira su espalda encorvada!',
          meaning: 'Buitre / Consonante A',
          mnemonic: '🦅 El buitre encorvado \'𓄿\' exhala un suspiro de decepción "¡Ahhhh!"'
        },
        {
          title: 'El Halcón Real',
          description: 'El Halcón representa a Horus, Dios del cielo y de la corona real. Representa el alma "Ba".',
          meaning: 'Halcón / Ba (Alma)',
          mnemonic: '🦅 El altivo Halcón \'𓅡\' sostiene el alma del faraón con un grito de "¡BAAA!"'
        },
        {
          title: 'La Golondrina Veloz',
          description: 'El glifo de la golondrina representa la grandeza, magnificencia o el tamaño majestuoso.',
          meaning: 'Golondrina / Símbolo de Grande',
          mnemonic: '🐦 La golondrina \'𓅨\' es tan de tamaño grande que sus alas hacen un ¡Whirrrr!'
        }
      ],
      questions: [
        { instructions: '¿Qué sonido fonético representa el Búho (𓅓)?', options: ['m', 'wr', 'ꜣ (a)', 'b'], correctAnswer: 'm', explanation: '¡Excelente! ¡El búho asustado hace "Mmmmm" (m)!' },
        { instructions: '¿Cuál es el significado del signo de la Golondrina (𓅨)?', options: ['Pequeño', 'Great / Big', 'Río', 'Faraón'], correctAnswer: 'Great / Big', explanation: '¡Correcto! Grandes golondrinas "Whirrrr" por el cielo egipcio.' },
        { instructions: 'Une las aves jeroglíficas con sus valores fonéticos correspondientes:', correctAnswer: 'Matches correctly', explanation: '¡Impecable! Emparejaste correctamente el aviario sagrado del Nilo.' },
        { instructions: 'Traduce esta combinación faraónica: "Un Gran Buitre" (Indicación: Orden es Buitre + Grande)', optionsPool: ['Buitre', 'Grande', 'Un', 'Poderoso', 'Búho', 'Agua'], correctSequence: ['Un', 'Grande', 'Buitre'], correctAnswer: 'Un Grande Buitre', explanation: '¡Fantástico! Los adjetivos se colocan después del nombre.' },
        { instructions: 'Identifica el símbolo del Buitre:', options: ['𓅓', '𓄿', '𓅨', '𓅡'], correctAnswer: '𓄿', explanation: '¡Estupendo! 𓄿 hace "Ahhhh" debido a su postura.' }
      ]
    },
    fr: {
      title: 'Les Bases 1',
      subtitle: "Signes d'Oiseaux",
      funFacts: [
        {
          title: 'Le Hibou Sage',
          description: "En égyptien ancien, le symbole du Hibou représente le son 'm'. C'est une consonne pré-alphabétique. Les scribes dessinaient des milliers de hiboux !",
          meaning: 'Hibou / Consonne M',
          mnemonic: "🦉 Le Hibou '𓅓' se tient droit, murmurant un vibrant 'Mmmmm!'"
        },
        {
          title: 'Le Puissant Vautour',
          description: "Le vautour égyptien représente le son 'aleph', prononcé comme 'ah'. Regardez sa forme bossue !",
          meaning: 'Vautour / Consonne A',
          mnemonic: "🦅 Le vautour bossu '𓄿' pousse un soupir d'impuissance 'Ahhhh!'"
        },
        {
          title: 'Le Faucon Royal',
          description: "Le faucon représente Horus, dieu du ciel. Il symbolise l'âme 'Ba' et les édits royaux.",
          meaning: 'Faucon / Ba (Âme)',
          mnemonic: "🦅 Le fier faucon '𓅡' veille sur l'âme royale avec un cri strident 'BAAA!'"
        },
        {
          title: "L'Hirondelle Rapide",
          description: "L'hirondelle symbolise la grandeur, l'immensité ou un grand vol.",
          meaning: 'Hirondelle / Symbole de Grand',
          mnemonic: "🐦 L'hirondelle '𓅨' est si grande que ses ailes font 'Whirrrr!'"
        }
      ],
      questions: [
        { instructions: 'Quel son phonétique représente le Hibou (𓅓) ?', options: ['m', 'wr', 'ꜣ (a)', 'b'], correctAnswer: 'm', explanation: 'Parfait ! Hibou fait "Mmmmm" (m) !' },
        { instructions: 'Quelle est la signification du signe de l\'Hirondelle (𓅨) ?', options: ['Petit', 'Great / Big', 'Fleuve', 'Pharaon'], correctAnswer: 'Great / Big', explanation: "Correct ! Grand comme le vol de l'hirondelle dans le ciel." },
        { instructions: 'Associez les oiseaux hiéroglyphiques avec leurs valeurs phonétiques :', correctAnswer: 'Matches correctly', explanation: 'Excellent ! Vous avez classé notre volière royale à merveille.' },
        { instructions: 'Traduisez cette combinaison : "Un Grand Vautour" (Aide : L\'ordre est Vautour + Grand)', optionsPool: ['Vautour', 'Grand', 'Un', 'Puissant', 'Hibou', 'Eau'], correctSequence: ['Un', 'Grand', 'Vautour'], correctAnswer: 'Un Grand Vautour', explanation: 'Génial ! L\'adjectif qualificatif se place après le nom.' },
        { instructions: 'Identifiez le symbole du Vautour :', options: ['𓅓', '𓄿', '𓅨', '𓅡'], correctAnswer: '𓄿', explanation: 'Magnifique ! 𓄿 fait "Ahhhh!" à cause de sa mauvaise posture.' }
      ]
    }
  },
  phonograms: {
    en: {
      title: 'Phonograms',
      subtitle: 'Sounds & Accents',
      funFacts: [
        { title: 'The Dangerous Viper', description: 'The horned viper represents the phonetic sound "f". Scribes used it for the word "his" or "him". It is one of the most recognizable animal symbols in Egyptian tombs.', meaning: 'Horned Viper / Sound "f"', mnemonic: '🐍 The Horned Viper \'𓆑\' has two small horns and goes "Fffff!" like a flat tire.' },
        { title: 'The Lifegiving Water', description: 'A series of zig-zag ripples represents water. Phonetically, it represents the sound "n". It is also used to express "to" or "of".', meaning: 'Water ripples / Sound "n"', mnemonic: '🌊 The Water ripples \'𓈗\' ripple like an audio soundwave humming "Nnnnn!"' },
        { title: 'Sovereign Cobra', description: 'The rearing cobra represents the sound "dj" (like j in "judge"). It was the sign of protection.', meaning: 'Rearing Cobra / Sound "dj"', mnemonic: '🐍 The rearing Cobra \'𓆗\' drops hot pharaonic tracks like a "DJ!"' }
      ],
      questions: [
        { instructions: 'Which symbol represents the sound "f" (Horned Viper)?', options: ['𓈗', '𓆑', '𓆗', '𓅓'], correctAnswer: '𓆑', explanation: 'Exactly! The Viper goes "Fffff"!' },
        { instructions: 'Scribes drew a zig-zag line of water (𓈗) to write which sound?', options: ['m', 'r', 'n', 'f'], correctAnswer: 'n', explanation: 'Excellent! Water represents "n"!' },
        { instructions: 'Translate the sequence: 𓆑𓈗 (Viper + Water).', optionsPool: ['His', 'Water', 'Of', 'Falcon', 'Great', 'River'], correctSequence: ['His', 'Water'], correctAnswer: 'His Water', explanation: 'Superb! The viper "f" (his) attaches to the noun water "n".' },
        { instructions: 'Match the sound-producing symbols with their transcripts:', correctAnswer: 'Matches correctly', explanation: 'Formidable! You matched Viper, Water, and Cobra.' }
      ]
    },
    ar: {
      title: 'الفونوغرامات',
      subtitle: 'الأصوات والنبرات',
      funFacts: [
        { title: 'الأفعى القرناء الخطرة', description: 'رمز الأفعى ذات القرنين يمثل صوت الفاء "f". سخرها الكتبة لكتابة أحرف الضمير "له" أو "هو".', meaning: 'أفعى مقرنة / صوت الفاء', mnemonic: '🐍 الأفعى المقرنة 𓆑 تسير تحت الرمال وتقول "ففففف!" كإطار يفرغ الهواء.' },
        { title: 'تموجات الماء شريان الحياة', description: 'تموجات متزامنة متعرجة للماء تعني المقطع الصوتي للنون "n" ومهم لإضافة المعاني والإضافة.', meaning: 'تموجات الماء / صوت النون', mnemonic: '🌊 تموجات نهر النيل الكريمة 𓈗 تجري وتطن رنين "نننننن!" دائم التدفق.' },
        { title: 'الكوبرا الملكية الناشرة', description: 'الكوبرا الثائرة تمثل صوت "dj" الحاد كالجيم المدمجة. كانت حارسة الذهب والمعابد.', meaning: 'كوبرا فخمة / صوت (dj)', mnemonic: '🐍 الكوبرا الصاعدة 𓆗 تصنع إيقاع "DJ" الأبرز لحماية العرش!' }
      ],
      questions: [
        { instructions: 'أي رمز يمثل صوت الفاء "f" (الأفعى المقرنة)؟', options: ['𓈗', '𓆑', '𓆗', '𓅓'], correctAnswer: '𓆑', explanation: 'أحسنت! الأفعى تقول "ففففف"!' },
        { instructions: 'رسم الكتبة خطوط ماء متعرجة (𓈗) لكتابة أي صوت؟', options: ['m', 'r', 'n', 'f'], correctAnswer: 'n', explanation: 'صحيح بلا شك! الماء يمثل النون.' },
        { instructions: 'ترجم هذا التتابع: 𓆑𓈗 (الضمير + ماء).', optionsPool: ['ماء', 'له', 'من', 'صقر', 'عظيم', 'نهر'], correctSequence: ['ماء', 'له'], correctAnswer: 'ماء له', explanation: 'ممتاز! الأفعى "f" (له) تنضم لاسم الماء لتصبح ماء الفرعون.' },
        { instructions: 'طابق الرموز الصوتية مع قراءتها الدقيقة:', correctAnswer: 'Matches correctly', explanation: 'عبقري! طبقت الأفعى ف، والماء ن، والكوبرا دي-جي.' }
      ]
    },
    es: {
      title: 'Fonogramas',
      subtitle: 'Sonidos & Acentos',
      funFacts: [
        { title: 'La Víbora Peligrosa', description: 'La víbora representa el sonido fonético "f". Los escribas lo usaban para referirse a "su" de él.', meaning: 'Víbora Cornuda / Sonido "f"', mnemonic: '🐍 La Víbora Cornuda \'𓆑\' va siseando ¡Fffff! por el desierto.' },
        { title: 'El Agua dador de Vida', description: 'Una serie de ondas en zig-zag representa el agua. Fonéticamente es el sonido de "n".', meaning: 'Ondas de agua / Sonido "n"', mnemonic: '🌊 Las ondas del Agua \'𓈗\' fluyen emitiendo un sonido "¡Nnnnn!"' },
        { title: 'La Cobra Soberana', description: 'La cobra erguida representa el sonido "dj" (vibrante letra J). Símbolo de eterna protección.', meaning: 'Cobra Erguida / Sonido "dj"', mnemonic: '🐍 La Cobra erguida \'𓆗\' es como la "DJ!" oficial del palacio.' }
      ],
      questions: [
        { instructions: '¿Qué símbolo representa el sonido "f" (Víbora Cornuda)?', options: ['𓈗', '𓆑', '𓆗', '𓅓'], correctAnswer: '𓆑', explanation: '¡Exacto! ¡La víbora silba ¡Fffff!!' },
        { instructions: '¿Los escribas dibujaban ondas de agua (𓈗) para qué sonido?', options: ['m', 'r', 'n', 'f'], correctAnswer: 'n', explanation: '¡Excelente! ¡El agua es el sonido N!' },
        { instructions: 'Traduce la secuencia: 𓆑𓈗 (Víbora + Agua).', optionsPool: ['Su', 'Agua', 'De', 'Halcón', 'Grande', 'Río'], correctSequence: ['Su', 'Agua'], correctAnswer: 'Su Agua', explanation: '¡Magnífico! "Su" (f) acompaña al agua (n).' },
        { instructions: 'Une los símbolos de sonido con sus respectivas transcripciones:', correctAnswer: 'Matches correctly', explanation: '¡Formidable! Enlazaste la Víbora (f), el Agua (n) y el Cobra.' }
      ]
    },
    fr: {
      title: 'Phonogrammes',
      subtitle: 'Sons & Accents',
      funFacts: [
        { title: 'La Vipère Cornue', description: 'La vipère cornue représente le son "f". Les scribes l\'utilisaient pour exprimer "son" au masculin.', meaning: 'Vipère Cornue / Son "f"', mnemonic: "🐍 La Vipère '𓆑' fait un bruit de sifflement 'Fffff!' sous le sable." },
        { title: "L'Eau Source de Vie", description: 'Les ondulations en zig-zag représentent l\'eau, phonétiquement le son "n".', meaning: 'Ondes d\'eau / Son "n"', mnemonic: "🌊 Les vagues de l'Eau '𓈗' vibrent comme un son 'Nnnnn!'" },
        { title: 'Le Cobra Souverain', description: 'Le cobra dressé représente le son "dj" (semblable au J). C\'est une marque de protection divine.', meaning: 'Cobra Dressé / Son "dj"', mnemonic: "🐍 Le Cobra dressé '𓆗' est la grande 'DJ!' royale égyptienne." }
      ],
      questions: [
        { instructions: 'Quel symbole représente le son "f" (Vipère cornue) ?', options: ['𓈗', '𓆑', '𓆗', '𓅓'], correctAnswer: '𓆑', explanation: 'Exactement ! La vipère fait "Fffff" !' },
        { instructions: 'Les scribes dessinaient de l\'eau (𓈗) pour exprimer quel son ?', options: ['m', 'r', 'n', 'f'], correctAnswer: 'n', explanation: 'Excellent ! L\'eau représente le son N.' },
        { instructions: 'Traduisez la séquence : 𓆑𓈗 (Vipère + Eau).', optionsPool: ['Son', 'Eau', 'De', 'Faucon', 'Grand', 'Fleuve'], correctSequence: ['Son', 'Eau'], correctAnswer: 'Son Eau', explanation: "Superbe ! La vipère 'f' (son) s'associe au nom eau 'n'." },
        { instructions: 'Associez les symboles avec leurs phonétiques :', correctAnswer: 'Matches correctly', explanation: 'Formidable ! Vous avez associé la Vipère, l\'Eau et le Cobra.' }
      ]
    }
  },
  numbers: {
    en: {
      title: 'Numbers & Math',
      subtitle: 'Count Like Scribes',
      funFacts: [
        { title: 'Single Stroke', description: 'To write the number 1, Egyptians simply carved a vertical stroke!', meaning: 'Stroke / Number 1', mnemonic: '📏 A single Stroke \'𓏺\' represents number 1.' },
        { title: 'Arch of Ten', description: 'For the number 10, they used an arch resembling a horse hobble.', meaning: 'Arch / Number 10', mnemonic: '🐂 The Arch \'𓎆\' represents 10 cows.' },
        { title: 'Coil of Rope', description: 'A coil of measuring rope served as the symbol for 100!', meaning: 'Coiled Rope / Number 100', mnemonic: '⚓ This loop coil of Rope \'𓍢\' is 100 cubits.' },
        { title: 'The Thousand Lotus', description: 'For 1,000, they used a beautiful lotus flower!', meaning: 'Lotus / Number 1,000', mnemonic: '🌸 Blooming Lotus \'𓆼\' is 1,000 flowers!' }
      ],
      questions: [
        { instructions: 'What numeric value does the Arch of Ten (𓎆) represent?', options: ['1', '10', '100', '1000'], correctAnswer: '10', explanation: 'Perfect! The Cow arch represents 10.' },
        { instructions: 'Scribes drew a beautiful Lotus flower (𓆼) to write which large number?', options: ['10', '100', '1,000', '10,000'], correctAnswer: '1,000', explanation: 'That is correct! The lotus perfume is 1,000!' },
        { instructions: 'Translate this pharaonic addition: 𓎆𓎆𓏺𓏺𓏺 (Two arches and three strokes)', optionsPool: ['Twenty', 'Three', 'Thirteen', 'Twelve', 'Thirty', 'Two'], correctSequence: ['Twenty', 'Three'], correctAnswer: 'Twenty Three', explanation: 'Correct! Two cow arches (20) + three sticks (3) = 23!' },
        { instructions: 'Match the numerical symbols to their appropriate Arabic numerals:', correctAnswer: 'Matches correctly', explanation: 'Stunning math calculations!' }
      ]
    },
    ar: {
      title: 'الأرقام والرياضيات',
      subtitle: 'عد كأهل القصر',
      funFacts: [
        { title: 'الخط الفردي البسيط', description: 'لكتابة الرقم الأساسي ١، نقش الكاتب خطاً رئيسياً بسيطاً يشبه خطوط التدوين الحالية.', meaning: 'خط رئيسي / رقم ١', mnemonic: '📏 الخط المستقيم 𓏺 هو التعداد الأول والرقم ١.' },
        { title: 'قوس العشيرة', description: 'لكتابة ۱۰، نقش الكاتب قوس ترويض الخيل في خطوط المزارع والضرائب.', meaning: 'قوس المواشي / رقم ١٠', mnemonic: '🐂 القوس الفريد 𓎆 يحافظ على ١٠ رؤوس من الأنعام.' },
        { title: 'حبل القياس المطوي', description: 'حلقة لولبية من أحبال المسح الزراعي تدل بالتأكيد على الرقم ۱۰۰.', meaning: 'حبل ملفوف / رقم ١٠٠', mnemonic: '⚓ التفاف الحوض الحبالي 𓍢 يطول لـ ١٠٠ ذراع قياس.' },
        { title: 'لوتس الألف زهر', description: 'لكتابة عدد ۱۰۰۰ الضخم، رسم الكاتب رمزاً لزهرة لوتس تفوح عطراً.', meaning: 'لوتس الفرات / رقم ١,٠٠٠', mnemonic: '🌸 باقة اللوتس 𓆼 العطرة تمثل الرقم ١,٠٠٠!' }
      ],
      questions: [
        { instructions: 'ما القيمة العددية التي يمثلها قوس العشرة (𓎆)؟', options: ['1', '10', '100', '1000'], correctAnswer: '10', explanation: 'عبقري! قوس طوق الأنعام يمثل الرقم ١٠.' },
        { instructions: 'أيها الكتبة، زهرة اللوتس الفواحة (𓆼) ترمز لأي عدد هائل؟', options: ['10', '100', '1,000', '10,000'], correctAnswer: '1,000', explanation: 'صحيح بكفاءة! زهرة الرائحة العظيمة تمثل ١,٠٠٠.' },
        { instructions: 'احسب المجموع الفرعوني التالي: 𓎆𓎆𓏺𓏺𓏺 (قوسين وثلاثة خطوط فردية)', optionsPool: ['عشرون', 'ثلاثة', 'ثلاثة عشر', 'اثنا عشر', 'ثلاثون', 'اثنين'], correctSequence: ['عشرون', 'ثلاثة'], correctAnswer: 'عشرون ثلاثة', explanation: 'قوسين (٢٠) + ثلاثة خطوط (٣) تمنح المجموع المعتمد وهو ٢٣!' },
        { instructions: 'طابق الرموز الحسابية بقيمها الأرقامية المعروفة لدى القدماء:', correctAnswer: 'Matches correctly', explanation: 'إتقان رياضي من الطراز الإمبراطوري!' }
      ]
    },
    es: {
      title: 'Números & Matemáticas',
      subtitle: 'Cuenta como los Escribas',
      funFacts: [
        { title: 'Trazo Único', description: 'Para escribir el número 1, ¡los egipcios hacían un trazo vertical!', meaning: 'Trazo / Número 1', mnemonic: '📏 Un simple Trazo \'𓏺\' representa el número 1.' },
        { title: 'Arco de Diez', description: 'Para el número 10, utilizaban un arco u horquilla de herradura.', meaning: 'Arco / Número 10', mnemonic: '🐂 El arco de arrastre \'𓎆\' para 10 vacas.' },
        { title: 'Cuerda Enrollada', description: 'Una bobina de cuerda de agrimensor servía como símbolo del ¡100!', meaning: 'Cuerda enrollada / Número 100', mnemonic: '⚓ Este ovillo de cuerda \'𓍢\' mide 100 codos.' },
        { title: 'El Loto de los Mil', description: 'Para el número 1.000 de algo, dibujaban la hermosa flor del loto de agua.', meaning: 'Flor de Loto / Número 1.000', mnemonic: '🌸 La flor de Loto \'𓆼\' florece para los 1.000 deseos.' }
      ],
      questions: [
        { instructions: '¿Qué valor numérico representa el Arco de Diez (𓎆)?', options: ['1', '10', '100', '1000'], correctAnswer: '10', explanation: '¡Perfecto! El arco ganadero representa el 10.' },
        { instructions: '¿Los escribas dibujaban un loto (𓆼) para qué gran número?', options: ['10', '100', '1,000', '10,000'], correctAnswer: '1,000', explanation: '¡Completamente correcto! ¡El loto perfume es 1.000!' },
        { instructions: 'Traduce la adición egipcia: 𓎆𓎆𓏺𓏺𓏺 (Dos arcos y tres trazos)', optionsPool: ['Veinte', 'Tres', 'Trece', 'Doce', 'Treinta', 'Dos'], correctSequence: ['Veinte', 'Tres'], correctAnswer: 'Veinte Tres', explanation: '¡Excelente! Dos arcos (20) y tres trazos (3) es igual a 23.' },
        { instructions: 'Empareja los símbolos numéricos con sus equivalentes árabes reales:', correctAnswer: 'Matches correctly', explanation: '¡Demostraste un dominio matemático impecable!' }
      ]
    },
    fr: {
      title: 'Chiffres & Calculs',
      subtitle: 'Compter comme un Scribe',
      funFacts: [
        { title: 'Travers Unique', description: 'Pour écrire le chiffre 1, ils dessinaient un simple bâton vertical !', meaning: 'Trait / Chiffre 1', mnemonic: "📏 Un simple Trait '𓏺' représente l'unité 1." },
        { title: 'Arche de Dix', description: 'Pour le nombre 10, ils utilisaient une arche rappelant une attache de cheval.', meaning: 'Arche / Nombre 10', mnemonic: "🐂 L'Arche '𓎆' retient 10 têtes de bétail." },
        { title: 'Bobine de Corde', description: "Un cordage bien enroulé mesurait la terre et signifiait la centaine !", meaning: 'Corde enroulée / Nombre 100', mnemonic: "⚓ La bobine '𓍢' représente 100 coudées de terrain." },
        { title: 'Le Lotus des Mille', description: 'Pour le nombre 1 000, ils utilisaient la grandiose fleur de lotus.', meaning: 'Lotus / Nombre 1 000', mnemonic: "🌸 Le fleuron de Lotus '𓆼' éclot pour 1 000 dons." }
      ],
      questions: [
        { instructions: 'Quelle valeur numérique représente l\'Arche de Dix (𓎆) ?', options: ['1', '10', '100', '1000'], correctAnswer: '10', explanation: "Excellent ! L'arche de prairie équivaut à 10." },
        { instructions: 'Les scribes dessinaient le Lotus (𓆼) pour représenter quel grand nombre ?', options: ['10', '100', '1,000', '10,000'], correctAnswer: '1,000', explanation: "C'est exact ! Notre fleur de lotus parfumée vaut 1 000 !" },
        { instructions: 'Traduisez cette addition royale : 𓎆𓎆𓏺𓏺𓏺 (Deux arches et trois traits)', optionsPool: ['Vingt', 'Trois', 'Treize', 'Douze', 'Trente', 'Deux'], correctSequence: ['Vingt', 'Trois'], correctAnswer: 'Vingt Trois', explanation: 'Correct ! Deux arches (20) et trois bâtons (3) font 23 !' },
        { instructions: 'Associez les symboles hiéroglyphiques à leurs valeurs numériques :', correctAnswer: 'Matches correctly', explanation: 'Calculs divins impeccables !' }
      ]
    }
  },
  royalty: {
    en: {
      title: 'Royal Cartouches',
      subtitle: 'Names of the Greats',
      funFacts: [
        { title: 'The Cartouche Magic', description: 'A cartouche is an oval loop of rope enclosing a royal name. Scribes used this boundary to protect the soul of the Pharaoh inside.', meaning: 'Cartouche Loop / Protection', mnemonic: '𓍹𓍺 This long protective rope tie protects the king\'s name.' },
        { title: 'Tutankhamun', description: 'Tut-ankh-amun translates literally to: "Living Image of Amun".', meaning: 'Living Image', mnemonic: '👑 Life cross and bread loaf combination is Tut-Ankh.' },
        { title: 'Title of the King', description: 'The title reed-and-bee sign stands for Upper and Lower Egypt sovereign.', meaning: 'King of Upper & Lower Egypt', mnemonic: '𓆥 A reed and honeybee means Pharaoh.' }
      ],
      questions: [
        { instructions: 'What was the primary spiritual purpose of the Cartouche (𓍹𓍺)?', options: ['To calculate tax', 'To protect the Pharaoh\'s name and soul', 'To indicate standard farm animals', 'To count days in the calendar'], correctAnswer: 'To protect the Pharaoh\'s name and soul', explanation: 'Yes! The cozy magic loop that says "NOPE" to evil spirits.' },
        { instructions: 'What does the glyph 𓋹 (Ankh) mean, as in Tut-ankh-amun?', options: ['Death', 'Gold', 'Life', 'Sun'], correctAnswer: 'Life', explanation: 'Amazing! Life / Living Ankh!' },
        { instructions: 'Translate the name: 𓏏𓅱𓏏𓋹 (Tut + Ankh).', optionsPool: ['Living', 'Dead', 'Image', 'Pharaoh', 'King', 'Viper'], correctSequence: ['Living', 'Image'], correctAnswer: 'Living Image', explanation: 'Spot on! The King is the living (ankh) image.' },
        { instructions: 'Match the sovereign items with their meanings:', correctAnswer: 'Matches correctly', explanation: 'Impressive royal secrets decoded.' }
      ]
    },
    ar: {
      title: 'الخراطيش الملكية',
      subtitle: 'أسماء عظماء القصور',
      funFacts: [
        { title: 'سحر الخرطوشة الحامي', description: 'الخرطوشة عبارة عن حبل بيضاوي مغلق يلتف حول اسم الملك لحماية روحه وهويته من الشياطين.', meaning: 'طوق الخرطوشة / سياج الحماية', mnemonic: '𓍹𓍺 حبل الأبدية يلف الأبرار ويحمي الملك المعظم.' },
        { title: 'توت عنخ آمون', description: 'يعني تدوينه الفعلي حرفياً: "الصورة الحية للإله آمون" ملك مصر الأسطوري.', meaning: 'الصورة الحية للخلود', mnemonic: '👑 اندماج مفتاح الحياة وخريطة الوفاء تدل على توت-عنخ.' },
        { title: 'لقب الفرعون المهيب', description: 'نبات البوص والقرن وزور العسل تدل مجتمعة على "ملك مصر العليا والسفلى".', meaning: 'ملك مصر العليا والسفلة', mnemonic: '𓆥 النبتة الصغيرة ونحلة الأراضي تعني الملك الشرعي.' }
      ],
      questions: [
        { instructions: 'ما الهدف الروحي الأساسي لصناعة الخرطوشة الإمبراطورية (𓍹𓍺)؟', options: ['لحساب ضرائب الغلة', 'لحفظ اسم وروح الفرعون المعظم', 'لتحديد قطعان الماشية', 'لحساب الأيام والتقويم السنوي'], correctAnswer: 'لحفظ اسم وروح الفرعون المعظم', explanation: 'أحسنت! طوق الحبل حارس الروح يغلق النفاذ ضد الأشباح.' },
        { instructions: 'ما معنى الرمز الإلهي 𓋹 (عنخ)، كما في توت عنخ آمون؟', options: ['الموت', 'الذهب', 'الحياة', 'الشمس'], correctAnswer: 'الحياة', explanation: 'رائع للغية! عنخ الحياة مفتاح الخلود.' },
        { instructions: 'ترجم هذا المقطع الرمزي: 𓏏𓅱𓏏𓋹 (توت + عنخ).', optionsPool: ['حية', 'ميت', 'صورة', 'فرعون', 'أرض', 'أفعى'], correctSequence: ['حية', 'صورة'], correctAnswer: 'صورة حية', explanation: 'إصابة دقيقة! الفرعون هو الصورة (توت) الحية (عنخ) للرب.' },
        { instructions: 'طابق رموز السيادة مع معانيها الموثقة بكتابات المعبد:', correctAnswer: 'Matches correctly', explanation: 'مبهر! لقد فككت كتابات أسرار القصر.' }
      ]
    },
    es: {
      title: 'Cartuchos Reales',
      subtitle: 'Nombres de los Grandes',
      funFacts: [
        { title: 'La Magia del Cartucho', description: 'Un cartucho es un lazo ovalado de cuerda que encierra un nombre real para proteger su alma eternamente.', meaning: 'Lazo del Cartucho / Protección', mnemonic: '𓍹𓍺 El lazo protector de cuerda sagrada guarda el nombre real.' },
        { title: 'Tutankamón', description: 'Traducido literalmente como: "Imagen Viva de Amón".', meaning: 'Imagen Viva', mnemonic: '👑 Combinación de cruz de vida y pan sagrado.' },
        { title: 'Título del Rey', description: 'El signo de la caña y la abeja representa al gobernante del Alto y Bajo Egipto.', meaning: 'Rey del Alto & Bajo Egipto', mnemonic: '𓆥 Una caña y la abeja significa Faraón.' }
      ],
      questions: [
        { instructions: '¿Cuál era el propósito espiritual principal del Cartucho (𓍹𓍺)?', options: ['Calcular impuestos', 'Proteger el nombre y alma del Faraón', 'Marcar animales de granja', 'Contar días en el calendario'], correctAnswer: 'Proteger el nombre y alma del Faraón', explanation: '¡Sí! El lazo de protección mágica contra espíritus malignos.' },
        { instructions: '¿Qué significa el jeroglífico 𓋹 (Ankh) en los nombres reales?', options: ['Muerte', 'Oro', 'Vida', 'Sol'], correctAnswer: 'Vida', explanation: '¡Espectacular! Ankh representa la Vida eterna.' },
        { instructions: 'Traduce este nombre real: 𓏏𓅱𓏏𓋹 (Tut + Ankh).', optionsPool: ['Viva', 'Muerta', 'Imagen', 'Faraón', 'Rey', 'Víbora'], correctSequence: ['Viva', 'Imagen'], correctAnswer: 'Viva Imagen', explanation: '¡Muy bien! El Rey es la imagen viva (ankh).' },
        { instructions: 'Une los elementos soberanos con sus verdaderos significados de palacio:', correctAnswer: 'Matches correctly', explanation: '¡Impresionante! Secretos de estado revelados.' }
      ]
    },
    fr: {
      title: 'Cartouches Royaux',
      subtitle: 'Noms des Grands',
      funFacts: [
        { title: 'La Magie du Cartouche', description: 'Un cartouche est une cordelette ovale entourant un nom royal pour en abriter l\'âme.', meaning: 'Cartouche / Protection Reine', mnemonic: "𓍹𓍺 Cette boucle fermée écarte le mal du nom de Sa Majesté." },
        { title: 'Toutânkhamon', description: 'Se traduit littéralement par : "Image Vivante d\'Amon".', meaning: 'Image Vivante', mnemonic: "👑 L'assemblage de l'Ankh de vie et du pain donne le nom." },
        { title: 'Titre de Souverain', description: "Le jonc et l'abeille désignent le souverain de la Haute et Basse Égypte.", meaning: 'Roi de Haute & Basse Égypte', mnemonic: "𓆥 L'union du roseau et de l'abeille désigne le Pharaon." }
      ],
      questions: [
        { instructions: 'Quel était le but spirituel majeur du Cartouche (𓍹𓍺) ?', options: ['Calculer l\'impôt', 'Protéger le nom et l\'âme du Pharaon', 'Indiquer le cheptel', 'Compter les lunaisons'], correctAnswer: 'Protéger le nom et l\'âme du Pharaon', explanation: 'Oui ! La cordelette qui barre le passage aux forces obscures.' },
        { instructions: 'Que signifie l\'hiéroglyphe 𓋹 (Ankh) de Toutânkhamon ?', options: ['Mort', 'Or', 'Vie', 'Soleil'], correctAnswer: 'Vie', explanation: "Super ! L'Ankh représente le Souffle de Vie." },
        { instructions: 'Traduisez le nom royal : 𓏏𓅱𓏏𓋹 (Tut + Ankh).', optionsPool: ['Vivante', 'Morte', 'Image', 'Pharaon', 'Roi', 'Vipère'], correctSequence: ['Vivante', 'Image'], correctAnswer: 'Vivante Image', explanation: "Dans le mille ! Le Roi est l'image vivante." },
        { instructions: 'Associez les figures souveraines à leurs significations :', correctAnswer: 'Matches correctly', explanation: 'Secrets d\'État déchiffrés avec brio !' }
      ]
    }
  },
  fauna: {
    en: {
      title: 'Nile Fauna',
      subtitle: 'Nile beasts and critters',
      funFacts: [
        { title: 'The Divine Sitting Cat', description: 'Egyptians revered cats for protecting grains. Cat writes "miu" (meow).', meaning: 'Cat', mnemonic: '𓃠 Sitting Cat goes Miu!' },
        { title: 'The Scaly Crocodile', description: ' Crocodile represents Sobek, god of strength.', meaning: 'Crocodile', mnemonic: '🐊 Scaly crocodile "emy-re" snaps.' },
        { title: 'The Great Elephant', description: 'Elephant is "abu", source of precious ivory.', meaning: 'Elephant', mnemonic: '🐘 Elephant trunk sneezes "Abu!"' }
      ],
      questions: [
        { instructions: 'Which phonetic sound does the divine sitting Cat (𓃠) make?', options: ['miu', 'abu', 'emy-re', 'f'], correctAnswer: 'miu', explanation: 'Spot on! The cat "𓃠" goes "miu", of course!' },
        { instructions: 'What does the massive elephant symbol 𓃰 represent phonetically?', options: ['ba', 'wr', 'abu', 'n'], correctAnswer: 'abu', explanation: 'Exactly! Scribes sneezed "Abu!" when they saw it.' },
        { instructions: 'Translate the compound sign: 𓃠𓃰 (Cat + Elephant).', optionsPool: ['Cat', 'Elephant', 'Crocodile', 'Dog', 'His', 'Water'], correctSequence: ['Cat', 'Elephant'], correctAnswer: 'Cat Elephant', explanation: 'Marvelous动物 listing!' },
        { instructions: 'Match these Nile critters with their phonetics:', correctAnswer: 'Matches correctly', explanation: 'Animal sounds fully mastered.' }
      ]
    },
    ar: {
      title: 'حيوانات النيل',
      subtitle: 'وحوش ومخلوقات النيل',
      funFacts: [
        { title: 'القطة المقدسة الجالسة', description: 'أحب الفراعنة القطط لحراسة مخازن الغلال. يلفظ تدوينها "ميو" تيمناً بصوتها الطبيعي.', meaning: 'القطة الأليفة', mnemonic: '𓃠 القطة المستأنسة تنادي بمواء "ميو!".' },
        { title: 'التمساح ذو الحراشف', description: 'تمساح النيل يرمز لقوة سوبك المائية العاتية ومظهر الحذر واليقظة.', meaning: 'التمساح الضخم', mnemonic: '🐊 التمساح الزاحف يحذرك كي لا تفقد منزلك "إيمي-ري".' },
        { title: 'الفيل العظيم الأصيل', description: 'الفيل يسمى تاريخياً "أبو"، وهو المصدر الفخم لخطوط عاج الفيلة.', meaning: 'الفيل النادر', mnemonic: '🐘 الفيل العملاق 𓃰 يعطس بصوت هائل قائلاً "أبــو!"' }
      ],
      questions: [
        { instructions: 'ما هو الصوت الصوتي الذي تطلقه القطة الجالسة (𓃠)؟', options: ['miu', 'abu', 'emy-re', 'f'], correctAnswer: 'miu', explanation: 'بالتأكيد! القطة "𓃠" تموء ميو بالهيروغليفية.' },
        { instructions: 'إلام يرمز رمز الفيل العملاق 𓃰 صوتياً؟', options: ['ba', 'wr', 'abu', 'n'], correctAnswer: 'abu', explanation: 'صحيح تماماً الكلمة فصيلة الفأرة "أبو"!' },
        { instructions: 'ترجم التركيب الحيواني البسيط: 𓃠𓃰 (قطة + فيل).', optionsPool: ['قطة', 'فيل', 'تمساح', 'كلب', 'له', 'ماء'], correctSequence: ['قطة', 'فيل'], correctAnswer: 'قطة فيل', explanation: 'بديع! لقد أدرجت الهر الأليف ثم الفيل الضخم.' },
        { instructions: 'طابق مخلوقات النهر بلفظها الصوتي الدقيق:', correctAnswer: 'Matches correctly', explanation: 'معرفة تامة بأصوات الطيور والبراري!' }
      ]
    },
    es: {
      title: 'Fauna del Nilo',
      subtitle: 'Bestias y Criaturas del Nilo',
      funFacts: [
        { title: 'El Gato Divino Sentado', description: 'Reverenciados por proteger la cosecha. Escribían "miu" (miau).', meaning: 'Gato', mnemonic: '𓃠 El gato erguido hace ¡Miu!' },
        { title: 'El Cocodrilo Escamoso', description: 'Símbolo del dios Sobek, representa fuerza y prudencia.', meaning: 'Cocodrilo', mnemonic: '🐊 Cocodrilo temible de río "emy-re".' },
        { title: 'El Gran Elefante', description: 'El elefante es "abu", raíz de la codiciada palabra marfil.', meaning: 'Elefante', mnemonic: '🐘 Estornudo de trompa gigante ¡Abu!' }
      ],
      questions: [
        { instructions: '¿Qué sonido fonético emite el sagrado Gato (𓃠)?', options: ['miu', 'abu', 'emy-re', 'f'], correctAnswer: 'miu', explanation: '¡Correcto! El gato sagrado dice ¡Miu!.' },
        { instructions: '¿Qué representa el símbolo del gran Elefante 𓃰?', options: ['ba', 'wr', 'abu', 'n'], correctAnswer: 'abu', explanation: '¡Sí! El estornudo enorme es ¡Abu!.' },
        { instructions: 'Traduce este listado de fauna: 𓃠𓃰 (Gato + Elefante).', optionsPool: ['Gato', 'Elefante', 'Cocodrilo', 'Perro', 'Su', 'Agua'], correctSequence: ['Gato', 'Elefante'], correctAnswer: 'Gato Elefante', explanation: '¡Soberbio listado zoológico!' },
        { instructions: 'Empareja los animales fluviales con sus fonéticas correspondientes:', correctAnswer: 'Matches correctly', explanation: 'Dominaste los sonidos de las bestias del Nilo.' }
      ]
    },
    fr: {
      title: 'Faune du Nil',
      subtitle: 'Créatures et bêtes du Nil',
      funFacts: [
        { title: 'Le Chat Sacré Assis', description: 'Vénéré pour protéger les silos. Le chat s\'écrit "miu" (comme meow).', meaning: 'Chat', mnemonic: "𓃠 Le Chat posé fait entendre son doux 'Miu!'" },
        { title: 'Le Crocodile Écailleux', description: 'Vecteur du dieu Sobek, force des flots du delta.', meaning: 'Crocodile', mnemonic: "🐊 Le Crocodile vorace 'emy-re' guette." },
        { title: 'Le Grand Éléphant', description: "L'éléphant se nomme 'abu', donateur du précieux ivoire.", meaning: 'Éléphant', mnemonic: "🐘 Le noble animal '𓃰' éternue d'un coup de trompe 'Abu!'" }
      ],
      questions: [
        { instructions: 'Quel cri pousse notre Chat Sacré (𓃠) ?', options: ['miu', 'abu', 'emy-re', 'f'], correctAnswer: 'miu', explanation: "Dans le mille ! Le chat royal s'écrie 'Miu'." },
        { instructions: 'Quelle est la transcription phonétique de l\'Éléphant 𓃰 ?', options: ['ba', 'wr', 'abu', 'n'], correctAnswer: 'abu', explanation: "Absolument ! L'éléphant se nomme bien 'Abu'." },
        { instructions: 'Traduisez cette ménagerie : 𓃠𓃰 (Chat + Éléphant).', optionsPool: ['Chat', 'Éléphant', 'Crocodile', 'Chien', 'Son', 'Eau'], correctSequence: ['Chat', 'Éléphant'], correctAnswer: 'Chat Éléphant', explanation: 'Magnifique traduction de notre faune.' },
        { instructions: 'Associez ces créatures à leurs sons archaïques :', correctAnswer: 'Matches correctly', explanation: 'Cris des bêtes maîtrisés à la perfection.' }
      ]
    }
  },
  everyday: {
    en: {
      title: 'Scribe Household',
      subtitle: 'Everyday life of Egypt',
      funFacts: [
        { title: 'The Simple House plan', description: 'Standard house plan outlines "per", as in Pharaoh (Great House).', meaning: 'House', mnemonic: '🏠 Open door room "per" is a dwelling.' },
        { title: 'The Scribe Palette', description: 'The brush holder and ink stands for "sesh" (to write).', meaning: 'Writing / Scribe', mnemonic: '🖌️ Write tools "sesh" means scribe master.' },
        { title: 'The Nile Boat', description: 'Boat stands for "dpet", critical river shipping craft.', meaning: 'Boat', mnemonic: '⛵ Wooden vessel "dpet" sails daily.' }
      ],
      questions: [
        { instructions: 'What does the House outline (𓉐) represent?', options: ['per (House)', 'sesh (Scribe)', 'dpet (Boat)', 'wa (1)'], correctAnswer: 'per (House)', explanation: 'Well done! 𓉐 represents "per", meaning House or Household!' },
        { instructions: 'Choose the glyph representing the writing tools of a Scribe:', options: ['𓉐', '𓏞', '𓊛', '𓆑'], correctAnswer: '𓏞', explanation: 'Excellent! 𓏞 represents the red/black inkwells and writing palette!' },
        { instructions: 'Translate the phrase: 𓏞𓉐 (Scribe + House -> School).', optionsPool: ['Scribe', 'House', 'Boat', 'Viper', 'Pharaoh', 'Gold'], correctSequence: ['Scribe', 'House'], correctAnswer: 'Scribe House', explanation: 'A Scribe House is where students practiced!' },
        { instructions: 'Match the household items with their phonetics:', correctAnswer: 'Matches correctly', explanation: 'Household matched completely.' }
      ]
    },
    ar: {
      title: 'بيت الكاتب',
      subtitle: 'الحياة اليومية في مصر القديمة',
      funFacts: [
        { title: 'مخطط المنزل الأساسي', description: 'جدران الغرفة مع مخرج مفتوح ترمز للمقطع لـ "بر" (بيت) كقول الفرعون بر-عا (البيت الكبير).', meaning: 'المسكن / البيت المريح', mnemonic: '🏠 الطراز الإعماري 𓉐 بيت الأهل يضمن راحة برة الشمس.' },
        { title: 'ريشة لوحة الكتابة', description: 'خشبة حفظ الأحبار السائلة ترمز لكلمة "سش" بمعنى يدون أو كاتب معتمد.', meaning: 'الكتابة / ديوان الكاتب', mnemonic: '🖌️ محبرة وريش الكتبة 𓏞 تطلب الصمت "سسش!" للتركيز.' },
        { title: 'سفينة النيل الشراعية', description: 'القارب الخشبي يكتب "دبت" صانع الملاحة النيلية لنقل الأحجار والتجارة.', meaning: 'القارب النيلي', mnemonic: '⛵ سفن النقل 𓊛 تقودك في النهر لتجنب هجوم الزواحف.' }
      ],
      questions: [
        { instructions: 'ما الذي يرمز إليه مخطط المسكن المفتوح (𓉐)؟', options: ['per (بيت)', 'sesh (كاتب)', 'dpet (قارب)', 'wa (١)'], correctAnswer: 'per (بيت)', explanation: 'مدهش! 𓉐 يمثل تدوين بر بمعنى البيت والمسكن.' },
        { instructions: 'اختر الرمز الذي يشير لأدوات الكتابة والمحبرة الخاصة بالكاتب:', options: ['𓉐', '𓏞', '𓊛', '𓆑'], correctAnswer: '𓏞', explanation: 'صحيح تماماً! 𓏞 يضم ريشة تلوين وحوض حبر الفراعنة الأحمر والأسود!' },
        { instructions: 'ترجم هذا التركيب العملي: 𓏞𓉐 (كاتب + بيت).', optionsPool: ['كاتب', 'بيت', 'قارب', 'أفعى', 'ملك', 'ذهب'], correctSequence: ['كاتب', 'بيت'], correctAnswer: 'كاتب بيت', explanation: 'ممتاز! مدرسة الخطوط تسمى "بيت الكتابة" أو مأوى الكاتب.' },
        { instructions: 'طابق قطع الحياة اليومية مع نطقها الصحيح في البلاط:', correctAnswer: 'Matches correctly', explanation: 'طابقت البيت والقارب وأدوات تدوين الملك بنجاح باهر.' }
      ]
    },
    es: {
      title: 'Hogar del Escriba',
      subtitle: 'Vida cotidiana de Egipto',
      funFacts: [
        { title: 'El Plano de Casa Simple', description: 'El plano representa la palabra "per", que significa casa o palacio (gran casa).', meaning: 'Casa', mnemonic: '🏠 El contorno con puerta abierta "per" es un hogar.' },
        { title: 'La Paleta del Escriba', description: 'La paleta de madera con pinceles significa "sesh" (escribir u oficial de actas).', meaning: 'Escritura / Escriba', mnemonic: '🖌️ La paleta "sesh" con acuarela roja y negra.' },
        { title: 'El Bote del Nilo', description: 'La barca de juncos se lee "dpet", símbolo de transporte fluvial.', meaning: 'Bote', mnemonic: '⛵ El bote de madera "dpet" navega el ancho río.' }
      ],
      questions: [
        { instructions: '¿Qué representa el plano de casa simple (𓉐)?', options: ['per (Casa)', 'sesh (Escriba)', 'dpet (Bote)', 'wa (1)'], correctAnswer: 'per (Casa)', explanation: '¡Correcto! 𓉐 representa "per", que significa Casa.' },
        { instructions: 'Elige el glifo que representa la paleta e instrumentos de un Escriba:', options: ['𓉐', '𓏞', '𓊛', '𓆑'], correctAnswer: '𓏞', explanation: '¡Excelente! 𓏞 es la paleta con tintero rojo y negro.' },
        { instructions: 'Traduce la frase: 𓏞𓉐 (Escriba + Casa -> Escuela u Oficina).', optionsPool: ['Escriba', 'Casa', 'Bote', 'Víbora', 'Faraón', 'Oro'], correctSequence: ['Escriba', 'Casa'], correctAnswer: 'Escriba Casa', explanation: '¡Perfecto! Un "Templo o Casa de Escribas" era el centro de administración.' },
        { instructions: 'Une estos utensilios corrientes de la vida cotidiana con sus fonemas:', correctAnswer: 'Matches correctly', explanation: 'Asociación de enseres perfectamente lograda.' }
      ]
    },
    fr: {
      title: 'Ménage du Scribe',
      subtitle: 'La Vie Courante des Égyptiens',
      funFacts: [
        { title: 'Le Plan de Maison Simple', description: "Le contour d'habitation exprime la demeure, 'per' (comme dans Pharaon - Grande Demeure).", meaning: 'Maison', mnemonic: "🏠 Un tracé ouvert 'per' symbolise un abri de roseaux." },
        { title: 'La Palette du Scribe', description: "L'encrier double et le logis à calames exprime le verbe écrire, 'sesh'.", meaning: 'Écriture / Scribe', mnemonic: "🖌️ La palette sacrée 'sesh' dispense l'encre noire et rouge." },
        { title: 'Le Bateau du Nil', description: "Désigne la barque sacrée de transport de fret 'dpet'.", meaning: 'Bateau', mnemonic: "⛵ La barque frêle 'dpet' fend l'onde sacrée." }
      ],
      questions: [
        { instructions: 'Que représente le contour de pièce ouverte (𓉐) ?', options: ['per (Maison)', 'sesh (Scribe)', 'dpet (Bateau)', 'wa (1)'], correctAnswer: 'per (Maison)', explanation: "Dans le mille ! 𓉐 désigne 'per', le foyer ou la demeure." },
        { instructions: 'Choisissez l\'hiéroglyphe représentant les outils de l\'écrivain :', options: ['𓉐', '𓏞', '𓊛', '𓆑'], correctAnswer: '𓏞', explanation: 'Parfait ! 𓏞 assemble la palette à godets et le tube à pinceaux.' },
        { instructions: 'Traduisez la formulation : 𓏞𓉐 (Scribe + Maison).', optionsPool: ['Scribe', 'Maison', 'Bateau', 'Vipère', 'Pharaon', 'Or'], correctSequence: ['Scribe', 'Maison'], correctAnswer: 'Scribe Maison', explanation: "Excellent ! Une maison d'écriture était un scriptorium royal." },
        { instructions: 'Associez ces objets ordinaires à leurs sonorités égyptiennes :', correctAnswer: 'Matches correctly', explanation: 'Objets usuels associés avec distinction !' }
      ]
    }
  },
  temples: {
    en: {
      title: 'Sacred Temples',
      subtitle: 'Gods and symbols',
      funFacts: [
        { title: 'The Wedjat Eye', description: 'Eye of Horus stands for "ir" (to see or do). Potent shield.', meaning: 'To Do / Eye', mnemonic: '👁️ Staring eye "ir" represents seeing.' },
        { title: 'The Majestic Pyramid', description: 'Triangular shape "mer" for monument of Pharaoh.', meaning: 'Pyramid', mnemonic: '🔺 Limestone pyramid "mer" points up.' },
        { title: 'The Divinity Flag', description: 'Temple linen banner represents "netjer" (god).', meaning: 'God / Divine', mnemonic: '🚩 Pole flag "netjer" marks holy ground.' }
      ],
      questions: [
        { instructions: 'Which sound is represented by the watchful eye 𓁹?', options: ['ir', 'mer', 'netjer', 'ba'], correctAnswer: 'ir', explanation: 'The celestial Eye of Horus watches everything you do (ir).' },
        { instructions: 'What does the temple flag sign 𓊹 represent?', options: ['Pharaoh\'s Throne', 'God / Divine', 'Pyramid', 'Desert Sand'], correctAnswer: 'God / Divine', explanation: 'The flag "𓊹" indicates "netjer" which translates to God.' },
        { instructions: 'Translate this pharaonic compound: 𓊹𓌏 (God + Pyramid).', optionsPool: ['Divine', 'Pyramid', 'Eye', 'Boat', 'Viper', 'House'], correctSequence: ['Divine', 'Pyramid'], correctAnswer: 'Divine Pyramid', explanation: 'The adjective "Divine" modifies "Pyramid".' },
        { instructions: 'Match the temple glyphs with their spiritual meanings:', correctAnswer: 'Matches correctly', explanation: 'Great spiritual balance achieved.' }
      ]
    },
    ar: {
      title: 'المعابد المقدسة',
      subtitle: 'الآلهة والرموز البديعة',
      funFacts: [
        { title: 'عين ودجات الحارسة', description: 'عين حورس اليقظة ترسم المقطع "إير" (يرى أو يفعل) مظهر للحماية والمدد.', meaning: 'العين الحارسة / الفعل', mnemonic: '👁️ العين المحدقة 𓁹 تعني يرى ويفحص السلوكيات والضمائر.' },
        { title: 'الهرم الأثري العالي', description: 'المثلث الحجري "مر" يرمز للأهرامات وهياكل الملوك وبعث الأرواح للنجوم.', meaning: 'الهرم المدرج', mnemonic: '🔺 هرم الجيزة الحجري 𓌏 يمثل طلوعاً نحو حقول النور.' },
        { title: 'راية المعبد الشريفة', description: 'صوت "نتجر" ويعني رب أو معبود مقدس في صوامع القدماء.', meaning: 'الرب / المقدس الشريف', mnemonic: '🚩 السارية الطويلة 𓊹 يعلن حدود الحرم الطاهر والمعبد.' }
      ],
      questions: [
        { instructions: 'أي لفظ صوتي تعبر عنه عين حورس المحدقة 𓁹؟', options: ['ir', 'mer', 'netjer', 'ba'], correctAnswer: 'ir', explanation: 'أصبت! العين الشريفة تعبر عن المقطع الصوتي "إير" بمعنى يرى أو يفعل.' },
        { instructions: 'ما المعنى الذي تدل عليه راية سارية المعبد الهائلة 𓊹؟', options: ['عرش الفراعنة', 'الرب / المقدس الشريف', 'الهرم العظيم', 'رمل الصحراء'], correctAnswer: 'الرب / المقدس الشريف', explanation: 'صحيح بكل وقار! السارية تشير إلى "نتجر" أي القوة الإلهية والربوية.' },
        { instructions: 'ترجم هذا التركيب المعماري الشريف: 𓊹𓌏 (رب + هرم).', optionsPool: ['مقدس', 'هرم', 'عين', 'قارب', 'أفعى', 'منزل'], correctSequence: ['مقدس', 'هرم'], correctAnswer: 'مقدس هرم', explanation: 'عبقري! الموصوف يسبق الصفة، لتصبح هرم مقدس أو هرم الرب.' },
        { instructions: 'طابق رموز المعبد الشريفة بدلالاتها الروحية في المخطوطات:', correctAnswer: 'Matches correctly', explanation: 'أحسنت التطابق الروحي، تم فحص أركان معبدك الصغير!' }
      ]
    },
    es: {
      title: 'Templos Sagrados',
      subtitle: 'Dioses y símbolos',
      funFacts: [
        { title: 'El Ojo de Wedjat', description: 'Ojo de Horus, representa "ir" (ver o hacer). Potente escudo cosmico.', meaning: 'Hacer / Ojos', mnemonic: '👁️ El ojo vigilante "ir" representa la mirada divina.' },
        { title: 'La Pirámide Majestuosa', description: 'Monumento de ascensión triangular "mer" para albergar al Faraón.', meaning: 'Pirámide', mnemonic: '🔺 La pirámide caliza "mer" se erige al sol.' },
        { title: 'La Bandera de la Divinidad', description: 'La sarta del mástil representa "netjer" (dios o deidad espiritual).', meaning: 'Dios / Divino', mnemonic: '🚩 El estandarte sagrado "netjer" marca el sagrario.' }
      ],
      questions: [
        { instructions: '¿Qué sonido representa el vigilante ojo de Horus 𓁹?', options: ['ir', 'mer', 'netjer', 'ba'], correctAnswer: 'ir', explanation: '¡Excelente! El ojo sagrado de Horus es el sonido de ver (ir).' },
        { instructions: '¿Qué representa el mástil con banderolas 𓊹?', options: ['Trono real', 'Dios / Divino', 'Pirámide', 'Arena'], correctAnswer: 'Dios / Divino', explanation: '¡Claro! Representa "netjer", la fuerza divina del templo.' },
        { instructions: 'Traduce la combinación de símbolos: 𓊹𓌏 (Dios + Pirámide).', optionsPool: ['Divino', 'Pirámide', 'Ojo', 'Bote', 'Víbora', 'Casa'], correctSequence: ['Divino', 'Pirámide'], correctAnswer: 'Divino Pirámide', explanation: '¡Estupendo! El adjetivo "Divino" se coloca detrás de pirámide.' },
        { instructions: 'Une los símbolos del templo con sus interpretaciones espirituales:', correctAnswer: 'Matches correctly', explanation: '¡Un balance espiritual perfecto en tus respuestas!' }
      ]
    },
    fr: {
      title: 'Temples Sacrés',
      subtitle: 'Divinités et symboles',
      funFacts: [
        { title: 'L\'Outil Oudjat', description: "Œil sacré d'Horus, exprime 'ir' (faire ou voir). Puissant protecteur.", meaning: 'Voir-Faire / Œil', mnemonic: "👁️ L'Œil fixe '𓁹' veille sur la sincérité des offrandes." },
        { title: 'La Pyramide Haute', description: "Forme sacrée 'mer' d'ascension de l'âme du pharaon.", meaning: 'Pyramide', mnemonic: "🔺 La pyramide de pierre blanche 'mer' tutoie le soleil." },
        { title: 'Le Pavillon de Dieu', description: "Le mat de lin flottant exprime le concept de divinité 'netjer'.", meaning: 'Dieu / Divin', mnemonic: "🚩 La bannière '𓊹' consacre le terrain du temple." }
      ],
      questions: [
        { instructions: 'Quel phonème exprime l\'œil d\'Horus protecteur 𓁹 ?', options: ['ir', 'mer', 'netjer', 'ba'], correctAnswer: 'ir', explanation: "Correct ! L'œil du faucon divin s'associe au verbe faire (ir)." },
        { instructions: 'Quelle entité représente la bannière de mâture 𓊹 ?', options: ['Trône royal', 'Dieu / Divin', 'Pyramide', 'Sable du désert'], correctAnswer: 'Dieu / Divin', explanation: "Exact ! Le pavillon indique 'netjer', la présence sacrée." },
        { instructions: 'Traduisez cette association : 𓊹𓌏 (Dieu + Pyramide).', optionsPool: ['Divin', 'Pyramide', 'Œil', 'Bateau', 'Vipère', 'Maison'], correctSequence: ['Divin', 'Pyramide'], correctAnswer: 'Divin Pyramide', explanation: "Bravo ! L'adjectif divin se greffe au nom pyramide." },
        { instructions: 'Associez les entités hiératiques des temples à leurs explications :', correctAnswer: 'Matches correctly', explanation: 'Sagesse spirituelle digne d\'un grand prêtre de Thèbes.' }
      ]
    }
  },
  exam: {
    en: {
      title: 'Grand Scribe Exam',
      subtitle: 'Final initiation challenge',
      funFacts: [
        { title: 'The Scarab Beetle', description: 'Rolling scarabs represent "kheper" (to grow, become, or manifest).', meaning: 'To Become', mnemonic: '𓆣 Scarab "kheper" is the sign of evolution.' },
        { title: 'The Scribe Head', description: 'The profile head signifies "tp" (first, top, chief status).', meaning: 'Head / Top', mnemonic: '𓁶 Scribe profile head tp is on top!' }
      ],
      questions: [
        { instructions: 'What does the mystical Scarab Beetle (𓆣) mean?', options: ['To Die', 'To Become', 'To Eat', 'To Sail'], correctAnswer: 'To Become', explanation: 'Scarab rolling beetle means to grow and evolve / Become (kheper).' },
        { instructions: 'The Head profile (𓁶) stands for which phonetic sound?', options: ['tp', 'kheper', 'wa', 'wr'], correctAnswer: 'tp', explanation: 'Yes! 𓁶 is the "tp" / top chief Scribe.' },
        { instructions: 'Translate the grand combination: 𓁶𓆣 (Head + Become).', optionsPool: ['Head', 'Become', 'To', 'God', 'Pyramid', 'Life'], correctSequence: ['Head', 'Become'], correctAnswer: 'Head Become', explanation: 'Initiated minds evolved to top became.' },
        { instructions: 'Master Decipherer Match: Link the ultimate signs:', correctAnswer: 'Matches correctly', explanation: 'Master Scribe qualification awarded!' }
      ]
    },
    ar: {
      title: 'امتحان الكاتب الكبير',
      subtitle: 'تحدي القبول والتتويج النهائي',
      funFacts: [
        { title: 'جعران الخلق الجديد', description: 'الجعران المقدس يمثل المقطع الصوتي "خبر" وتعني يتجدد، يصير، أو يتجسد في ملكوت الشمس.', meaning: 'النشوء / الصيرورة والتحول', mnemonic: '𓆣 الجعران 𓆣 يدحرج طين الحياة ليولد من جديد وينهض كالشمس.' },
        { title: 'رأس الكاتب الرائد', description: 'رسم الرأس الجانبي يعطي اللفظ "تب" (tp) وتعني الأول، الرئيس، أو العقل المدبر.', meaning: 'رأس الكاتب / القمة والريادة', mnemonic: '𓁶 الرأس الذكي 𓁶 يتربع في القمة كبيراً للكتبة ورئيساً للديوان.' }
      ],
      questions: [
        { instructions: 'ما المعنى العظيم الذي تحمله خنفساء الجعران المقدسة (𓆣)؟', options: ['الموت والفناء', 'الصيرورة والنشوء', 'أكل الثمار', 'ركوب الزوارق'], correctAnswer: 'الصيرورة والنشوء', explanation: 'بديع! دحرجة كرات الأرض للجعران تعني "خبر" أي النمو والصيرورة.' },
        { instructions: 'إلى أي مقطع صوتي فريد يشير رسم الرأس الجانبي المسرع 𓁶؟', options: ['tp', 'kheper', 'wa', 'wr'], correctAnswer: 'tp', explanation: 'بالفعل! الرأس يمثل مقطع "تب" الدال على القيادة والقمة.' },
        { instructions: 'ترجم هذا التركيب المعقود للتتويج: 𓁶𓆣 (رأس + صيرورة).', optionsPool: ['رأس', 'صيرورة', 'إلى', 'رب', 'هرم', 'عنخ'], correctSequence: ['رأس', 'صيرورة'], correctAnswer: 'رأس صيرورة', explanation: 'نهج عبقري! عقل الكاتب تحول وتطور وخرج للنور رئيساً رائدًا للكتبة.' },
        { instructions: 'اختبار كبير معلمي الأسرة: طابق الرموز النهائية بدقة قاطعة:', correctAnswer: 'Matches correctly', explanation: 'مبروك بمرسوم ملكي! لقد فككت عويص الكتابات وتم قبولك كاتبًا كبيرًا لبلاط الدولة!' }
      ]
    },
    es: {
      title: 'Gran Examen de Escriba',
      subtitle: 'Desafío de iniciación final',
      funFacts: [
        { title: 'El Escarabajo Sagrado', description: 'Representa "kheper" (crecer, convertirse o evolucionar).', meaning: 'Convertirse', mnemonic: '𓆣 Escarabajo "kheper" es evolución cíclica.' },
        { title: 'La Cabeza del Escriba', description: 'La cabeza de perfil significa "tp" (cabeza, primero, gobernante).', meaning: 'Cabeza / Superior', mnemonic: '𓁶 Cabeza de perfil tp está a la cabeza!' }
      ],
      questions: [
        { instructions: '¿Qué significa el místico Escarabajo Sagrado (𓆣)?', options: ['Morir', 'Convertirse', 'Comer', 'Navegar'], correctAnswer: 'Convertirse', explanation: '¡Perfecto! El escarabajo sagrado que rueda significa crecer o Convertirse (kheper).' },
        { instructions: 'La Cabeza de perfil (𓁶) representa ¿qué sonido fonético?', options: ['tp', 'kheper', 'wa', 'wr'], correctAnswer: 'tp', explanation: '¡Sí! 𓁶 es el "tp", lider supremo.' },
        { instructions: 'Traduce la gran combinación final: 𓁶𓆣 (Cabeza + Convertirse).', optionsPool: ['Cabeza', 'Convertirse', 'A', 'Dios', 'Pirámide', 'Vida'], correctSequence: ['Cabeza', 'Convertirse'], correctAnswer: 'Cabeza Convertirse', explanation: 'Las mentes evolucionadas se convierten en sabios escribas.' },
        { instructions: 'Examen de Gran Escriba: Une las insignias supremas:', correctAnswer: 'Matches correctly', explanation: '¡Felicidades, has sido titulado de manera oficial bajo decreto real!' }
      ]
    },
    fr: {
      title: 'Grand Examen de Scribe',
      subtitle: 'Défi d\'initiation finale',
      funFacts: [
        { title: 'Le Scarabée Sacré', description: "Le bousier exprime le verbe 'kheper' (devenir, grandir, se manifester).", meaning: 'Devenir', mnemonic: "𓆣 Le Scarabée 'kheper' pousse son cycle vers la lumière." },
        { title: 'La Tête du Scribe', description: "Le profil de tête humaine exprime 'tp' (la tête, le sommet, le chef).", meaning: 'Tête / Sommet', mnemonic: "𓁶 La tête 'tp' est au premier rang de l'empire." }
      ],
      questions: [
        { instructions: 'Que signifie notre moustique sacré le Scarabée (𓆣) ?', options: ['Mourir', 'Devenir', 'Manger', 'Naviguer'], correctAnswer: 'Devenir', explanation: 'Le scarabée qui roule des billes de boue incarne la métamorphose ou Devenir (kheper).' },
        { instructions: 'Le profil de tête humaine (𓁶) représente quel phonème ?', options: ['tp', 'kheper', 'wa', 'wr'], correctAnswer: 'tp', explanation: "Correct ! 𓁶 est bien le 'tp', indiquant l'intelligence suprême." },
        { instructions: 'Traduisez cet enchaînement final : 𓁶𓆣 (Tête + Devenir).', optionsPool: ['Tête', 'Devenir', 'Pour', 'Dieu', 'Pyramide', 'Vie'], correctSequence: ['Tête', 'Devenir'], correctAnswer: 'Tête Devenir', explanation: "Trompette royale ! L'intelligence suprême s'élève vers le grand secret." },
        { instructions: 'Vérification finale du Prince : reliez les symboles phares :', correctAnswer: 'Matches correctly', explanation: 'Félicitations scellées par le Sceau Royal ! Vous voilà Grand Scribe de l\'Égypte !' }
      ]
    }
  }
};

// PROCEDURAL TRANSLATION HELPERS
const PROCEDURAL_PREFIX_MAPS: Record<Language, string[]> = {
  en: ['Whispering', 'Echoing', 'Sacred', 'Pharaonic', 'Hidden', 'Mystic', 'Golden', 'Scribal', 'Eternal', 'Imperial', 'Forgotten', 'Royal', 'Nile', 'Desert', 'Oasis', 'Tomb', 'Temple', 'Coptic', 'Deciphered', 'Hieratic', 'Sovereign', 'Dune', 'Pyramid', 'Divine'],
  ar: ['الناطق', 'المهتز', 'المقدس', 'الفرعوني', 'الخفي', 'الغامض', 'الذهبي', 'الكتابي', 'الأبدي', 'الإمبراطوري', 'المنسي', 'الملكي', 'النيلي', 'الصحراوي', 'الواحي', 'المقبري', 'المعبدي', 'القبطي', 'المفكك', 'الكهنوتي', 'السيادي', 'الكثباني', 'الهرمي', 'الإلهي'],
  es: ['Susurrante', 'Resonante', 'Sagrado', 'Faraónico', 'Oculto', 'Místico', 'Dorado', 'Escritural', 'Eterno', 'Imperial', 'Olvidado', 'Real', 'del Nilo', 'del Desierto', 'del Oasis', 'de la Tumba', 'del Templo', 'Copto', 'Descifrado', 'Hierático', 'Soberano', 'de la Duna', 'Piramidal', 'Divino'],
  fr: ['Chuchotant', 'Résonnant', 'Sacré', 'Pharaonique', 'Caché', 'Mystique', 'Doré', 'Scribal', 'Éternel', 'Impérial', 'Oublié', 'Royal', 'du Nil', 'du Désert', 'de l\'Oasis', 'de la Tombe', 'du Temple', 'Copte', 'Déchiffré', 'Hiératique', 'Souverain', 'de la Dune', 'Pyramidal', 'Divin']
};

const PROCEDURAL_NOUN_MAPS: Record<Language, string[]> = {
  en: ['Tombs', 'Scribes', 'Scrolls', 'Chamber', 'Oasis', 'Hieroglyphs', 'Pyramids', 'Beetles', 'Passage', 'Sanctuary', 'Pivots', 'Canals', 'Blessings', 'Ropes', 'Incantations', 'Tablets', 'Papyri', 'Cartouches', 'Whispers', 'Legends', 'Shadows', 'Monuments', 'Obelisks', 'Artifacts'],
  ar: ['المقابر', 'الكتبة', 'المخطوطات', 'الغرفة', 'الواحة', 'الهيروغليفية', 'الأهرامات', 'الخنافس', 'الممر', 'المحراب', 'المحاور', 'القنوات', 'البركات', 'الحبال', 'التعاويذ', 'الألواح', 'البرديات', 'الخراطيش', 'الهمسات', 'الأساطير', 'الظلال', 'الآثار', 'المسلات', 'التحف'],
  es: ['Tumbas', 'Escribas', 'Pergaminos', 'Cámara', 'Oasis', 'Jeroglíficos', 'Pirámides', 'Escarabajos', 'Pasaje', 'Santuario', 'Pivotes', 'Canales', 'Bendiciones', 'Cuerdas', 'Conjuros', 'Tablillas', 'Papiros', 'Cartuchos', 'Susurros', 'Leyendas', 'Sombras', 'Monumentos', 'Obeliscos', 'Artefactos'],
  fr: ['Tombeaux', 'Scribes', 'Parchemins', 'Chambre', 'Oasis', 'Hiéroglyphes', 'Pyramides', 'Scarabées', 'Passage', 'Sanctuaire', 'Pivots', 'Canaux', 'Bénédictions', 'Cordes', 'Incantations', 'Tablettes', 'Papyrus', 'Cartouches', 'Chuchotements', 'Légendes', 'Ombres', 'Monuments', 'Obélisques', 'Objets']
};

const CATEGORY_MAPS: Record<Language, Record<string, string>> = {
  en: { birds: 'birds', sounds: 'sounds', numbers: 'numbers', royalty: 'royalty', nature: 'nature', household: 'household' },
  ar: { birds: 'الطيور', sounds: 'الأصوات', numbers: 'الأرقام', royalty: 'الملكية', nature: 'الطبيعة', household: 'المنزلية' },
  es: { birds: 'Aves', sounds: 'Sonidos', numbers: 'Números', royalty: 'Realeza', nature: 'Naturaleza', household: 'Hogar' },
  fr: { birds: 'Oiseaux', sounds: 'Sons', numbers: 'Nombres', royalty: 'Royauté', nature: 'Nature', household: 'Ménage' }
};

export function getTranslatedLessons(lessons: any[], lang: Language): any[] {
  if (lang === 'en') return lessons;

  return lessons.map(lesson => {
    // 1. Check if we have hardcoded high-quality translation for this core lesson
    const coreMap = CORE_TRANSLATED_LESSONS[lesson.id]?.[lang];
    if (coreMap) {
      return {
        ...lesson,
        title: coreMap.title,
        subtitle: coreMap.subtitle,
        funFacts: lesson.funFacts.map((fact: any, index: number) => {
          const transFact: any = coreMap.funFacts[index] || {};
          return {
            ...fact,
            title: transFact.title || fact.title,
            meaning: transFact.meaning || fact.meaning,
            description: transFact.description || fact.description,
            mnemonic: transFact.mnemonic || fact.mnemonic
          };
        }),
        questions: lesson.questions.map((q: any, index: number) => {
          const transQ: any = coreMap.questions[index] || {};
          return {
            ...q,
            instructions: transQ.instructions || q.instructions,
            options: transQ.options || q.options,
            correctAnswer: transQ.correctAnswer || q.correctAnswer,
            explanation: transQ.explanation || q.explanation,
            optionsPool: transQ.optionsPool || q.optionsPool,
            correctSequence: transQ.correctSequence || q.correctSequence
          };
        })
      };
    }

    // 2. Procedural Levels translations (Level 9 to 200)
    // Extract level index from ID
    const levelIndexMatches = lesson.id.match(/\d+/);
    if (levelIndexMatches) {
      const idx = parseInt(levelIndexMatches[0], 10);
      const prefixPoolEn = PROCEDURAL_PREFIX_MAPS['en'];
      const nounPoolEn = PROCEDURAL_NOUN_MAPS['en'];
      
      const prefixIdx = idx % prefixPoolEn.length;
      const nounIdx = idx % nounPoolEn.length;

      const prefixTrans = PROCEDURAL_PREFIX_MAPS[lang][prefixIdx];
      const nounTrans = PROCEDURAL_NOUN_MAPS[lang][nounIdx];

      // Formulate translated title
      let title = `${prefixTrans} ${nounTrans}`;
      if (lang === 'ar') title = `${nounTrans} ${prefixTrans}`; // Reversed for Arabic genitives

      const subtitle = lang === 'ar' ? `المستوى الكتابي ${idx}` : lang === 'es' ? `Etapa de Escriba ${idx}` : lang === 'fr' ? `Niveau de Scribe ${idx}` : `Scribal Stage ${idx}`;

      // Localize facts & questions beautifully
      const funFacts = lesson.funFacts.map((fact: any) => {
        // Find meaning and translate item
        const isTranslatedItem = fact.title.includes('Inscription') || fact.title.includes('Secret');
        let titleFact = fact.title;
        let description = fact.description;

        if (lang === 'ar') {
          titleFact = `نقش رمز ${fact.meaning}`;
          description = `في المرحلة ${idx}، تعلم رسم وكتابة الرمز القديم ${fact.meaning} الذي ينتج الصوت "${fact.phonetic}". رسمه بدقة يجلب رضا الملوك عنك وعن نقوشك.`;
        } else if (lang === 'es') {
          titleFact = `Inscripción de ${fact.meaning}`;
          description = `En el nivel ${idx}, domina la escritura del antiguo signo ${fact.meaning} que produce "${fact.phonetic}". Dibujarlo te dará el favor real.`;
        } else if (lang === 'fr') {
          titleFact = `Inscription de ${fact.meaning}`;
          description = `Au niveau ${idx}, maîtrisez le dessin du signe ${fact.meaning} qui transcrit "${fact.phonetic}". Le dessiner vous donne les faveurs de la cour.`;
        }

        return {
          ...fact,
          title: titleFact,
          description
        };
      });

      const questions = lesson.questions.map((q: any) => {
        let instructions = q.instructions;
        let explanation = q.explanation;

        // Custom localizers for procedural question types
        if (q.type === 'MULTIPLE_CHOICE') {
          if (instructions.includes('phonetic sound')) {
            if (lang === 'ar') instructions = `ما هو الصوت الصوتي المرتبط بالرمز الموضح (${q.glyphSymbol}) في مرحلة الحفر ${idx}؟`;
            else if (lang === 'es') instructions = `¿Qué sonido fonético está asociado con el signo decorativo (${q.glyphSymbol}) en la etapa ${idx}?`;
            else if (lang === 'fr') instructions = `Quel phonème phonétique est associé au signe (${q.glyphSymbol}) dans l'étape ${idx} ?`;
          } else {
            if (lang === 'ar') instructions = `ما الذي يشير إليه هذا الرمز الموضح (${q.glyphSymbol}) في تدوينات المعبد؟`;
            else if (lang === 'es') instructions = `¿Qué significa este símbolo emblemático (${q.glyphSymbol})?`;
            else if (lang === 'fr') instructions = `Que signifie ce symbole hiératique (${q.glyphSymbol}) ?`;
          }
        } else if (q.type === 'TAP_TO_TRANSLATE') {
          if (lang === 'ar') instructions = `ترجم التركيب التالي للكتبة في البلاط الشريف: ${q.glyphSymbol}`;
          else if (lang === 'es') instructions = `Traduce la frase de examen de escriba: ${q.glyphSymbol}`;
          else if (lang === 'fr') instructions = `Traduisez la locution impériale : ${q.glyphSymbol}`;
        } else if (q.type === 'SOUND_MATCH') {
          if (lang === 'ar') instructions = `تعرف على أصوات الأسلاف الفراعنة للأحرف المعتمدة:`;
          else if (lang === 'es') instructions = `Identifica los sonidos ancestrales de los símbolos:`;
          else if (lang === 'fr') instructions = `Associez les sons ancestraux aux signes correspondants :`;
        }

        if (lang === 'ar') explanation = `إجابة صحيحة بمرتبة الشرف البلاطية في المستوى ${idx}!`;
        else if (lang === 'es') explanation = `¡Excelente respuesta en el nivel de iniciación ${idx}!`;
        else if (lang === 'fr') explanation = `Splendide réussite au niveau impérial ${idx} !`;

        return {
          ...q,
          instructions,
          explanation
        };
      });

      return {
        ...lesson,
        title,
        subtitle,
        funFacts,
        questions
      };
    }

    return lesson;
  });
}
