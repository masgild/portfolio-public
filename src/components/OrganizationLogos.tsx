import { getOrganizationLogos } from '@/data/organizationLogos';

interface OrganizationLogosProps {
  organization: string;
  variant?: 'inline' | 'affiliation';
}

export default function OrganizationLogos({ organization, variant = 'inline' }: OrganizationLogosProps) {
  const logos = getOrganizationLogos(organization);
  if (logos.length === 0) return null;

  return (
    <span className={`organization-logos organization-logos--${variant}`} aria-hidden="true">
      {logos.map((logo) => (
        <span className="organization-logo" key={`${logo.name}-${logo.src}`}>
          <img
            src={logo.src}
            alt=""
            loading="eager"
            decoding="async"
          />
        </span>
      ))}
    </span>
  );
}
