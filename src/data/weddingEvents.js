/**
 * Wedding Events Configuration
 * Displays ONLY the three confirmed royal celebrations:
 * 1. Haldi Ceremony (Date & Venue only — no time displayed)
 * 2. Wedding Ceremony
 * 3. Reception Ceremony
 */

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
      'An auspicious day bathed in golden turmeric, fragrant rose water, marigold blooms, and joyful family blessings.',
    hindiDescription:
      'गेंदे के फूलों, चंदन और हल्दी के मंगल स्पर्श से सजा खुशियों भरा शुभ उत्सव।',
    date: '10 February 2027',
    time: '',
    venue: 'Gandhi Ward, Pandhurna.',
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
