import { useEffect } from 'react';
import { ProjectPreview, SectionHeading } from '../components/Editorial';
import { useLanguage } from '@/app/LanguageContext';
import { LOCALIZED_CONTENT } from '@/data/constants';

const Projects = () => {
  const { language, t } = useLanguage();

  useEffect(() => {
    document.title = `Meryem Ben Yahia | ${t.projects.title}`;
  }, [t.projects.title]);

  const projects = LOCALIZED_CONTENT[language].projects;

  return (
    <div className="page-shell">
      <div className="page-inner">
        <header className="page-header">
          <h1 className="page-title">{t.projects.title}</h1>
          <p className="page-intro">{t.projects.intro}</p>
        </header>

        <section aria-labelledby="selected-projects-title" className="pt-7 pb-3">
          <SectionHeading id="selected-projects-title" title={t.common.selectedWork} />
          <div>
            {projects.map((project) => (
              <ProjectPreview
                key={project.title}
                project={project}
              />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default Projects;
