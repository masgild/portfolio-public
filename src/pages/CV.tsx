import { useEffect, useState } from 'react';
import { Printer } from 'lucide-react';
import {
  ContactLinks,
  ExperienceEntry,
  PublicationCard,
  SectionHeading,
  Tag,
  VolunteerEntry
} from '../components/Editorial';
import { useLanguage } from '@/app/LanguageContext';
import { LOCALIZED_CONTENT } from '@/data/constants';
import OrganizationLogos from '@/components/OrganizationLogos';

const CV = () => {
  const { language, t } = useLanguage();
  const localizedContent = LOCALIZED_CONTENT[language];
  const peerReviewed = t.publications.filter((p) => p.category === 'peer-reviewed');
  const worksAndTheses = t.publications.filter((p) => p.category !== 'peer-reviewed');

  useEffect(() => {
    document.title = `Meryem Ben Yahia | ${t.cv.title}`;
  }, [t.cv.title]);
  const profile = t.profile;
  const sectionIds = ['experience', 'publications', 'education', 'skills', 'volunteering', 'contact'] as const;
  const [activeSection, setActiveSection] = useState<string>('experience');

  useEffect(() => {
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-18% 0px -65% 0px', threshold: 0 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [language]);

  const navItems = [
    ['experience', t.cv.experience],
    ['publications', t.cv.publications],
    ['education', t.cv.education],
    ['skills', t.cv.skills],
    ['volunteering', t.cv.volunteering],
    ['contact', t.common.contact]
  ] as const;

  return (
    <div className="page-shell cv-page">
      <div className="page-inner">
        <header className="page-header border-b-0 pb-4">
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
        </header>

        <nav
          aria-label={language === 'fr' ? 'Sections du CV' : 'CV sections'}
          className="cv-sticky-nav sticky top-0 z-20 -mx-1 flex flex-wrap gap-x-5 gap-y-1 border-b border-stone-200 bg-white/95 px-1 py-2.5 backdrop-blur-xs dark:border-stone-800/80 dark:bg-[#191c20]/95"
        >
          {navItems.map(([id, label]) => {
            const isActive = activeSection === id;
            return (
              <a
                key={id}
                href={`#${id}`}
                onClick={() => setActiveSection(id)}
                aria-current={isActive ? 'location' : undefined}
                className={`inline-flex min-h-8 items-center border-b-2 text-sm transition-colors ${
                  isActive
                    ? 'border-[#285B87] font-semibold text-[#285B87] dark:border-[#9fc4e9] dark:text-[#9fc4e9]'
                    : 'border-transparent text-stone-600 hover:text-[#285B87] dark:text-stone-400 dark:hover:text-[#9fc4e9]'
                }`}
              >
                {label}
              </a>
            );
          })}
        </nav>

        <div className="mt-8 space-y-8">
          <section>
            <SectionHeading id="experience" title={t.cv.experience} />
            <div className="space-y-5">
              {localizedContent.experiences.map((item) => (
                <ExperienceEntry key={`${item.org}-${item.title}`} item={item} />
              ))}
            </div>
          </section>

          <section>
            <SectionHeading id="publications" title={t.cv.publications} />
            <div className="space-y-6">
              <div>
                <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-stone-600 dark:text-stone-400">
                  {t.cv.peerReviewed}
                </h3>
                <div className="space-y-5">
                  {peerReviewed.map((publication) => (
                    <PublicationCard key={publication.title} publication={publication} headingLevel="h4" />
                  ))}
                </div>
              </div>
              <div>
                <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-stone-600 dark:text-stone-400">
                  {t.cv.worksInProgress}
                </h3>
                <div className="space-y-5">
                  {worksAndTheses.map((publication) => (
                    <PublicationCard key={publication.title} publication={publication} headingLevel="h4" />
                  ))}
                </div>
              </div>
            </div>
          </section>

          <section>
            <SectionHeading id="education" title={t.cv.education} />
            <div className="space-y-5">
              {localizedContent.education.map((item) => (
                <article key={`${item.school}-${item.program}`}>
                  <div className="cv-entry-heading">
                    <h3 className="cv-entry-title cv-organization font-sans text-lg font-semibold leading-snug text-[#1f2429] dark:text-stone-100">
                      <OrganizationLogos organization={item.school} />
                      <span>{item.school}</span>
                    </h3>
                    {item.date && (
                      <p className="cv-entry-date text-sm text-stone-600 dark:text-stone-400">
                        {item.date}
                      </p>
                    )}
                  </div>
                  <p className="mt-0.5 text-base font-medium text-[#343A40] dark:text-stone-300">
                    {item.program}
                  </p>
                  <p className="mt-2 text-base leading-relaxed text-[#343A40] dark:text-stone-300">
                    {item.details}
                  </p>
                  {item.courses && (
                    <p className="mt-2 text-sm leading-relaxed text-stone-600 dark:text-stone-400">
                      <span className="font-semibold text-[#343A40] dark:text-stone-300">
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
                    <p className="mt-2 text-sm text-stone-600 dark:text-stone-400">
                      {t.common.accreditation}: {item.accreditation}
                    </p>
                  )}
                </article>
              ))}
            </div>
          </section>

          <section>
            <SectionHeading id="skills" title={t.cv.skills} />
            <dl className="space-y-3">
              {localizedContent.skillGroups.map((group, index) => {
                const label = t.skillGroups[index] ?? group.label;

                return (
                  <div key={label} className="grid gap-1 sm:grid-cols-[10rem_1fr] sm:gap-4">
                    <dt className="text-base font-semibold text-[#1f2429] dark:text-stone-300">
                      {label}
                    </dt>
                    <dd className="text-base leading-relaxed text-[#343A40] dark:text-stone-400">
                      {group.items.join(', ')}
                    </dd>
                  </div>
                );
              })}
            </dl>
          </section>

          <section>
            <SectionHeading id="volunteering" title={t.cv.volunteering} />
            <div className="space-y-5">
              {t.volunteering.map((item) => (
                <VolunteerEntry key={`${item.org}-${item.role}`} item={item} />
              ))}
            </div>
          </section>

          <section>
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
    </div>
  );
};

export default CV;
