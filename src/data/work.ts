export interface WorkEntry {
  title: string;
  organization: string;
  period: string;
  description: string;
  tools: string[];
  artifactUrl?: string;
}

/**
 * "Selected Work" is built from concrete initiatives named in the resume, not a GitHub-style
 * project showcase — the resume has no named projects, repositories, or links. See
 * PROJECT_CONTEXT.md for why this section exists in this shape.
 */
export const work: WorkEntry[] = [
  {
    title: 'Security Scanning Automation',
    organization: 'Interface Technologies',
    period: '2023 – Present',
    description:
      'Automated recurring security scanning processes with Python and Bash scripts, reducing manual effort and improving the accuracy of security reporting.',
    tools: ['Python', 'Bash'],
    artifactUrl:
      'https://github.com/MenbK/Cybersecurity-project-files/tree/main/automated-vulnerability-scanning',
  },
  {
    title: 'SIEM–Slack Alert Integration',
    organization: 'Interface Technologies',
    period: '2023 – Present',
    description:
      'Built a workflow routing SIEM alerts into Slack to improve alert visibility and speed up incident tracking across the team.',
    tools: ['SIEM', 'Slack', 'Automation'],
  },
  {
    title: 'Remote SIEM Agent Deployment at Scale',
    organization: 'Interface Technologies',
    period: '2023 – Present',
    description:
      'Deployed and configured SIEM agents remotely across distributed client environments using scripted methodologies and RMM tooling.',
    tools: ['SIEM', 'RMM', 'Scripting'],
  },
  {
    title: 'SOC Implementation & Policy Development',
    organization: 'Center for Research & Development',
    period: '2018 – 2020',
    description:
      'Led cybersecurity assessments supporting SOC implementation projects and developed cybersecurity policies, procedures, and risk management documentation aligned with NIST principles.',
    tools: ['NIST', 'Risk Assessment', 'Policy Development'],
  },
];
