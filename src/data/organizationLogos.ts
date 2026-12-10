import cnrs from '@/assets/organizations/cnrs.svg';
import lirmm from '@/assets/organizations/lirmm.png';
import snappet from '@/assets/organizations/snappet.webp';
import irit from '@/assets/organizations/irit.png';
import leyton from '@/assets/organizations/leyton.svg';
import orange from '@/assets/organizations/orange.svg';
import jeanMonnet from '@/assets/organizations/universite-jean-monnet.png';
import tuWien from '@/assets/organizations/tu-wien.svg';
import alAkhawayn from '@/assets/organizations/al-akhawayn.png';
import emus from '@/assets/organizations/emus.png';
import gdsc from '@/assets/organizations/gdsc.svg';

export interface OrganizationLogo {
  name: string;
  src: string;
}

const cnrsLogo = { name: 'CNRS', src: cnrs };
const lirmmLogo = { name: 'LIRMM', src: lirmm };
const alAkhawaynLogo = { name: 'Al Akhawayn University', src: alAkhawayn };

// Original artwork and source references are documented beside the assets.
const logosByOrganization: Record<string, OrganizationLogo[]> = {
  CNRS: [cnrsLogo],
  LIRMM: [lirmmLogo],
  'CNRS, LIRMM (Interactive Digital Humans team)': [cnrsLogo, lirmmLogo],
  'CNRS, LIRMM (équipe Interactive Digital Humans)': [cnrsLogo, lirmmLogo],
  'Snappet, Inc.': [{ name: 'Snappet', src: snappet }],
  IRIT: [{ name: 'IRIT', src: irit }],
  Leyton: [{ name: 'Leyton', src: leyton }],
  Orange: [{ name: 'Orange', src: orange }],
  'Université Jean Monnet': [{ name: 'Université Jean Monnet', src: jeanMonnet }],
  'Technische Universität Wien (TU Wien)': [{ name: 'TU Wien', src: tuWien }],
  'Al Akhawayn University (AUI)': [alAkhawaynLogo],
  'Atlas Center, Al Akhawayn University': [alAkhawaynLogo],
  'Équipe Mobile d’Urgences Sociales de Montpellier': [{ name: 'EMUS Montpellier', src: emus }],
  'Google Developer Student Clubs': [{ name: 'Google Developer Student Clubs', src: gdsc }]
};

export function getOrganizationLogos(organizationName: string): OrganizationLogo[] {
  return logosByOrganization[organizationName] ?? [];
}
