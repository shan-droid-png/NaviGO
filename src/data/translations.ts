export type Language = 'en' | 'hi' | 'bn' | 'te' | 'ta';

export interface Translations {
  // App Header
  appTitle: string;
  appSubtitle: string;
  
  // Navigation
  planYourJourney: string;
  from: string;
  to: string;
  enterStartingLocation: string;
  enterDestination: string;
  findTransportOptions: string;
  routeSelected: string;
  clickSearchToView: string;
  newSearch: string;
  
  // Route Results
  routeOptions: string;
  optionFound: string;
  optionsFound: string;
  noRouteOptionsFound: string;
  walkDistance: string;
  eta: string;
  selectThisRoute: string;
  
  // Vehicle Types
  bus: string;
  auto: string;
  
  // Occupancy
  available: string;
  moderate: string;
  crowded: string;
  unknown: string;
  
  // Popular Destinations
  popularDestinations: string;
  centralStation: string;
  cityMall: string;
  itPark: string;
  airport: string;
  
  // Location Types
  station: string;
  landmark: string;
  area: string;
  stop: string;
  
  // Time and Distance
  min: string;
  km: string;
  
  // Languages
  english: string;
  hindi: string;
  bengali: string;
  telugu: string;
  tamil: string;
}

export const translations: Record<Language, Translations> = {
  en: {
    appTitle: 'Quick Transit',
    appSubtitle: 'Find your perfect route',
    planYourJourney: 'Plan Your Journey',
    from: 'From',
    to: 'To',
    enterStartingLocation: 'Enter starting location...',
    enterDestination: 'Enter destination...',
    findTransportOptions: 'Find Transport Options',
    routeSelected: 'Route selected',
    clickSearchToView: 'Click search to view options',
    newSearch: 'New Search',
    routeOptions: 'Route Options',
    optionFound: 'option found',
    optionsFound: 'options found',
    noRouteOptionsFound: 'No route options found',
    walkDistance: 'Walk',
    eta: 'ETA',
    selectThisRoute: 'Select This Route',
    bus: 'Bus',
    auto: 'Auto',
    available: 'Available',
    moderate: 'Moderate',
    crowded: 'Crowded',
    unknown: 'Unknown',
    popularDestinations: 'Popular Destinations',
    centralStation: 'Central Station',
    cityMall: 'City Mall',
    itPark: 'IT Park',
    airport: 'Airport',
    station: 'Station',
    landmark: 'Landmark',
    area: 'Area',
    stop: 'Stop',
    min: 'min',
    km: 'km',
    english: 'English',
    hindi: 'हिंदी',
    bengali: 'বাংলা',
    telugu: 'తెలుగు',
    tamil: 'தமிழ்'
  },
  hi: {
    appTitle: 'त्वरित ट्रांजिट',
    appSubtitle: 'अपना परफेक्ट रूট खोजें',
    planYourJourney: 'अपनी यात्रा की योजना बनाएं',
    from: 'से',
    to: 'तक',
    enterStartingLocation: 'प्रारंभिक स्थान दर्ज करें...',
    enterDestination: 'गंतव्य दर्ज करें...',
    findTransportOptions: 'परिवहन विकल्प खोजें',
    routeSelected: 'रूट चुना गया',
    clickSearchToView: 'विकल्प देखने के लिए खोजें पर क्लिक करें',
    newSearch: 'नई खोज',
    routeOptions: 'रूट विकल्प',
    optionFound: 'विकल्प मिला',
    optionsFound: 'विकल्प मिले',
    noRouteOptionsFound: 'कोई रूट विकल्प नहीं मिला',
    walkDistance: 'पैदल',
    eta: 'समय',
    selectThisRoute: 'यह रूट चुनें',
    bus: 'बस',
    auto: 'ऑटो',
    available: 'उपलब्ध',
    moderate: 'मध्यम',
    crowded: 'भीड़भाड़',
    unknown: 'अज्ञात',
    popularDestinations: 'लोकप्रिय गंतव्य',
    centralStation: 'केंद्रीय स्टेशन',
    cityMall: 'सिटी मॉल',
    itPark: 'आईटी पार्क',
    airport: 'हवाई अड्डा',
    station: 'स्टेशन',
    landmark: 'स्थलचिह्न',
    area: 'क्षेत्र',
    stop: 'स्टॉप',
    min: 'मिनट',
    km: 'किमी',
    english: 'English',
    hindi: 'हिंदी',
    bengali: 'বাংলা',
    telugu: 'తెలుగు',
    tamil: 'தமিழ்'
  },
  bn: {
    appTitle: 'দ্রুত ট্রানজিট',
    appSubtitle: 'আপনার নিখুঁত রুট খুঁজুন',
    planYourJourney: 'আপনার যাত্রার পরিকল্পনা করুন',
    from: 'থেকে',
    to: 'পর্যন্ত',
    enterStartingLocation: 'শুরুর অবস্থান লিখুন...',
    enterDestination: 'গন্তব্য লিখুন...',
    findTransportOptions: 'পরিবহন বিকল্প খুঁজুন',
    routeSelected: 'রুট নির্বাচিত',
    clickSearchToView: 'বিকল্প দেখতে সার্চে ক্লিক করুন',
    newSearch: 'নতুন অনুসন্ধান',
    routeOptions: 'রুট বিকল্প',
    optionFound: 'বিকল্প পাওয়া গেছে',
    optionsFound: 'বিকল্প পাওয়া গেছে',
    noRouteOptionsFound: 'কোন রুট বিকল্প পাওয়া যায়নি',
    walkDistance: 'হাঁটা',
    eta: 'সময়',
    selectThisRoute: 'এই রুট নির্বাচন করুন',
    bus: 'বাস',
    auto: 'অটো',
    available: 'উপলব্ধ',
    moderate: 'মাঝারি',
    crowded: 'ভিড়',
    unknown: 'অজানা',
    popularDestinations: 'জনপ্রিয় গন্তব্য',
    centralStation: 'কেন্দ্রীয় স্টেশন',
    cityMall: 'সিটি মল',
    itPark: 'আইটি পার্ক',
    airport: 'বিমানবন্দর',
    station: 'স্টেশন',
    landmark: 'ল্যান্ডমার্ক',
    area: 'এলাকা',
    stop: 'স্টপ',
    min: 'মিনিট',
    km: 'কিমি',
    english: 'English',
    hindi: 'हिंदी',
    bengali: 'বাংলা',
    telugu: 'తెలుగు',
    tamil: 'தமিழ்'
  },
  te: {
    appTitle: 'త్వరిత రవాణా',
    appSubtitle: 'మీ పర్ఫెక్ట్ రూట్ కనుగొనండి',
    planYourJourney: 'మీ ప్రయాణాన్ని ప్లాన్ చేయండి',
    from: 'నుండి',
    to: 'వరకు',
    enterStartingLocation: 'ప్రారంభ స్థానాన్ని నమోదు చేయండి...',
    enterDestination: 'గమ్యస్థానాన్ని నమోదు చేయండి...',
    findTransportOptions: 'రవాణా ఎంపికలను కనుగొనండి',
    routeSelected: 'రూట్ ఎంచుకోబడింది',
    clickSearchToView: 'ఎంపికలను చూడటానికి సెర్చ్ చేయండి',
    newSearch: 'కొత్త అన్వేషణ',
    routeOptions: 'రూట్ ఎంపికలు',
    optionFound: 'ఎంపిక దొరికింది',
    optionsFound: 'ఎంపికలు దొరికాయి',
    noRouteOptionsFound: 'రూట్ ఎంపికలు దొరకలేదు',
    walkDistance: 'నడక',
    eta: 'సమయం',
    selectThisRoute: 'ఈ రూట్‌ను ఎంచుకోండి',
    bus: 'బస్',
    auto: 'ఆటో',
    available: 'అందుబాటులో',
    moderate: 'మధ్యస్థం',
    crowded: 'రద్దీ',
    unknown: 'తెలియని',
    popularDestinations: 'ప్రసిద్ధ గమ్యస్థానాలు',
    centralStation: 'సెంట్రల్ స్టేషన్',
    cityMall: 'సిటీ మాల్',
    itPark: 'ఐటి పార్క్',
    airport: 'విమానాశ్రయం',
    station: 'స్టేషన్',
    landmark: 'ల్యాండ్‌మార్క్',
    area: 'ప్రాంతం',
    stop: 'స్టాప్',
    min: 'నిమిషం',
    km: 'కిమీ',
    english: 'English',
    hindi: 'हिंदी',
    bengali: 'বাংলা',
    telugu: 'తెలుగు',
    tamil: 'தமிழ்'
  },
  ta: {
    appTitle: 'விரைவு போக்குவரத்து',
    appSubtitle: 'உங்கள் சரியான வழியைக் கண்டறியுங்கள்',
    planYourJourney: 'உங்கள் பயணத்தைத் திட்டமிடுங்கள்',
    from: 'இருந்து',
    to: 'வரை',
    enterStartingLocation: 'தொடக்க இடத்தை உள்ளிடவும்...',
    enterDestination: 'இலக்கை உள்ளிடவும்...',
    findTransportOptions: 'போக்குவரத்து விருப்பங்களைக் கண்டறியுங்கள்',
    routeSelected: 'வழி தேர்ந்தெடுக்கப்பட்டது',
    clickSearchToView: 'விருப்பங்களைப் பார்க்க தேடலைக் கிளிக் செய்யவும்',
    newSearch: 'புதிய தேடல்',
    routeOptions: 'வழி விருப்பங்கள்',
    optionFound: 'விருப்பம் கிடைத்தது',
    optionsFound: 'விருப்பங்கள் கிடைத்தன',
    noRouteOptionsFound: 'வழி விருப்பங்கள் எதுவும் கிடைக்கவில்லை',
    walkDistance: 'நடைபயணம்',
    eta: 'நேரம்',
    selectThisRoute: 'இந்த வழியைத் தேர்ந்தெடுக்கவும்',
    bus: 'பேருந்து',
    auto: 'ஆட்டோ',
    available: 'கிடைக்கக்கூடிய',
    moderate: 'மிதமான',
    crowded: 'நெரிசலான',
    unknown: 'தெரியாத',
    popularDestinations: 'பிரபலமான இடங்கள்',
    centralStation: 'மத்திய நிலையம்',
    cityMall: 'நகர வணிக வளாகம்',
    itPark: 'ஐடி பார்க்',
    airport: 'விமான நிலையம்',
    station: 'நிலையம்',
    landmark: 'அடையாளம்',
    area: 'பகுதி',
    stop: 'நிறுத்தம்',
    min: 'நிமிடம்',
    km: 'கிமீ',
    english: 'English',
    hindi: 'हिंदी',
    bengali: 'বাংলা',
    telugu: 'తెలుగు',
    tamil: 'தமிழ்'
  }
};