import type { ImageMetadata } from 'astro';
import awsAiPractitioner from './assets/badges/aws-ai-practitioner.png';
import awsCloudPractitioner from './assets/badges/aws-cloud-practitioner.png';
import awsIncidentResponse from './assets/badges/aws-incident-response.png';

// Edit these to update your details across the site.
export const SITE = {
  name: 'Arjuna Das',
  title: 'Arjuna Das — SecDevEng',
  description:
    'Arjuna Das is a Systems Engineer at AWS working across systems, development and security. Writing and notes on tech and current affairs.',
  // Shown under your title on the home page. `twist` is highlighted.
  quote: {
    lead: 'A jack of all trades is a master of none,',
    twist: 'but oftentimes better than a master of one.',
    source: 'Proverb',
  },
  email: 'hello@arjunadas.com',
  socials: <{ label: string; icon: 'linkedin' | 'github'; href: string }[]>[
    { label: 'LinkedIn', icon: 'linkedin', href: 'https://www.linkedin.com/in/thearjuna/' },
    { label: 'GitHub', icon: 'github', href: 'https://github.com/rjunadas' },
  ],
};

// The now.txt box on the home page. Keep it to a few current things.
// `list` items show as a checklist; set `done: true` to tick one off.
export const NOW: { label: string; text: string; list?: { name: string; done?: boolean }[] }[] = [
  { label: 'Working', text: 'Systems Engineer at Amazon Web Services' },
  {
    label: 'Learning',
    text: "Python and Rust. I'll be honest: I don't love writing code, but I love prompting, and the model writes most of my first drafts now. You can't review what you don't understand, though, so I'm learning the foundations properly. I build things in Python first, then rewrite the slow parts in Rust to see how much faster they run. The aim is to review AI output the way I'd review a colleague's CR.",
  },
  {
    label: 'Certs for 2027',
    text: 'Three AWS certifications:',
    list: [
      { name: 'Solutions Architect – Associate' },
      { name: 'Generative AI Developer – Professional' },
      { name: 'Security – Specialty' },
    ],
  },
  {
    label: 'Building',
    text: "A home gym. Some upgrades you can't do in the cloud. It's all tennis prep at the moment, because I'd like to compete again without my knees filing a complaint.",
  },
];

// One line per role. Keep it brief and public-safe; the detail lives on the CV.
export const EXPERIENCE: {
  company: string;
  roles: { title: string; period: string; summary: string }[];
}[] = [
  {
    company: 'Amazon Web Services',
    roles: [
      {
        title: 'Security-focused Systems Engineer',
        period: 'May 2025 – Present',
        summary: 'Region builds for AWS security services, centralised logging, and AI-driven ticket triage. On call 24/7, one week a month.',
      },
      {
        title: 'Systems Engineer',
        period: 'Jan 2025 – May 2025',
        summary: 'Automation for host recovery on Amazon S3, keeping customer data durable when hardware fails.',
      },
      {
        title: 'Systems Analyst',
        period: 'May 2024 – Dec 2024',
        summary: 'Production operations and incident response, plus Python tooling for the engineers around me.',
      },
    ],
  },
  {
    company: 'Fujitsu',
    roles: [
      {
        title: 'SIEM Engineer',
        period: 'Jun 2022 – Jan 2024',
        summary: 'Built and tuned LogRhythm SIEM deployments for large UK clients, from integration through to go-live.',
      },
      {
        title: 'Security Solutions Architect Trainee',
        period: 'Nov 2021 – Jun 2022',
        summary: 'Security fundamentals across Windows, Linux and networks, then specialised in SIEM.',
      },
    ],
  },
];

// Leave `period` out to hide the dates.
export const EDUCATION: { school: string; course: string; period?: string }[] = [
  {
    school: 'Brunel University London',
    course: 'BSc (Hons) Computer Science with Artificial Intelligence',
    period: 'Sep 2017 – Jun 2021',
  },
];

// Earned certifications only. Goals live in the now.txt box. `url` links to
// the verified badge on Credly. Badges without an official image fall back to
// a plain hexagon.
export const CERTIFICATIONS: {
  name: string;
  issuer: string;
  year?: number;
  badge?: ImageMetadata;
  url?: string;
}[] = [
  {
    name: 'AWS Incident Response Demonstrated',
    issuer: 'Amazon Web Services',
    year: 2026,
    badge: awsIncidentResponse,
    url: 'https://www.credly.com/badges/89d1fe37-17a3-49fb-a41f-41b8d74a5d00/public_url',
  },
  {
    name: 'AWS Certified AI Practitioner',
    issuer: 'Amazon Web Services',
    year: 2025,
    badge: awsAiPractitioner,
    url: 'https://www.credly.com/badges/b45322cd-2a15-46c1-8a11-67c998d85109/public_url',
  },
  {
    name: 'AWS Certified Cloud Practitioner',
    issuer: 'Amazon Web Services',
    year: 2024,
    badge: awsCloudPractitioner,
    url: 'https://www.credly.com/badges/5281882d-4063-44a4-8e1e-e5a3d33e86dc/public_url',
  },
  { name: 'LogRhythm Administrator', issuer: 'LogRhythm' },
];

export const SKILLS = [
  { area: 'Systems', items: ['AWS', 'Linux', 'Incident response', 'Grafana & CloudWatch', 'Automation'] },
  { area: 'Development', items: ['Python', 'Rust (learning)', 'Java', 'SQL & regex', 'AI-assisted development'] },
  { area: 'Security', items: ['SIEM (LogRhythm)', 'Detection & alarm rules', 'Centralised logging', 'ISO 27001', 'Network security'] },
];

// The "off the clock" list on the About page.
export const INTERESTS = [
  '60+ tennis trophies across singles and doubles, and training to compete again.',
  'A long-term investor, not a day trader. Mostly through my ISA, plus a small stake in Tesla and SpaceX.',
  'A passion for art, from Renaissance paintings to film, TV and music.',
  'Learning Spanish, my fourth language.',
  'Have lived in the UAE and the UK.',
];
