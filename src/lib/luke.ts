/** Opening Luke from anywhere on the page, and the questions it offers. */

export const LUKE_EVENT = 'luke:open';

/** Opens the chat; with a question, sends it straight away. */
export function openLuke(question?: string) {
  window.dispatchEvent(new CustomEvent(LUKE_EVENT, { detail: { question } }));
}

const DEFAULT_STARTERS = ['Que peut faire un agent IA ?', 'Par où commencer ?', 'Des exemples clients ?'];

/** Questions suggested before the conversation starts, by section of the site. */
const STARTERS: Record<string, string[]> = {
  'agents-ia': ['Quel agent pour mon équipe ?', 'Mes données sont-elles prêtes ?', 'Comment se passe un projet ?'],
  'apps-et-sites': ['Quelle app pour mon métier ?', 'Relier mon site à mon CRM ?', 'Comment se passe un projet ?'],
  'crm-et-integrations': ['HubSpot ou Salesforce ?', 'Connecter mes outils au CRM ?', 'Comment migrer mon CRM ?'],
  'cas-clients': ['Un cas proche du mien ?', 'Que peut faire un agent IA ?', 'Par où commencer ?'],
  methode: ['Comment se passe le diagnostic ?', 'Comment sont fixés les prix ?', 'Par où commencer ?'],
};

/** Pages where Luke stays discreet: the visitor is booking, or reading a legal page. */
const QUIET = ['diagnostic', 'confidentialite', 'mentions-legales'];

const section = (pathname: string) => pathname.split('/')[1] ?? '';

export const startersFor = (pathname: string) => STARTERS[section(pathname)] ?? DEFAULT_STARTERS;
export const isQuietPage = (pathname: string) => QUIET.includes(section(pathname));
