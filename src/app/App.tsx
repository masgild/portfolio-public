import { useEffect, useState } from 'react';
import { BrowserRouter as Router, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Sidebar from '@/components/Sidebar';
import { LanguageProvider } from './LanguageContext';
import { dictionary, Language } from '@/data/i18n';
import Home from '@/pages/Home';
import Research from '@/pages/Research';
import CV from '@/pages/CV';
import NotFound from '@/pages/NotFound';

type Theme = 'light' | 'dark';

function readStoredValue(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function writeStoredValue(key: string, value: string): void {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // Ignore storage errors in restricted contexts.
  }
}

const RouteScroll = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      if (hash) {
        const target = document.getElementById(hash.slice(1));
        target?.scrollIntoView({
          behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
          block: 'start'
        });
      } else {
        window.scrollTo({ top: 0, behavior: 'instant' });
      }
    });
    return () => window.cancelAnimationFrame(frame);
  }, [pathname, hash]);

  return null;
};

function AppContent() {
  const [theme, setTheme] = useState<Theme>(() => {
    if (typeof window === 'undefined') return 'light';
    const stored = readStoredValue('theme');
    if (stored === 'dark' || stored === 'light') return stored;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });
  const [language, setLanguage] = useState<Language>(() => {
    if (typeof window === 'undefined') return 'en';
    return readStoredValue('language') === 'fr' ? 'fr' : 'en';
  });
  const t = dictionary[language];

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    writeStoredValue('theme', theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = language;
    writeStoredValue('language', language);
  }, [language]);

  return (
    <LanguageProvider language={language}>
      <div className="academic-layout">
        <a href="#main-content" className="skip-link">{t.aria.skipToContent}</a>
        <Sidebar
          theme={theme}
          toggleTheme={() => setTheme((value) => value === 'light' ? 'dark' : 'light')}
          toggleLanguage={() => setLanguage((value) => value === 'en' ? 'fr' : 'en')}
        />
        <main id="main-content" className="academic-main" tabIndex={-1}>
          <header className="print-profile">
            <p className="print-profile-name">{t.profile.name}</p>
            <p>{t.profile.title}</p>
            <p>{t.profile.emails.join(', ')}, {t.profile.location}</p>
          </header>
          <RouteScroll />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/research" element={<Research />} />
            <Route path="/publications" element={<Navigate to="/research" replace />} />
            <Route path="/cv" element={<CV />} />
            <Route path="/projects" element={<Navigate to="/research" replace />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
      </div>
    </LanguageProvider>
  );
}

export default function App() {
  return <Router basename={import.meta.env.BASE_URL}><AppContent /></Router>;
}
