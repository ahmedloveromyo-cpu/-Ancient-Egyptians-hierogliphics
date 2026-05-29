import { LessonNode } from '../types';

export const LESSONS: LessonNode[] = [
  {
    id: 'basics_1',
    title: 'Basics 1',
    subtitle: 'Bird Signs',
    category: 'birds',
    icon: 'Bird',
    xpReward: 15,
    funFacts: [
      {
        title: 'The Wise Owl',
        description: 'In ancient Egyptian, the Owl symbol represents the sound "m". It is a pre-alphabetic consonant. Ancient scribes drew thousands of owls to write everything from "in" to "temple"!',
        glyph: '𓅓',
        phonetic: 'm',
        meaning: 'Owl / Consonant M',
        mnemonic: '🦉 The plump, round Owl \'𓅓\' stands perfectly straight, but inside it\'s screaming a nervous, vibrating long "Mmmmm!" because it\'s too polite to screech out loud in the tomb!'
      },
      {
        title: 'The Mighty Vulture',
        description: 'The Egyptian Vulture represents an "aleph" sound, which historians pronounce like an "ah" sound. Look closely at its hunchbacked shape!',
        glyph: '𓄿',
        phonetic: 'ꜣ (a)',
        meaning: 'Vulture / Consonant A',
        mnemonic: '🦅 The slouching, hunchbacked Vulture \'𓄿\' stares down at a massive pile of unpaid papyrus taxes, letting out a heavy, disappointed sigh of "Ahhhh!"'
      },
      {
        title: 'The Royal Falcon',
        description: 'The Falcon is not just a bird; it represents Horus, the god of the sky and kingship. In writing, it represents the sound "g" or can stand for royalty.',
        glyph: '𓅡',
        phonetic: 'bꜣ (ba)',
        meaning: 'Falcon / Ba (Soul)',
        mnemonic: '🦅 The puff-chested Falcon \'𓅡\' has a funny little fat body but screams "BAAA!" like a flying sheep that was suddenly promoted to hold the pharaoh\'s royal soul!'
      },
      {
        title: 'The Swift Swallow',
        description: 'The Swallow or Swift glyph represents greatness or size. Scribes drew this bird to write "great", "large", or "grand" because of its majestic, wide flight.',
        glyph: '𓅨',
        phonetic: 'wr',
        meaning: 'Swallow / Symbol for Great',
        mnemonic: '🐦 Look at the Swallow \'𓅨\' with its split tail and tiny bird feet—it is so "great" its wings literally make a noisy "Whirrrr!" (wr) sound like an ancient wooden helicopter taking off!'
      }
    ],
    questions: [
      {
        id: 'b1_q1',
        type: 'MULTIPLE_CHOICE',
        instructions: 'What phonetic sound does the Owl (𓅓) represent?',
        glyphSymbol: '𓅓',
        options: ['m', 'wr', 'ꜣ (a)', 'b'],
        correctAnswer: 'm',
        explanation: 'Excellent! Owl when scared makes "Mmmmm" (m)!'
      },
      {
        id: 'b1_q2',
        type: 'MULTIPLE_CHOICE',
        instructions: 'What is the meaning of the Swallow (𓅨) sign?',
        glyphSymbol: '𓅨',
        options: ['Small', 'Great / Big', 'River', 'Pharaoh'],
        correctAnswer: 'Great / Big',
        explanation: 'Correct! Great swallows "Whirrrr" through the Egyptian sky.'
      },
      {
        id: 'b1_q3',
        type: 'SOUND_MATCH',
        instructions: 'Match the hieroglyphic bird signs with their correct phonetic values:',
        correctAnswer: 'Matches correctly',
        pairs: [
          { glyph: '𓅓', sound: 'm' },
          { glyph: '𓄿', sound: 'ꜣ (a)' },
          { glyph: '𓅨', sound: 'wr' },
          { glyph: '𓅡', sound: 'ba' }
        ],
        explanation: 'Spot on! You successfully mapped the aviary of sounds using your funny memories.'
      },
      {
        id: 'b1_q4',
        type: 'TAP_TO_TRANSLATE',
        instructions: 'Translate this pharaonic combination: "A Great Vulture" (Hint: Literal order is Vulture + Great)',
        glyphSymbol: '𓄿𓅨',
        optionsPool: ['Vulture', 'Great', 'A', 'Mighty', 'Owl', 'Water'],
        correctSequence: ['A', 'Great', 'Vulture'],
        correctAnswer: 'A Great Vulture',
        explanation: 'Wonderful! Adjectives usually come after the noun, so Vulture (Ah) + Great (Whir) reads "A Great Vulture".'
      },
      {
        id: 'b1_q5',
        type: 'MULTIPLE_CHOICE',
        instructions: 'Identify the Vulture symbol:',
        options: ['𓅓', '𓄿', '𓅨', '𓅡'],
        correctAnswer: '𓄿',
        explanation: 'Splendid! 𓄿 goes "Ahhhh!" because its posture is terrible.'
      }
    ]
  },
  {
    id: 'phonograms',
    title: 'Phonograms',
    subtitle: 'Sounds & Accents',
    category: 'sounds',
    icon: 'Radio',
    xpReward: 20,
    funFacts: [
      {
        title: 'The Dangerous Viper',
        description: 'The horned viper represents the phonetic sound "f". Scribes used it for the word "his" or "him". It is one of the most recognizable animal symbols in Egyptian tombs.',
        glyph: '𓆑',
        phonetic: 'f',
        meaning: 'Horned Viper / Sound "f"',
        mnemonic: '🐍 The Horned Viper \'𓆑\' has two silly little antennae horns on its head and goes "Fffff!" like a flat bike tire when you accidentally step on its wiggly tail!'
      },
      {
        title: 'The Lifegiving Water',
        description: 'A series of zig-zag ripples represents water. Phonetically, it represents the sound "n". It is also used to express "to" or "of".',
        glyph: '𓈗',
        phonetic: 'n',
        meaning: 'Water ripples / Sound "n"',
        mnemonic: '🌊 The jagged, zig-zag Water ripples \'𓈗\' look exactly like an audio soundwave going "Nnnnn!" because they are humming designed to tell you there is "N-o" life without desert hydration!'
      },
      {
        title: 'Sovereign Cobra',
        description: 'The rearing cobra (uraeus) represents the sound "dj" (like j in "judge"). It was the sign of protection and divine authority.',
        glyph: '𓆗',
        phonetic: 'ḏ (dj)',
        meaning: 'Rearing Cobra / Sound "dj"',
        mnemonic: '🐍 The rearing royal Cobra \'𓆗\' loops up its belly to support its crown and drops hot pharaonic tracks with a loud "DJ!" (ḏ) screech—she is the original snake DJ of the Nile!'
      }
    ],
    questions: [
      {
        id: 'p_q1',
        type: 'MULTIPLE_CHOICE',
        instructions: 'Which symbol represents the sound "f" (Horned Viper)?',
        options: ['𓈗', '𓆑', '𓆗', '𓅓'],
        correctAnswer: '𓆑',
        explanation: 'Exactly! The Viper goes "Fffff"!'
      },
      {
        id: 'p_q2',
        type: 'MULTIPLE_CHOICE',
        instructions: 'Scribes drew a zig-zag line of water (𓈗) to write which sound?',
        glyphSymbol: '𓈗',
        options: ['m', 'r', 'n', 'f'],
        correctAnswer: 'n',
        explanation: 'Excellent! Water "N-o" life without it!'
      },
      {
        id: 'p_q3',
        type: 'TAP_TO_TRANSLATE',
        instructions: 'Translate the sequence: 𓆑𓈗 (Viper + Water). (Hint: represents "His water" or "Water of him")',
        glyphSymbol: '𓆑𓈗',
        optionsPool: ['His', 'Water', 'Of', 'Falcon', 'Great', 'River'],
        correctSequence: ['His', 'Water'],
        correctAnswer: 'His Water',
        explanation: 'Superb! The viper "f" (his) attaches to the noun water "n".'
      },
      {
        id: 'p_q4',
        type: 'SOUND_MATCH',
        instructions: 'Match the sound-producing symbols with their Egyptological transcripts:',
        correctAnswer: 'Matches correctly',
        pairs: [
          { glyph: '𓆑', sound: 'f' },
          { glyph: '𓈗', sound: 'n' },
          { glyph: '𓆗', sound: 'dj' },
          { glyph: '𓅓', sound: 'm' }
        ],
        explanation: 'Formidable! You matches the Viper (f), Water (n), DJ Cobra (dj), and Owl (m).'
      }
    ]
  },
  {
    id: 'numbers',
    title: 'Numbers & Math',
    subtitle: 'Count Like Scribes',
    category: 'numbers',
    icon: 'Binary',
    xpReward: 25,
    funFacts: [
      {
        title: 'Single Stroke',
        description: 'To write the number 1, Egyptians simply carved a vertical stroke! It looks just like a modern tally mark.',
        glyph: '𓏺',
        phonetic: 'wa',
        meaning: 'Stroke / Number 1',
        mnemonic: '📏 A single, stick-thin vertical Stroke \'𓏺\' is so bone-simple to draw that scribes gasped "WA!" (Wow!) in absolute relief when they didn\'t have to carve a multi-colored bird for the number 1!'
      },
      {
        title: 'Arch of Ten',
        description: 'For the number 10, they used an arch resembling a horse hobble or a yoke. Scribes lined these up to count in tens.',
        glyph: '𓎆',
        phonetic: 'medju',
        meaning: 'Arch / Number 10',
        mnemonic: '🐂 The upside-down, u-shaped Arch \'𓎆\' represents a tight horse/cow hobble. Scribes joked: "If your 10 cows escape this arch, you will need a shot of cold \'Med-ju\' (medical juice) to cope with the pain!"'
      },
      {
        title: 'Coil of Rope',
        description: 'A coil of measuring rope served as the symbol for 100! Egyptians were great surveyors, using long ropes to measure fields.',
        glyph: '𓍢',
        phonetic: 'shet',
        meaning: 'Coiled Rope / Number 100',
        mnemonic: '⚓ This loop-the-loop curly coil of measuring Rope \'𓍢\' has a spiral tail that gets so tangled when measuring 100 cubits that the pharaoh\'s surveyor lets out an angry "Oh SHET!" (shet)!'
      },
      {
        title: 'The Thousand Lotus',
        description: 'For 1,000, they used a beautiful lotus flower! If you received 1,000 of something, it was as vast and rich as a blossoming lotus pond.',
        glyph: '𓆼',
        phonetic: 'kha',
        meaning: 'Lotus / Number 1,000',
        mnemonic: '🌸 The tall blooming Lotus flower \'𓆼\' has a long leaf and a bulb head, but carrying a giant pile of 1,000 lottery lotus flowers makes everyone sneeze a loud, allergy-ridden "KHA-KHA!" (kha-kha!)'
      }
    ],
    questions: [
      {
        id: 'n_q1',
        type: 'MULTIPLE_CHOICE',
        instructions: 'What numeric value does the Arch of Ten (𓎆) represent?',
        glyphSymbol: '𓎆',
        options: ['1', '10', '100', '1000'],
        correctAnswer: '10',
        explanation: 'Perfect! The Cow arch represents 10.'
      },
      {
        id: 'n_q2',
        type: 'MULTIPLE_CHOICE',
        instructions: 'Scribes drew a beautiful Lotus flower (𓆼) to write which large number?',
        glyphSymbol: '𓆼',
        options: ['10', '100', '1,000', '10,000'],
        correctAnswer: '1,000',
        explanation: 'That is correct! "Kha-Kha" sneezing lotus is 1,000!'
      },
      {
        id: 'n_q3',
        type: 'TAP_TO_TRANSLATE',
        instructions: 'Translate this pharaonic addition: 𓎆𓎆𓏺𓏺𓏺 (Two arches and three strokes)',
        glyphSymbol: '𓎆𓎆𓏺𓏺𓏺',
        optionsPool: ['Twenty', 'Three', 'Thirteen', 'Twelve', 'Thirty', 'Two'],
        correctSequence: ['Twenty', 'Three'],
        correctAnswer: 'Twenty Three',
        explanation: 'Correct! Two cow arches (20) + three sticks (3) = 23!'
      },
      {
        id: 'n_q4',
        type: 'SOUND_MATCH',
        instructions: 'Match the numerical symbols to their appropriate Arabic numerals:',
        correctAnswer: 'Matches correctly',
        pairs: [
          { glyph: '𓏺', sound: '1' },
          { glyph: '𓎆', sound: '10' },
          { glyph: '𓍢', sound: '100' },
          { glyph: '𓆼', sound: '1,000' }
        ],
        explanation: 'Stunning math! Sticky wafer, cow medic, rope tangling, and lotus perfume matched!'
      }
    ]
  },
  {
    id: 'royalty',
    title: 'Royal Cartouches',
    subtitle: 'Names of the Greats',
    category: 'royalty',
    icon: 'Crown',
    xpReward: 30,
    funFacts: [
      {
        title: 'The Cartouche Magic',
        description: 'A cartouche is an oval loop of rope enclosing a royal name. Scribes used this boundary to protect the soul of the Pharaoh inside the letters forever.',
        glyph: '𓍹𓍺',
        phonetic: 'shenu',
        meaning: 'Cartouche Loop / Protection',
        mnemonic: '𓍹𓍺 This long, protective oval rope tie \'𓍹𓍺\' wraps the king\'s name in a snuggly "Shenu" blanket so the pharaoh can snuggle up and "snooze" ("sh-sh-sh-shenu") peacefully knowing evil spirits are locked out!'
      },
      {
        title: 'Tutankhamun',
        description: 'Tut-ankh-amun translates literally to: "Living Image of Amun". Pharaoh Tut had a stunning cartouche that secured his immortality.',
        glyph: '𓏏𓅱𓏏𓋹𓈗',
        phonetic: 'Tut-Ankh',
        meaning: 'Living Image',
        mnemonic: '👑 This complex visual glyph combination \'𓏏𓅱𓏏𓋹𓈗\' includes a bread loaf, a chick, life cross, and ripples—serving as the ultimate royal "Tut-Ankh" (Living Tutorial) on how to get a beautiful golden tomb!'
      },
      {
        title: 'Title of the King',
        description: 'Pharaohs held special titles. The title reed-and-bee sign stands for "He of the Reed and Bee", meaning king of Upper and Lower Egypt.',
        glyph: '𓆥',
        phonetic: 'Nisut-Bity',
        meaning: 'King of Upper & Lower Egypt',
        mnemonic: '𓆥 Scribes drew a tall, slender reed next to a fat buzzy honeybee \'𓆥\' to spell "Nisut-Bity" (King of Egypt), because a wild desert swarm stung the Pharaoh right on his royal bottom ("Bity!") when he went to pick flowers!'
      }
    ],
    questions: [
      {
        id: 'r_q1',
        type: 'MULTIPLE_CHOICE',
        instructions: 'What was the primary spiritual purpose of the Cartouche (𓍹𓍺)?',
        glyphSymbol: '𓍹𓍺',
        options: [
          'To calculate tax',
          'To protect the Pharaoh\'s name and soul',
          'To indicate standard farm animals',
          'To count days in the calendar'
        ],
        correctAnswer: 'To protect the Pharaoh\'s name and soul',
        explanation: 'Yes! The cozy magic loop that says "NOPE" to evil spirits.'
      },
      {
        id: 'r_q2',
        type: 'MULTIPLE_CHOICE',
        instructions: 'What does the glyph 𓋹 (Ankh) mean, as in Tut-ankh-amun?',
        glyphSymbol: '𓋹',
        options: ['Death', 'Gold', 'Life', 'Sun'],
        correctAnswer: 'Life',
        explanation: 'Amazing! Life / Living Ankh tutorial!'
      },
      {
        id: 'r_q3',
        type: 'TAP_TO_TRANSLATE',
        instructions: 'Translate the name: 𓏏𓅱𓏏𓋹 (Tut + Ankh). (Hint: Living Image. "Tut" = Image, "Ankh" = Living)',
        glyphSymbol: '𓏏𓅱𓏏𓋹',
        optionsPool: ['Living', 'Dead', 'Image', 'Pharaoh', 'King', 'Viper'],
        correctSequence: ['Living', 'Image'],
        correctAnswer: 'Living Image',
        explanation: 'Spot on! The King is the living (ankh) tutorial image!'
      },
      {
        id: 'r_q4',
        type: 'SOUND_MATCH',
        instructions: 'Match the sovereign items with their meanings:',
        correctAnswer: 'Matches correctly',
        pairs: [
          { glyph: '𓋹', sound: 'Life' },
          { glyph: '𓍹𓍺', sound: 'Cartouche' },
          { glyph: '𓆥', sound: 'King of Egypt' },
          { glyph: '𓏏𓅱𓏏', sound: 'Image' }
        ],
        explanation: 'Impressive! You mastered the ultimate royal secrets and the bee bite!'
      }
    ]
  },
  {
    id: 'fauna',
    title: 'Nile Fauna',
    subtitle: 'Nile beasts and critters',
    category: 'nature',
    icon: 'Bird',
    xpReward: 35,
    funFacts: [
      {
        title: 'The Divine Sitting Cat',
        description: 'The ancient Egyptians revered cats for their grace and ability to protect grain from mice. Hieroglyphically, the cat writes the sound "miu" (literally "meow").',
        glyph: '𓃠',
        phonetic: 'miu',
        meaning: 'Cat',
        mnemonic: '🐾 Look at the sweet sitting Cat \'𓃠\' with its perked-up ears—it goes "Miu!" because that\'s literally how the cats on the Sphinx\'s block say "Meow" in ancient Egyptian!'
      },
      {
        title: 'The Scaly Crocodile',
        description: 'Representing Sobek, the god of water and fertility, the crocodile symbol represents strength, raw nature, and caution.',
        glyph: '𓆍',
        phonetic: 'emy-re',
        meaning: 'Crocodile',
        mnemonic: '🐊 The scaly Crocodile \'𓆍\' is crawling low. Scribes whispered: "Stay clear of its snapping mouth or you will be \'emy-re\' (empty real-estate) in no time!"'
      },
      {
        title: 'The Great Elephant',
        description: 'The elephant represents the sound "abu", which is also the word for elephant and ivory (as in the ancient island of Elephantine, Abu).',
        glyph: '𓃰',
        phonetic: 'abu',
        meaning: 'Elephant',
        mnemonic: '🐘 This giant heavy Elephant \'𓃰\' stands tall with big floppy ears. Scribes yelled "A-BU!" (Achoo!) when its massive trunk sneezed and blew away all their papyrus documents!'
      }
    ],
    questions: [
      {
        id: 'f_q1',
        type: 'MULTIPLE_CHOICE',
        instructions: 'Which phonetic sound does the divine sitting Cat (𓃠) make?',
        glyphSymbol: '𓃠',
        options: ['miu', 'abu', 'emy-re', 'f'],
        correctAnswer: 'miu',
        explanation: 'Spot on! The cat "𓃠" goes "miu", of course!'
      },
      {
        id: 'f_q2',
        type: 'MULTIPLE_CHOICE',
        instructions: 'What does the massive elephant symbol 𓃰 represent phonetically?',
        glyphSymbol: '𓃰',
        options: ['ba', 'wr', 'abu', 'n'],
        correctAnswer: 'abu',
        explanation: 'Exactly! Scribes sneezed "Abu!" (Achoo!) when they saw the giant elephant.'
      },
      {
        id: 'f_q3',
        type: 'TAP_TO_TRANSLATE',
        instructions: 'Translate the compound sign: 𓃠𓃰 (Cat + Elephant implies a simple animal listing).',
        glyphSymbol: '𓃠𓃰',
        optionsPool: ['Cat', 'Elephant', 'Crocodile', 'Dog', 'His', 'Water'],
        correctSequence: ['Cat', 'Elephant'],
        correctAnswer: 'Cat Elephant',
        explanation: 'Marvelous! Reading left-to-right, you listed the divine Cat followed by the sneezy Elephant.'
      },
      {
        id: 'f_q4',
        type: 'SOUND_MATCH',
        instructions: 'Match these Nile critters with their phonetics:',
        correctAnswer: 'Matches correctly',
        pairs: [
          { glyph: '𓃠', sound: 'miu' },
          { glyph: '𓃰', sound: 'abu' },
          { glyph: '𓆍', sound: 'emy-re' },
          { glyph: '𓅓', sound: 'm' }
        ],
        explanation: 'Awesome! You mastered the Nile animal sounds.'
      }
    ]
  },
  {
    id: 'everyday',
    title: 'Scribe Household',
    subtitle: 'Everyday life of Egypt',
    category: 'household',
    icon: 'Radio',
    xpReward: 40,
    funFacts: [
      {
        title: 'The Simple House plan',
        description: 'The standard house outline represented the letter "per", which literally translates to "house" or "estate". Today we see it in "Pharaoh" (Per-Aa, Great House).',
        glyph: '𓉐',
        phonetic: 'per',
        meaning: 'House',
        mnemonic: '🏠 The open-door single-room House plan \'𓉐\' is where you go when you look for "per-fection" in hot desert shade!'
      },
      {
        title: 'The Scribe Palette',
        description: 'The palette contains inkwells for black and red ink, alongside a brush tube. It stands for "sesh" (to write or scribe).',
        glyph: '𓏞',
        phonetic: 'sesh',
        meaning: 'Writing / Scribe',
        mnemonic: '🖌️ The scribe palette \'𓏞\' holds ink wells and reed brushes. Scribes chanted "Sesh!" (shh!) to keep everyone quiet so they wouldn\'t spill red ink on their linen robes!'
      },
      {
        title: 'The Nile Boat',
        description: 'Boats were crucial for crossing the Nile and transporting stone. The boat hieroglyph stands for "dpet".',
        glyph: '𓊛',
        phonetic: 'dpet',
        meaning: 'Boat',
        mnemonic: '⛵ The high-prow wood Nile Boat \'𓊛\' has sail rigging. If it crashes, you\'ll be on a "dpet" (deep pet) of raw panic as crocodiles swarm your oars!'
      }
    ],
    questions: [
      {
        id: 'e_q1',
        type: 'MULTIPLE_CHOICE',
        instructions: 'What does the House outline (𓉐) represent?',
        glyphSymbol: '𓉐',
        options: ['per (House)', 'sesh (Scribe)', 'dpet (Boat)', 'wa (1)'],
        correctAnswer: 'per (House)',
        explanation: 'Well done! 𓉐 represents "per", meaning House or Household!'
      },
      {
        id: 'e_q2',
        type: 'MULTIPLE_CHOICE',
        instructions: 'Choose the glyph representing the writing tools of a Scribe:',
        options: ['𓉐', '𓏞', '𓊛', '𓆑'],
        correctAnswer: '𓏞',
        explanation: 'Excellent! 𓏞 represents the red/black inkwells and writing palette!'
      },
      {
        id: 'e_q3',
        type: 'TAP_TO_TRANSLATE',
        instructions: 'Translate the phrase: 𓏞𓉐 (Scribe + House -> "Scribe House" or School/Office).',
        glyphSymbol: '𓏞𓉐',
        optionsPool: ['Scribe', 'House', 'Boat', 'Viper', 'Pharaoh', 'Gold'],
        correctSequence: ['Scribe', 'House'],
        correctAnswer: 'Scribe House',
        explanation: 'Splendid! A "Scribe House" or School is where students practiced their drawings!'
      },
      {
        id: 'e_q4',
        type: 'SOUND_MATCH',
        instructions: 'Match the household items with their phonetics:',
        correctAnswer: 'Matches correctly',
        pairs: [
          { glyph: '𓉐', sound: 'per' },
          { glyph: '𓏞', sound: 'sesh' },
          { glyph: '𓊛', sound: 'dpet' },
          { glyph: '𓏺', sound: '1' }
        ],
        explanation: 'Stunning score! House "per", Scribe "sesh", Boat "dpet", and Unit "1" matching is complete!'
      }
    ]
  },
  {
    id: 'temples',
    title: 'Sacred Temples',
    subtitle: 'Gods and symbols',
    category: 'royalty',
    icon: 'Crown',
    xpReward: 45,
    funFacts: [
      {
        title: 'The Wedjat Eye',
        description: 'Representing the eye of Horus, this sign means "ir" (to see or to do). It was a potent symbol of protection and cosmic order.',
        glyph: '𓁹',
        phonetic: 'ir',
        meaning: 'To Do / Eye',
        mnemonic: '👁️ The wide staring Eye \'𓁹\' represents "ir" (ear-y) sight because it looks exactly like the pharaoh\'s secret police watching everything you \'Do\'!'
      },
      {
        title: 'The Majestic Pyramid',
        description: 'Scribes drew a triangular form "mer" for a pyramid or monument of ascension. Ancient architectural marvels were logged using this sacred stroke.',
        glyph: '𓌏',
        phonetic: 'mer',
        meaning: 'Pyramid',
        mnemonic: '🔺 The triangular limestone Pyramid \'𓌏\' pointing straight to the sun represents "mer" (more) work for everyone holding huge heavy stone blocks!'
      },
      {
        title: 'The Divinity Flag',
        description: 'A wood flagpole with a waving linen banner indicates "netjer", representing a god, divinity, or holy temple sanctuary.',
        glyph: '𓊹',
        phonetic: 'netjer',
        meaning: 'God / Divine',
        mnemonic: '🚩 The waving temple Flag pole \'𓊹\' stands for "netjer" (nature) gods. Think of a flag waving so frantically that it nets your "netjer" (nature) butterfly perfectly!'
      }
    ],
    questions: [
      {
        id: 't_q1',
        type: 'MULTIPLE_CHOICE',
        instructions: 'Which sound is represented by the watchful eye 𓁹?',
        glyphSymbol: '𓁹',
        options: ['ir', 'mer', 'netjer', 'ba'],
        correctAnswer: 'ir',
        explanation: 'Perfect! The celestial Eye of Horus watches everything you "do" (ir).'
      },
      {
        id: 't_q2',
        type: 'MULTIPLE_CHOICE',
        instructions: 'What does the temple flag sign 𓊹 represent?',
        glyphSymbol: '𓊹',
        options: ['Pharaoh\'s Throne', 'God / Divine', 'Pyramid', 'Desert Sand'],
        correctAnswer: 'God / Divine',
        explanation: 'Correct! The flag "𓊹" indicates "netjer" which translates to God or Divine Spirit.'
      },
      {
        id: 't_q3',
        type: 'TAP_TO_TRANSLATE',
        instructions: 'Translate this pharaonic compound: 𓊹𓌏 (God + Pyramid -> "Divine Pyramid").',
        glyphSymbol: '𓊹𓌏',
        optionsPool: ['Divine', 'Pyramid', 'Eye', 'Boat', 'Viper', 'House'],
        correctSequence: ['Divine', 'Pyramid'],
        correctAnswer: 'Divine Pyramid',
        explanation: 'Spot on! The adjective "Divine" (God flag) modifies the mighty "Pyramid".'
      },
      {
        id: 't_q4',
        type: 'SOUND_MATCH',
        instructions: 'Match the temple glyphs with their spiritual meanings:',
        correctAnswer: 'Matches correctly',
        pairs: [
          { glyph: '𓁹', sound: 'To Do / Eye' },
          { glyph: '𓌏', sound: 'Pyramid' },
          { glyph: '𓊹', sound: 'God / Divine' },
          { glyph: '𓋹', sound: 'Life' }
        ],
        explanation: 'Sacred match! Your spiritual understanding is fully balanced.'
      }
    ]
  },
  {
    id: 'exam',
    title: 'Grand Scribe Exam',
    subtitle: 'Final initiation challenge',
    category: 'birds',
    icon: 'Binary',
    xpReward: 50,
    funFacts: [
      {
        title: 'The Scarab Beetle',
        description: 'The scarab beetle rolling solar spheres represent "kheper" (to grow, become, or manifest). It is the ultimate sign of mystical evolution.',
        glyph: '𓆣',
        phonetic: 'kheper',
        meaning: 'To Become',
        mnemonic: '𓆣 The multi-legged royal Scarab beetle \'𓆣\' rolls dirt to "become" a clean, elegant insect! When scribes were tired, they joked: "I want to \'kheper\' out of my bed and transform (\'kheper\') into a cozy sleeping mummy!"'
      },
      {
        title: 'The Scribe Head',
        description: 'The profile head representing the phonetic value "tp" (tep) signifies top, first, or head, reflecting the primary status of a Scribe scholar.',
        glyph: '𓁶',
        phonetic: 'tp',
        meaning: 'Head / Top',
        mnemonic: '𓁶 The side-profile Scribe Head \'𓁶\' looks left. Scribes yelled "TP!" (toilet paper) when they realized they forgot to wipe the dry black ink from their forehead ("tp") before the final exam!'
      }
    ],
    questions: [
      {
        id: 'ex_q1',
        type: 'MULTIPLE_CHOICE',
        instructions: 'What does the mystical Scarab Beetle (𓆣) mean?',
        glyphSymbol: '𓆣',
        options: ['To Die', 'To Become', 'To Eat', 'To Sail'],
        correctAnswer: 'To Become',
        explanation: 'Yes! Scribes studied the beetle "𓆣" to understand cosmic evolution and "becoming" (kheper).'
      },
      {
        id: 'ex_q2',
        type: 'MULTIPLE_CHOICE',
        instructions: 'The Head profile (𓁶) stands for which phonetic sound?',
        glyphSymbol: '𓁶',
        options: ['tp', 'kheper', 'wa', 'wr'],
        correctAnswer: 'tp',
        explanation: 'Exactly! 𓁶 is the "tp" (tep) / Top / Head!'
      },
      {
        id: 'ex_q3',
        type: 'TAP_TO_TRANSLATE',
        instructions: 'Translate the grand combination: 𓁶𓆣 (Head + Become -> "First Become" or "Head Transformation" meaning of Scribe initiation).',
        glyphSymbol: '𓁶𓆣',
        optionsPool: ['Head', 'Become', 'To', 'God', 'Pyramid', 'Life'],
        correctSequence: ['Head', 'Become'],
        correctAnswer: 'Head Become',
        explanation: 'Stunning! Scribes took the ultimate test to ensure their minds and "Head Became" holy vessels of wisdom.'
      },
      {
        id: 'ex_q4',
        type: 'SOUND_MATCH',
        instructions: 'Master Decipherer Match: Link the ultimate signs to their translations:',
        correctAnswer: 'Matches correctly',
        pairs: [
          { glyph: '𓆣', sound: 'To Become' },
          { glyph: '𓁶', sound: 'Head / Top' },
          { glyph: '𓃠', sound: 'Cat' },
          { glyph: '𓉐', sound: 'House' }
        ],
        explanation: 'Incredible! You matched the scarab, the head, the kitten, and the house. You are officially certified, Master Scribe!'
      }
    ]
  }
];

// PROGRAMMATIC GENERATOR - Support 200 fully-playable procedural custom levels as requested
const categoriesPool: ('birds' | 'sounds' | 'numbers' | 'royalty' | 'nature' | 'household')[] = [
  'birds', 'sounds', 'numbers', 'royalty', 'nature', 'household'
];

const iconsPool = ['Bird', 'Radio', 'Binary', 'Crown'];

const glyphsPool = [
  { glyph: '𓅓', sound: 'm', meaning: 'Owl', mnemonic: '🦉 The Owl "𓅓" whispers a soft Mmmm!' },
  { glyph: '𓄿', sound: 'a', meaning: 'Vulture', mnemonic: '🦅 The hunchbacked Vulture "𓄿" sighs Ah!' },
  { glyph: '𓅨', sound: 'wr', meaning: 'Swallow', mnemonic: '🐦 The Swallow "𓅨" flies with a Whir!' },
  { glyph: '𓅡', sound: 'ba', meaning: 'Falcon', mnemonic: '🦅 The Royal Falcon "𓅡" screams Ba!' },
  { glyph: '𓃠', sound: 'miu', meaning: 'Cat', mnemonic: '🐈 The sitting Cat "𓃠" goes Miu!' },
  { glyph: '𓆣', sound: 'kheper', meaning: 'Scarab', mnemonic: '𓆣 The Scarab "𓆣" becomes divine!' },
  { glyph: '𓁶', sound: 'tp', meaning: 'Head', mnemonic: '𓁶 The profile Head "𓁶" is on top!' },
  { glyph: '𓁹', sound: 'ir', meaning: 'Eye', mnemonic: '👁️ The divine Eye "𓁹" sees what you do!' },
  { glyph: '𓉐', sound: 'per', meaning: 'House', mnemonic: '🏠 The House outline "𓉐" is perfect!' },
  { glyph: '𓊹', sound: 'netjer', meaning: 'God', mnemonic: '🚩 The flagpole "𓊹" waves for the divine!' },
  { glyph: '𓋹', sound: 'ankh', meaning: 'Life', mnemonic: '𓋹 The Ankh "𓋹" breathes eternal life!' },
  { glyph: '𓆗', sound: 'djet', meaning: 'Cobra', mnemonic: '🐍 The Cobra "𓆗" is ready to strike!' },
  { glyph: '𓂋', sound: 'ra', meaning: 'Mouth', mnemonic: '👄 The Mouth "𓂋" speaks royal phrases!' },
  { glyph: '𓈖', sound: 'n', meaning: 'Water Ripple', mnemonic: '🌊 The Water Ripple "𓈖" goes swish!' },
  { glyph: '𓏏', sound: 't', meaning: 'Loaf', mnemonic: '🍞 The bread Loaf "𓏏" is baked!' },
  { glyph: '𓏞', sound: 'sesh', meaning: 'Palette', mnemonic: '🖌️ The scribe Palette "𓏞" writes!' },
  { glyph: '𓊛', sound: 'dpet', meaning: 'Boat', mnemonic: '⛵ The wooden Nile Boat "𓊛" sails!' },
  { glyph: '𓃰', sound: 'abu', meaning: 'Elephant', mnemonic: '🐘 The Elephant "𓃰" trumpet-blasts!' },
  { glyph: '𓆏', sound: 'heqat', meaning: 'Frog', mnemonic: '🐸 The direct Frog "𓆏" hops around!' },
  { glyph: '𓆍', sound: 'emy-re', meaning: 'Crocodile', mnemonic: '🐊 The low crawling Crocodile "𓆍" snaps!' }
];

const prefixes = [
  'Whispering', 'Echoing', 'Sacred', 'Pharaonic', 'Hidden', 'Mystic', 'Golden', 'Scribal',
  'Eternal', 'Imperial', 'Forgotten', 'Royal', 'Nile', 'Desert', 'Oasis', 'Tomb',
  'Temple', 'Coptic', 'Deciphered', 'Hieratic', 'Sovereign', 'Dune', 'Pyramid', 'Divine'
];

const nouns = [
  'Tombs', 'Scribes', 'Scrolls', 'Chamber', 'Oasis', 'Hieroglyphs', 'Pyramids', 'Beetles',
  'Passage', 'Sanctuary', 'Pivots', 'Canals', 'Blessings', 'Ropes', 'Incantations', 'Tablets',
  'Papyri', 'Cartouches', 'Whispers', 'Legends', 'Shadows', 'Monuments', 'Obelisks', 'Artifacts'
];

for (let i = 9; i <= 200; i++) {
  const category = categoriesPool[i % categoriesPool.length];
  const icon = iconsPool[i % iconsPool.length];
  const prefix = prefixes[i % prefixes.length];
  const noun = nouns[i % nouns.length];
  const title = `${prefix} ${noun}`;
  const subtitle = `Scribal Stage ${i}`;

  // Draw 2 unique symbols for fun facts & questions
  const item1 = glyphsPool[i % glyphsPool.length];
  const item2 = glyphsPool[(i + 7) % glyphsPool.length];

  const xpReward = 20 + (i % 31);

  const funFacts = [
    {
      title: `${item1.meaning} Inscription`,
      description: `At Level ${i}, master the ancient ${item1.meaning} sign rendering "${item1.sound}". Drawing it clearly guarantees favor of the royal court.`,
      glyph: item1.glyph,
      phonetic: item1.sound,
      meaning: item1.meaning,
      mnemonic: item1.mnemonic
    },
    {
      title: `Secret of ${item2.meaning}`,
      description: `Scribes draw the ${item2.meaning} glyph with phonetic value "${item2.sound}" for temple documents and inventories.`,
      glyph: item2.glyph,
      phonetic: item2.sound,
      meaning: item2.meaning,
      mnemonic: item2.mnemonic
    }
  ];

  const questions = [
    {
      id: `proc_${i}_q1`,
      type: 'MULTIPLE_CHOICE' as const,
      instructions: `What phonetic sound is associated with the ${item1.meaning} (${item1.glyph}) sign in stage ${i}?`,
      glyphSymbol: item1.glyph,
      options: [item1.sound, item2.sound, 'ba', 'wr'],
      correctAnswer: item1.sound,
      explanation: `That's it! As you learned, ${item1.mnemonic}`
    },
    {
      id: `proc_${i}_q2`,
      type: 'MULTIPLE_CHOICE' as const,
      instructions: `What does the ${item2.meaning} symbol (${item2.glyph}) signify?`,
      glyphSymbol: item2.glyph,
      options: [item2.meaning, item1.meaning, 'Sacred Scepter', 'Pharaoh\'s Tomb'],
      correctAnswer: item2.meaning,
      explanation: `Correct! The ${item2.meaning} represents ${item2.meaning} phonetically as "${item2.sound}".`
    },
    {
      id: `proc_${i}_q3`,
      type: 'TAP_TO_TRANSLATE' as const,
      instructions: `Translate the scribal phrase: ${item1.glyph}${item2.glyph}`,
      glyphSymbol: `${item1.glyph}${item2.glyph}`,
      optionsPool: [item1.meaning, item2.meaning, 'Of', 'The', 'Great', 'Temple'],
      correctSequence: [item1.meaning, item2.meaning],
      correctAnswer: `${item1.meaning} ${item2.meaning}`,
      explanation: `Superb! You translated "${item1.meaning} ${item2.meaning}" from left to right.`
    },
    {
      id: `proc_${i}_q4`,
      type: 'SOUND_MATCH' as const,
      instructions: `Identify the sounds of the ancestors:`,
      correctAnswer: 'Matches correctly',
      pairs: [
        { glyph: item1.glyph, sound: item1.sound },
        { glyph: item2.glyph, sound: item2.sound },
        { glyph: '𓅓', sound: 'm' },
        { glyph: '𓋹', sound: 'ankh' }
      ],
      explanation: `Splendid matching under Level ${i}!`
    }
  ];

  LESSONS.push({
    id: `level_${i}`,
    title,
    subtitle,
    category,
    icon,
    xpReward,
    funFacts,
    questions
  });
}

