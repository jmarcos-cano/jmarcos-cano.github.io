// The /career page: a git history, one stretch of scroll per year from 2015.
// `u` is the year the entry appears in (0 = 2015). Dates and roles mirror site.ts; keep them in sync.
// The film in video/career.html reads this file too.
export type Beat = { u: number; branch: number; when: string; old?: string; role: string; line: [string, string] };

export const career = {
  heading: '12 years, one git log',
  intro: 'Scroll to travel from 2015 to today. Side branches are jobs I did in parallel.',
  closing: '12 years. Still committing.',
  legend: 'Side branches are jobs I did in parallel.',
  stormTitle: 'The tools along the way',
  firstYear: 2015,
  years: 12,
  // One stop per year, plus a second one for 2026. The number is how long each stop lasts; stops with a card last longest.
  pace: [1, 1, 1, 1, 1, 1, 1, 0.5, 1, 0.5, 0.5, 1, 1],
  // from/to in stops; side: which side of main the branch runs on; reach: how far out it runs
  branches: [
    { name: 'main', from: -1.2, to: 13.4, side: 0, reach: 1 },
    { name: 'teaching', from: 3, to: 5.4, side: -1, reach: 1.6 },
    { name: 'kontinu.io', from: 5, to: 9.6, side: 1, reach: 1 },
    { name: 'contract roles', from: 6.9, to: 12.2, side: -1, reach: 1 },
  ],
  beats: [
    { u: 0, branch: 0, when: '2015 - 2017  Autobytel / Autoweb', role: 'Release Manager + QA Lead', line: ["Started the company's", 'DevOps transformation'] },
    { u: 1, branch: 0, when: '2015 - 2017  Autobytel / Autoweb', old: 'Release Manager + QA Lead', role: 'Automation Eng. Manager', line: ['Led a 12-person', 'release team'] },
    { u: 2, branch: 0, when: '2017 - 2019  Mobi / BSM', old: 'Automation Eng. Manager', role: 'DevOps, then Senior DevOps Eng.', line: ['Releases: from every few', 'weeks to daily'] },
    { u: 3, branch: 1, when: '2018 - 2020  Univ. Francisco Marroquín', role: 'Computer Science Instructor', line: ['Taught computer science', 'to undergraduates'] },
    { u: 4, branch: 0, when: '2019 - now  Geotab', old: 'Senior DevOps Engineer', role: 'Sr Cloud Platform Engineer', line: ['Led the move from data', 'centers to Google Cloud'] },
    { u: 5, branch: 2, when: '2020 - 2024  kontinu.io', role: 'Founder', line: ['Trained ~300 engineers', 'in free bootcamps'] },
    { u: 6, branch: 3, when: '2021 - 2023  DXC, then Dedalus', role: 'Head of DevOps (contract)', line: ['One delivery process', 'for healthcare teams'] },
    { u: 8, branch: 3, when: '2023 - 2026  Olinqua', role: 'Head of DevOps + Cloud (contract)', line: ['Automated Azure setup', 'for healthcare products'] },
    { u: 11, branch: 0, when: '2019 - now  Geotab', role: 'AI platform', line: ['Built the platform for an AI', 'voice agent in production'] },
    { u: 12, branch: 0, when: '2026  Geotab', role: 'Cloud cost governance', line: ['Cut Google Cloud cost', 'by 34%'] },
  ] as Beat[],
  // tools that drift past, by period; 2024 and 2025 are the whole stack at speed
  tools: [
    { from: 0, to: 2, names: ['Jenkins', 'Ansible', 'Chef', 'Docker', 'Terraform', 'AWS', 'CI/CD'] },
    { from: 2, to: 4, names: ['Docker Swarm', 'Node.js', 'Octopus Deploy', 'Microservices', 'Docker'] },
    { from: 4, to: 6, names: ['GKE', 'Kubernetes', 'Terraform', 'Terragrunt', 'Helm', 'Argo CD', 'Istio', 'GitOps'] },
    { from: 6, to: 8, names: ['GitLab CI', 'OpenShift', 'Docker', 'Kubernetes', 'CI/CD'] },
    { from: 8, to: 9, names: ['Azure', 'Landing Zones', 'Octopus Deploy', 'Terraform'] },
    { from: 10.9, to: 13.6, names: ['Vertex AI', 'Gemini', 'Vault', 'Workload Identity', 'Unleash', 'Claude Code', 'OpenCode'] },
  ],
  storm: ['Kubernetes', 'GKE', 'Terraform', 'Terragrunt', 'Helm', 'Argo CD', 'Flux', 'Istio', 'Envoy', 'KEDA', 'Prometheus', 'OpenTelemetry', 'Vault', 'GitLab CI', 'Jenkins', 'Octopus Deploy', 'Ansible', 'Chef', 'Docker', 'OpenShift', 'Unleash', 'Azure', 'AWS', 'Google Cloud', 'Go', 'Python', 'Node.js', 'Bash', 'Java', 'Vertex AI'],
};

/** Total length in the units of `pace`. */
export const length = career.pace.reduce((a, b) => a + b, 0);

/** Position in stops (0 to pace.length) after `x` units of time: quick between cards, slow while one is read. */
export function stopAt(x: number): number {
  const raw = (v: number) => {
    let i = 0;
    while (i < career.pace.length - 1 && v > career.pace[i]) v -= career.pace[i++];
    const p = Math.max(0, Math.min(1, v / career.pace[i]));
    if (career.pace[i] < 1) return i + p;
    return i + (p < 0.12 ? (p / 0.12) * 0.26 : p < 0.88 ? 0.26 + ((p - 0.12) / 0.76) * 0.32 : 0.58 + ((p - 0.88) / 0.12) * 0.42);
  };
  if (x <= 0) return 0;
  if (x >= length) return career.pace.length;
  let sum = 0;
  for (let j = -3; j <= 3; j++) sum += raw(Math.max(0, Math.min(length, x + j * 0.015)));
  return sum / 7;
}

/** Year shown for a stop, and progress along the twelve years: the last two stops are both 2026. */
export const yearAt = (k: number) => career.firstYear + Math.min(career.years - 1, Math.floor(k));
export const progressAt = (k: number) => (k <= 11 ? k : 11 + (k - 11) / 2) / career.years;
