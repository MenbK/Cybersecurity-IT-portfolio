export interface CertificationEntry {
  name: string;
  issuer: string;
}

export const certifications: CertificationEntry[] = [
  { name: 'Certified Ethical Hacker (CEH)', issuer: 'EC-Council' },
  { name: 'Certified Security Analyst (CSA)', issuer: 'EC-Council' },
  { name: 'Associate Chief Information Security Officer (ACISO)', issuer: 'EC-Council' },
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
