import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { MapPin } from 'lucide-react';
import OrganizationLogos from '@/components/OrganizationLogos';
import { useLanguage } from '@/app/LanguageContext';

export default function Home() {
  const { language, t } = useLanguage();
  const fr = language === 'fr';

  useEffect(() => {
    document.title = fr
      ? 'Meryem Ben Yahia | Ingénieure de recherche Machine Learning'
      : 'Meryem Ben Yahia | Machine Learning Research Engineer';
  }, [fr]);

  return (
    <div className="academic-home">
      <h1 className="sr-only">{t.profile.name}</h1>
      <div className="academic-affiliation" aria-label={fr ? 'Affiliation actuelle' : 'Current affiliation'}>
        <a href="https://www.cnrs.fr/" target="_blank" rel="noopener noreferrer">
          <OrganizationLogos organization="CNRS" variant="affiliation" />
          <span className="sr-only">CNRS</span>
        </a>
        <span className="affiliation-divider" aria-hidden="true" />
        <a href="https://www.lirmm.fr/" target="_blank" rel="noopener noreferrer">
          <OrganizationLogos organization="LIRMM" variant="affiliation" />
          <span className="sr-only">LIRMM</span>
        </a>
        <span className="affiliation-location">
          <MapPin size={13} strokeWidth={1.7} aria-hidden="true" />
          <span>Montpellier, France</span>
        </span>
      </div>

      <section className="academic-introduction" aria-label={fr ? 'Biographie' : 'Bio'}>
        <p>{fr ? <>Je suis ingénieure de recherche en machine learning au sein de l’équipe Interactive Digital Humans du <a href="https://www.lirmm.fr/" target="_blank" rel="noopener noreferrer">Laboratoire d’Informatique, de Robotique et de Microélectronique de Montpellier (LIRMM)</a>, unité de recherche du <a href="https://www.cnrs.fr/" target="_blank" rel="noopener noreferrer">Centre national de la recherche scientifique (CNRS)</a>. Je travaille sur la modélisation électromagnétique différentiable informée par la physique (diffusion de Born, vérification formelle avec SymPy et Lean 4) et sur des modèles séquentiels (Transformers et Mamba-2 hybride) pour le suivi temps réel à 12 DDL de prothèses du genou.</> : <>I am a Machine Learning Research Engineer in the Interactive Digital Humans team at the <a href="https://www.lirmm.fr/" target="_blank" rel="noopener noreferrer">Laboratory of Informatics, Robotics and Microelectronics of Montpellier (LIRMM)</a>, a research unit of the <a href="https://www.cnrs.fr/" target="_blank" rel="noopener noreferrer">French National Centre for Scientific Research (CNRS)</a>. My work focuses on differentiable physics-informed electromagnetic forward modeling (Born scattering, verified in SymPy and Lean 4) paired with Transformers and hybrid Mamba-2 for real-time 12-DOF knee-prosthesis tracking.</>}</p>
        <p>{fr ? 'Mes recherches couvrent l’apprentissage contraint par la physique, les modèles séquentiels et la rétention sur long horizon (Mamba, Mamba-2, Transformers), l’analyse des poids et des symétries de paramètres, ainsi que l’adaptation de domaine géométrique sur des cohortes de neuroimagerie.' : 'My research spans physics-constrained learning, sequence models and long-horizon retention (Mamba, Mamba-2, Transformers), weight-space analysis and parameter symmetries, and geometric domain adaptation across neuroimaging cohorts.'}</p>
        <p>{fr ? <>J’ai obtenu mon master (M.Sc.) en <em>Machine Learning and Data Mining</em> à l’Université Jean Monnet en 2025, avec un semestre Erasmus+ à la TU Wien. Mon mémoire chez <a href="https://www.snappet.org/" target="_blank" rel="noopener noreferrer">Snappet</a> a évalué les modèles Mamba sous contraintes CPU sur plus de 500 millions de réponses d’élèves. Auparavant, mon stage de recherche à l’<a href="https://www.irit.fr/" target="_blank" rel="noopener noreferrer">IRIT</a> a conduit à un article en première autrice à ESANN 2025 sur la classification multimodale et explicable des troubles du spectre de l’autisme, prolongé depuis par un benchmark géométrique multi-sites sur 2 015 sujets et 24 sites. Pour plus de détails, consultez mon <Link to="/cv">CV</Link>, mes <Link to="/projects">projets</Link> et mes <Link to="/publications">publications</Link>.</> : <>I completed an M.Sc. in <em>Machine Learning and Data Mining</em> at Université Jean Monnet in 2025, including an Erasmus+ semester at TU Wien. For my M.Sc. thesis at <a href="https://www.snappet.org/" target="_blank" rel="noopener noreferrer">Snappet</a>, I evaluated Mamba models via CPU-constrained ablations across 500M+ student answers. Before that, my research internship at <a href="https://www.irit.fr/" target="_blank" rel="noopener noreferrer">IRIT</a> led to a first-author ESANN 2025 paper on multimodal, explainable ASD classification, later extended into a cross-site geometric generalization benchmark across 2,015 subjects and 24 sites. For more details, see my <Link to="/cv">CV</Link>, <Link to="/projects">projects</Link>, and <Link to="/publications">publications</Link>.</>}</p>
      </section>
    </div>
  );
}
