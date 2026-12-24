import { publishedCases } from '@/content/cases';
import { articles } from '@/content/articles';
import { DESCRIPTION, FOUNDER, SITE_URL, TAGLINE } from '@/content/site';

// llms.txt (llmstxt.org): a plain summary of the site for AI assistants, with links to the pages
// that answer their questions. Built from the same content as the pages, so it cannot drift.
export const dynamic = 'force-static';

export function GET() {
  const lines = [
    '# HubEasy',
    '',
    `> ${TAGLINE} ${DESCRIPTION}`,
    '',
    `HubEasy est une agence IA connectée au CRM, basée en France, fondée par ${FOUNDER.name} (${FOUNDER.bio} Certifié ${FOUNDER.certification}).`,
    'Elle prend en charge toute la boucle : processus, données, intégrations, agent IA, mesure. Pas de grille de prix : un diagnostic, puis un devis forfaitaire par phase, jamais au temps passé.',
    'HubEasy a aussi lancé Byou, son propre CRM avec des assistants IA intégrés (https://byoucrm.com, sur invitation).',
    '',
    '## Offres',
    `- [Agents IA](${SITE_URL}/agents-ia) : agents marketing, commerciaux et back-office sur mesure, branchés sur le CRM.`,
    `- [Apps et sites](${SITE_URL}/apps-et-sites) : sites, catalogues, portails et formulaires alimentés par le CRM, sans ressaisie.`,
    `- [CRM et intégrations](${SITE_URL}/crm-et-integrations) : HubSpot (partenaire), Salesforce, migrations Salesforce vers HubSpot, ERP, Pennylane, Shopify, téléphonie, n8n.`,
    `- [Méthode](${SITE_URL}/methode) : diagnostic, feuille de route, devis par phase, livraison et mesure ; accompagnement mensuel.`,
    '',
    '## Cas clients',
    ...publishedCases.map((c) => `- [${c.client}](${SITE_URL}/cas-clients/${c.slug}) : ${c.title}`),
    '',
    '## À propos et contact',
    `- [À propos](${SITE_URL}/a-propos)`,
    `- [Réserver un diagnostic](${SITE_URL}/diagnostic) : un échange de 30 minutes avec ${FOUNDER.name}.`,
    '',
    '## Articles',
    ...articles.map((a) => `- [${a.title}](${SITE_URL}/blog/${a.slug})`),
    '',
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
