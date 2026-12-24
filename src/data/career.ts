// The scroll-driven career section: a git history, one stretch of scroll per year from 2015.
// `u` is the year the entry appears in (0 = 2015). Dates and roles mirror site.ts; keep them in sync.
export type Beat = { u: number; branch: number; when: string; old?: string; role: string; line: string };

export const career = {
  heading: '12 years, one git log',
  intro: 'Every role is a commit. Scroll to replay the history.',
  closing: '12 years. Still committing.',
  firstYear: 2015,
  years: 12,
  // from/to in years since 2015; side: which side of main the branch runs on
  branches: [
    { name: 'main', from: -1.2, to: 12.5, side: 0 },
    { name: 'teaching', from: 3, to: 5.4, side: -1 },
    { name: 'kontinu.io', from: 5, to: 9.6, side: 1 },
    { name: 'contracts', from: 6.9, to: 11.5, side: -1 },
  ],
  beats: [
    { u: 0, branch: 0, when: '2015 - 2017  Autobytel / Autoweb', role: 'Release Manager + QA Lead', line: 'Start the DevOps shift' },
    { u: 1, branch: 0, when: '2015 - 2017  Autobytel / Autoweb', old: 'Release Manager + QA Lead', role: 'Automation Eng. Manager', line: 'Lead a team of 12' },
    { u: 2, branch: 0, when: '2017 - 2019  Mobi / BSM', old: 'Automation Eng. Manager', role: 'DevOps Engineer', line: 'Every few weeks to daily' },
    { u: 3, branch: 1, when: '2018 - 2020  Univ. Francisco Marroquín', role: 'CS Instructor', line: 'Teach what I ship' },
    { u: 4, branch: 0, when: '2019 - now  Geotab', old: 'Senior DevOps Engineer', role: 'Sr Cloud Platform Engineer', line: 'Data center to GKE' },
    { u: 5, branch: 2, when: '2020 - 2024  kontinu.io', role: 'Founder', line: 'Bootcamps for banks' },
    { u: 6, branch: 3, when: '2021 - 2023  DXC, then Dedalus', role: 'Head of DevOps', line: 'One delivery standard' },
    { u: 7, branch: 2, when: '2020 - 2024  kontinu.io', role: 'Founder + Trainer', line: '~300 at free bootcamps' },
    { u: 8, branch: 3, when: '2023 - 2026  Olinqua', role: 'Head of DevOps + Cloud', line: 'Azure, built as code' },
    { u: 11, branch: 0, when: '2026  Geotab', role: 'AI voice agent, in production', line: '−34% cloud cost' },
  ] satisfies Beat[] as Beat[],
  // tools that drift past, by period; 2024 and 2025 are the whole stack at speed
  tools: [
    { from: 0, to: 2, names: ['Jenkins', 'Ansible', 'Chef', 'Docker', 'Terraform', 'AWS', 'CI/CD'] },
    { from: 2, to: 4, names: ['Docker Swarm', 'Node.js', 'Octopus Deploy', 'Microservices', 'Docker'] },
    { from: 4, to: 6, names: ['GKE', 'Kubernetes', 'Terraform', 'Terragrunt', 'Helm', 'Argo CD', 'Istio', 'GitOps'] },
    { from: 6, to: 8, names: ['GitLab CI', 'OpenShift', 'Docker', 'Kubernetes', 'CI/CD'] },
    { from: 8, to: 9, names: ['Azure', 'Landing Zones', 'Octopus Deploy', 'Terraform'] },
    { from: 10.9, to: 13, names: ['Vertex AI', 'Gemini', 'Vault', 'Workload Identity', 'Unleash', 'Claude Code', 'OpenCode'] },
  ],
  storm: ['Kubernetes', 'GKE', 'Terraform', 'Terragrunt', 'Helm', 'Argo CD', 'Flux', 'Istio', 'Envoy', 'KEDA', 'Prometheus', 'OpenTelemetry', 'Vault', 'GitLab CI', 'Jenkins', 'Octopus Deploy', 'Ansible', 'Chef', 'Docker', 'OpenShift', 'Unleash', 'Azure', 'AWS', 'Google Cloud', 'Go', 'Python', 'Node.js', 'Bash', 'Java', 'Vertex AI'],
};
