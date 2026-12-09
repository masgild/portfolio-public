export interface LinkItem {
  label: string;
  url: string;
  external?: boolean;
}

export interface SiteProfile {
  name: string;
  title: string;
  location: string;
  email: string;
  emails: string[];
  links: LinkItem[];
}

export interface ProjectItem {
  title: string;
  description: string;
  date: string;
  status: string;
  venue?: string;
  tags: string[];
  link?: string;
  role?: string;
  interesting?: string;
  links?: LinkItem[];
}

export interface ExperienceItem {
  title: string;
  date: string;
  org: string;
  orgUrl?: string;
  location: string;
  bullets: string[];
  stack?: string[];
  link?: LinkItem;
}

export interface EducationItem {
  school: string;
  date?: string;
  program: string;
  details: string;
  courses?: string;
  note?: string;
  awards?: string[];
  accreditation?: string;
}

export interface SkillGroup {
  label: string;
  items: string[];
}

export interface PublicationItem {
  title: string;
  venue: string;
  year: string;
  authors: string;
  summary: string;
  category: 'peer-reviewed' | 'wip' | 'thesis';
  badge?: string;
  bibtex?: string;
  links: LinkItem[];
}

export interface VolunteerItem {
  org: string;
  role: string;
  date: string;
  description: string;
  link?: LinkItem;
  highlight?: {
    type: string;
    content: string;
    link?: LinkItem;
  };
}
