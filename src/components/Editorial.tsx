import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  Check,
  Copy,
  FileText,
  Github,
  GraduationCap,
  IdCard,
  Linkedin,
  Mail,
  MailOpen,
  MapPin
} from 'lucide-react';
import {
  ExperienceItem,
  LinkItem,
  PublicationItem,
  SiteProfile,
  VolunteerItem
} from '@/data/types';

const isExternalUrl = (url: string) => /^(https?:|mailto:)/.test(url);

function iconForLink(link: LinkItem) {
  const url = link.url.toLowerCase();
  const label = link.label.toLowerCase();
  if (url.includes('@cnrs.fr')) return MailOpen;
  if (url.startsWith('mailto:') || label.includes('email') || label.includes('e-mail')) return Mail;
  if (url.includes('github.com') || label.includes('github') || label.includes('code')) return Github;
  if (url.endsWith('.pdf') || label.includes('pdf') || label.includes('paper') || label.includes('article')) return FileText;
  if (label.includes('linkedin')) return Linkedin;
  if (label.includes('scholar')) return GraduationCap;
  if (label.includes('orcid')) return IdCard;
  return ArrowUpRight;
}

export const SmartLink: React.FC<{
  link: LinkItem;
  className?: string;
  children?: React.ReactNode;
}> = ({ link, className = '', children }) => {
  const content = children ?? link.label;
  const external = link.external ?? isExternalUrl(link.url);

  if (!external && link.url.startsWith('/')) {
    return (
      <Link to={link.url} className={className}>
        {content}
      </Link>
    );
  }

  return (
    <a
      href={link.url}
      target={link.url.startsWith('mailto:') ? undefined : '_blank'}
      rel={link.url.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
      className={className}
    >
      {content}
    </a>
  );
};

export const SectionHeading: React.FC<{
  id: string;
  title: string;
  subtitle?: string;
}> = ({ id, title, subtitle }) => (
  <header id={id} className="mb-5 scroll-mt-16 border-b border-stone-200 pb-2 dark:border-stone-800/80">
    <h2 className="font-serif text-[24px] font-medium leading-snug tracking-[-0.01em] text-[#1f2429] dark:text-stone-100">
      {title}
    </h2>
    {subtitle && (
      <p className="mt-2 leading-relaxed text-ink dark:text-stone-400">
        {subtitle}
      </p>
    )}
  </header>
);

export const Tag: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <span className="inline-flex items-center rounded-sm border border-stone-300 px-1.5 py-0.5 font-sans leading-5 text-stone-600 dark:border-stone-600 dark:text-stone-300">
    {children}
  </span>
);

export const ExperienceEntry: React.FC<{
  item: ExperienceItem;
}> = ({ item }) => (
  <article>
    <div className="cv-entry-heading">
      <h3 className="cv-entry-title font-sans font-semibold leading-snug text-[#1f2429] dark:text-stone-100">
        {item.title}
      </h3>
      <p className="cv-entry-date text-stone-600 dark:text-stone-400">{item.date}</p>
    </div>
    <p className="mt-0.5 font-semibold text-[#1f2429] dark:text-stone-200">
      {item.orgUrl ? (
        <a href={item.orgUrl} target="_blank" rel="noopener noreferrer" className="editorial-link">
          {item.org}
        </a>
      ) : item.org}
    </p>
    <p className="text-stone-500 dark:text-stone-400">{item.location}</p>
    <ul className="cv-bullets leading-relaxed text-ink dark:text-stone-300">
      {item.bullets.map((bullet) => (
        <li key={bullet}>
          {bullet}
        </li>
      ))}
    </ul>
    {item.link && (() => {
      const Icon = iconForLink(item.link);
      return (
        <SmartLink
          link={item.link}
          className="editorial-link mt-3 inline-flex items-center gap-1.5"
        >
          <Icon size={14} strokeWidth={1.7} aria-hidden="true" />
          <span>{item.link.label}</span>
        </SmartLink>
      );
    })()}
  </article>
);

export const VolunteerEntry: React.FC<{ item: VolunteerItem }> = ({ item }) => (
  <article>
    <div className="cv-entry-heading">
      <h3 className="cv-entry-title font-sans font-semibold leading-snug text-[#1f2429] dark:text-stone-100">
        {item.role}
      </h3>
      <p className="cv-entry-date text-stone-600 dark:text-stone-400">{item.date}</p>
    </div>
    <p className="mt-0.5 font-semibold">
      {item.orgUrl ? (
        <a href={item.orgUrl} target="_blank" rel="noopener noreferrer" className="editorial-link">
          {item.org}
        </a>
      ) : item.org}
    </p>
    <p className="text-stone-500 dark:text-stone-400">{item.location}</p>
    <ul className="cv-bullets text-ink dark:text-stone-300">
      <li>{item.description}</li>
      {item.highlight && (
        <li>
          <span className="font-semibold text-stone-700 dark:text-stone-300">
            {item.highlight.type}:{' '}
          </span>
          {item.highlight.content}{' '}
          {item.highlight.link && (
            <SmartLink link={item.highlight.link} className="editorial-link inline-flex items-center gap-1">
              <span>{item.highlight.link.label}</span>
              <ArrowUpRight size={12} aria-hidden="true" />
            </SmartLink>
          )}
        </li>
      )}
    </ul>
  </article>
);

export const CopyEmailButton: React.FC<{ email: string; labels?: { copy: string; copied: string; aria: string } }> = ({
  email,
  labels = { copy: 'Copy email', copied: 'Copied', aria: 'Copy email address' }
}) => {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <button
      type="button"
      onClick={copyEmail}
      title={labels.aria}
      className="inline-flex min-h-9 items-center gap-2 rounded-sm border border-stone-300 bg-transparent px-2.5 py-1.5 text-stone-600 hover:border-accent-400 hover:text-accent-700 dark:border-stone-700 dark:text-stone-300 dark:hover:border-accent-500 dark:hover:text-accent-300"
    >
      {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
      <span>{copied ? labels.copied : labels.copy}</span>
      <span className="sr-only" role="status" aria-live="polite">
        {copied ? labels.copied : ''}
      </span>
    </button>
  );
};

const SELF_AUTHOR = 'Meryem Ben Yahia';

const renderAuthors = (authors: string) => {
  if (!authors.includes(SELF_AUTHOR)) return authors;
  const parts = authors.split(SELF_AUTHOR);
  return (
    <>
      {parts.map((part, index) => (
        <React.Fragment key={`${part}-${index}`}>
          {part}
          {index < parts.length - 1 && (
            <strong className="font-bold text-[#1f2429] dark:text-stone-100">{SELF_AUTHOR}</strong>
          )}
        </React.Fragment>
      ))}
    </>
  );
};

export const PublicationCitation: React.FC<{ publication: PublicationItem }> = ({ publication }) => (
  <article>
    <h4 className="font-sans font-semibold leading-snug text-[#1f2429] dark:text-stone-100">
      {publication.title}
    </h4>
    <p className="mt-1 leading-relaxed text-ink dark:text-stone-400">
      {renderAuthors(publication.authors)}, <cite>{publication.venue}</cite>
      {!publication.venue.includes(publication.year) && <>, {publication.year}</>}
      {publication.badge && <>, {publication.badge}</>}
    </p>
  </article>
);

export const ContactLinks: React.FC<{
  profile: SiteProfile;
  labels?: { copy: string; copied: string; aria: string };
}> = ({ profile, labels }) => (
  <div className="space-y-3">
    <p className="flex items-center gap-2 text-stone-600 dark:text-stone-400">
      <MapPin size={14} strokeWidth={1.7} aria-hidden="true" />
      {profile.location}
    </p>
    <div className="flex flex-wrap gap-x-4 gap-y-2">
      {profile.links.filter((link) => isExternalUrl(link.url)).map((link) => {
        const Icon = iconForLink(link);
        return (
          <SmartLink
            key={link.label}
            link={link}
            className="editorial-link inline-flex min-h-8 items-center gap-1.5"
          >
            <Icon size={14} strokeWidth={1.7} aria-hidden="true" />
            <span>{link.label}</span>
          </SmartLink>
        );
      })}
    </div>
    <CopyEmailButton email={profile.email} labels={labels} />
  </div>
);
