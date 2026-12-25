// All page content lives here. Edit this file to change the text; the components only handle layout.

export const profile = {
  name: 'Jairo Marcos Cano',
  location: 'Guatemala City',
  thesis: "I'm a cloud platform engineer with 12+ years of experience across cloud providers, infrastructure, DevOps and Kubernetes.",
  thesisHighlight: 'cloud providers, infrastructure, DevOps and Kubernetes', // wrapped in a highlight in the hero headline
  short:
    'Senior cloud platform engineer. I build and run Kubernetes platforms on Google Cloud, automate delivery with Terraform and GitOps, and keep cloud costs under control. I have also worked with AWS and Azure.',
  intro:
    'I design and run platforms on Kubernetes, Terraform and GitOps. I currently run production infrastructure on Google Cloud at <strong>Geotab</strong>. Before that I rebuilt delivery pipelines at several companies, taught computer science, and ran bootcamps for banks and global IT firms.',
  linkedin: 'https://www.linkedin.com/in/marcos-cano-804a1787',
  linkedinLabel: 'linkedin.com/in/marcos-cano-804a1787',
  email: 'jmarcos.cano@gmail.com',
  booking: '', // Cal.com link, such as https://cal.com/name/intro. Empty hides every "Book a call" button.
  tagline: 'Open to platform engineering, AI platform and DevOps roles. Remote from Guatemala, open to worldwide teams.',
  // the strongest results, shown under the headline; each one is explained in `work` below
  results: [
    ['−34%', 'Google Cloud cost for my domain in 2026'],
    ['3', 'regions running on GKE: US, EU and Asia'],
    ['Live', 'AI voice agent platform, serving beta customers'],
  ] as [string, string][],
  // what a recruiter asks first; shown under the hero buttons
  working: [
    ['Looking for', 'Full-time, remote'],
    ['Based in', 'Guatemala (GMT-6)'],
    ['Working hours', 'US Central and Eastern'],
    ['Hire me as', 'Contractor, or employee through an employer of record'],
    ['Languages', 'Spanish (native), English (fluent)'],
  ] as [string, string][],
  title: 'Jairo Marcos Cano, Senior Cloud Platform Engineer',
  description:
    'Portfolio of Jairo Marcos Cano, Senior Cloud Platform Engineer: GKE, Terraform, GitOps, AI platform and cloud cost work.',
};

// A fact can carry a small drawing that explains the number. It animates in on scroll and is static with reduced motion.
export type FactViz =
  | { kind: 'regions'; groups: string[]; per: number } // clusters per region
  | { kind: 'cells' } // one cell per unit of the value
  | { kind: 'compare'; before: string; after: string; ratio: number } // two dimension lines, after = ratio of before
  | { kind: 'span'; from: string; to: string }; // one dimension line across the full width
export type Fact = { value: string; label: string; viz?: FactViz };

export type Case = {
  role?: string; // job title, shown large above the first case of each job
  where?: string; // employer line, shown once at the start of a group of cases
  title: string;
  facts: Fact[];
  problem: string;
  approach: string;
  outcome: string;
  chips: string[];
  flow?: boolean; // show the generic platform diagram under this case
};

export const work = {
  heading: 'Selected work',
  intro:
    'The code and internal systems stay at the company. These write-ups cover the problem, the decisions and the outcome, with system names generalized.',
  cases: [
    {
      role: 'Senior Cloud Platform Engineer',
      where: 'Geotab, 2019 - present',
      title: 'Leaving the data center for GKE',
      facts: [
        { value: '3', label: 'regions, US / EU / Asia', viz: { kind: 'regions', groups: ['US', 'EU', 'Asia'], per: 1 } },
        { value: '2', label: 'stages to GKE', viz: { kind: 'span', from: 'Lift-and-shift', to: 'Re-platform on GKE' } },
      ],
      problem:
        'A routing and optimization domain ran on legacy hosting split between on-premises data centers and AWS, as larger applications that were hard to scale and release independently.',
      approach:
        'I led the move in two stages. First a lift-and-shift to Google Cloud to get out of the old hosting. Then a re-platform until every workload ran as its own microservice on GKE, provisioned with Terraform.',
      outcome:
        'The domain runs fully cloud native across three regions, with each service scaling from dozens to hundreds of nodes as load requires.',
      chips: ['GKE', 'Terraform', 'Helm', 'Microservices'],
    },
    {
      title: 'Platform for a production AI voice agent',
      facts: [
        { value: 'Beta', label: 'in production with customers' },
        { value: '0', label: 'API keys: keyless Vertex AI via Workload Identity' },
      ],
      problem:
        'An AI voice agent that calls fleet drivers after a service needed real-time WebSocket traffic, secure access to models and managed secrets, ready for production.',
      approach:
        'I built its platform: a Terraform module with a WebSocket-capable load balancer, Workload Identity for keyless Vertex AI access, secrets from Vault, Cloud SQL, Cloud Storage, and Istio for ingress and service mesh; a Helm chart repository; Argo CD; and HPA autoscaling. In the Python service I moved model access from Gemini API keys to Vertex AI, made the model a configuration choice, added Unleash feature flags and switched to the Hypercorn ASGI server.',
      outcome:
        'The agent serves beta customers in production, and each conversation is written into CRM and database records.',
      chips: ['Vertex AI', 'GKE', 'Terraform', 'Istio', 'Argo CD', 'Python'],
    },
    {
      title: 'The whole domain as code',
      facts: [{ value: '100%', label: 'of changes reviewed in Git', viz: { kind: 'span', from: 'Pull request', to: 'Environment' } }],
      problem:
        'Infrastructure for dozens of services across several regions needs to look the same everywhere, and every change needs an owner and a record.',
      approach:
        'Reusable Terraform modules define the building blocks, with Terragrunt managing each environment on top of them. Infrastructure changes are planned and applied by Atlantis from a merge request. Helm charts describe every service, and Argo CD in Kubernetes syncs them from a GitOps repository. Both paths start in Git.',
      outcome:
        'Every change to every environment is made and reviewed through Git, whether it is infrastructure or an application. New environments and services come from the same modules instead of hand-built copies.',
      chips: ['Terraform', 'Terragrunt', 'Helm', 'Argo CD', 'GitOps'],
      flow: true,
    },
    {
      title: 'Cutting cloud cost by a third',
      facts: [{ value: '−34%', label: 'Google Cloud cost, 2026', viz: { kind: 'compare', before: 'Before', after: '2026', ratio: 0.66 } }],
      problem:
        'A domain that scales to hundreds of nodes per service can spend a lot on Google Cloud, and the bill needs an owner.',
      approach:
        "I took on governance for the domain's infrastructure. Because everything is defined in Terraform and deployed through Argo CD, a cost change goes through the same pull request flow as any other change, so it is reviewed, rolled out gradually and can be reverted.",
      outcome: 'Google Cloud costs for the domain fell by 34% in 2026.',
      chips: ['FinOps', 'Governance', 'GCP'],
    },
    {
      role: 'Head of DevOps and Cloud Engineering (contract)',
      where: 'Olinqua, Jan 2023 - Jun 2026',
      title: 'Delivery and Azure foundations for healthcare products',
      facts: [{ value: '3+', label: 'years leading DevOps and cloud engineering' }],
      problem:
        'Healthcare products had no automated builds or deployments, and the Azure virtual machine estate was set up by hand for every new partner and customer.',
      approach:
        'I built CI/CD pipelines for the products, introduced Octopus Deploy for releases, and moved provisioning for new partners and customers to infrastructure as code, reviewed like application code. I also designed an Azure Landing Zones architecture as the standard foundation for networking, identity, governance and security.',
      outcome:
        'New partners and customers come from repeatable, reviewed code instead of manual setup. Azure costs fell after optimizing the virtual machine infrastructure, and most day-to-day operations are automated.',
      chips: ['Azure', 'Landing Zones', 'Octopus Deploy', 'Infrastructure as code', 'CI/CD'],
    },
  ] satisfies Case[],
};

export const flow = {
  label:
    'Generic platform flow, two paths that both start in Git. Infrastructure: a Terraform change is planned on the merge request, approved, merged and applied by Atlantis to Google Cloud. Applications: a Helm or config change in a GitOps repository is reviewed, merged and synced by Argo CD in Kubernetes to GKE.',
  title: 'How a change reaches production',
  note: 'Generic diagram of the pattern. No internal system names.',
  stages: ['Pull request', 'Review', 'Merge', 'Apply or sync', 'Lands on'],
  lanes: [
    {
      name: 'Infrastructure',
      cells: ['Terraform change in Git', 'Atlantis posts the plan', 'Approved and merged', 'Atlantis applies', 'Google Cloud'],
    },
    {
      name: 'Applications',
      cells: ['Helm or config change in a GitOps repo', 'Diff reviewed', 'Merged', 'Argo CD syncs in Kubernetes', 'GKE, rolled out rapid, rc, stable'],
    },
  ],
};

export type Item = { role?: string; kicker: string; title: string; text: string };

export const earlier = {
  heading: 'Earlier work',
  label: '2015 - 2023',
  items: [
    {
      role: 'Head of DevOps and Cloud Engineering (contract)',
      kicker: 'DXC Technology, later Dedalus, Dec 2021 - Jan 2023',
      title: 'One delivery standard for healthcare teams',
      text: 'Hired to standardize how several healthcare product teams build, test, release and monitor software as the business moved to SaaS. Introduced CI/CD, made GitLab the shared source control and brought Docker to OpenShift. After Dedalus took over the business, I assessed teams with very different setups and led a consolidation plan for shared CI/CD, containers and infrastructure as code.',
    },
    {
      role: 'DevOps Engineer, later Senior DevOps Engineer',
      kicker: 'Mobi / BSM Technologies, 2017 - 2019',
      title: 'From plain Node.js to one-click deploys',
      text: 'Right after joining, I containerized about 30 microservices that were deployed as plain Node.js processes and moved them to Docker Swarm. I rebuilt the delivery pipeline in under 8 months around Octopus Deploy, giving one-click deployments to any environment and a business that decides when and what to release. Releases went from every few weeks to daily.',
    },
    {
      role: 'Automation Engineering Manager, earlier Release Manager and QA Team Leader',
      kicker: 'Autobytel / Autoweb, 2015 - 2017',
      title: 'Led a 12-person release team',
      text: "Managed developers and system administrators who automated releases to every environment with Jenkins, Ansible, Chef, Docker and Terraform on AWS, and owned the branching model and delivery standards. Before that I started the company's DevOps transformation with a team of about 10, introducing CI/CD, infrastructure as code and its first automated test suites.",
    },
  ] satisfies Item[],
};

export const teaching = {
  heading: 'Teaching and community',
  label: '2018 - 2024',
  items: [
    {
      kicker: 'Universidad Francisco Marroquín, 2018 - 2020',
      title: 'Computer science instructor',
      text: 'Taught computer science to undergraduates in Guatemala City.',
    },
    {
      kicker: 'Docker Guatemala',
      title: 'Community lead',
      text: 'Led the local Docker community and received an honorable mention for community leadership at DockerCon 2020.',
    },
    {
      kicker: 'kontinu.io, 2020 - 2024',
      title: 'Bootcamps for banks and IT firms',
      text: "Founded a consultancy that ran cloud-native, DevOps and Extreme Programming bootcamps for two of Guatemala's largest banks and a global customer-experience and IT services company, including sessions that taught HR and recruiting teams how engineering roles work.",
    },
  ] satisfies Item[],
};

export const stack = {
  heading: 'Stack',
  rows: [
    ['Cloud', 'Google Cloud (GKE, Cloud SQL), Microsoft Azure (Landing Zones), AWS'],
    ['Infrastructure as code', 'Terraform, Terragrunt, reusable module design'],
    ['Cloud native tools', 'Kubernetes (GKE, OpenShift), Helm, Argo CD, Flux, Istio, Envoy, KEDA, Prometheus, OpenTelemetry'],
    ['Secrets and identity', 'HashiCorp Vault, Workload Identity'],
    ['CI/CD and releases', 'GitLab CI, Jenkins, Octopus Deploy, Ansible, Chef, Docker, Unleash feature flags'],
    ['AI platform', 'Vertex AI (Gemini), production LLM voice agent on GKE'],
    ['AI-assisted engineering', 'My own agent harness for platform work, run with OpenCode, herdr and Claude Code'],
    ['Programming', 'Go, Python, Node.js, Bash, Java, C'],
  ] as [string, string][],
};

export const certifications = {
  heading: 'Certifications',
  credly: 'https://www.credly.com/users/marcos-cano',
  active: [
    { name: 'AWS Certified Solutions Architect - Associate (SAA-C03)', issuer: 'Amazon Web Services', year: 2026 },
    { name: 'HashiCorp Certified: Terraform Associate (004)', issuer: 'HashiCorp', year: 2026 },
    { name: 'CNCF Kubernetes and Cloud Native Associate (KCNA)', issuer: 'CNCF', year: 2026 },
  ],
  expired: 'CKA and CKAD (2021); Docker Certified Associate and Certified ScrumMaster (2017); Certified Jenkins Engineer (2016)',
};

// Set back to an object with title, text and bullets once the public reference repo exists.
export const wip: { title: string; text: string; bullets: string[] } | null = null;

// The /cv page. Wording mirrors ai-job-search/cv/main_example.tex; keep titles and dates in sync with it.
export const cv = {
  pdf: '/cv/Jairo-Marcos-Cano-CV.pdf',
  github: 'https://github.com/jmarcos-cano',
  summary:
    "Senior cloud platform engineer with more than 12 years in infrastructure, DevOps and cloud. Own the Terraform-defined infrastructure for a domain on Geotab's company-wide Google Cloud platform: multi-region GKE, GitOps with Argo CD and Helm, and a 34% cloud cost reduction. Led the migration off on-premises data centers and AWS, and designed an Azure Landing Zones foundation for a healthcare company. Use Claude Code and OpenCode daily, through my own harness that routes work across several models, to write, review and maintain infrastructure code.",
  competencies: [
    ['Cloud and platform engineering', 'Google Cloud (GKE), Microsoft Azure (Landing Zones), AWS; cloud migration, cost optimization and governance.'],
    ['Infrastructure as code and GitOps', 'Terraform, Terragrunt, reusable module design, Helm, Argo CD.'],
    ['Kubernetes and containers', 'Kubernetes, GKE, OpenShift, Docker, Istio service mesh.'],
    ['CI/CD and automation', 'GitLab CI, Jenkins, Octopus Deploy, Ansible, Chef; Go, Python, Node.js, Bash.'],
    ['AI platform and AI-assisted engineering', 'Production LLM voice agent on GKE with Vertex AI (Gemini); Claude Code and OpenCode through my own multi-model harness, for infrastructure work.'],
    ['Leadership and training', 'Leading DevOps and cloud teams; training and bootcamp delivery.'],
  ] as [string, string][],
  experience: [
    {
      role: 'Senior Cloud Platform Engineer',
      employer: 'Geotab, ROP Team',
      place: 'Remote, Guatemala',
      dates: '2019 - Present',
      bullets: [
        "Own the Routing and Optimization domain's infrastructure on Geotab's Google Cloud platform: Terraform modules, infrastructure as code and lifecycle across multi-region GKE clusters in the US, Europe and Asia",
        'Led the migration from on-premises data centers and AWS to microservices on GKE, provisioned with Terraform',
        'Built reusable Terraform modules, Terragrunt-managed environments and Helm charts for every service; rolled out GitOps with Argo CD so every change is reviewed in Git',
        "Configure and operate Istio across the domain's GKE clusters: traffic management, mesh configuration, ingress gateways and Envoy configuration",
        'Built the platform for a production AI voice agent that calls fleet drivers after a service and turns each conversation into CRM records: Terraform module with a WebSocket-capable load balancer, keyless Vertex AI access via Workload Identity, Vault secrets, Cloud SQL and Istio; Helm charts and Argo CD; HPA autoscaling',
        "Moved the agent's Python service from Gemini API keys to Vertex AI, with model selection through configuration, Unleash feature flags and a Hypercorn ASGI server",
        "Cut Google Cloud costs by 34% in 2026 and handle governance for the domain's infrastructure",
        'Use agentic engineering daily with Claude Code and OpenCode, through my own harness that routes work across several models, to write, review and maintain infrastructure code',
      ],
    },
    {
      role: 'Head of DevOps and Cloud Engineering (contract)',
      employer: 'Olinqua',
      place: 'Remote, Australia',
      dates: '2023 - 2026',
      bullets: [
        'Built CI/CD pipelines for healthcare products that had no automated builds or deployments',
        'Automated infrastructure provisioning for new partners and customers with infrastructure as code',
        'Designed and implemented an Azure Landing Zones architecture for networking, identity, governance and security',
        'Cut Azure costs by about 20% by optimizing the VM infrastructure',
      ],
    },
    {
      role: 'Founder and Principal Consultant',
      employer: 'kontinu.io',
      place: 'Guatemala and Latin America',
      dates: '2020 - 2024',
      bullets: [
        'Consulting and training on DevOps, Kubernetes and cloud-native delivery for banks, a global customer-experience company and IT services companies',
        'Ran free five-day Docker, containers and Kubernetes bootcamps for engineers across Latin America, close to 300 attendees',
      ],
    },
    {
      role: 'Head of DevOps and Cloud Engineering (contract)',
      employer: 'Dedalus (began at DXC Technology)',
      place: 'Remote / Italy',
      dates: '2021 - 2023',
      bullets: [
        'Standardized how several healthcare product teams build, test, release and monitor software; introduced CI/CD and made GitLab the shared platform',
        'Brought Docker into development and deployments on OpenShift and trained teams in cloud-native delivery',
        'Led a consolidation plan for shared CI/CD, containers, Kubernetes, OpenShift and infrastructure as code after the acquisition',
      ],
    },
    {
      role: 'DevOps Engineer, then Senior DevOps Engineer',
      employer: 'mobi / BSM Technologies',
      place: 'Remote / Austin, Texas',
      dates: '2017 - 2019',
      bullets: [
        'Rebuilt the delivery pipeline around one-click deployments, moving from a release every few weeks to daily releases',
        'Migrated about 30 microservices to Docker orchestration and built a self-service DevOps platform for internal developers',
      ],
    },
  ],
  education: [
    { degree: 'MSc in Computer Networks and Information Security', school: 'Universidad Galileo', dates: '2010 - 2012', note: 'Magna Cum Laude, GPA 92%. Network monitoring, intrusion detection, VoIP architecture, Linux routing and firewalls.' },
    { degree: 'BSc in Computer Networks and Telecommunications Engineering', school: 'Universidad Galileo', dates: '2007 - 2010', note: 'CCNA and CCNP coursework, Linux administration, embedded systems, VoIP.' },
  ],
  languages: ['Spanish (native)', 'English (native-level reading and comprehension)'],
};
