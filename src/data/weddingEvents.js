/**
 * Wedding Events Configuration
 * Displays ONLY the confirmed royal celebrations:
 * 1. Groom's Haldi (10 February 2027 — At Home, Pandhurna, no time displayed)
 * 2. Bride's Haldi (10 February 2027 — At Home, Shendurjana Ghat, no time displayed)
 * 3. Wedding Ceremony (11 February 2027 | 11:03 AM)
 * 4. Reception Ceremony (12 February 2027 | 6:00 PM)
 */

export const weddingEvents = [
  {
    id: 'groom-haldi',
    titleEnglish: "Groom's Haldi",
    titleHindi: 'वर हल्दी समारोह (निलेश रामभाऊ जी सांबारे)',
    iconName: 'Sun',
    accentColor: '#E7C98B',
    image: '/images/events/haldi.svg',
    imageAlt: "Traditional royal Groom's Haldi ceremony setup with golden turmeric and marigolds",
    description:
      'An auspicious Haldi celebration for the groom bathed in golden turmeric, marigold blooms, and warm family blessings.',
    hindiDescription:
      'गेंदे के फूलों, चंदन और हल्दी के मंगल स्पर्श से सजा वर पक्ष का शुभ उत्सव।',
    date: '10 February 2027',
    time: '',
    venue: 'At Home, Pandhurna',
  },
  {
    id: 'bride-haldi',
    titleEnglish: "Bride's Haldi",
    titleHindi: 'वधू हल्दी समारोह (अश्विनी प्रभाकरराव जी वंजारी)',
    iconName: 'Sun',
    accentColor: '#E7C98B',
    image: '/images/events/haldi.svg',
    imageAlt: "Traditional royal Bride's Haldi ceremony setup with golden turmeric and marigolds",
    description:
      'An auspicious Haldi celebration for the bride filled with sacred turmeric, rose petals, and joyful family traditions.',
    hindiDescription:
      'हल्दी, पुष्प वर्षा और अपनों के स्नेह से सजा वधू पक्ष का पावन उत्सव।',
    date: '10 February 2027',
    time: '',
    venue: 'At Home, Shendurjana Ghat',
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
    date: '11 February 2027',
    time: '11:03 AM',
    venue: 'Deendayal Hall, Nagar Palika School No. 02, Pusla Road, Shendurjana Ghat.',
  },
  {
    id: 'reception',
    titleEnglish: 'Reception Ceremony',
    titleHindi: 'स्वागत समारोह (रिसेप्शन)',
    iconName: 'Crown',
    accentColor: '#E7C98B',
    image: '/images/events/reception.svg',
    imageAlt: 'Luxury royal Indian wedding reception banquet with candlelit floral arches',
    description:
      'A regal feast and heartfelt evening celebrating the newlyweds with grace, warmth, and cherished company.',
    hindiDescription:
      'नवदंपति के सम्मान में आयोजित भव्य प्रीतिभोज एवं स्नेह मिलन समारोह।',
    date: '12 February 2027',
    time: '6:00 PM',
    venue: 'Dhanush Evershine Lawn, Bhopal Road, Pandhurna.',
  },
];
