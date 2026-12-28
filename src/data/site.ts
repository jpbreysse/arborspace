import { activeDocSections } from './docSections';

// Contact address, used by every "Discuss a pilot" button
export const contactEmail = 'contact@arborspace.dev';
export const pilotMailto = `mailto:${contactEmail}?subject=${encodeURIComponent('ArborSpace pilot')}`;

export interface NavItem { label: string; href: string; description: string; }
export interface NavGroup { label: string; items: NavItem[]; }

// Main menu: also used for the footer columns
export const nav: NavGroup[] = [
  {
    label: 'Product',
    items: [
      { label: 'Overview', href: '/product', description: 'How ArborSpace fits together' },
      { label: 'Data integration', href: '/product/data-integration', description: 'Your sources, brought into one model' },
      { label: 'Ontology', href: '/product/ontology', description: 'Your vocabulary, as objects and links' },
      { label: 'Rules', href: '/product/rules', description: 'Expert knowledge, written down and applied' },
      { label: 'Expert review', href: '/product/review-queue', description: 'Every finding checked by an expert' },
      { label: 'Deployment', href: '/product/deployment', description: 'SaaS, your own cloud or your premises' },
    ],
  },
  {
    label: 'Solutions',
    items: [
      { label: 'Ontology for Energy Assets', href: '/solutions/energy-assets', description: 'Assets, findings and lenders, connected' },
    ],
  },
  {
    label: 'Resources',
    items: [
      { label: 'Pilot program', href: '/resources/pilot', description: 'Six weeks, fifteen rules, your own engagements' },
    ],
  },
  {
    label: 'Docs',
    items: [
      { label: 'Overview', href: '/docs', description: 'For analysts and IT teams' },
      ...activeDocSections.map((sec) => ({ label: sec.label, href: `/docs#${sec.slug}`, description: sec.description })),
    ],
  },
  {
    label: 'Company',
    items: [
      { label: 'About', href: '/company/about', description: 'Why we are building ArborSpace' },
      { label: 'News', href: '/news', description: 'Product updates and ideas' },
    ],
  },
];

// The worked example used on several pages: a finding and what it is linked to
export const examplePath = [
  { kind: 'Finding', label: 'Inspection interval exceeded', edge: 'concerns' },
  { kind: 'Asset', label: 'GT2, gas turbine', edge: 'installed at' },
  { kind: 'Site', label: 'Alder Creek power plant', edge: 'assessed in' },
  { kind: 'Engagement', label: 'Technical due diligence', edge: 'delivered to' },
  { kind: 'Lender', label: 'The bank financing the plant', edge: '' },
];
