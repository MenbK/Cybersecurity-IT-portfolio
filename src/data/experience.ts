export interface ExperienceEntry {
  title: string;
  company: string;
  location: string;
  period: string;
  current?: boolean;
  description: string;
  achievements?: string[];
}

export const experience: ExperienceEntry[] = [
  {
    title: 'Cybersecurity Analyst',
    company: 'Interface Technologies',
    location: 'Toronto, ON',
    period: 'September 2023 – Present',
    current: true,
    description:
      'Monitor and administer SIEM and SOC platforms to identify threats, investigate anomalies, and support incident response activities. Deploy and configure SIEM agents remotely using scripted methodologies and RMM tools across distributed client environments. Conduct vulnerability assessments, attack surface analysis, and risk evaluations using industry-standard methodologies and the MITRE ATT&CK framework. Administer Active Directory, Identity and Access Management (IAM), and Privileged Access Management (PAM) controls. Configure Windows and Linux server environments through system hardening, patch management, and performance monitoring.',
    achievements: [
      'Automated security scanning processes using Python and Bash scripts, significantly reducing manual effort and improving reporting accuracy.',
      'Developed SIEM–Slack integration workflows to improve security alert visibility and incident tracking.',
      'Prepared and coordinated successful IT RFP, RFQ, and proposal submissions, contributing to the acquisition of new contracts and increased organizational revenue.',
    ],
  },
  {
    title: 'Cyber Security Consultant Intern',
    company: 'World Wireless Solutions Inc.',
    location: 'Toronto, ON',
    period: 'May 2023 – August 2023',
    description:
      'Applied the Darktrace Cyber AI platform to detect, investigate, and respond to cyber threats and support incident triage. Conducted threat analysis and behavioral investigations to identify suspicious activity and security incidents. Prepared security audit reports, threat summaries, and mitigation recommendations.',
  },
  {
    title: 'IT & GIS Administrative Officer',
    company: 'United Nations',
    location: 'East Africa',
    period: 'December 2020 – June 2022',
    description:
      'Supported UN IT systems, Office 365 services, GIS operations, and ticket management processes. Generated operational dashboards, analytical reports, and management briefings for leadership and headquarters. Coordinated security clearances, personnel and cargo movement requests, and operational workflows. Managed technical documentation, SOP maintenance, and records administration, ensuring compliance with United Nations information security and data handling standards.',
    achievements: [
      'Conducted biannual Operational Readiness Assessments, achieving over 90% assessment effectiveness.',
    ],
  },
  {
    title: 'Cyber Technology Policy & Strategy Study Expert',
    company: 'Center for Research & Development',
    location: 'Addis Ababa, Ethiopia',
    period: 'December 2018 – November 2020',
    description:
      'Led cybersecurity assessments supporting Security Operations Center (SOC) implementation projects. Developed cybersecurity policies, procedures, standards, and risk management documentation aligned with NIST principles. Implemented security controls, endpoint protection measures, and Active Directory security configurations. Conducted organizational cybersecurity awareness and information security training programs, and performed cybersecurity research and policy analysis supporting strategic decision-making.',
  },
  {
    title: 'IT Lecturer & Systems Developer',
    company: 'Defense University College of Engineering',
    location: 'Addis Ababa, Ethiopia',
    period: 'May 2010 – September 2018',
    description:
      'Designed and developed enterprise applications using Software Development Life Cycle (SDLC) methodologies. Developed and administered Oracle and SQL Server databases, ETL processes, and reporting systems. Conducted requirements gathering, systems analysis, testing, implementation, and post-deployment support. Delivered instruction in Programming, Software Engineering, System Analysis, and Database Management, and produced technical documentation for developed projects.',
    achievements: [
      'Automated approximately 66% of manual administrative processes through custom software solutions.',
    ],
  },
];
