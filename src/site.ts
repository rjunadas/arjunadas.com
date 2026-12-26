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

// Shown on the home page. Keep it to a few current things.
export const NOW = [
  { label: 'Working', text: 'Systems Engineer at Amazon Web Services' },
  { label: 'Learning', text: 'Add what you are studying right now' },
  { label: 'Next cert', text: 'Add the certification you are working towards' },
];

export const EXPERIENCE = [
  {
    company: 'Amazon Web Services',
    roles: [{ title: 'Systems Engineer', period: 'May 2024 – Present' }],
    summary: 'Add a one or two sentence summary of your work, kept at a level you can share publicly.',
  },
  {
    company: 'Fujitsu',
    roles: [
      { title: 'SIEM Engineer', period: '20XX – 2024' },
      { title: 'Security Solutions Architect Trainee', period: '20XX – 20XX' },
    ],
    summary: 'Add a short summary of your security and SIEM work.',
  },
];

export const EDUCATION = [
  {
    school: 'Brunel University London',
    course: 'Computer Science with Artificial Intelligence',
    period: '20XX – 20XX',
  },
];

// status: 'earned' or 'in-progress'
export const CERTIFICATIONS: { name: string; status: 'earned' | 'in-progress' }[] = [
  { name: 'AWS Certified — add name', status: 'earned' },
  { name: 'AWS Certified — add name', status: 'earned' },
  { name: 'Next certification — add name', status: 'in-progress' },
];

export const SKILLS = [
  { area: 'Systems', items: ['AWS', 'Linux', 'Automation'] },
  { area: 'Development', items: ['Python', 'Java'] },
  { area: 'Security', items: ['SIEM', 'Security architecture', 'Monitoring & detection'] },
];
