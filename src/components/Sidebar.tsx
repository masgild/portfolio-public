import { NavLink, Link } from 'react-router-dom';
import { BookOpen, FileText, FolderOpen, Github, GraduationCap, Home, IdCard, Linkedin, Mail, MailOpen, MapPin, Moon, Sun } from 'lucide-react';
import { useLanguage } from '@/app/LanguageContext';

const profilePicUrl = `${import.meta.env.BASE_URL}profile.jpeg`;

interface SidebarProps {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  toggleLanguage: () => void;
}

const NAVIGATION = [
  { key: 'home', to: '/', icon: Home },
  { key: 'cv', to: '/cv', icon: FileText },
  { key: 'projects', to: '/projects', icon: FolderOpen },
  { key: 'publications', to: '/publications', icon: BookOpen }
] as const;

export default function Sidebar({ theme, toggleTheme, toggleLanguage }: SidebarProps) {
  const { language, t } = useLanguage();
  const profile = t.profile;
  const socialLinks = profile.links.filter((link) => /^https?:/.test(link.url));
  const lastUpdated = __LAST_UPDATED__ ? new Date(__LAST_UPDATED__) : null;
  const lastUpdatedMonth = lastUpdated
    ? new Intl.DateTimeFormat(language === 'fr' ? 'fr-FR' : 'en-GB', {
        month: 'long',
        year: 'numeric',
        timeZone: 'Europe/Paris'
      }).format(lastUpdated)
    : null;

  return (
    <aside className="academic-sidebar" aria-label={language === 'fr' ? 'Profil et navigation' : 'Profile and navigation'}>
      <div className="sidebar-profile">
        <Link to="/" className="sidebar-photo-link" aria-label={`${profile.name} - ${t.nav.home}`}>
          <img src={profilePicUrl} width="200" height="230" className="sidebar-photo" alt={t.aria.profilePicture} />
        </Link>
        <div className="sidebar-identity">
          <Link to="/" className="sidebar-name">{profile.name}</Link>
          <p className="sidebar-role">{language === 'fr' ? 'Ingénieure de recherche' : 'Research engineer'}<br />Machine learning</p>
          <p className="sidebar-location">
            <MapPin size={14} strokeWidth={1.7} aria-hidden="true" />
            <span>{profile.location}</span>
          </p>
          <div className="sidebar-emails">
            {profile.emails.map((address, index) => {
              const EmailIcon = index === 0 ? Mail : MailOpen;
              return (
                <a key={address} href={`mailto:${address}`} className="sidebar-email">
                  <EmailIcon size={14} strokeWidth={1.7} aria-hidden="true" />
                  <span>{address}</span>
                </a>
              );
            })}
          </div>
          <div className="sidebar-socials">
            {socialLinks.map((link) => {
              const hostname = new URL(link.url).hostname;
              const Icon = hostname === 'github.com'
                ? Github
                : hostname === 'www.linkedin.com' || hostname === 'linkedin.com'
                  ? Linkedin
                  : hostname === 'scholar.google.com'
                    ? GraduationCap
                    : hostname === 'orcid.org'
                      ? IdCard
                      : null;
              return (
                <a key={link.url} href={link.url} target="_blank" rel="noopener noreferrer">
                  {Icon && <Icon size={14} strokeWidth={1.7} aria-hidden="true" />}
                  <span>{link.label}</span>
                </a>
              );
            })}
          </div>
        </div>
      </div>
      <nav className="sidebar-nav" aria-label={t.aria.mainNavigation}>
        {NAVIGATION.map(({ key, to, icon: Icon }) => (
          <NavLink key={to} to={to} end={to === '/'} className={({ isActive }) => `sidebar-nav-link${isActive ? ' is-active' : ''}`}>
            <Icon size={15} strokeWidth={1.7} aria-hidden="true" />
            <span>{t.nav[key]}</span>
          </NavLink>
        ))}
      </nav>
      <footer className="sidebar-footer">
        <div className="sidebar-preferences">
          <button type="button" onClick={toggleLanguage} aria-label={t.aria.languageToggle}>
            <span lang="en" className={language === 'en' ? 'preference-active' : undefined}>EN</span>
            <span aria-hidden="true"> / </span>
            <span lang="fr" className={language === 'fr' ? 'preference-active' : undefined}>FR</span>
          </button>
          <button type="button" onClick={toggleTheme} aria-pressed={theme === 'dark'}>
            {theme === 'dark' ? <Sun size={14} aria-hidden="true" /> : <Moon size={14} aria-hidden="true" />}
            <span>{theme === 'dark' ? (language === 'fr' ? 'Clair' : 'Light') : (language === 'fr' ? 'Sombre' : 'Dark')}</span>
          </button>
        </div>
        <p>© {new Date().getFullYear()} {profile.name}</p>
        {lastUpdated && (
          <p className="sidebar-updated">
            {language === 'fr' ? 'Dernière mise à jour : ' : 'Last updated: '}
            <time dateTime={lastUpdated.toISOString()}>{lastUpdatedMonth}</time>
          </p>
        )}
      </footer>
    </aside>
  );
}
