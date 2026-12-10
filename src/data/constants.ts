import {
  EducationItem,
  ExperienceItem,
  ProjectItem,
  SkillGroup
} from './types';
import robotLearningPdfUrl from '@/assets/tu-wien-coursework/robot-learning.pdf';

// Only add GitHub repository links after confirming that the repository is public.
export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: 'weight-space',
    group: 'research',
    statusTone: 'ongoing',
    title: 'Inside Weight Space',
    result: {
      value: '97.4%',
      label: 'balanced accuracy',
      context: 'Two-shot readout of z-scored CNN weights, Muse-Glimmer-30B, 38 held-out checkpoints. Shuffled-weight control: 63.2%.',
      preliminary: true
    },
    date: '2026',
    status: 'Work in progress',
    tags: [
      'Weight-space analysis',
      'Parameter symmetries',
      'Open-weight LLMs',
      'PyTorch'
    ],
    description:
      'Investigates whether frozen open-weight LLMs can infer what a neural network was trained to do purely from its serialized weights, without executing forward passes or using tools.',
    links: []
  },
  {
    id: 'abide',
    group: 'research',
    statusTone: 'ongoing',
    title: 'ABIDE I+II Cross-Cohort Geometric Benchmark',
    result: {
      value: '0.795',
      label: 'unseen-site AUC',
      context: 'Strict site-held-out evaluation, 2,015 subjects across 24 clinical sites, 46 cross-cohort duplicates removed.',
      preliminary: true
    },
    date: '2026',
    status: 'In preparation',
    tags: [
      'Riemannian manifolds',
      'Laplace-Beltrami eigenmodes',
      'Domain adaptation',
      'Neuroimaging'
    ],
    description:
      'Cross-site geometric neuroimaging benchmark extending the ESANN 2025 ASD study to 2,015 subjects and 24 clinical sites with duplicate removal and unseen-site evaluation.',
    links: []
  },
  {
    id: 'asd',
    group: 'research',
    statusTone: 'published',
    title: 'Multimodal Explainable Automated Diagnosis of Autism Spectrum Disorder',
    result: {
      value: '1,112',
      label: 'ABIDE I participants',
      context: 'Resting-state fMRI + phenotypic variables, Five-fold cross-validation, First-author ESANN 2025 paper.'
    },
    date: '2025',
    status: 'Published',
    tags: ['Multimodal ML', 'Explainability', 'fMRI', 'ASD'],
    description:
      'Research code for an ESANN 2025 paper on explainable ASD classification using multimodal neuroimaging and phenotypic data from 1,112 ABIDE I participants.',
    link: 'https://github.com/masgild/Multimodal-Explainable-Automated-Diagnosis-of-Autistic-Spectrum-Disorder',
    links: [
      {
        label: 'GitHub',
        url: 'https://github.com/masgild/Multimodal-Explainable-Automated-Diagnosis-of-Autistic-Spectrum-Disorder',
        external: true
      },
      {
        label: 'Paper',
        url: 'https://www.esann.org/sites/default/files/proceedings/2025/ES2025-72.pdf',
        external: true
      }
    ]
  },
  {
    id: 'robot',
    group: 'academic',
    statusTone: 'coursework',
    title: 'Multimodal Robot Action Segmentation (DiffAct + Mamba)',
    summary: 'Segmenting 13 assembly actions from synchronized robot video and proprioception, using Mamba and a diffusion decoder.',
    result: {
      value: '91.1%',
      label: 'frame-wise accuracy',
      context: '13-class teleoperated gearbox assembly, 88.2% F1@50, TU Wien coursework.'
    },
    date: 'Dec 2024',
    status: 'Coursework',
    venue: 'TU Wien, Robot Learning',
    tags: ['PyTorch', 'Mamba', 'Diffusion', 'ActionCLIP (LoRA)', 'DMP'],
    description:
      'Multimodal robotic gearbox assembly segmentation using ActionCLIP, Mamba, and dual-head DiffAct diffusion (91.1% accuracy, 88.2% F1@50) with DMP imitation.',
    links: [
      {
        label: 'PDF',
        url: robotLearningPdfUrl,
        external: true
      }
    ]
  },
  {
    id: 'waveform',
    group: 'academic',
    statusTone: 'coursework',
    title: 'Waveform Dataset Experiments',
    date: '2024',
    status: 'Coursework',
    tags: ['Classical ML', 'kNN', 'Model analysis', 'scikit-learn'],
    role:
      'Designed a sequence of introductory machine-learning experiments around the Waveform dataset, with k-nearest neighbours as the main object of study.',
    description:
      'A classical-ML study of the Waveform dataset focused on understanding kNN, its limitations, and how modelling choices affect performance.',
    link: 'https://github.com/masgild/Waveforms-Dataset',
    links: [
      {
        label: 'GitHub',
        url: 'https://github.com/masgild/Waveforms-Dataset',
        external: true
      }
    ]
  },
  {
    id: 'health-news',
    group: 'academic',
    statusTone: 'coursework',
    title: 'Health News in Twitter',
    result: {
      value: '≈58,000',
      label: 'health-news tweets',
      context: 'Topic extraction with LDA, Jaccard and coherence comparisons, Association-rule mining in R.'
    },
    date: '2024',
    status: 'Coursework',
    tags: ['Data mining', 'R', 'Topic modelling', 'Text mining'],
    role:
      'Built an end-to-end data-mining analysis in R, from exploratory analysis and preprocessing through unsupervised text-mining methods.',
    interesting:
      'The analysis works with roughly 58,000 health-news tweets from major outlets and includes LDA topic extraction, Jaccard and coherence comparisons, and association-rule mining.',
    description:
      'A practical data-mining project on health-news tweets, using R to explore, preprocess, model, and interpret structure in a large short-text corpus.',
    link: 'https://github.com/masgild/Health-News-Data-Mining-Project',
    links: [
      {
        label: 'GitHub',
        url: 'https://github.com/masgild/Health-News-Data-Mining-Project',
        external: true
      }
    ]
  }
];

export const PROJECTS_DATA_FR: ProjectItem[] = [
  {
    ...PROJECTS_DATA[0],
    result: {
      value: '97,4 %',
      label: 'précision équilibrée',
      context: 'Lecture 2-shot de poids CNN normalisés (z-score), Muse-Glimmer-30B, 38 checkpoints tenus à part. Contrôle avec poids mélangés : 63,2 %.',
      preliminary: true
    },
    status: 'En cours',
    tags: [
      'Analyse des poids',
      'Symétries de paramètres',
      'LLM ouverts',
      'PyTorch'
    ],
    role:
      'Évaluation de 9 LLM à poids ouverts figés sur des MLP de politiques RL Atari (prédiction du jeu en zero-shot : 4/4 contre 5 % sur les contrôles) et 200 CNN Model Zoo à architecture appariée (prédiction du jeu de données d’entraînement : MNIST vs Fashion-MNIST sur 38 checkpoints tenus hors entraînement).',
    interesting:
      'La lecture zero-shot des CNN reste proche du hasard (~50 %), tandis qu’une calibration in-context 2-shot dissocie un raccourci d’échelle 1D (100 % sur poids bruts) d’une voie spatiale 2D atteignant 97,4 % de précision équilibrée sur poids normalisés (z-score) contre 63,2 % sur poids normalisés mélangés (+34,2 points, test de McNemar p = 0,00098, n = 38 sur Muse-Glimmer-30B ; répliqué sur Gemma-4-26B-A4B à 84,2 % contre 63,2 %). Des expériences d’invariance et d’épissage causal en cours (poids gaussianisés par rang, rotations de filtres à 90°, permutations appariées de neurones, inversions de polarité et échanges Conv1/couches aval) localisent les couches et symétries responsables.',
    description:
      'Étudie si des LLM à poids ouverts figés peuvent inférer la tâche d’un réseau de neurones uniquement à partir de ses poids sérialisés, sans exécuter de passe avant ni utiliser d’outils.'
  },
  {
    ...PROJECTS_DATA[1],
    result: {
      value: '0,795',
      label: 'AUC sur site inédit',
      context: 'Évaluation stricte par site exclu, 2 015 sujets sur 24 sites cliniques, 46 doublons inter-cohortes retirés.',
      preliminary: true
    },
    status: 'En préparation',
    tags: [
      'Variétés riemanniennes',
      'Modes propres de Laplace-Beltrami',
      'Adaptation de domaine',
      'Neuroimagerie'
    ],
    role:
      'Évaluation de la généralisation inter-sites et sur sites inédits à travers 2 015 sujets et 24 sites cliniques via un pipeline de déduplication par paires (46 doublons cachés inter-cohortes retirés), des variétés riemanniennes, des modes propres de Laplace-Beltrami, des caractéristiques dynamiques et l’adaptation de domaine non supervisée.',
    interesting:
      'Obtention de 0,820 AUC multi-sites et 0,795 AUC sur site inédit sous évaluation stricte par site exclu.',
    description:
      'Benchmark géométrique multi-sites en neuroimagerie prolongeant l’étude ESANN 2025 sur les TSA à 2 015 sujets et 24 sites cliniques avec suppression des doublons et évaluation sur sites inédits.'
  },
  {
    ...PROJECTS_DATA[2],
    result: {
      value: '1 112',
      label: 'participants ABIDE I',
      context: 'IRMf au repos + variables phénotypiques, Validation croisée à cinq plis, Article ESANN 2025 en première autrice.'
    },
    status: 'Publié',
    tags: ['ML multimodal', 'Explicabilité', 'IRMf', 'TSA'],
    role:
      'Projet de recherche en première autrice mené à l’IRIT, couvrant la préparation des données, l’entraînement, la fusion multimodale, l’évaluation et l’explicabilité post-hoc.',
    interesting:
      'Combine la connectivité fMRI au repos avec des variables phénotypiques d’ABIDE I, compare des modèles par modalité et multimodaux, puis utilise SHAP pour analyser les variables influentes.',
    description:
      'Code de recherche de l’article ESANN 2025 sur la classification explicable des TSA à partir de données multimodales de neuroimagerie et de phénotype.',
    links: [
      {
        label: 'GitHub',
        url: 'https://github.com/masgild/Multimodal-Explainable-Automated-Diagnosis-of-Autistic-Spectrum-Disorder',
        external: true
      },
      {
        label: 'Article',
        url: 'https://www.esann.org/sites/default/files/proceedings/2025/ES2025-72.pdf',
        external: true
      }
    ]
  },
  {
    ...PROJECTS_DATA[3],
    summary: 'Segmentation de 13 actions d’assemblage à partir de vidéo et de proprioception synchronisées, avec Mamba et un décodeur de diffusion.',
    result: {
      value: '91,1 %',
      label: 'précision image par image',
      context: 'Assemblage téléopéré de boîte de vitesses en 13 classes, 88,2 % F1@50, Projet académique à la TU Wien.'
    },
    date: 'déc. 2024',
    status: 'Projet académique',
    description:
      'Framework multimodal de segmentation temporelle d’actions pour l’assemblage téléopéré d’une boîte de vitesses robotique en 13 classes, à partir de flux vidéo multi-vues et proprioceptifs synchronisés. Combine des caractéristiques visuelles ActionCLIP adaptées par LoRA, un encodage proprioceptif par modèle à espace d’états Mamba, une discrétisation de l’état de la pince et un décodeur de diffusion débruitante conditionnelle à double tête (DiffAct) pour une prédiction découplée des actions et des objets, atteignant 91,1 % de précision image par image et 88,2 % de F1@50, avec imitation de trajectoires par primitives de mouvement dynamiques (DMP).'
  },
  {
    ...PROJECTS_DATA[4],
    status: 'Projet académique',
    tags: ['ML classique', 'kNN', 'Analyse de modèles', 'scikit-learn'],
    role:
      'Série d’expériences d’introduction au Machine Learning sur le jeu Waveform, avec kNN comme principal objet d’étude.',
    interesting:
      'Le projet cherche surtout à comprendre les limites de kNN et à tester des choix pratiques pour améliorer son comportement, plutôt qu’à simplement maximiser un score.',
    description:
      'Étude de Machine Learning classique autour du jeu Waveform, centrée sur kNN, ses limites et l’effet des choix de modélisation.'
  },
  {
    ...PROJECTS_DATA[5],
    result: {
      value: '≈58 000',
      label: 'tweets de presse santé',
      context: 'Extraction de sujets par LDA, Comparaisons Jaccard et cohérence, Règles d’association en R.'
    },
    status: 'Projet académique',
    tags: ['Fouille de données', 'R', 'Modélisation thématique', 'Fouille de texte'],
    role:
      'Analyse de data mining de bout en bout en R, depuis l’exploration et le prétraitement jusqu’aux méthodes non supervisées de text mining.',
    interesting:
      'L’analyse porte sur environ 58 000 tweets de presse santé et inclut extraction de sujets par LDA, comparaisons Jaccard/cohérence et extraction de règles d’association.',
    description:
      'Projet pratique de data mining sur des tweets de presse santé, avec exploration, prétraitement, modélisation et interprétation d’un grand corpus de textes courts.'
  }
];

export const EXPERIENCE_DATA: ExperienceItem[] = [
  {
    title: 'Machine Learning Research Engineer',
    date: 'Nov 2025 - Present',
    org: 'CNRS, LIRMM (Interactive Digital Humans team)',
    orgUrl: 'https://www.lirmm.fr/',
    location: 'Montpellier, France',
    bullets: [
      'Built a PyTorch differentiable Born-scattering MPT model (verified in SymPy and Lean 4) that cut sensor error >20× across 53.8k poses, pairing it with Transformers/Mamba-2 and short-window physics optimization to solve real-time 12-DOF two-implant tracking at 0.55 mm and 1.1°–1.4° error (-77%).'
    ],
    stack: [
      'Python',
      'PyTorch',
      'Differentiable physics',
      'Transformers',
      'Mamba-2',
      'Gaussian Processes',
      'SymPy',
      'Lean 4'
    ]
  },
  {
    title: 'Machine Learning Engineer Intern (M.Sc. Thesis)',
    date: 'Feb 2025 - Aug 2025',
    org: 'Snappet, Inc.',
    orgUrl: 'https://www.snappet.org/',
    location: 'Utrecht, Netherlands',
    bullets: [
      'Developed and benchmarked Mamba-based Knowledge Tracing models under CPU-only constraints on 500M+ proprietary student math records across two countries, tuning sequence and architectural hyperparameters to achieve 0.714 validation AUC (0.680 test).'
    ],
    stack: [
      'Python',
      'TensorFlow',
      'PyTorch',
      'Poetry',
      'Pytest',
      'MLflow',
      'Hypothesis',
      'Docker',
      'AWS SageMaker'
    ]
  },
  {
    title: 'Machine Learning Research Intern',
    date: 'Apr 2024 - Aug 2024',
    org: 'IRIT',
    orgUrl: 'https://www.irit.fr/',
    location: 'Toulouse, France',
    bullets: [
      'Built an explainable multimodal deep learning framework for ASD classification on ABIDE I (1,112 subjects, 505 rs-fMRI and phenotypic features) using 5-fold cross-validation and SHAP, published at ESANN 2025 with Dr. Moncef Garouani and Dr. Julien Aligon.'
    ],
    stack: [
      'Python',
      'Pandas',
      'NumPy',
      'scikit-learn',
      'SHAP',
      'XGBoost',
      'Keras',
      'TensorFlow',
      'Nilearn'
    ]
  },
  {
    title: 'Research & Development Consultant in Software Engineering',
    date: 'Oct 2021 - Jul 2023',
    org: 'Leyton',
    orgUrl: 'https://leyton.com/us/',
    location: 'United States, Remote',
    bullets: [
      'Led client assessments to define software engineering and AI R&D needs, drafting 60+ structured technical proposals and dossiers that accelerated delivery and cut revision cycles.'
    ]
  },
  {
    title: 'Innovation Intern in Software Engineering',
    date: 'Jun 2021 - Aug 2021',
    org: 'Orange',
    orgUrl: 'https://www.orange.com/',
    location: 'Rabat, Morocco',
    bullets: [
      'Built a smart-city platform prototype combining IoT air-quality visualization, interactive pollution mapping, and AI facial-recognition search modules.'
    ],
    stack: ['Python', 'OpenCV', 'React', 'JavaScript', 'Firebase']
  }
];

export const EDUCATION_DATA: EducationItem[] = [
  {
    school: 'Université Jean Monnet',
    schoolUrl: 'https://www.univ-st-etienne.fr/',
    location: 'Saint-Étienne, France',
    date: 'Jul 2023 - Sep 2025',
    program: 'M.Sc. in Machine Learning and Data Mining',
    details:
      'English-taught M.Sc. (top 5% admission, officially conferred Sep 2025; 16.00/20 on the IRIT research internship), M2 coursework via TU Wien Erasmus+ (1.53 GPA, 31.0 ECTS), and M2 thesis at Snappet (Feb - Aug 2025).',
    courses:
      'Optimization, Introduction to Artificial Intelligence, Intro Machine Learning, Advanced Algorithmics and Programming, Research Methodology, Data Analysis, Data Mining and Knowledge Discovery, Deep Learning I, Computer Vision.'
  },
  {
    school: 'Technische Universität Wien (TU Wien)',
    schoolUrl: 'https://www.tuwien.at/',
    location: 'Vienna, Austria',
    date: 'Sep 2024 - Jan 2025',
    program: 'Erasmus+ Exchange (Second-year Master’s, M2), Data Science',
    details:
      '1.53 ECTS-weighted GPA on the Austrian 1-5 scale (1 = Excellent; 31.0 ECTS across 8 exams; grade 1 in 6 of 8 courses).',
    courses:
      'Deep Learning for Natural Language Processing, Robot Learning, Generative AI, AI/ML in the Era of Climate Change, Visual Data Science, Machine Learning for Visual Computing, Digital Humanism, Sustainability in Computer Science.',
    awards: [
      'Erasmus+ Study Mobility Scholarship',
      'Regional Auvergne Rhône-Alpes Scholarship'
    ]
  },
  {
    school: 'Al Akhawayn University (AUI)',
    schoolUrl: 'https://aui.ma/',
    location: 'Ifrane, Morocco',
    date: 'Sep 2016 - Aug 2021',
    program: 'Bachelor of Science (B.Sc.) in Computer Science',
    accreditation: 'ABET, NEASC',
    note: 'Minor in Psychology; English-medium instruction.',
    courses:
      'Calculus II, Discrete Mathematics, Introduction to Artificial Intelligence, Data Analysis, Data Structures, Multidisciplinary Research, Software Engineering I, Capstone Design.'
  }
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    label: 'Deep Learning & Math',
    items: [
      'PyTorch',
      'Differentiable physics',
      'Riemannian manifolds',
      'Transformers (Hugging Face)',
      'Mamba / Mamba-2',
      'Gaussian Processes',
      'SymPy',
      'Lean 4',
      'SHAP',
      'TensorFlow',
      'Keras',
      'scikit-learn',
      'XGBoost',
      'LightGBM'
    ]
  },
  {
    label: 'Scientific Computing',
    items: [
      'Python',
      'NumPy',
      'SciPy',
      'Pandas',
      'C',
      'C++',
      'R',
      'Java',
      'JavaScript',
      'Scala',
      'OpenCV',
      'Nilearn',
      'PySpark'
    ]
  },
  {
    label: 'Experiments & Tooling',
    items: [
      'Ablations',
      'Cross-validation',
      'MLflow',
      'Git',
      'Docker',
      'Pytest',
      'Poetry',
      'AWS SageMaker'
    ]
  },
  {
    label: 'Databases',
    items: ['PostgreSQL', 'MySQL', 'Firebase', 'AWS Athena', 'Azure']
  },
  {
    label: 'Languages',
    items: [
      'English (Fluent: IELTS 8/9, C1 CEFR; English-medium B.Sc. and M.Sc.)',
      'French (Bilingual)'
    ]
  }
];

export const LOCALIZED_CONTENT = {
  en: {
    experiences: EXPERIENCE_DATA,
    education: EDUCATION_DATA,
    skillGroups: SKILL_GROUPS,
    projects: PROJECTS_DATA
  },
  fr: {
    experiences: [
      {
        title: 'Ingénieure de recherche Machine Learning',
        date: 'nov. 2025 - aujourd’hui',
        org: 'CNRS, LIRMM (équipe Interactive Digital Humans)',
        orgUrl: 'https://www.lirmm.fr/',
        location: 'Montpellier, France',
        bullets: [
          'Conception en PyTorch d’un modèle inverse du tenseur de polarisabilité magnétique par diffusion de Born reposant sur des modèles électromagnétiques différentiables informés par la physique (géométrie réelle des capteurs, maillages CAO 3D des implants, diffusion à deux corps, correction de dérive en ligne), avec dérivations vérifiées symboliquement dans SymPy et contrôlées en Lean 4.',
          'Réduction de l’erreur de prédiction des capteurs de >20× sur 53,8k poses collectées par robot, surpassant les réseaux de neurones et processus gaussiens avec zéro couche neuronale.',
          'Résolution du problème inverse sous-déterminé à 12 DDL pour deux implants (pose du fémur et du tibia à partir de 8 capteurs électromagnétiques) en associant Transformers et Mamba-2 hybride à une optimisation physique différentiable sur fenêtre courte, levant l’ambiguïté image par image et réduisant l’erreur de suivi 3D de 77 % à 0,55 mm en translation et 1,1° à 1,4° en orientation en temps réel.'
        ],
        stack: [
          'Python',
          'PyTorch',
          'Physique différentiable',
          'Transformers',
          'Mamba-2',
          'Processus gaussiens',
          'SymPy',
          'Lean 4'
        ]
      },
      {
        title: 'Stagiaire ingénieure Machine Learning (mémoire de M.Sc.)',
        date: 'févr. 2025 - août 2025',
        org: 'Snappet, Inc.',
        orgUrl: 'https://www.snappet.org/',
        location: 'Utrecht, Pays-Bas',
        bullets: [
          'Développement de modèles de Knowledge Tracing basés sur Mamba pour prédire les performances d’élèves à partir de données propriétaires d’apprentissage des mathématiques, couvrant plus de 500 M de réponses dans deux pays.',
          'Benchmark d’architectures sous contraintes CPU uniquement, en explorant la longueur de séquence, la profondeur du modèle, la taille cachée, la taille d’état, le taux d’apprentissage et les paramètres du noyau de convolution.',
          'Identification du meilleur modèle testé, avec 0,714 AUC en validation, 0,680 AUC en test et un temps d’exécution de 12,3 minutes.'
        ],
        stack: [
          'Python',
          'TensorFlow',
          'PyTorch',
          'Poetry',
          'Pytest',
          'MLflow',
          'Hypothesis',
          'Docker',
          'AWS SageMaker'
        ]
      },
      {
        title: 'Stagiaire de recherche Machine Learning',
        date: 'avr. 2024 - août 2024',
        org: 'IRIT',
        orgUrl: 'https://www.irit.fr/',
        location: 'Toulouse, France',
        bullets: [
          'Construction d’un framework de deep learning multimodal pour la classification des TSA sur ABIDE I, intégrant 505 caractéristiques issues de la connectivité fMRI au repos et de variables phénotypiques pour 1 112 sujets.',
          'Évaluation de modèles unimodaux et multimodaux en validation croisée 5-fold et utilisation de SHAP pour identifier les variables phénotypiques et connexions cérébrales influentes.',
          'Publication des travaux à ESANN 2025 avec Dr. Moncef Garouani et Dr. Julien Aligon.'
        ],
        stack: [
          'Python',
          'Pandas',
          'NumPy',
          'scikit-learn',
          'SHAP',
          'XGBoost',
          'Keras',
          'TensorFlow',
          'Nilearn'
        ]
      },
      {
        title: 'Consultante R&D en génie logiciel',
        date: 'oct. 2021 - juil. 2023',
        org: 'Leyton',
        orgUrl: 'https://leyton.com/us/',
        location: 'États-Unis, télétravail',
        bullets: [
          'Conduite d’entretiens et d’évaluations avec des clients pour analyser et définir leurs besoins de R&D en génie logiciel et en intelligence artificielle.',
          'Rédaction de plus de 60 propositions de R&D structurées et dossiers techniques, réduisant les cycles de révision internes et améliorant la vitesse de livraison.'
        ]
      },
      {
        title: 'Stagiaire en innovation logicielle',
        date: 'juin 2021 - août 2021',
        org: 'Orange',
        orgUrl: 'https://www.orange.com/',
        location: 'Rabat, Maroc',
        bullets: [
          'Réalisation d’un prototype de plateforme de smart city combinant un suivi de la qualité de l’air basé sur l’IoT et des concepts de détection par caméra assistée par IA.',
          'Développement des modules d’authentification, de tableau de bord, de carte de pollution, de visualisation de données capteurs, de formulaire de contact et de recherche par reconnaissance faciale à partir d’un identifiant.'
        ],
        stack: ['Python', 'OpenCV', 'React', 'JavaScript', 'Firebase']
      }
    ],
    education: [
      {
        school: 'Université Jean Monnet',
        schoolUrl: 'https://www.univ-st-etienne.fr/',
        location: 'Saint-Étienne, France',
        date: 'juil. 2023 - sept. 2025',
        program: 'Master (M.Sc.) en Machine Learning and Data Mining',
        details:
          'Master enseigné en anglais (admise dans le top 5 %, diplôme décerné en sept. 2025 ; 16,00/20 au stage de recherche à l’IRIT), M2 en échange Erasmus+ à la TU Wien (GPA 1,53, 31,0 ECTS) et mémoire de M2 chez Snappet (févr. - août 2025).',
        courses:
          'Optimisation, introduction à l’intelligence artificielle, introduction au Machine Learning, algorithmique avancée et programmation, méthodologie de recherche, analyse de données, Data Mining and Knowledge Discovery, Deep Learning I, vision par ordinateur.'
      },
      {
        school: 'Technische Universität Wien (TU Wien)',
        schoolUrl: 'https://www.tuwien.at/',
        location: 'Vienne, Autriche',
        date: 'sept. 2024 - janv. 2025',
        program: 'Échange Erasmus+ (Master 2), Data Science',
        details:
          'GPA pondéré ECTS de 1,53 sur l’échelle autrichienne 1-5 (1 = Excellent ; 31,0 ECTS sur 8 examens ; note de 1 dans 6 cours sur 8).',
        courses:
          'Deep Learning for Natural Language Processing, Robot Learning, Generative AI, AI/ML à l’ère du changement climatique, Visual Data Science, Machine Learning for Visual Computing, humanisme numérique, durabilité en informatique.',
        awards: [
          'Bourse Erasmus+ Study Mobility',
          'Bourse régionale Auvergne Rhône-Alpes'
        ]
      },
      {
        school: 'Al Akhawayn University (AUI)',
        schoolUrl: 'https://aui.ma/',
        location: 'Ifrane, Maroc',
        date: 'sept. 2016 - août 2021',
        program: 'Bachelor of Science (B.Sc.) in Computer Science',
        details:
          'GPA des trois derniers semestres : 3,22, 3,67, 4,00.',
        accreditation: 'ABET, NEASC',
        note: 'Mineure en psychologie ; enseignement en anglais.',
        courses:
          'Calcul II, mathématiques discrètes, introduction à l’intelligence artificielle, analyse de données, structures de données, recherche multidisciplinaire, génie logiciel I, projet de fin d’études (Capstone Design).'
      }
    ],
    skillGroups: [
      {
        label: 'Deep Learning & Maths',
        items: [
          'PyTorch',
          'Physique différentiable',
          'Variétés riemanniennes',
          'Transformers (Hugging Face)',
          'Mamba / Mamba-2',
          'Processus gaussiens',
          'SymPy',
          'Lean 4',
          'SHAP',
          'TensorFlow',
          'Keras',
          'scikit-learn',
          'XGBoost',
          'LightGBM'
        ]
      },
      {
        label: 'Calcul scientifique',
        items: [
          'Python',
          'NumPy',
          'SciPy',
          'Pandas',
          'C',
          'C++',
          'R',
          'Java',
          'JavaScript',
          'Scala',
          'OpenCV',
          'Nilearn',
          'PySpark'
        ]
      },
      {
        label: 'Expérimentation & outils',
        items: [
          'Ablations',
          'Validation croisée',
          'MLflow',
          'Git',
          'Docker',
          'Pytest',
          'Poetry',
          'AWS SageMaker'
        ]
      },
      {
        label: 'Bases de données',
        items: ['PostgreSQL', 'MySQL', 'Firebase', 'AWS Athena', 'Azure']
      },
      {
        label: 'Langues',
        items: [
          'Anglais (courant : IELTS 8/9, C1 CECR ; B.Sc. et M.Sc. en anglais)',
          'Français (bilingue)'
        ]
      }
    ],
    projects: PROJECTS_DATA_FR
  }
} satisfies Record<
  'en' | 'fr',
  {
    experiences: ExperienceItem[];
    education: EducationItem[];
    skillGroups: SkillGroup[];
    projects: ProjectItem[];
  }
>;
