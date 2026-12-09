import {
  LinkItem,
  PublicationItem,
  SiteProfile,
  VolunteerItem
} from './types';
import thesisPdfUrl from '@/assets/master-thesis/thesis.pdf';

export type Language = 'en' | 'fr';

type Dictionary = {
  nav: Record<'home' | 'publications' | 'cv' | 'projects', string>;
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
    selectedWork: string;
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
    peerReviewed: string;
    worksInProgress: string;
    skills: string;
    volunteering: string;
  };
  publicationsPage: {
    title: string;
    intro: string;
    working: string;
    conference: string;
    theses: string;
  };
  projects: {
    title: string;
    intro: string;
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
    nav: {
      home: 'Home',
      publications: 'Publications',
      cv: 'CV',
      projects: 'Projects'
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
      selectedWork: 'Selected work',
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
      peerReviewed: 'Peer-Reviewed Publications',
      worksInProgress: 'Works in Progress & Theses',
      skills: 'Technical Skills',
      volunteering: 'Talks & Community'
    },
    publicationsPage: {
      title: 'Publications',
      intro: 'Peer-reviewed research, manuscripts in preparation, and graduate thesis.',
      working: 'Working & Under Preparation',
      conference: 'Conference Papers',
      theses: 'Theses'
    },
    projects: {
      title: 'Projects',
      intro: 'Research, works in progress, and machine learning projects.'
    },
    profile: {
      name: 'Meryem Ben Yahia',
      title: 'Machine Learning Research Engineer · Physics-Informed & Empirical Deep Learning',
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
          'Differentiable physics-informed Born-scattering Magnetic Polarizability Tensor forward model verified symbolically in SymPy and checked in Lean 4, cutting sensor prediction error by >20× on 53.8k held-out poses with zero neural layers, paired with Transformers, hybrid Mamba-2, and short-window physics optimization to reduce 12-DOF two-implant tracking error by 77% to 0.55 mm and 1.1° to 1.4° in real time.',
        category: 'wip',
        badge: 'In preparation',
        links: []
      },
      {
        title: 'ABIDE I+II Cross-Cohort Geometric Benchmark',
        venue: 'Manuscript in preparation (ESANN 2025 follow-up)',
        year: '2026',
        authors: 'Meryem Ben Yahia',
        summary:
          'Addressed harder cross-site and unseen-site generalization beyond single-cohort ABIDE I splits by scaling to 2,015 subjects and 24 clinical sites, removing 46 hidden cross-cohort duplicates via all-pairs entity deduplication, and combining Riemannian manifolds, Laplace-Beltrami eigenmodes, dynamical features, and unsupervised domain adaptation (0.820 multi-site AUC, 0.795 unseen-site AUC).',
        category: 'wip',
        badge: 'In preparation',
        links: []
      },
      {
        title: 'Inside Weight Space',
        venue: 'Working paper',
        year: '2026',
        authors: 'Meryem Ben Yahia',
        summary:
          'Evaluated 9 frozen open-weight LLMs on inferring a neural network’s training task directly from static serialized weights without execution: top models identify RL Atari games zero-shot (4/4 vs. 5% controls), and on 200 architecture-matched Model Zoo CNNs (predicting training dataset: MNIST vs. Fashion-MNIST), 2-shot in-context calibration separates a 1D scale shortcut (100% on raw weights) from a 2D spatial-filter pathway reaching 97.4% balanced classification accuracy on z-scored weights vs. 63.2% on z-scored shuffled weights (+34.2 percentage points, McNemar p = 0.00098, n = 38 on Muse-Glimmer-30B; replicated on Gemma-4-26B-A4B at 84.2% vs. 63.2%). Ongoing invariance and causal-splicing experiments (rank-Gaussianized weights, 90° filter rotations, paired neuron permutations, polarity flips, and Conv1/downstream swaps) localize which layers and symmetries drive this behavior.',
        category: 'wip',
        badge: 'Work in progress',
        links: []
      },
      {
        title:
          'Multimodal Explainable Automated Diagnosis of Autistic Spectrum Disorder',
        venue:
          'Proceedings of the 33rd European Symposium on Artificial Neural Networks, Computational Intelligence and Machine Learning (ESANN), pp. 329-334',
        year: '2025',
        authors: 'Meryem Ben Yahia, Moncef Garouani, Julien Aligon',
        summary:
          'A multimodal framework combining phenotypic variables and resting-state fMRI connectivity features across 1,112 ABIDE I subjects with 5-fold cross-validation and SHAP-based explainability.',
        category: 'peer-reviewed',
        badge: 'Conference Paper',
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
          'Evaluated Mamba sequence models under compute-constrained CPU ablations on sequences sampled from 500M+ student answers across two countries, varying sequence length, depth, state size, learning rate, and kernel size.',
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
        role: 'Volunteer Member',
        date: 'Dec 2025 - Present, Montpellier',
        description:
          'Volunteering to meet primary needs of homeless people through social watch services in the Montpellier area.',
        link: {
          label: 'Organization',
          url: 'https://emus34.fr/',
          external: true
        }
      },
      {
        org: 'Google Developer Student Clubs',
        role: 'Founding Member and Co-organizer',
        date: 'Oct 2024 - Mar 2025, Vienna',
        description:
          'Co-organized English AI workshops and technical events at TU Wien for 100+ university participants.',
        highlight: {
          type: 'Speaker',
          content:
            'Shared computational principles for language processing in humans and deep language models.',
          link: {
            label: 'Event',
            url: 'https://gdg.community.dev/events/details/google-gdg-on-campus-vienna-university-of-technology-presents-neuroai-bridging-neuroscience-and-ai/',
            external: true
          }
        }
      },
      {
        org: 'Atlas Center, Al Akhawayn University',
        role: 'Team Lead',
        date: 'Jun 2021 - Feb 2022, Online',
        description:
          'Mentored two students on a workshop management application built with PowerApps.'
      }
    ]
  },
  fr: {
    nav: {
      home: 'Accueil',
      publications: 'Publications',
      cv: 'CV',
      projects: 'Projets'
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
      selectedWork: 'Travaux choisis',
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
      peerReviewed: 'Publications avec comité de lecture',
      worksInProgress: 'Travaux en cours et mémoire',
      skills: 'Compétences',
      volunteering: 'Interventions et engagements'
    },
    publicationsPage: {
      title: 'Publications',
      intro: 'Articles avec comité de lecture, manuscrits en préparation et mémoire de master.',
      working: 'Travaux en cours et manuscrits en préparation',
      conference: 'Articles de conférence',
      theses: 'Mémoires'
    },
    projects: {
      title: 'Projets',
      intro: 'Recherche, travaux en cours et projets de machine learning.'
    },
    profile: {
      name: 'Meryem Ben Yahia',
      title: 'Ingénieure de recherche Machine Learning · Physique différentiable & Deep Learning empirique',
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
          'Modèle direct différentiable du tenseur de polarisabilité magnétique par diffusion de Born informé par la physique, vérifié symboliquement dans SymPy et contrôlé en Lean 4, réduisant l’erreur de prédiction des capteurs de >20× sur 53,8k poses hors entraînement avec zéro couche neuronale, et couplé à Transformers, Mamba-2 hybride et optimisation physique sur fenêtre courte pour réduire l’erreur de suivi 3D à 12 DDL de deux implants de 77 % à 0,55 mm et 1,1° à 1,4° en temps réel.',
        category: 'wip',
        badge: 'En préparation',
        links: []
      },
      {
        title: 'ABIDE I+II Cross-Cohort Geometric Benchmark',
        venue: 'Manuscrit en préparation (suite ESANN 2025)',
        year: '2026',
        authors: 'Meryem Ben Yahia',
        summary:
          'Travail ciblant la généralisation inter-sites et sur sites inédits au-delà d’ABIDE I seul, étendu à 2 015 sujets et 24 sites cliniques après suppression de 46 doublons cachés inter-cohortes par déduplication par paires, en combinant variétés riemanniennes, modes propres de Laplace-Beltrami, caractéristiques dynamiques et adaptation de domaine non supervisée (0,820 AUC multi-sites, 0,795 AUC sur site inédit).',
        category: 'wip',
        badge: 'En préparation',
        links: []
      },
      {
        title: 'Inside Weight Space',
        venue: 'Document de travail',
        year: '2026',
        authors: 'Meryem Ben Yahia',
        summary:
          'Évaluation de 9 LLM à poids ouverts figés pour inférer la tâche d’entraînement d’un réseau de neurones à partir de ses poids sérialisés sans exécution : les meilleurs modèles identifient les jeux RL Atari en zero-shot (4/4 contre 5 % sur les contrôles), et sur 200 CNN Model Zoo à architecture appariée (prédiction du jeu de données : MNIST vs Fashion-MNIST), une calibration in-context 2-shot dissocie un raccourci d’échelle 1D (100 % sur poids bruts) d’une voie spatiale 2D atteignant 97,4 % de précision équilibrée sur poids normalisés (z-score) contre 63,2 % sur poids normalisés mélangés (+34,2 points, test de McNemar p = 0,00098, n = 38 sur Muse-Glimmer-30B ; répliqué sur Gemma-4-26B-A4B à 84,2 % contre 63,2 %). Des expériences d’invariance et d’épissage causal en cours (poids gaussianisés par rang, rotations à 90°, permutations appariées, inversions de polarité et échanges Conv1/couches aval) localisent les couches et symétries responsables.',
        category: 'wip',
        badge: 'Travaux en cours',
        links: []
      },
      {
        title:
          'Multimodal Explainable Automated Diagnosis of Autistic Spectrum Disorder',
        venue:
          'Proceedings of the 33rd European Symposium on Artificial Neural Networks, Computational Intelligence and Machine Learning (ESANN), pp. 329-334',
        year: '2025',
        authors: 'Meryem Ben Yahia, Moncef Garouani, Julien Aligon',
        summary:
          'Un framework multimodal combinant variables phénotypiques et connectivité fMRI au repos sur 1 112 sujets d’ABIDE I, avec validation croisée 5-fold et explicabilité par SHAP.',
        category: 'peer-reviewed',
        badge: 'Article de conférence',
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
          'Évaluation de modèles séquentiels Mamba via des études d’ablation sous contraintes CPU sur des séquences échantillonnées parmi plus de 500 millions de réponses d’élèves dans deux pays, en variant longueur, profondeur, taille d’état, taux d’apprentissage et taille de noyau.',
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
        role: 'Membre bénévole',
        date: 'déc. 2025 - aujourd’hui, Montpellier',
        description:
          'Bénévolat auprès de personnes sans-abri pour répondre à des besoins primaires via des services de veille sociale dans la région de Montpellier.',
        link: {
          label: 'Organisation',
          url: 'https://emus34.fr/',
          external: true
        }
      },
      {
        org: 'Google Developer Student Clubs',
        role: 'Membre fondatrice et co-organisatrice',
        date: 'oct. 2024 - mars 2025, Vienne',
        description:
          'Co-organisation d’ateliers d’IA en anglais et d’événements techniques à la TU Wien pour plus de 100 participants universitaires.',
        highlight: {
          type: 'Intervenante',
          content:
            'Présentation de principes computationnels du traitement du langage chez l’humain et dans les grands modèles de langage.',
          link: {
            label: 'Événement',
            url: 'https://gdg.community.dev/events/details/google-gdg-on-campus-vienna-university-of-technology-presents-neuroai-bridging-neuroscience-and-ai/',
            external: true
          }
        }
      },
      {
        org: 'Atlas Center, Al Akhawayn University',
        role: 'Responsable d’équipe',
        date: 'juin 2021 - févr. 2022, en ligne',
        description:
          'Encadrement de deux étudiantes sur une application de gestion d’ateliers construite avec PowerApps.'
      }
    ]
  }
};
