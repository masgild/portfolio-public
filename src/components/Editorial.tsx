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
  MapPin,
  Quote
} from 'lucide-react';
import {
  ExperienceItem,
  LinkItem,
  ProjectItem,
  PublicationItem,
  SiteProfile,
  VolunteerItem
} from '@/data/types';
import { useLanguage } from '@/app/LanguageContext';
import OrganizationLogos from './OrganizationLogos';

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
      <p className="mt-2 text-base leading-relaxed text-[#343A40] dark:text-stone-400">
        {subtitle}
      </p>
    )}
  </header>
);

export const Tag: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <span className="inline-flex items-center rounded-sm border border-stone-300 px-1.5 py-0.5 font-sans text-xs leading-5 text-stone-600 dark:border-stone-600 dark:text-stone-300">
    {children}
  </span>
);

export const ProjectPreview: React.FC<{
  project: ProjectItem;
}> = ({ project }) => {
  const { t } = useLanguage();
  const links =
    project.links ??
    (project.link ? [{ label: t.common.viewProject, url: project.link, external: true }] : []);

  return (
    <article className="w-full border-t border-stone-200 py-5 first:border-t-0 first:pt-0 dark:border-stone-800/80">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
        <h3 className="font-sans text-lg font-semibold leading-snug text-stone-900 dark:text-stone-100">
          {project.title}
        </h3>
        <div className="flex shrink-0 gap-2 text-sm text-stone-600 dark:text-stone-400">
          <span>{project.venue ?? project.date}</span>
          <span aria-hidden="true">·</span>
          <span>{project.venue ? project.date : project.status}</span>
        </div>
      </div>

      <p className="mt-2 text-base leading-relaxed text-stone-700 dark:text-stone-300">
        {project.description}
      </p>

      {project.role && (
        <p className="mt-2 text-sm leading-relaxed text-stone-600 dark:text-stone-400">
          <span className="font-semibold text-stone-700 dark:text-stone-300">
            {t.common.projectRole}:
          </span>{' '}
          {project.role}
        </p>
      )}

      {project.interesting && (
        <p className="mt-2 text-sm leading-relaxed text-stone-600 dark:text-stone-400">
          {project.interesting}
        </p>
      )}

      <div className="mt-3 flex flex-wrap items-center gap-1.5">
        {project.tags.map((tag) => (
          <Tag key={tag}>{tag}</Tag>
        ))}
      </div>

      {links.length > 0 && (
        <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
          {links.map((link) => {
            const Icon = iconForLink(link);
            return (
              <SmartLink
                key={link.url}
                link={link}
                className="editorial-link inline-flex min-h-8 items-center gap-1.5 text-sm"
              >
                <Icon size={14} strokeWidth={1.7} aria-hidden="true" />
                <span>{link.label}</span>
              </SmartLink>
            );
          })}
        </div>
      )}
    </article>
  );
};

export const ExperienceEntry: React.FC<{
  item: ExperienceItem;
}> = ({ item }) => (
  <article>
    <div className="cv-entry-heading">
      <div className="cv-entry-title">
        <h3 className="font-sans text-lg font-semibold leading-snug text-[#1f2429] dark:text-stone-100">
          {item.title}
        </h3>
        <p className="cv-organization mt-0.5 text-base font-semibold text-[#1f2429] dark:text-stone-200">
          <OrganizationLogos organization={item.org} />
          <span>
            {item.orgUrl ? (
              <a href={item.orgUrl} target="_blank" rel="noopener noreferrer" className="editorial-link font-semibold">
                {item.org}
              </a>
            ) : (
              item.org
            )}
            <span className="font-normal text-stone-400 dark:text-stone-600"> · </span>
            <span className="text-sm font-normal text-stone-500 dark:text-stone-400">{item.location}</span>
          </span>
        </p>
      </div>
      <p className="cv-entry-date text-sm text-stone-600 dark:text-stone-400">{item.date}</p>
    </div>
    <ul className="mt-2.5 list-disc space-y-1 pl-5 text-base leading-relaxed text-[#343A40] marker:text-stone-400 dark:text-stone-300">
      {item.bullets.map((bullet) => (
        <li key={bullet}>
          {bullet}
        </li>
      ))}
    </ul>
    {item.stack && (
      <div className="mt-3 flex flex-wrap gap-1.5">
        {item.stack.map((tech) => (
          <Tag key={tech}>{tech}</Tag>
        ))}
      </div>
    )}
    {item.link && (() => {
      const Icon = iconForLink(item.link);
      return (
        <SmartLink
          link={item.link}
          className="editorial-link mt-3 inline-flex items-center gap-1.5 text-sm"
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
      <h3 className="cv-entry-title cv-organization font-sans text-lg font-semibold leading-snug text-[#1f2429] dark:text-stone-100">
        <OrganizationLogos organization={item.org} />
        <span>{item.org}</span>
      </h3>
      <p className="cv-entry-date text-sm text-stone-600 dark:text-stone-400">{item.date}</p>
    </div>
    <p className="mt-0.5 text-sm font-medium text-[#343A40] dark:text-stone-300">{item.role}</p>
    <p className="mt-2 text-base leading-relaxed text-[#343A40] dark:text-stone-300">{item.description}</p>
    {item.highlight && (
      <p className="mt-2 text-sm leading-relaxed text-stone-600 dark:text-stone-400">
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
      </p>
    )}
    {item.link && (
      <SmartLink link={item.link} className="editorial-link mt-2 inline-flex items-center gap-1 text-sm">
        <span>{item.link.label}</span>
        <ArrowUpRight size={12} aria-hidden="true" />
      </SmartLink>
    )}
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
      className="inline-flex min-h-9 items-center gap-2 rounded-sm border border-stone-300 bg-transparent px-2.5 py-1.5 text-sm text-stone-600 hover:border-accent-400 hover:text-accent-700 dark:border-stone-700 dark:text-stone-300 dark:hover:border-accent-500 dark:hover:text-accent-300"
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

export const PublicationCard: React.FC<{
  publication: PublicationItem;
  headingLevel?: 'h3' | 'h4';
  showBadge?: boolean;
}> = ({ publication, headingLevel = 'h3', showBadge = true }) => {
  const { t } = useLanguage();
  const [showBibtex, setShowBibtex] = useState(false);
  const [copiedBibtex, setCopiedBibtex] = useState(false);
  const HeadingTag = headingLevel;
  const badge = showBadge ? publication.badge : undefined;
  const hasActions = Boolean(badge || publication.links.length > 0 || publication.bibtex);

  const copyBibtex = async () => {
    if (!publication.bibtex) return;
    try {
      await navigator.clipboard.writeText(publication.bibtex);
      setCopiedBibtex(true);
      window.setTimeout(() => setCopiedBibtex(false), 1800);
    } catch {
      setCopiedBibtex(false);
    }
  };

  return (
    <article>
      <div className="cv-entry-heading">
        <HeadingTag className="cv-entry-title font-sans text-[18px] font-semibold leading-snug text-[#1f2429] dark:text-stone-100">
          {publication.title}
        </HeadingTag>
        <p className="cv-entry-date text-sm text-stone-600 dark:text-stone-400">
          {publication.year}
        </p>
      </div>
      <p className="mt-1 text-sm italic text-[#343A40] dark:text-stone-300">
        {publication.venue}
      </p>
      <p className="mt-1 text-sm text-[#343A40] dark:text-stone-400">
        {renderAuthors(publication.authors)}
      </p>
      <p className="mt-2 text-base leading-relaxed text-[#343A40] dark:text-stone-300">
        {publication.summary}
      </p>
      {hasActions && (
        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2">
          {badge && <Tag>{badge}</Tag>}
          {publication.links.map((link) => {
            const Icon = iconForLink(link);
            return (
              <SmartLink
                key={link.label}
                link={link}
                className="editorial-link inline-flex min-h-7 items-center gap-1.5 text-sm"
              >
                <Icon size={14} strokeWidth={1.7} aria-hidden="true" />
                <span>{link.label}</span>
              </SmartLink>
            );
          })}
          {publication.bibtex && (
            <button
              type="button"
              aria-expanded={showBibtex}
              onClick={() => setShowBibtex((value) => !value)}
              className="editorial-link inline-flex min-h-7 items-center gap-1.5 text-sm"
            >
              <Quote size={14} strokeWidth={1.7} aria-hidden="true" />
              <span>{showBibtex ? t.common.hideBibtex : t.common.bibtex}</span>
            </button>
          )}
        </div>
      )}
      {showBibtex && publication.bibtex && (
        <div className="mt-3 rounded-sm border border-stone-200 bg-stone-50 p-3 dark:border-stone-800 dark:bg-stone-900/60">
          <div className="mb-2 flex items-center justify-end">
            <button
              type="button"
              onClick={copyBibtex}
              className="inline-flex min-h-7 items-center gap-1.5 rounded-sm border border-stone-300 bg-transparent px-2 py-1 text-xs text-stone-600 hover:border-accent-400 hover:text-accent-700 dark:border-stone-700 dark:text-stone-300 dark:hover:border-accent-500 dark:hover:text-accent-300"
            >
              {copiedBibtex ? <Check size={12} aria-hidden="true" /> : <Copy size={12} aria-hidden="true" />}
              <span>{copiedBibtex ? t.common.copied : t.common.copyBibtex}</span>
              <span className="sr-only" role="status" aria-live="polite">
                {copiedBibtex ? t.common.copied : ''}
              </span>
            </button>
          </div>
          <pre className="overflow-x-auto font-mono text-xs leading-relaxed text-stone-700 dark:text-stone-300">
            <code>{publication.bibtex}</code>
          </pre>
        </div>
      )}
    </article>
  );
};

export const ContactLinks: React.FC<{
  profile: SiteProfile;
  labels?: { copy: string; copied: string; aria: string };
}> = ({ profile, labels }) => (
  <div className="space-y-3">
    <p className="flex items-center gap-2 text-sm text-stone-600 dark:text-stone-400">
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
            className="editorial-link inline-flex min-h-8 items-center gap-1.5 text-sm"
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
