/**
 * Wedding Events Configuration
 * All event dates, timings, and venue details remain configurable here.
 * Do not invent dates or timings until finalized by the families.
 */

export const EVENT_SCHEDULE_TBD = {
  english: 'Date & Time Coming Soon',
  hindi: 'तारीख और समय जल्द घोषित होंगे',
};

export const weddingEvents = [
  {
    id: 'haldi',
    titleEnglish: 'Haldi Ceremony',
    titleHindi: 'हल्दी समारोह',
    iconName: 'Sun',
    accentColor: '#E7C98B',
    image: '/images/events/haldi.svg',
    imageAlt: 'Traditional royal Haldi ceremony setup with golden turmeric and marigold blooms',
    description:
      'An auspicious morning bathed in golden turmeric, fragrant rose water, marigold blooms, and joyful family blessings.',
    hindiDescription:
      'गेंदे के फूलों, चंदन और हल्दी के मंगल स्पर्श से सजी खुशियों भरी शुभ सुबह।',
    /** Leave empty until finalized */
    date: '',
    time: '',
    venue: '',
  },
  {
    id: 'mehendi',
    titleEnglish: 'Mehendi Ceremony',
    titleHindi: 'मेहंदी समारोह',
    iconName: 'Sparkles',
    accentColor: '#C9A45C',
    image: '/images/events/mehendi.svg',
    imageAlt: 'Royal Indian Mehendi ceremony decor with intricate henna motifs and cushions',
    description:
      'Intricate henna artistry, folk melodies, vibrant hues, and laughter shared beneath ornate palace canopies.',
    hindiDescription:
      'हाथों में रचती शुभ मेहंदी, लोकगीतों की मिठास और अपनों संग सजा उत्सव।',
    date: '',
    time: '',
    venue: '',
  },
  {
    id: 'sangeet',
    titleEnglish: 'Sangeet Ceremony',
    titleHindi: 'संगीत संध्या',
    iconName: 'Music',
    accentColor: '#E7C98B',
    image: '/images/events/sangeet.svg',
    imageAlt: 'Grand royal palace Sangeet evening illuminated with chandeliers and warm lights',
    description:
      'An enchanted royal evening of music, celebratory dances, and unforgettable memories with both families.',
    hindiDescription:
      'संगीत, नृत्य और सुरों से सजी एक यादगार शाही शाम।',
    date: '',
    time: '',
    venue: '',
  },
  {
    id: 'wedding',
    titleEnglish: 'Wedding Ceremony',
    titleHindi: 'शुभ विवाह समारोह',
    iconName: 'Flame',
    accentColor: '#C9A45C',
    image: '/images/events/wedding.svg',
    imageAlt: 'Royal Indian wedding mandap adorned with roses, brass bells, and sacred fire',
    description:
      'Under the sacred mandap, Nilesh & Ashwini take seven timeless vows surrounded by Vedic chants and blessings.',
    hindiDescription:
      'वैदिक मंत्रोच्चार, पावन अग्नि और बड़ों के आशीर्वाद के साथ सात जन्मों का बंधन।',
    /** Wedding date is known (11 February 2027), while exact ceremony Muhurat timing is TBD */
    date: '11 February 2027',
    time: '',
    venue: 'Shendurjhana Ghat',
  },
  {
    id: 'reception',
    titleEnglish: 'Reception',
    titleHindi: 'स्वागत समारोह (रिसेप्शन)',
    iconName: 'Crown',
    accentColor: '#E7C98B',
    image: '/images/events/reception.svg',
    imageAlt: 'Luxury royal Indian wedding reception banquet with candlelit floral arches',
    description:
      'A regal feast and heartfelt evening celebrating the newlyweds with grace, warmth, and cherished company.',
    hindiDescription:
      'नवदंपति के सम्मान में आयोजित भव्य प्रीतिभोज एवं स्नेह मिलन समारोह।',
    date: '',
    time: '',
    venue: '',
  },
];
