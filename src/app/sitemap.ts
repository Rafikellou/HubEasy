import { MetadataRoute } from 'next'

const baseUrl = 'https://www.hubeasy.fr'

// French pages only: the English version is being retired and is noindex.
// No lastModified: stamping every URL with the build date tells search engines
// that every page changed on each deploy.
const pages: [string, MetadataRoute.Sitemap[number]['changeFrequency'], number][] = [
  ['', 'weekly', 1],
  ['/agence-hubspot', 'monthly', 0.9],
  ['/integrateur-hubspot', 'monthly', 0.9],
  ['/partenaire-hubspot', 'monthly', 0.9],
  ['/expert-hubspot', 'monthly', 0.9],
  ['/agence-hubspot-paris', 'monthly', 0.8],
  ['/integrateur-hubspot-lyon', 'monthly', 0.8],
  ['/expert-hubspot-marseille', 'monthly', 0.8],
  ['/services', 'monthly', 0.8],
  ['/integrations', 'monthly', 0.8],
  ['/tarifs', 'monthly', 0.7],
  ['/cas-clients', 'monthly', 0.7],
  ['/contact', 'monthly', 0.6],
  ['/salesforce', 'monthly', 0.7],
  ['/hubeasy-ai', 'monthly', 0.6],
  ['/hubeasy-sport', 'monthly', 0.6],
  ['/ressources/articles', 'weekly', 0.6],
  ['/ressources/cas-clients', 'monthly', 0.5],
  ['/ressources/focus-salesforce', 'monthly', 0.5],
  ['/articles/agence-hubspot-france-guide-2025', 'monthly', 0.9],
  ['/articles/integrateur-hubspot-choisir-partenaire', 'monthly', 0.9],
  ['/articles/migration-hubspot-guide-pratique', 'monthly', 0.9],
  ['/articles/formation-hubspot-par-ou-commencer', 'monthly', 0.9],
  ['/articles/integration-odoo-hubspot-guide-complet', 'monthly', 0.8],
  ['/articles/dolibarr-hubspot-erreurs-commerciaux', 'monthly', 0.8],
  ['/articles/shopify-hubspot-panier-moyen', 'monthly', 0.8],
  ['/articles/salesforce-hubspot-complement', 'monthly', 0.8],
  ['/articles/zendesk-hubspot-tickets', 'monthly', 0.8],
  ['/articles/crm-clubs-sportifs-donnees-fans', 'monthly', 0.8],
  ['/agence/notre-vocation', 'monthly', 0.5],
  ['/mentions-legales', 'yearly', 0.3],
  ['/politique-confidentialite', 'yearly', 0.3],
]

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map(([path, changeFrequency, priority]) => ({
    url: `${baseUrl}/fr${path}`,
    changeFrequency,
    priority,
  }))
}
