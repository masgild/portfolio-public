import cnrs from '@/assets/organizations/cnrs.svg';
import lirmm from '@/assets/organizations/lirmm.png';

export interface OrganizationLogo {
  name: string;
  src: string;
}

const cnrsLogo = { name: 'CNRS', src: cnrs };
const lirmmLogo = { name: 'LIRMM', src: lirmm };

// Original artwork and source references are documented beside the assets.
const logosByOrganization: Record<string, OrganizationLogo[]> = {
  CNRS: [cnrsLogo],
  LIRMM: [lirmmLogo]
};

export function getOrganizationLogos(organizationName: string): OrganizationLogo[] {
  return logosByOrganization[organizationName] ?? [];
}
