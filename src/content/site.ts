export const SITE_URL = 'https://www.hubeasy.fr';
export const SITE_NAME = 'HubEasy';
export const TAGLINE = 'Des agents IA qui marchent, parce que vos données sont justes.';
export const DESCRIPTION =
  "Agence IA connectée au CRM : agents IA, applications et sites sur mesure, branchés sur votre CRM, votre ERP, votre facturation et votre e-commerce. Partenaire HubSpot, expert Salesforce.";

/**
 * Booking page for the 30-minute call (Byou). The diagnostic form appends firstName, lastName, email
 * and company as URL parameters so the page can prefill its form (once Byou reads them).
 */
export const BOOKING_URL = 'https://app.byoucrm.com/rdv/rafik-hubeasy';
export const BYOU_URL = 'https://byoucrm.com';
export const INDEXEL_URL = 'https://www.indexel.com';
export const LINKEDIN_URL = 'https://www.linkedin.com/company/hubeasy';
export const CONTACT_EMAIL = 'contact@hubeasy.fr';

export const NAV = [
  { href: '/agents-ia', label: 'Agents IA' },
  { href: '/apps-et-sites', label: 'Apps et sites' },
  { href: '/crm-et-integrations', label: 'CRM et intégrations' },
  { href: '/methode', label: 'Méthode' },
  { href: '/cas-clients', label: 'Cas clients' },
] as const;

/**
 * Client logos, taken from each client's own site (Télécom Paris: its official logo page).
 * w/h are the file's intrinsic ratio; `height` is the displayed height in px, tuned by eye.
 * `mono` logos are shown as a dark silhouette; the others (block logos) in greyscale.
 */
export const CLIENTS = [
  { slug: 'telecom-paris', name: 'Télécom Paris Executive Education', logo: '/images/clients/telecom-paris.png', w: 328, h: 324, height: 56, mono: false },
  { slug: 'egerie', name: 'Egerie', logo: '/images/clients/egerie.svg', w: 234, h: 58, height: 26, mono: true },
  { slug: 'qlower', name: 'Qlower', logo: '/images/clients/qlower.svg', w: 124, h: 26, height: 22, mono: true },
  { slug: 'alma', name: 'Alma', logo: '/images/clients/alma.svg', w: 113, h: 32, height: 24, mono: true },
  { slug: 'amf', name: 'AMF, mutuelle d’assurances', logo: '/images/clients/amf.svg', w: 445, h: 181, height: 40, mono: true },
  { slug: 'septeo', name: 'Septeo', logo: '/images/clients/septeo.svg', w: 454, h: 103, height: 24, mono: true },
  { slug: 'la-tribune', name: 'La Tribune', logo: '/images/clients/la-tribune.svg', w: 1446, h: 174, height: 18, mono: true },
  { slug: 'icn', name: 'ICN Business School', logo: '/images/clients/icn.png', w: 320, h: 320, height: 50, mono: false },
  { slug: 'ouidou', name: 'Ouidou', logo: '/images/clients/ouidou.svg', w: 840, h: 196, height: 26, mono: true },
  // Trust strip only, no case page: Rafik teaches there (logo use agreed, Dec 2026).
  { slug: 'unilasalle', name: 'UniLaSalle', logo: '/images/clients/unilasalle.svg', w: 126, h: 45, height: 44, mono: true },
] as const;

export type Client = (typeof CLIENTS)[number];
export const getClient = (slug: string) => CLIENTS.find((c) => c.slug === slug);

export const FOUNDER = {
  name: 'Rafik Kellou',
  role: 'Fondateur',
  photo: '/images/equipe/rafik-kellou.jpg',
  certification: 'HubSpot Implementation for Partners',
  bio: "Huit ans de marketing et de marketing digital dans des multinationales, puis plus de six ans d'expertise CRM et data.",
};
