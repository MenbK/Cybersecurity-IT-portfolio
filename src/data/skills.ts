export interface SkillGroup {
  category: string;
  items: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    category: 'Security Operations',
    items: [
      'SIEM',
      'EDR',
      'Vulnerability Scanning',
      'Threat Intelligence',
      'Security Monitoring',
      'Incident Response',
      'MITRE ATT&CK',
    ],
  },
  {
    category: 'Identity & Infrastructure',
    items: [
      'Active Directory',
      'Identity & Access Management (IAM)',
      'Privileged Access Management (PAM)',
      'Windows Server',
      'Linux / Ubuntu',
      'VMware',
      'Hyper-V',
    ],
  },
  {
    category: 'Networking',
    items: ['TCP/IP', 'DNS', 'Network Security', 'VPN Technologies'],
  },
  {
    category: 'Programming & Automation',
    items: ['Python', 'Bash', 'PowerShell', 'React', 'JavaScript', 'C', 'C++', 'C#'],
  },
  {
    category: 'Governance & Documentation',
    items: [
      'NIST',
      'ISO 27001',
      'RFx Development (RFP / RFQ / RFI)',
      'SOP Development',
      'Technical Documentation',
      'Project Coordination',
    ],
  },
  {
    category: 'Cloud & Databases',
    items: ['Microsoft Azure', 'Oracle', 'SQL Server', 'MySQL', 'Postgres'],
  },
];
