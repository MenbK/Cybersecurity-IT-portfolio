export interface CertificationEntry {
  name: string;
  issuer: string;
  credentialUrl?: string;
}

export const certifications: CertificationEntry[] = [
  {
    name: 'Certified Ethical Hacker (CEH)',
    issuer: 'EC-Council',
    credentialUrl:
      'https://aspen.eccouncil.org/Badge?a=J2FqF0d6qFoYgdJ4HnsDO+76E3I8qJ7hRqXmksxJxU4=',
  },
  {
    name: 'Certified Security Analyst (CSA)',
    issuer: 'EC-Council',
    credentialUrl:
      'https://aspen.eccouncil.org/Badge?a=Z+MnG5loyoPSzDlZbvIUUnz4UmTwC1Kh6yYOKncinOs=',
  },
  {
    name: 'Associate Chief Information Security Officer (ACISO)',
    issuer: 'EC-Council',
    credentialUrl:
      'https://aspen.eccouncil.org/Badge?a=hH/GO2Vz1oh8wDfBiVC3bLhdu9JRnaHUIyaoIFYiQNs=',
  },
  { name: 'Microsoft Azure Certification', issuer: 'Microsoft' },
  { name: 'Cyber AI Security Operations', issuer: 'Darktrace' },
];

export interface RecognitionEntry {
  name: string;
  issuer: string;
}

export const recognitions: RecognitionEntry[] = [
  { name: 'United Nations Service Medal Award', issuer: 'United Nations' },
];
