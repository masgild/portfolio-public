import { useEffect } from 'react';
import { PublicationCard, SectionHeading } from '@/components/Editorial';
import { useLanguage } from '@/app/LanguageContext';

const Publications = () => {
  const { t } = useLanguage();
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
        </header>

        <div className="mt-8 space-y-8">
          <section>
            <SectionHeading id="theses" title={t.publicationsPage.theses} />
            <div className="space-y-5">
              {theses.map((publication) => (
                <PublicationCard
                  key={publication.title}
                  publication={publication}
                  headingLevel="h3"
                  showBadge={false}
                />
              ))}
            </div>
          </section>

          <section>
            <SectionHeading id="conference" title={t.publicationsPage.conference} />
            <div className="space-y-5">
              {conference.map((publication) => (
                <PublicationCard
                  key={publication.title}
                  publication={publication}
                  headingLevel="h3"
                  showBadge={false}
                />
              ))}
            </div>
          </section>

          <section>
            <SectionHeading id="working" title={t.publicationsPage.working} />
            <div className="space-y-5">
              {working.map((publication) => (
                <PublicationCard
                  key={publication.title}
                  publication={publication}
                  headingLevel="h3"
                  showBadge={false}
                />
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Publications;

