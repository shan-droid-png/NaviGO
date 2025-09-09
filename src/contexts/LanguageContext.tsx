import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Language, translations, Translations } from '@/data/translations';

interface LanguageContextType {
  language: Language;
  setLanguage: (language: Language) => void;
  t: Translations;
  availableLanguages: { code: Language; name: string }[];
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    console.error('useLanguage must be used within a LanguageProvider');
    // Return default English translations as fallback
    return {
      language: 'en' as Language,
      setLanguage: () => {},
      t: translations.en,
      availableLanguages: [
        { code: 'en' as Language, name: 'English' },
        { code: 'es' as Language, name: 'Español' },
        { code: 'fr' as Language, name: 'Français' },
        { code: 'hi' as Language, name: 'हिंदी' },
        { code: 'zh' as Language, name: '中文' },
      ]
    };
  }
  return context;
};

interface LanguageProviderProps {
  children: ReactNode;
}

export const LanguageProvider = ({ children }: LanguageProviderProps) => {
  const [language, setLanguageState] = useState<Language>(() => {
    // Safely get language from localStorage with try-catch
    try {
      const savedLanguage = localStorage.getItem('preferred-language') as Language;
      return savedLanguage && translations[savedLanguage] ? savedLanguage : 'en';
    } catch (error) {
      console.warn('Failed to access localStorage, using default language');
      return 'en';
    }
  });

  const availableLanguages = [
    { code: 'en' as Language, name: translations.en.english },
    { code: 'es' as Language, name: translations.es.spanish },
    { code: 'fr' as Language, name: translations.fr.french },
    { code: 'hi' as Language, name: translations.hi.hindi },
    { code: 'zh' as Language, name: translations.zh.chinese },
  ];

  const setLanguage = (newLanguage: Language) => {
    setLanguageState(newLanguage);
    try {
      localStorage.setItem('preferred-language', newLanguage);
    } catch (error) {
      console.warn('Failed to save language preference to localStorage');
    }
  };

  const t = translations[language] || translations.en;

  useEffect(() => {
    // Set document direction for RTL languages if needed
    try {
      document.documentElement.setAttribute('lang', language);
    } catch (error) {
      console.warn('Failed to set document language attribute');
    }
  }, [language]);

  const value = {
    language,
    setLanguage,
    t,
    availableLanguages,
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};