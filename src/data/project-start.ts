// What a first email should say, and how a project runs. Used on Contact and About.

export const emailTopics = [
  'What you want to build, and who it is for',
  'A link to your current site, if you have one',
  'When you need it',
  'Your budget, even a rough one',
];

const EMAIL_BODY = [
  'What I want to build:',
  'Who it is for:',
  'Current site, if any:',
  'When I need it:',
  'Budget:',
].join('\n\n');

export function projectMailto(email: string): string {
  const subject = encodeURIComponent('New project');
  // Mail apps expect CRLF line breaks in a mailto body.
  const body = encodeURIComponent(EMAIL_BODY.replaceAll('\n', '\r\n'));
  return `mailto:${email}?subject=${subject}&body=${body}`;
}

export const projectSteps = [
  {
    title: 'Call',
    text: 'Every project starts with a discovery call.',
  },
  {
    title: 'Proposal',
    text: 'You get a written proposal with the scope and deliverables.',
  },
  {
    title: 'Build',
    text: 'We design and build it, on your hosting or ours.',
  },
  {
    title: 'Upkeep',
    text: 'We keep the site running when that’s part of the job.',
  },
];
