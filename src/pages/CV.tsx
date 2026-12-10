import { useEffect } from 'react';
import {
  ExperienceEntry,
  SectionHeading,
  VolunteerEntry
} from '../components/Editorial';
import { useLanguage } from '@/app/LanguageContext';
import { LOCALIZED_CONTENT } from '@/data/constants';
import './CV.css';

const CV = () => {
  const { language, t } = useLanguage();
  const localizedContent = LOCALIZED_CONTENT[language];

  useEffect(() => {
    document.title = `Meryem Ben Yahia | ${t.cv.title}`;
  }, [t.cv.title]);

  return (
    <div className="page-shell cv-page">
      <div className="page-inner">
        <header className="page-header">
          <h1 className="page-title">{t.cv.title}</h1>
        </header>
        <p className="page-intro">{t.cv.intro}</p>

        <div className="cv-sections mt-5 space-y-5">
          <section>
            <SectionHeading id="experience" title={t.cv.experience} />
            <div className="space-y-3">
              {localizedContent.experiences.map((item) => (
                <ExperienceEntry key={`${item.org}-${item.title}`} item={item} />
              ))}
            </div>
          </section>

          <section>
            <SectionHeading id="education" title={t.cv.education} />
            <div className="space-y-3">
              {localizedContent.education.map((item) => (
                <article key={`${item.school}-${item.program}`}>
                  <div className="cv-entry-heading">
                    <h3 className="cv-entry-title font-sans font-semibold leading-snug text-[#1f2429] dark:text-stone-100">
                      {item.program}
                    </h3>
                    {item.date && (
                      <p className="cv-entry-date text-stone-600 dark:text-stone-400">
                        {item.date}
                      </p>
                    )}
                  </div>
                  <p className="mt-0.5 font-semibold">
                    <a href={item.schoolUrl} target="_blank" rel="noopener noreferrer" className="editorial-link">
                      {item.school}
                    </a>
                  </p>
                  <p className="text-stone-500 dark:text-stone-400">{item.location}</p>
                  <ul className="cv-bullets text-ink dark:text-stone-300">
                    {item.details && <li>{item.details}</li>}
                    {item.courses && (
                      <li><strong className="font-semibold">{t.common.courses}:</strong> {item.courses}</li>
                    )}
                    {item.note && <li>{item.note}</li>}
                    {item.accreditation && <li>{t.common.accreditation}: {item.accreditation}</li>}
                  </ul>
                  {item.awards && (
                    <div className="mt-3">
                      <p className="font-semibold">{language === 'fr' ? 'Bourses' : 'Scholarships'}</p>
                      <ul className="cv-bullets">
                        {item.awards.map((award) => <li key={award}>{award}</li>)}
                      </ul>
                    </div>
                  )}
                </article>
              ))}
            </div>
          </section>

          <section>
            <SectionHeading id="skills" title={t.cv.skills} />
            <ul className="cv-bullets text-ink dark:text-stone-300">
              {localizedContent.skillGroups.map((group, index) => (
                <li key={group.label}>
                  <strong className="font-semibold">{t.skillGroups[index] ?? group.label}:</strong>{' '}
                  {group.items.join(', ')}
                </li>
              ))}
            </ul>
          </section>

          <section>
            <SectionHeading id="volunteering" title={t.cv.volunteering} />
            <div className="space-y-3">
              {t.volunteering.map((item) => (
                <VolunteerEntry key={`${item.org}-${item.role}`} item={item} />
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default CV;
