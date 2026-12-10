import type { LinkItem, ProjectItem, PublicationItem } from './types';

export const RESEARCH_TYPES = ['conference', 'wip', 'thesis', 'coursework'] as const;
export type ResearchType = typeof RESEARCH_TYPES[number];

export interface ResearchItem {
  id: string;
  title: string;
  authors?: string;
  venue?: string;
  date: string;
  year: number;
  kind: ResearchType;
  summary: string;
  details: string[];
  links: LinkItem[];
  bibtex?: string;
}

export function buildResearchEntries(
  publications: PublicationItem[],
  projects: ProjectItem[]
): ResearchItem[] {
  const year = (date: string) => Number(date.match(/\d{4}/)?.[0] ?? 0);
  const projectLinks = (project: ProjectItem): LinkItem[] =>
    project.links ?? (project.link ? [{ label: 'GitHub', url: project.link }] : []);
  const linkedProjects = new Set(publications.map((publication) => publication.projectId));

  const entries: ResearchItem[] = publications.map((publication) => {
    const project = projects.find((item) => item.id === publication.projectId);
    const links = [...publication.links, ...(project ? projectLinks(project) : [])];

    return {
      id: project?.id ?? publication.title.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      title: publication.title,
      authors: publication.authors,
      venue: publication.venue,
      date: publication.year,
      year: year(publication.year),
      kind: publication.category === 'peer-reviewed' ? 'conference' : publication.category,
      summary: publication.summary,
      details: project ? [project.role, project.interesting].filter((text): text is string => Boolean(text)) : [],
      links: links.filter((link, index) => links.findIndex((other) => other.url === link.url) === index),
      bibtex: publication.bibtex
    };
  });

  for (const project of projects) {
    if (linkedProjects.has(project.id)) continue;
    entries.push({
      id: project.id,
      title: project.title,
      venue: project.venue,
      date: project.date,
      year: year(project.date),
      kind: project.group === 'academic' ? 'coursework' : 'wip',
      summary: project.description,
      details: project.interesting ? [project.interesting] : [],
      links: projectLinks(project)
    });
  }

  return entries.sort((a, b) => b.year - a.year);
}
