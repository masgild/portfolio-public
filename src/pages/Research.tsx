import { useEffect, useState } from 'react';
import { ArrowUpRight, Check, Copy, FileText, Github, Quote } from 'lucide-react';
import { useLanguage } from '@/app/LanguageContext';
import { SmartLink } from '@/components/Editorial';
import { LOCALIZED_CONTENT } from '@/data/constants';
import { buildResearchEntries, RESEARCH_TYPES, type ResearchItem } from '@/data/research';
import './Research.css';

function ResearchEntry({ item }: { item: ResearchItem }) {
  const { t } = useLanguage();
  const [copied, setCopied] = useState(false);
  const [showBibtex, setShowBibtex] = useState(false);
  const showCitationDetails = item.kind !== 'wip';
  const metadata = [
    item.venue,
    showCitationDetails && !item.venue?.includes(item.date) ? item.date : undefined
  ].filter(Boolean).join(', ');

  const copyBibtex = async () => {
    if (!item.bibtex) return;
    try {
      await navigator.clipboard.writeText(item.bibtex);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <article id={item.id} className="research-entry" aria-labelledby={`${item.id}-title`}>
      <p className="research-body">
        <span className={`research-dot research-dot--${item.kind}`} title={t.research.types[item.kind]} aria-hidden="true" />
        <span className="sr-only">{t.research.types[item.kind]}: </span>
        <strong id={`${item.id}-title`}>{item.title}</strong>{/[.!?]$/.test(item.title) ? ' ' : '. '}
        {showCitationDetails && item.authors && <>{item.authors}. </>}
        {metadata && <>{metadata}. </>}
        {[item.summary, ...item.details].join(' ')}
      </p>
      {(item.links.length > 0 || item.bibtex) && (
        <div className="research-links">
          {item.links.map((link) => {
            const Icon = link.url.includes('github.com')
              ? Github
              : /\.pdf(?:[?#]|$)/i.test(link.url) || /pdf|paper|article/i.test(link.label)
                ? FileText : ArrowUpRight;
            return (
              <SmartLink key={link.url} link={link} className="editorial-link research-action">
                <Icon size={14} strokeWidth={1.7} aria-hidden="true" />
                <span>{link.label}</span>
              </SmartLink>
            );
          })}
          {item.bibtex && (
            <button
              type="button"
              className="editorial-link research-action"
              aria-expanded={showBibtex}
              aria-controls={`${item.id}-bibtex`}
              onClick={() => setShowBibtex((value) => !value)}
            >
              <Quote size={14} strokeWidth={1.7} aria-hidden="true" />
              <span>{showBibtex ? t.common.hideBibtex : t.common.bibtex}</span>
              <span className="sr-only"> — {item.title}</span>
            </button>
          )}
        </div>
      )}
      {item.bibtex && (
        <div id={`${item.id}-bibtex`} className="research-bibtex" hidden={!showBibtex}>
          <button type="button" className="editorial-link research-action" onClick={copyBibtex}>
            {copied ? <Check size={14} strokeWidth={1.7} aria-hidden="true" /> : <Copy size={14} strokeWidth={1.7} aria-hidden="true" />}
            <span>{copied ? t.common.copied : t.common.copyBibtex}</span>
          </button>
          <span className="sr-only" role="status">{copied ? t.common.copied : ''}</span>
          <pre><code>{item.bibtex}</code></pre>
        </div>
      )}
    </article>
  );
}

export default function Research() {
  const { language, t } = useLanguage();
  const entries = buildResearchEntries(t.publications, LOCALIZED_CONTENT[language].projects);
  const years = [...new Set(entries.map((item) => item.year))];

  useEffect(() => {
    document.title = `${t.profile.name} | ${t.research.title}`;
  }, [t.profile.name, t.research.title]);

  return (
    <div className="page-shell research-page">
      <div className="page-inner">
        <header className="page-header">
          <h1 className="page-title">{t.research.title}</h1>
        </header>
        <ul className="research-legend" aria-label={t.research.legend}>
          {RESEARCH_TYPES.map((kind) => (
            <li key={kind}>
              <span className={`research-dot research-dot--${kind}`} aria-hidden="true" />
              {t.research.types[kind]}
            </li>
          ))}
        </ul>
        <div className="research-list">
          {years.map((year) => (
            <section key={year} className="research-year" aria-labelledby={`research-year-${year}`}>
              <h2 id={`research-year-${year}`}>{year}</h2>
              {entries.filter((item) => item.year === year).map((item) => (
                <ResearchEntry key={`${language}-${item.id}`} item={item} />
              ))}
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
