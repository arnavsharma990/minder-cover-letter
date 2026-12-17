export const PDF_URL = `${import.meta.env.BASE_URL}Arnav_Sharma_Minder_lfx.pdf`;

export const links = {
  email: 'mailto:2006arnavsharma@gmail.com',
  github: 'https://github.com/arnavsharma990',
  portfolio: 'https://arnavsharmawork.netlify.app/',
  prototype: 'https://github.com/arnavsharma990/minder-remediator',
  minderPr7438: 'https://github.com/mindersec/minder/pull/7438',
  minderIssue7500: 'https://github.com/mindersec/minder/issues/7500',
  minderPr7378: 'https://github.com/mindersec/minder/pull/7378',
  minderPr7306: 'https://github.com/mindersec/minder/pull/7306',
  minderPr7296: 'https://github.com/mindersec/minder/pull/7296',
  minderPr7376: 'https://github.com/mindersec/minder/pull/7376',
  minderIssue7308: 'https://github.com/mindersec/minder/issues/7308',
  websiteIssue12: 'https://github.com/mindersec/website/issues/12',
  website: 'https://github.com/mindersec/website',
  nuttx20166: 'https://github.com/apache/nuttx/issues/20166',
  nuttx20145: 'https://github.com/apache/nuttx/issues/20145',
  nuttx21390: 'https://github.com/apache/nuttx/issues/21390',
  nuttx23406: 'https://github.com/apache/nuttx/issues/23406',
  llm680: 'https://github.com/llm4s/llm4s/issues/680',
  llm577: 'https://github.com/llm4s/llm4s/issues/577',
  llm581: 'https://github.com/llm4s/llm4s/issues/581',
  issueCheck: 'https://privateer-issue-check.vercel.app/',
} as const;

export type ExternalLinkData = {
  label: string;
  href: string;
  note?: string;
};

export const navItems = [
  { id: 'top', label: 'Overview' },
  { id: 'letter', label: 'The letter' },
  { id: 'plan', label: 'Plan' },
  { id: 'track-record', label: 'Track record' },
  { id: 'contact', label: 'Contact' },
] as const;

export type SectionId = (typeof navItems)[number]['id'];

export const letterSections = [
  { id: 'letter-motivation', number: '01', label: 'Motivation & Interest' },
  { id: 'letter-experience', number: '02', label: 'Experience & track record' },
  { id: 'letter-plan', number: '03', label: 'Approach & execution plan' },
  { id: 'letter-availability', number: '04', label: 'Availability & commitment' },
] as const;

export const stats = [
  { value: '12 weeks', label: 'Mentorship term' },
  { value: '~175 hrs', label: 'Committed across the term' },
  { value: '15 hrs / week', label: 'Typical weekly commitment' },
  { value: 'UTC+5:30', label: 'IST · overlaps EU afternoons' },
] as const;

export type PlanIcon =
  | 'search'
  | 'pen'
  | 'boxes'
  | 'terminal'
  | 'book'
  | 'layers';

export type PlanStep = {
  id: string;
  index: string;
  weeks: string;
  title: string;
  icon: PlanIcon;
  body: string;
  deliverable: string;
  links: ExternalLinkData[];
};

export const planSteps: PlanStep[] = [
  {
    id: 'setup-audit',
    index: '01',
    weeks: 'Weeks 1–2',
    title: 'Setup and audit',
    icon: 'search',
    body: "Run the full local stack and map Minder's remediation engine and existing types against the prototype.",
    deliverable:
      'A parity matrix (rule type by remediation method) with the questions it raises.',
    links: [
      {
        label: 'minder-remediator',
        note: 'Working prototype',
        href: links.prototype,
      },
    ],
  },
  {
    id: 'design-review',
    index: '02',
    weeks: 'Weeks 3–4',
    title: 'Design, two review rounds',
    icon: 'pen',
    body: 'Write an RFC covering the pkg/remediation boundary (pure Render vs Apply), plan format and versioning, token and credential model, and CLI workflow. A smaller change I can defend beats a larger one I cannot explain.',
    deliverable: 'An agreed scope.',
    links: [
      {
        label: 'Exception CLI #7500',
        note: 'Agreeing where shared code lives',
        href: links.minderIssue7500,
      },
      {
        label: 'Minder #7438',
        note: 'A breaking refactor, landed in phases',
        href: links.minderPr7438,
      },
    ],
  },
  {
    id: 'extract-core',
    index: '03',
    weeks: 'Weeks 5–8',
    title: 'Extract the core',
    icon: 'boxes',
    body: 'Move shared rendering into pkg/remediation in small PRs with no change to server behaviour.',
    deliverable:
      'Parity tests that prove rendered output matches before and after each step.',
    links: [
      {
        label: 'minder-remediator',
        note: 'Prototype rendering logic',
        href: links.prototype,
      },
      {
        label: 'Minder #7438',
        note: 'Phased refactor precedent',
        href: links.minderPr7438,
      },
    ],
  },
  {
    id: 'wire-cli',
    index: '04',
    weeks: 'Weeks 9–10',
    title: 'Wire into the CLI',
    icon: 'terminal',
    body: 'Expose render, review and apply through the Minder CLI, with plan export/import and explicit confirmation.',
    deliverable: 'CLI commands with tests.',
    links: [
      {
        label: 'minder-remediator',
        note: 'Plan export & loopback review UI',
        href: links.prototype,
      },
      {
        label: 'Exception CLI #7500',
        note: 'CLI UX coordination',
        href: links.minderIssue7500,
      },
    ],
  },
  {
    id: 'methods-docs',
    index: '05',
    weeks: 'Weeks 11–12',
    title: 'Remaining methods and docs',
    icon: 'book',
    body: 'Add the remaining remediation methods on the same boundary, finish docs and a maintenance guide, and present the result.',
    deliverable:
      'Merged methods, documentation and a final presentation.',
    links: [
      {
        label: 'minder-remediator',
        note: 'rest, pull_request & gh_branch_protection',
        href: links.prototype,
      },
      {
        label: 'Minder #7438',
        note: 'Ongoing upstream work',
        href: links.minderPr7438,
      },
    ],
  },
  {
    id: 'ongoing-removal',
    index: '06',
    weeks: 'Ongoing',
    title: 'Phased mindpak removal',
    icon: 'layers',
    body: 'Continue the removal agreed with maintainers on 17 December, one small reviewable phase at a time, alongside the main track.',
    deliverable: 'Small, reviewable phases that never block the main track.',
    links: [
      {
        label: 'Minder #7438',
        note: 'Mindpak & marketplace removal',
        href: links.minderPr7438,
      },
    ],
  },
];

export const risks = [
  {
    id: 'design',
    index: '01',
    title: 'Design changes in review',
    body: 'The RFC and two review rounds come before any extraction, and scope is cut to what maintainers accept.',
  },
  {
    id: 'refactor',
    index: '02',
    title: 'Breaking refactor',
    body: 'Small PRs with parity tests at every step, so each change can be reviewed or reverted on its own.',
  },
  {
    id: 'time',
    index: '03',
    title: 'Running short of time',
    body: 'The fallback is to ship render, review and apply for rest and pull_request on the shared boundary, and document gh_branch_protection and any other methods as scoped follow-ups in the maintenance guide.',
  },
  {
    id: 'competing',
    index: '04',
    title: 'Competing work',
    body: 'The mindpak phases stay small so they never block the main track.',
  },
] as const;
