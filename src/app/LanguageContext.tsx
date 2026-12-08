import React, { createContext, useContext } from 'react';
import { dictionary, Language } from '@/data/i18n';

type LanguageContextValue = {
  language: Language;
  t: (typeof dictionary)[Language];
};

const LanguageContext = createContext<LanguageContextValue>({
  language: 'en',
  t: dictionary.en
});

export const LanguageProvider: React.FC<{ language: Language; children: React.ReactNode }> = ({
  language,
  children
}) => (
  <LanguageContext.Provider value={{ language, t: dictionary[language] }}>
    {children}
  </LanguageContext.Provider>
);

export const useLanguage = () => useContext(LanguageContext);
