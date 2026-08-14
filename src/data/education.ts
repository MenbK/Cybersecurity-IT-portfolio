export interface EducationEntry {
  title: string;
  organization: string;
  location: string;
  period: string;
  type: 'certificate' | 'diploma' | 'degree';
}

export const education: EducationEntry[] = [
  {
    title: 'Full-Stack .NET Cloud Developer Certificate',
    organization: 'Humber Polytechnic',
    location: 'Toronto, ON',
    period: '2024',
    type: 'certificate',
  },
  {
    title: 'Cybersecurity Specialist Diploma',
    organization: 'Toronto School of Management',
    location: 'Toronto, ON',
    period: '2023',
    type: 'diploma',
  },
  {
    title: 'Master of Science (M.Sc.), Geospatial Information Systems',
    organization: 'Addis Ababa University',
    location: 'Ethiopia',
    period: '2015',
    type: 'degree',
  },
  {
    title: 'Bachelor of Science (B.Sc.), Computer Science & Information Technology',
    organization: 'Defense Engineering College',
    location: 'Ethiopia',
    period: '2010',
    type: 'degree',
  },
  {
    title: 'Diploma, Software Engineering',
    organization: 'Micro Link Information Technology College',
    location: 'Ethiopia',
    period: '2007',
    type: 'diploma',
  },
];
