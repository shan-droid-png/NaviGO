export type Language = 'en' | 'es' | 'fr' | 'hi' | 'zh';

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
  spanish: string;
  french: string;
  hindi: string;
  chinese: string;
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
    spanish: 'Español',
    french: 'Français',
    hindi: 'हिंदी',
    chinese: '中文'
  },
  es: {
    appTitle: 'Tránsito Rápido',
    appSubtitle: 'Encuentra tu ruta perfecta',
    planYourJourney: 'Planifica Tu Viaje',
    from: 'Desde',
    to: 'Hasta',
    enterStartingLocation: 'Ingresa ubicación de inicio...',
    enterDestination: 'Ingresa destino...',
    findTransportOptions: 'Buscar Opciones de Transporte',
    routeSelected: 'Ruta seleccionada',
    clickSearchToView: 'Haz clic en buscar para ver opciones',
    newSearch: 'Nueva Búsqueda',
    routeOptions: 'Opciones de Ruta',
    optionFound: 'opción encontrada',
    optionsFound: 'opciones encontradas',
    noRouteOptionsFound: 'No se encontraron opciones de ruta',
    walkDistance: 'Caminar',
    eta: 'TLL',
    selectThisRoute: 'Seleccionar Esta Ruta',
    bus: 'Autobús',
    auto: 'Auto',
    available: 'Disponible',
    moderate: 'Moderado',
    crowded: 'Lleno',
    unknown: 'Desconocido',
    popularDestinations: 'Destinos Populares',
    centralStation: 'Estación Central',
    cityMall: 'Centro Comercial',
    itPark: 'Parque IT',
    airport: 'Aeropuerto',
    station: 'Estación',
    landmark: 'Punto de Interés',
    area: 'Área',
    stop: 'Parada',
    min: 'min',
    km: 'km',
    english: 'English',
    spanish: 'Español',
    french: 'Français',
    hindi: 'हिंदी',
    chinese: '中文'
  },
  fr: {
    appTitle: 'Transit Rapide',
    appSubtitle: 'Trouvez votre itinéraire parfait',
    planYourJourney: 'Planifiez Votre Voyage',
    from: 'De',
    to: 'À',
    enterStartingLocation: 'Entrez le lieu de départ...',
    enterDestination: 'Entrez la destination...',
    findTransportOptions: 'Trouver les Options de Transport',
    routeSelected: 'Itinéraire sélectionné',
    clickSearchToView: 'Cliquez sur rechercher pour voir les options',
    newSearch: 'Nouvelle Recherche',
    routeOptions: 'Options d\'Itinéraire',
    optionFound: 'option trouvée',
    optionsFound: 'options trouvées',
    noRouteOptionsFound: 'Aucune option d\'itinéraire trouvée',
    walkDistance: 'Marche',
    eta: 'HEA',
    selectThisRoute: 'Sélectionner Cet Itinéraire',
    bus: 'Bus',
    auto: 'Auto',
    available: 'Disponible',
    moderate: 'Modéré',
    crowded: 'Bondé',
    unknown: 'Inconnu',
    popularDestinations: 'Destinations Populaires',
    centralStation: 'Gare Centrale',
    cityMall: 'Centre Commercial',
    itPark: 'Parc IT',
    airport: 'Aéroport',
    station: 'Gare',
    landmark: 'Point d\'Intérêt',
    area: 'Zone',
    stop: 'Arrêt',
    min: 'min',
    km: 'km',
    english: 'English',
    spanish: 'Español',
    french: 'Français',
    hindi: 'हिंदी',
    chinese: '中文'
  },
  hi: {
    appTitle: 'त्वरित ट्रांजिट',
    appSubtitle: 'अपना परफेक्ट रूट खोजें',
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
    spanish: 'Español',
    french: 'Français',
    hindi: 'हिंदी',
    chinese: '中文'
  },
  zh: {
    appTitle: '快速交通',
    appSubtitle: '找到您的完美路线',
    planYourJourney: '规划您的行程',
    from: '从',
    to: '到',
    enterStartingLocation: '输入起始位置...',
    enterDestination: '输入目的地...',
    findTransportOptions: '查找交通选项',
    routeSelected: '已选择路线',
    clickSearchToView: '点击搜索查看选项',
    newSearch: '新搜索',
    routeOptions: '路线选项',
    optionFound: '个选项',
    optionsFound: '个选项',
    noRouteOptionsFound: '未找到路线选项',
    walkDistance: '步行',
    eta: '预计时间',
    selectThisRoute: '选择此路线',
    bus: '公交车',
    auto: '出租车',
    available: '可用',
    moderate: '适中',
    crowded: '拥挤',
    unknown: '未知',
    popularDestinations: '热门目的地',
    centralStation: '中央车站',
    cityMall: '城市商场',
    itPark: 'IT园区',
    airport: '机场',
    station: '车站',
    landmark: '地标',
    area: '区域',
    stop: '站点',
    min: '分钟',
    km: '公里',
    english: 'English',
    spanish: 'Español',
    french: 'Français',
    hindi: 'हिंदी',
    chinese: '中文'
  }
};