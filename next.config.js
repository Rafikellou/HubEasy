/**
 * 301 plan for the 2027 site (permanent redirects, served as 308 by Next).
 * Old URLs existed with /fr, with /en and without a prefix (the old middleware added /fr):
 * each one goes straight to its new page, in one hop.
 */
const MOVED = {
  // HubSpot pages merged into the CRM offer (city pages included).
  'agence-hubspot': '/crm-et-integrations',
  'integrateur-hubspot': '/crm-et-integrations',
  'partenaire-hubspot': '/crm-et-integrations',
  'expert-hubspot': '/crm-et-integrations',
  'agence-hubspot-paris': '/crm-et-integrations',
  'integrateur-hubspot-lyon': '/crm-et-integrations',
  'expert-hubspot-marseille': '/crm-et-integrations',
  services: '/crm-et-integrations',
  integrations: '/crm-et-integrations',
  salesforce: '/crm-et-integrations',
  'ressources/focus-salesforce': '/crm-et-integrations',
  'hubeasy-ai': '/agents-ia',
  'ressources/cas-clients': '/cas-clients',
  contact: '/diagnostic',
  agence: '/a-propos',
  'agence/notre-vocation': '/a-propos',
  ressources: '/blog',
  'ressources/articles': '/blog',
  articles: '/blog',
  'articles/crm-clubs-sportifs-donnees-fans': '/blog',
  'politique-confidentialite': '/confidentialite',
  // Removed in Dec 2026.
  tarifs: '/methode',
  'hubeasy-sport': '/',
  'questionnaire-amf': '/',
};

/** Pages that keep their path and only lose the language prefix. */
const SAME = ['cas-clients', 'mentions-legales'];

function redirects() {
  const list = [];
  for (const [from, to] of Object.entries(MOVED)) {
    list.push({ source: `/:lang(fr|en)/${from}`, destination: to, permanent: true });
    list.push({ source: `/${from}`, destination: to, permanent: true });
  }
  for (const path of SAME) {
    list.push({ source: `/:lang(fr|en)/${path}`, destination: `/${path}`, permanent: true });
  }
  list.push(
    { source: '/:lang(fr|en)/articles/:slug', destination: '/blog/:slug', permanent: true },
    { source: '/articles/:slug', destination: '/blog/:slug', permanent: true },
    { source: '/:lang(fr|en)', destination: '/', permanent: true },
    // Anything else under an old prefix: same path without it (a 404 there if the page is gone).
    { source: '/:lang(fr|en)/:path*', destination: '/:path*', permanent: true },
  );
  return list;
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  async redirects() {
    return redirects();
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        ],
      },
    ];
  },
};

module.exports = nextConfig;
