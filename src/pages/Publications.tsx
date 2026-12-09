import { useEffect } from 'react';
import { PublicationCard, SectionHeading } from '@/components/Editorial';
import { useLanguage } from '@/app/LanguageContext';

const Publications = () => {
  const { language, t } = useLanguage();
  const working = t.publications.filter((p) => p.category === 'wip');
  const conference = t.publications.filter((p) => p.category === 'peer-reviewed');
  const theses = t.publications.filter((p) => p.category === 'thesis');

  useEffect(() => {
    document.title = `Meryem Ben Yahia | ${t.publicationsPage.title}`;
  }, [t.publicationsPage.title]);

  return (
    <div className="page-shell">
      <div className="page-inner">
        <header className="page-header">
          <h1 className="page-title">{t.publicationsPage.title}</h1>
          <p className="page-intro">{t.publicationsPage.intro}</p>
          <nav
            aria-label={language === 'fr' ? 'Sections des publications' : 'Publication sections'}
            className="mt-4 flex flex-wrap gap-x-4 gap-y-1"
          >
            {[
              ['#conference', t.publicationsPage.conference],
              ['#theses', t.publicationsPage.theses],
              ['#working', t.publicationsPage.working]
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
          <SectionHeading id="conference" title={t.publicationsPage.conference} />
          <div>
            {conference.map((publication) => (
              <PublicationCard
                key={publication.title}
                publication={publication}
                headingLevel="h3"
              />
            ))}
          </div>
        </section>

        <section className="py-4">
          <SectionHeading id="theses" title={t.publicationsPage.theses} />
          <div>
            {theses.map((publication) => (
              <PublicationCard
                key={publication.title}
                publication={publication}
                headingLevel="h3"
              />
            ))}
          </div>
        </section>

        <section className="py-4">
          <SectionHeading id="working" title={t.publicationsPage.working} />
          <div>
            {working.map((publication) => (
              <PublicationCard
                key={publication.title}
                publication={publication}
                headingLevel="h3"
              />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default Publications;

