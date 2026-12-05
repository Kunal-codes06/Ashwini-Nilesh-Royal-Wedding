/**
 * Centralized Royal Wedding Configuration
 * Edit this file to update couple details, venue address, WhatsApp number,
 * photos, and music tracks without modifying component code.
 */

export const weddingConfig = {
  title: 'Nilesh & Ashwini – A Royal Wedding Celebration',
  tagline: 'Two Hearts, One Beautiful Journey.',
  hindiTagline: 'दो दिल, एक खूबसूरत रिश्ता।',
  sacredInvocation: '॥ श्री गणेशाय नमः ॥',
  auspiciousTitleHindi: 'शुभ विवाह',

  couple: {
    groom: {
      firstName: 'Nilesh',
      fullName: 'Nilesh Rambhau Ji Sambare',
      hindiName: 'निलेश रामभाऊ जी सांबरे',
      roleLabel: 'The Groom • वर',
      photo: '/images/couple/groom-placeholder.svg',
      alt: 'Portrait of Groom Nilesh Rambhau Ji Sambare in traditional royal sherwani',
      blessingNote: 'Dignity, strength, and a gentle heart.',
    },
    bride: {
      firstName: 'Ashwini',
      fullName: 'Ashwini Prabhakarao Ji Vanjari',
      hindiName: 'अश्विनी प्रभाकरराव जी वंजारी',
      roleLabel: 'The Bride • वधू',
      photo: '/images/couple/bride-placeholder.svg',
      alt: 'Portrait of Bride Ashwini Prabhakarao Ji Vanjari in traditional royal bridal attire',
      blessingNote: 'Grace, warmth, and timeless radiance.',
    },
    monogram: 'N & A',
  },

  date: {
    display: '11 February 2027',
    displayUpper: '11 FEBRUARY 2027',
    timeDisplay: '11:03 AM',
    hindiDisplay: '11 फरवरी 2027',
    /** ISO 8601 date-time in venue local timezone (Asia/Kolkata = UTC+05:30) */
    isoTarget: '2027-02-11T11:03:00+05:30',
    timezone: 'Asia/Kolkata',
    postWeddingMessage: 'The Celebration Has Begun!',
    postWeddingHindi: 'शुभ विवाह उत्सव प्रारंभ हो चुका है!',
  },

  venue: {
    name: 'Deendayal Hall, Shendurjana Ghat',
    shortName: 'Shendurjana Ghat',
    hindiName: 'दीनदयाल हॉल, शेंदुरजना घाट',
    address:
      'Deendayal Hall, Nagar Palika School No. 02, Pusla Road, Shendurjana Ghat.',
    coordinates: null,
    googleMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Deendayal+Hall+Nagar+Palika+School+No+02+Pusla+Road+Shendurjana+Ghat',
    description:
      'Join our families at Deendayal Hall in Shendurjana Ghat as Nilesh & Ashwini unite in this sacred royal wedding ceremony.',
    hindiDescription:
      'अपनों के स्नेह और आशीर्वाद के साथ, दीनदयाल हॉल, शेंदुरजना घाट पर इस पावन परिणय उत्सव में आपका हार्दिक स्वागत है।',
  },

  /**
   * Host WhatsApp number for RSVP submissions (digits with country code, no '+' or spaces).
   * Example for India: '919876543210'
   * Leave empty ('') until ready; the RSVP section will gracefully guide configuration.
   */
  whatsapp: {
    hostNumber: '',
    countryCodeHint: 'Include country code without + (e.g. 91XXXXXXXXXX)',
  },

  languages: {
    primary: 'en',
    secondary: 'hi',
    mode: 'bilingual',
  },

  blessings: {
    sanskritShloka:
      'वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ । निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा ॥',
    hindiLines: [
      'श्री गणेशाय नमः।',
      'ईश्वर की असीम कृपा एवं बड़ों के आशीर्वाद से हम आपको निलेश एवं अश्विनी के शुभ विवाह समारोह में सादर आमंत्रित करते हैं।',
      'आपकी उपस्थिति हमारे लिए सौभाग्य और आनंद का विषय होगी।',
    ],
    englishLines: [
      'With the blessings of the Almighty and our elders, we cordially invite you to celebrate the wedding of Nilesh & Ashwini.',
      'Your presence and blessings will make our celebration truly special.',
    ],
  },

  images: {
    heroBackground: '/images/backgrounds/royal-palace-hero.svg',
    ganeshEmblem: '/images/decorations/ganesh-emblem.svg',
    royalMandala: '/images/decorations/royal-mandala.svg',
  },

  backgroundMusic: {
    youtubeUrl: 'https://youtu.be/2VmgpHToThI',
    videoId: '2VmgpHToThI',
    title: 'Royal Wedding Music',
    hindiTitle: 'शुभ विवाह संगीत',
    subtitle: 'Tap Play to listen',
  },

  navigation: [
    { label: 'Home', hindiLabel: 'मुख्य पृष्ठ', href: '#hero' },
    { label: 'Our Story', hindiLabel: 'परिचय', href: '#couple' },
    { label: 'Events', hindiLabel: 'समारोह', href: '#events' },
    { label: 'Venue', hindiLabel: 'विवाह स्थल', href: '#venue' },
    { label: 'RSVP', hindiLabel: 'प्रत्युत्तर', href: '#rsvp' },
  ],
};
