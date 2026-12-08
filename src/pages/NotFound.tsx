import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '@/app/LanguageContext';

const NotFound = () => {
  const { t } = useLanguage();

  useEffect(() => {
    document.title = `Meryem Ben Yahia | ${t.notFound.title}`;
  }, [t.notFound.title]);

  return (
    <div className="page-shell">
      <h1 className="page-title">
        {t.notFound.title}
      </h1>
      <p className="page-intro">
        {t.notFound.message}
      </p>
      <Link
        to="/"
        className="editorial-link mt-5 inline-flex min-h-10 items-center text-sm"
      >
        ← {t.notFound.backHome}
      </Link>
    </div>
  );
};

export default NotFound;
