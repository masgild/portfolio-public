import React, { useEffect } from 'react';
import { Printer } from 'lucide-react';
import {
  ContactLinks,
  ExperienceEntry,
  SectionHeading,
  SmartLink,
  Tag,
  VolunteerEntry
} from '../components/Editorial';
import { useLanguage } from '@/app/LanguageContext';
import { LOCALIZED_CONTENT } from '@/data/constants';
import { PublicationItem } from '@/data/types';

const PublicationCard: React.FC<{ publication: PublicationItem }> = ({ publication }) => (
  <article className="border-t border-stone-200/80 py-5 first:border-t-0 first:pt-0 dark:border-stone-800/80">
    <div className="cv-entry-heading">
      <h4 className="cv-entry-title font-sans text-lg font-semibold leading-snug text-stone-900 dark:text-stone-100">
        {publication.title}
      </h4>
      <p className="cv-entry-date text-sm text-stone-500 dark:text-stone-400">
        {publication.year}
      </p>
    </div>
    <p className="mt-1 text-sm font-medium text-stone-700 dark:text-stone-300">
      {publication.venue}
    </p>
    <p className="mt-1 text-sm text-stone-500 dark:text-stone-400">
      {publication.authors}
    </p>
    <p className="mt-2 text-base leading-relaxed text-stone-700 dark:text-stone-300">
      {publication.summary}
    </p>
    {publication.links.length > 0 && (
      <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
        {publication.links.map((link) => (
          <SmartLink
            key={link.label}
            link={link}
            className="editorial-link inline-flex min-h-8 items-center text-sm"
          >
            {link.label}
          </SmartLink>
        ))}
      </div>
    )}
  </article>
);

const CV = () => {
  const { language, t } = useLanguage();
  const localizedContent = LOCALIZED_CONTENT[language];
  const peerReviewed = t.publications.filter((p) => p.category === 'peer-reviewed');
  const worksAndTheses = t.publications.filter((p) => p.category !== 'peer-reviewed');

  useEffect(() => {
    document.title = `Meryem Ben Yahia | ${t.cv.title}`;
  }, [t.cv.title]);
  const profile = t.profile;

  return (
    <div className="page-shell cv-page">
      <div className="page-inner">
        <header className="page-header">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h1 className="page-title">
              {t.cv.title}
            </h1>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex min-h-9 items-center gap-2 rounded-sm border border-stone-300 bg-transparent px-3 py-1.5 text-sm text-stone-600 hover:border-accent-400 hover:text-accent-700 dark:border-stone-700 dark:text-stone-300 dark:hover:border-accent-500 dark:hover:text-accent-300"
            >
              <Printer size={14} aria-hidden="true" />
              <span>{t.common.printCv}</span>
            </button>
          </div>
          <p className="page-intro">
            {t.cv.intro}
          </p>
          <nav aria-label={language === 'fr' ? 'Sections du CV' : 'CV sections'} className="mt-4 flex flex-wrap gap-x-4 gap-y-1">
            {[
              ['#experience', t.cv.experience],
              ['#publications', t.cv.publications],
              ['#education', t.cv.education],
              ['#skills', t.cv.skills],
              ['#volunteering', t.cv.volunteering],
              ['#contact', t.common.contact]
            ].map(([href, label]) => (
              <a
                key={href}
                href={href}
                className="editorial-link inline-flex min-h-8 items-center text-sm"
              >
                {label}
              </a>
            ))}
          </nav>
        </header>

        <section className="pt-7 pb-4">
          <SectionHeading id="experience" title={t.cv.experience} />
          <div>
            {localizedContent.experiences.map((item) => (
              <ExperienceEntry key={`${item.org}-${item.title}`} item={item} />
            ))}
          </div>
        </section>

        <section className="py-4">
          <SectionHeading id="publications" title={t.cv.publications} />
          <div className="space-y-6">
            <div>
              <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                {t.cv.peerReviewed}
              </h3>
              <div>
                {peerReviewed.map((publication) => (
                  <PublicationCard key={publication.title} publication={publication} />
                ))}
              </div>
            </div>
            <div>
              <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                {t.cv.worksInProgress}
              </h3>
              <div>
                {worksAndTheses.map((publication) => (
                  <PublicationCard key={publication.title} publication={publication} />
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="py-4">
          <SectionHeading id="education" title={t.cv.education} />
          <div>
            {localizedContent.education.map((item) => (
              <article
                key={`${item.school}-${item.program}`}
                className="border-t border-stone-200/80 py-5 first:border-t-0 first:pt-0 dark:border-stone-800/80"
              >
                <div className="cv-entry-heading">
                  <h3 className="cv-entry-title font-sans text-lg font-semibold leading-snug text-stone-900 dark:text-stone-100">
                    {item.school}
                  </h3>
                  {item.date && (
                    <p className="cv-entry-date text-sm text-stone-500 dark:text-stone-400">
                      {item.date}
                    </p>
                  )}
                </div>
                <p className="mt-1 text-base font-medium text-stone-700 dark:text-stone-300">
                  {item.program}
                </p>
                <p className="mt-2 text-base leading-relaxed text-stone-700 dark:text-stone-300">
                  {item.details}
                </p>
                {item.courses && (
                  <p className="mt-2 text-sm leading-relaxed text-stone-600 dark:text-stone-400">
                    <span className="font-semibold text-stone-700 dark:text-stone-300">
                      {t.common.courses}:{' '}
                    </span>
                    {item.courses}
                  </p>
                )}
                {item.awards && (
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {item.awards.map((award) => (
                      <Tag key={award}>{award}</Tag>
                    ))}
                  </div>
                )}
                {item.note && (
                  <p className="mt-2 text-sm text-stone-600 dark:text-stone-400">
                    {item.note}
                  </p>
                )}
                {item.accreditation && (
                  <p className="mt-2 text-sm text-stone-500 dark:text-stone-400">
                    {t.common.accreditation}: {item.accreditation}
                  </p>
                )}
              </article>
            ))}
          </div>
        </section>

        <section className="py-4">
          <SectionHeading id="skills" title={t.cv.skills} />
          <dl className="space-y-3">
            {localizedContent.skillGroups.map((group, index) => {
              const label = t.skillGroups[index] ?? group.label;

              return (
                <div key={label} className="grid gap-1 sm:grid-cols-[10rem_1fr] sm:gap-4">
                  <dt className="text-base font-semibold text-stone-700 dark:text-stone-300">
                    {label}
                  </dt>
                  <dd className="text-base leading-relaxed text-stone-600 dark:text-stone-400">
                    {group.items.join(', ')}
                  </dd>
                </div>
              );
            })}
          </dl>
        </section>

        <section className="py-4">
          <SectionHeading id="volunteering" title={t.cv.volunteering} />
          <div>
            {t.volunteering.map((item) => (
              <VolunteerEntry key={`${item.org}-${item.role}`} item={item} />
            ))}
          </div>
        </section>

        <section className="py-4">
          <SectionHeading id="contact" title={t.common.contact} />
          <ContactLinks
            profile={profile}
            labels={{
              copy: t.common.copyEmail,
              copied: t.common.copied,
              aria: t.aria.copyEmail
            }}
          />
        </section>
      </div>
    </div>
  );
};

export default CV;
