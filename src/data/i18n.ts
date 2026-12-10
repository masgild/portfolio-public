import {
  LinkItem,
  PublicationItem,
  SiteProfile,
  VolunteerItem
} from './types';
import thesisPdfUrl from '@/assets/master-thesis/thesis.pdf';
import type { ResearchType } from './research';

export type Language = 'en' | 'fr';

type Dictionary = {
  nav: Record<'home' | 'research' | 'cv', string>;
  research: { title: string; legend: string; types: Record<ResearchType, string> };
  aria: {
    mainNavigation: string;
    languageToggle: string;
    profilePicture: string;
    copyEmail: string;
    skipToContent: string;
  };
  common: {
    contact: string;
    viewProject: string;
    copied: string;
    copyEmail: string;
    courses: string;
    accreditation: string;
    projectRole: string;
    printCv: string;
    bibtex: string;
    copyBibtex: string;
    hideBibtex: string;
  };
  cv: {
    title: string;
    intro: string;
    experience: string;
    education: string;
    publications: string;
    publicationDetails: string;
    peerReviewed: string;
    worksInProgress: string;
    skills: string;
    volunteering: string;
  };
  profile: SiteProfile;
  publications: PublicationItem[];
  skillGroups: string[];
  volunteering: VolunteerItem[];
  notFound: {
    title: string;
    message: string;
    backHome: string;
  };
};

const email = 'meryem.ben-yahia@lirmm.fr';
const cnrsEmail = 'meryem.ben-yahia@cnrs.fr';

const esannBibtex = `@inproceedings{benyahia2025multimodal,
  author    = {Ben Yahia, Meryem and Garouani, Moncef and Aligon, Julien},
  title     = {Multimodal Explainable Automated Diagnosis of Autistic Spectrum Disorder},
  booktitle = {Proceedings of the 33rd European Symposium on Artificial Neural Networks, Computational Intelligence and Machine Learning (ESANN)},
  pages     = {329--334},
  year      = {2025},
  url       = {https://www.esann.org/sites/default/files/proceedings/2025/ES2025-72.pdf}
}`;

const thesisBibtex = `@mastersthesis{benyahia2025mamba,
  author  = {Ben Yahia, Meryem},
  title   = {Mamba for Knowledge Tracing: Scalable Student Knowledge Modeling},
  school  = {Universit{\\'e} Jean Monnet},
  year    = {2025},
  month   = jun
}`;

const enLinks: LinkItem[] = [
  { label: email, url: `mailto:${email}` },
  { label: cnrsEmail, url: `mailto:${cnrsEmail}` },
  { label: 'GitHub', url: 'https://github.com/masgild', external: true },
  {
    label: 'LinkedIn',
    url: 'https://www.linkedin.com/in/meryem-ben-yahia/',
    external: true
  },
  {
    label: 'Google Scholar',
    url: 'https://scholar.google.com/citations?user=Tu2CNxoAAAAJ&hl=en',
    external: true
  },
  {
    label: 'ORCID',
    url: 'https://orcid.org/0009-0009-5275-4043',
    external: true
  }
];

const frLinks: LinkItem[] = [
  { label: email, url: `mailto:${email}` },
  { label: cnrsEmail, url: `mailto:${cnrsEmail}` },
  { label: 'GitHub', url: 'https://github.com/masgild', external: true },
  {
    label: 'LinkedIn',
    url: 'https://www.linkedin.com/in/meryem-ben-yahia/',
    external: true
  },
  {
    label: 'Google Scholar',
    url: 'https://scholar.google.com/citations?user=Tu2CNxoAAAAJ&hl=fr',
    external: true
  },
  {
    label: 'ORCID',
    url: 'https://orcid.org/0009-0009-5275-4043',
    external: true
  }
];

export const dictionary: Record<Language, Dictionary> = {
  en: {
    research: {
      title: 'Research & publications',
      legend: 'Type of work',
      types: {
        conference: 'Conference paper',
        wip: 'Work in progress',
        thesis: 'Master’s thesis',
        coursework: 'Academic project'
      }
    },
    nav: {
      home: 'Home',
      research: 'Research',
      cv: 'CV'
    },
    aria: {
      mainNavigation: 'Main navigation',
      languageToggle: 'Switch language to French',
      profilePicture: 'Profile picture of Meryem Ben Yahia',
      copyEmail: 'Copy email address',
      skipToContent: 'Skip to main content'
    },
    notFound: {
      title: '404',
      message: 'Page not found.',
      backHome: 'Back to home'
    },
    common: {
      contact: 'Contact',
      viewProject: 'View project',
      copied: 'Copied',
      copyEmail: 'Copy email',
      courses: 'Courses',
      accreditation: 'Accreditation',
      projectRole: 'My role',
      printCv: 'Print / Save PDF',
      bibtex: 'BibTeX',
      copyBibtex: 'Copy BibTeX',
      hideBibtex: 'Hide BibTeX'
    },
    cv: {
      title: 'CV',
      intro:
        'Machine Learning Research Engineer at the Laboratory of Informatics, Robotics and Microelectronics of Montpellier (LIRMM), a research unit of the French National Centre for Scientific Research (CNRS). Work spans differentiable physics-informed modeling, sequence models, weight-space analysis, and geometric domain adaptation.',
      experience: 'Experience',
      education: 'Education',
      publications: 'Publications & Manuscripts',
      publicationDetails: 'View abstracts, papers & BibTeX',
      peerReviewed: 'Peer-Reviewed Publications',
      worksInProgress: 'Works in Progress & Theses',
      skills: 'Technical Skills',
      volunteering: 'Talks & Community'
    },
    profile: {
      name: 'Meryem Ben Yahia',
      title: 'Machine Learning Research Engineer, Physics-Informed & Empirical Deep Learning',
      location: 'Montpellier, France',
      email,
      emails: [email, cnrsEmail],
      links: enLinks
    },
    publications: [
      {
        title:
          'Born-Scattering Electromagnetic Pose Estimation for Real-Time 12-DOF Knee-Prosthesis Tracking',
        venue: 'CNRS, LIRMM (Interactive Digital Humans team)',
        year: '2026',
        authors: 'Meryem Ben Yahia',
        summary:
          'Combines differentiable electromagnetic modeling based on Born scattering with sequence models and physics-based optimization to track knee implants in real time.',
        category: 'wip',
        links: []
      },
      {
        projectId: 'abide',
        title: 'ABIDE I+II Cross-Cohort Geometric Benchmark',
        venue: 'Manuscript in preparation (ESANN 2025 follow-up)',
        year: '2026',
        authors: 'Meryem Ben Yahia',
        summary:
          'Extends the ESANN 2025 ASD study to examine how neuroimaging models generalize across ABIDE I and II cohorts and to unseen clinical sites.',
        category: 'wip',
        links: []
      },
      {
        projectId: 'weight-space',
        title: 'Inside Weight Space',
        venue: 'Working paper',
        year: '2026',
        authors: 'Meryem Ben Yahia',
        summary:
          'Investigates whether frozen open-weight language models can infer a neural network’s training task from its serialized weights without executing it.',
        category: 'wip',
        links: []
      },
      {
        projectId: 'asd',
        title:
          'Multimodal Explainable Automated Diagnosis of Autistic Spectrum Disorder',
        venue:
          'Proceedings of the 33rd European Symposium on Artificial Neural Networks, Computational Intelligence and Machine Learning (ESANN), pp. 329-334',
        year: '2025',
        authors: 'Meryem Ben Yahia, Moncef Garouani, Julien Aligon',
        summary: '',
        category: 'peer-reviewed',
        bibtex: esannBibtex,
        links: [
          {
            label: 'PDF',
            url: 'https://www.esann.org/sites/default/files/proceedings/2025/ES2025-72.pdf',
            external: true
          },
          {
            label: 'Code',
            url: 'https://github.com/masgild/Multimodal-Explainable-Automated-Diagnosis-of-Autistic-Spectrum-Disorder',
            external: true
          }
        ]
      },
      {
        title: 'Mamba for Knowledge Tracing: Scalable Student Knowledge Modeling',
        venue:
          'Université Jean Monnet & Snappet, Inc. (June 2025)',
        year: '2025',
        authors: 'Meryem Ben Yahia',
        summary:
          'Examines Mamba sequence models for knowledge tracing: predicting student performance from past mathematics answers.',
        category: 'thesis',
        badge: 'M.Sc. Thesis',
        bibtex: thesisBibtex,
        links: [
          {
            label: 'PDF',
            url: thesisPdfUrl,
            external: true
          }
        ]
      }
    ],
    skillGroups: [
      'Deep Learning & Math',
      'Scientific Computing',
      'Experiments & Tooling',
      'Databases',
      'Languages'
    ],
    volunteering: [
      {
        org: 'Équipe Mobile d’Urgences Sociales de Montpellier',
        orgUrl: 'https://emus34.fr/',
        role: 'Volunteer Member',
        date: 'Dec 2025 - Present',
        location: 'Montpellier, France',
        description:
          'Volunteering to meet primary needs of homeless people through social watch services in the Montpellier area.'
      },
      {
        org: 'Google Developer Student Clubs',
        role: 'Founding Member and Co-organizer',
        date: 'Oct 2024 - Mar 2025',
        location: 'Vienna, Austria',
        description:
          'Co-organized English AI workshops and technical events at TU Wien for 100+ university participants.',
        highlight: {
          type: 'Speaker',
          content:
            'Shared computational principles for language processing in humans and deep language models.'
        }
      },
      {
        org: 'Atlas Center, Al Akhawayn University',
        orgUrl: 'https://aui.ma/',
        role: 'Team Lead',
        date: 'Jun 2021 - Feb 2022',
        location: 'Online',
        description:
          'Mentored two students on a workshop management application built with PowerApps.'
      }
    ]
  },
  fr: {
    research: {
      title: 'Recherche et publications',
      legend: 'Type de travail',
      types: {
        conference: 'Article de conférence',
        wip: 'Travaux en cours',
        thesis: 'Mémoire de master',
        coursework: 'Projet académique'
      }
    },
    nav: {
      home: 'Accueil',
      research: 'Recherche',
      cv: 'CV'
    },
    aria: {
      mainNavigation: 'Navigation principale',
      languageToggle: 'Passer la langue en anglais',
      profilePicture: 'Photo de profil de Meryem Ben Yahia',
      copyEmail: "Copier l'adresse e-mail",
      skipToContent: 'Passer au contenu principal'
    },
    notFound: {
      title: '404',
      message: 'Page introuvable.',
      backHome: "Retour à l'accueil"
    },
    common: {
      contact: 'Contact',
      viewProject: 'Voir le projet',
      copied: 'Copié',
      copyEmail: "Copier l'e-mail",
      courses: 'Cours',
      accreditation: 'Accréditation',
      projectRole: 'Mon rôle',
      printCv: 'Imprimer / PDF',
      bibtex: 'BibTeX',
      copyBibtex: 'Copier BibTeX',
      hideBibtex: 'Masquer BibTeX'
    },
    cv: {
      title: 'CV',
      intro:
        'Ingénieure de recherche Machine Learning au Laboratoire d’Informatique, de Robotique et de Microélectronique de Montpellier (LIRMM), unité de recherche du Centre national de la recherche scientifique (CNRS). Travaux en physique différentiable, modèles séquentiels, analyse de l’espace des poids et adaptation de domaine géométrique.',
      experience: 'Expérience',
      education: 'Formation',
      publications: 'Publications et manuscrits',
      publicationDetails: 'Consulter les résumés, articles et références BibTeX',
      peerReviewed: 'Publications avec comité de lecture',
      worksInProgress: 'Travaux en cours et mémoire',
      skills: 'Compétences',
      volunteering: 'Interventions et engagements'
    },
    profile: {
      name: 'Meryem Ben Yahia',
      title: 'Ingénieure de recherche Machine Learning, Physique différentiable & Deep Learning empirique',
      location: 'Montpellier, France',
      email,
      emails: [email, cnrsEmail],
      links: frLinks
    },
    publications: [
      {
        title:
          'Born-Scattering Electromagnetic Pose Estimation for Real-Time 12-DOF Knee-Prosthesis Tracking',
        venue: 'CNRS, LIRMM (équipe Interactive Digital Humans)',
        year: '2026',
        authors: 'Meryem Ben Yahia',
        summary:
          'Associe une modélisation électromagnétique différentiable fondée sur la diffusion de Born à des modèles séquentiels et à une optimisation physique pour suivre des implants du genou en temps réel. L’approche exploite de courtes fenêtres temporelles pour lever l’ambiguïté de pose d’une mesure isolée.',
        category: 'wip',
        links: []
      },
      {
        projectId: 'abide',
        title: 'ABIDE I+II Cross-Cohort Geometric Benchmark',
        venue: 'Manuscrit en préparation (suite ESANN 2025)',
        year: '2026',
        authors: 'Meryem Ben Yahia',
        summary:
          'Prolonge l’étude ESANN 2025 sur les TSA pour examiner la généralisation des modèles de neuroimagerie entre les cohortes ABIDE I et II et vers des sites cliniques inédits. Le benchmark évalue des représentations géométriques et l’adaptation de domaine, avec déduplication inter-cohortes et séparation stricte des sites d’entraînement et de test.',
        category: 'wip',
        links: []
      },
      {
        projectId: 'weight-space',
        title: 'Inside Weight Space',
        venue: 'Document de travail',
        year: '2026',
        authors: 'Meryem Ben Yahia',
        summary:
          'Étudie si des modèles de langage à poids ouverts figés peuvent inférer la tâche d’entraînement d’un réseau de neurones à partir de ses poids sérialisés, sans l’exécuter. Les résultats préliminaires distinguent les raccourcis liés à l’échelle des poids d’une sensibilité à la structure spatiale des filtres ; les expériences en cours examinent les couches et les symétries de paramètres impliquées.',
        category: 'wip',
        links: []
      },
      {
        projectId: 'asd',
        title:
          'Multimodal Explainable Automated Diagnosis of Autistic Spectrum Disorder',
        venue:
          'Proceedings of the 33rd European Symposium on Artificial Neural Networks, Computational Intelligence and Machine Learning (ESANN), pp. 329-334',
        year: '2025',
        authors: 'Meryem Ben Yahia, Moncef Garouani, Julien Aligon',
        summary:
          'Un framework multimodal combinant variables phénotypiques et connectivité fMRI au repos sur 1 112 sujets d’ABIDE I, avec validation croisée 5-fold et explicabilité par SHAP.',
        category: 'peer-reviewed',
        bibtex: esannBibtex,
        links: [
          {
            label: 'PDF',
            url: 'https://www.esann.org/sites/default/files/proceedings/2025/ES2025-72.pdf',
            external: true
          },
          {
            label: 'Code',
            url: 'https://github.com/masgild/Multimodal-Explainable-Automated-Diagnosis-of-Autistic-Spectrum-Disorder',
            external: true
          }
        ]
      },
      {
        title: 'Mamba for Knowledge Tracing: Scalable Student Knowledge Modeling',
        venue:
          'Université Jean Monnet & Snappet, Inc. (juin 2025)',
        year: '2025',
        authors: 'Meryem Ben Yahia',
        summary:
          'Étudie les modèles séquentiels Mamba pour le suivi des connaissances : prédire les performances des élèves à partir de leurs réponses antérieures en mathématiques. Le mémoire examine le compromis entre qualité prédictive et coût de calcul dans les applications éducatives.',
        category: 'thesis',
        badge: 'Mémoire de M.Sc.',
        bibtex: thesisBibtex,
        links: [
          {
            label: 'PDF',
            url: thesisPdfUrl,
            external: true
          }
        ]
      }
    ],
    skillGroups: [
      'Deep Learning & Maths',
      'Calcul scientifique',
      'Expérimentation & outils',
      'Bases de données',
      'Langues'
    ],
    volunteering: [
      {
        org: 'Équipe Mobile d’Urgences Sociales de Montpellier',
        orgUrl: 'https://emus34.fr/',
        role: 'Membre bénévole',
        date: 'déc. 2025 - aujourd’hui',
        location: 'Montpellier, France',
        description:
          'Bénévolat auprès de personnes sans-abri pour répondre à des besoins primaires via des services de veille sociale dans la région de Montpellier.'
      },
      {
        org: 'Google Developer Student Clubs',
        role: 'Membre fondatrice et co-organisatrice',
        date: 'oct. 2024 - mars 2025',
        location: 'Vienne, Autriche',
        description:
          'Co-organisation d’ateliers d’IA en anglais et d’événements techniques à la TU Wien pour plus de 100 participants universitaires.',
        highlight: {
          type: 'Intervenante',
          content:
            'Présentation de principes computationnels du traitement du langage chez l’humain et dans les grands modèles de langage.'
        }
      },
      {
        org: 'Atlas Center, Al Akhawayn University',
        orgUrl: 'https://aui.ma/',
        role: 'Responsable d’équipe',
        date: 'juin 2021 - févr. 2022',
        location: 'En ligne',
        description:
          'Encadrement de deux étudiantes sur une application de gestion d’ateliers construite avec PowerApps.'
      }
    ]
  }
};
