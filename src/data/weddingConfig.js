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
    hindiDisplay: '11 फरवरी 2027',
    /** ISO 8601 date-time in venue local timezone (Asia/Kolkata = UTC+05:30) */
    isoTarget: '2027-02-11T00:00:00+05:30',
    timezone: 'Asia/Kolkata',
    postWeddingMessage: 'The Celebration Has Begun!',
    postWeddingHindi: 'शुभ विवाह उत्सव प्रारंभ हो चुका है!',
  },

  venue: {
    name: 'Shendurjhana Ghat',
    hindiName: 'शेंदुरजना घाट',
    /**
     * Leave address empty until the exact venue hall/street address is finalized.
     * Update this field once confirmed.
     */
    address: '',
    /**
     * Leave coordinates null until exact latitude/longitude are available.
     * Example: { lat: 21.xxxx, lng: 78.xxxx }
     */
    coordinates: null,
    /**
     * Google Maps destination URL. Defaults to a search query for Shendurjhana Ghat.
     * Replace with an exact Google Maps place link once finalized.
     */
    googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Shendurjhana+Ghat',
    description:
      'Set amidst serene heritage surroundings, Shendurjhana Ghat awaits to welcome our beloved family and friends for this sacred union.',
    hindiDescription:
      'अपनों के स्नेह और आशीर्वाद के साथ, शेंदुरजना घाट पर इस पावन परिणय उत्सव में आपका हार्दिक स्वागत है।',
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

  musicTracks: [
    {
      id: 'traditional-instrumental',
      title: 'Traditional Indian Instrumental',
      hindiTitle: 'पारंपरिक भारतीय वाद्य संगीत',
      subtitle: 'Sitar & Flute Serenity',
      src: '/music/traditional-instrumental.mp3',
      expectedFilename: 'public/music/traditional-instrumental.mp3',
    },
    {
      id: 'romantic-instrumental',
      title: 'Romantic Instrumental',
      hindiTitle: 'मधुर रोमांटिक धुन',
      subtitle: 'Soft Royal Melodies',
      src: '/music/romantic-instrumental.mp3',
      expectedFilename: 'public/music/romantic-instrumental.mp3',
    },
    {
      id: 'shehnai',
      title: 'Traditional Shehnai',
      hindiTitle: 'मंगल शहनाई वादन',
      subtitle: 'Auspicious Wedding Notes',
      src: '/music/shehnai.mp3',
      expectedFilename: 'public/music/shehnai.mp3',
    },
  ],

  navigation: [
    { label: 'Home', hindiLabel: 'मुख्य पृष्ठ', href: '#hero' },
    { label: 'Our Story', hindiLabel: 'परिचय', href: '#couple' },
    { label: 'Events', hindiLabel: 'समारोह', href: '#events' },
    { label: 'Venue', hindiLabel: 'विवाह स्थल', href: '#venue' },
    { label: 'RSVP', hindiLabel: 'प्रत्युत्तर', href: '#rsvp' },
  ],
};
