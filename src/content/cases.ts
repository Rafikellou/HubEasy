import type { HubNode } from '@/components/HubDiagram';

/**
 * The client cases, from the texts validated in Dec 2026. La Tribune, ICN and Ouidou were added on
 * 25 Dec 2026 from the project files, with the clients' and Indexel's agreement (confirmed by Rafik).
 * Rule: only real figures, dated and attributed. A result or a quote still awaited from the
 * client is left out (null) rather than shown as a placeholder.
 */
export type Case = {
  slug: string;
  client: string;
  sector: string;
  /** One-line summary for cards and metadata. */
  title: string;
  offer: 'Agents IA' | 'Apps et sites' | 'CRM et intégrations' | 'Accompagnement';
  period: string;
  partner?: { name: string; url: string };
  context: string;
  done: string[];
  /** Facts already established (volumes, frequencies). Not client-reported results. */
  facts: { value: string; label: string }[];
  result: string | null;
  quote: { text: string; author: string } | null;
  hub: { center: string; centerSub?: string; nodes: HubNode[] };
  /**
   * false: the case is built but kept out of the sitemap and the listings until the client
   * agrees to its publication.
   */
  published: boolean;
};

export const CASES: Case[] = [
  {
    slug: 'telecom-paris',
    client: 'Télécom Paris Executive Education',
    sector: "Grande école d'ingénieurs · formation continue",
    title: 'Un catalogue de formations publié depuis Salesforce.',
    offer: 'Apps et sites',
    period: 'Fin 2026',
    partner: { name: 'Indexel', url: 'https://www.indexel.com' },
    context:
      "L'école gère ses formations continues dans Salesforce, mais les publiait à la main sur son site WordPress : doublons de saisie, informations parfois en retard, et des demandes de contact à recopier.",
    done: [
      'Avec l’agence Indexel, nous avons relié Salesforce au site WordPress : formations, sessions et intervenants se publient automatiquement, sans ressaisie.',
      'Des règles de publication fines : une nouvelle formation arrive en brouillon, une formation retirée dans Salesforce est dépubliée, et le nom des intervenants extérieurs reste anonymisé.',
      'Chaque demande envoyée depuis le site crée un lead dans Salesforce, ou une consigne d’appel pour l’équipe commerciale.',
      'Une surveillance automatique : le catalogue est recalculé chaque nuit, et un rapport de contrôle arrive chaque matin (prix manquants, formations retirées, erreurs).',
    ],
    facts: [
      { value: '150', label: 'formations publiées sans ressaisie' },
      { value: 'Chaque nuit', label: 'le catalogue est recalculé' },
      { value: 'Chaque matin', label: 'un rapport de contrôle' },
    ],
    result:
      "Aucune demande perdue : si l'envoi automatique vers Salesforce échoue, un email demande de la saisir à la main.",
    quote: null,
    hub: {
      center: 'Salesforce',
      nodes: [
        { label: 'Site WordPress' },
        { label: 'Formations' },
        { label: 'Sessions' },
        { label: 'Rapport du matin', agent: true },
        { label: 'Demandes du site' },
        { label: 'n8n' },
      ],
    },
    published: true,
  },
  {
    slug: 'egerie',
    client: 'Egerie',
    sector: 'Éditeur de logiciels de cybersécurité',
    title: 'De Salesforce à HubSpot, avec des devis synchronisés dans Pennylane.',
    offer: 'CRM et intégrations',
    period: 'Depuis septembre 2026',
    context:
      'Un Salesforce encombré, des données commerciales difficiles à exploiter et des devis préparés hors du CRM.',
    done: [
      'Migration de Salesforce vers HubSpot, avec la bascule de Modjo (enregistrement des appels) et les pièces jointes déplacées vers SharePoint.',
      'Plus de 1 300 entreprises nettoyées et ramenées à cinq étapes de cycle de vie, et plus de 6 000 produits historiques reclassés.',
      'Devis et factures synchronisés avec Pennylane, contrats pluriannuels compris.',
      'Remises partenaires automatiques, cinq tableaux de bord et des accès sécurisés (SSO).',
      'Un assistant IA qui aide les commerciaux à garder des données propres au quotidien.',
    ],
    facts: [
      { value: '1 300+', label: 'entreprises nettoyées' },
      { value: '6 000+', label: 'produits historiques reclassés' },
      { value: '5', label: 'tableaux de bord' },
    ],
    result: null,
    quote: null,
    hub: {
      center: 'HubSpot',
      nodes: [
        { label: 'Pennylane' },
        { label: 'Modjo' },
        { label: 'SharePoint' },
        { label: 'Assistant données', agent: true },
        { label: 'SSO' },
        { label: 'Salesforce (migré)' },
      ],
    },
    published: true,
  },
  {
    slug: 'qlower',
    client: 'Qlower',
    sector: 'Fintech · fiscalité immobilière (LMNP)',
    title: "D'un audit CRM à un système d'agents IA pour le marketing.",
    offer: 'Agents IA',
    period: 'Depuis octobre 2026',
    context: 'Une fintech qui voulait transformer plus d’inscrits en abonnés, avec un HubSpot à fiabiliser.',
    done: [
      'Un audit de HubSpot, puis un connecteur qui envoie les données de la plateforme Qlower vers HubSpot, livré en deux temps.',
      'Un système d’agents IA pour le marketing : deux parcours de conversion vers l’abonnement, une campagne de quatre emails puis un parcours continu.',
      'Environ 10 900 contacts concernés, avec un groupe témoin de 10 % pour mesurer l’effet réel des parcours.',
    ],
    facts: [
      { value: '10 900', label: 'contacts dans les parcours' },
      { value: '10 %', label: 'de groupe témoin' },
      { value: '2', label: 'parcours de conversion' },
    ],
    result: 'Les résultats mesurés face au groupe témoin sont attendus début 2027. Nous les publierons tels quels.',
    quote: null,
    hub: {
      center: 'HubSpot',
      nodes: [
        { label: 'Plateforme Qlower' },
        { label: 'Connecteur' },
        { label: 'Agent marketing', agent: true },
        { label: 'Parcours emails' },
        { label: 'Groupe témoin' },
        { label: 'Tableau de bord' },
      ],
    },
    published: true,
  },
  {
    slug: 'alma',
    client: 'Alma',
    sector: 'Fintech · paiement fractionné',
    title: 'Un programme pour réactiver les marchands inscrits mais inactifs.',
    offer: 'CRM et intégrations',
    period: 'Été et automne 2026',
    context: 'Des marchands inscrits mais inactifs, à réactiver selon leur canal de vente.',
    done: [
      'Un programme d’activation en neuf emails, segmenté par canal : magasin, web et omnicanal.',
      'Des emails personnalisés au nom de chaque commercial, et des imports industrialisés.',
      'Un circuit de validation des emails dans HubSpot, et un tableau de bord de suivi.',
    ],
    facts: [
      { value: '9', label: 'emails dans le programme' },
      { value: '3', label: 'canaux de vente segmentés' },
    ],
    result: null,
    quote: null,
    hub: {
      center: 'HubSpot',
      nodes: [
        { label: 'Marchands' },
        { label: 'Commerciaux' },
        { label: 'Imports' },
        { label: 'Validation' },
        { label: 'Tableau de bord' },
      ],
    },
    published: true,
  },
  {
    slug: 'amf',
    client: 'AMF',
    sector: 'Mutuelle d’assurances · accompagnement HubSpot mensuel',
    title: 'Faire progresser HubSpot dans la durée, sans équipe interne dédiée.',
    offer: 'Accompagnement',
    period: '2026',
    context: 'Une mutuelle d’assurances qui voulait tirer davantage de HubSpot, mois après mois, sans mobiliser une équipe interne sur l’outil.',
    done: [
      'Un pilotage mensuel, avec des comités et des rapports d’activité.',
      'Le routage automatique des demandes vers les bons interlocuteurs.',
      'Une page d’inscription à un colloque, reliée au CRM.',
      'La téléphonie et la transcription IA des appels directement dans HubSpot.',
    ],
    facts: [],
    result: null,
    quote: null,
    hub: {
      center: 'HubSpot',
      nodes: [
        { label: 'Formulaires' },
        { label: 'Routage' },
        { label: 'Téléphonie' },
        { label: 'Transcription IA', agent: true },
        { label: 'Page colloque' },
      ],
    },
    published: true,
  },
  {
    slug: 'septeo',
    client: 'Septeo',
    sector: 'Legaltech',
    title: 'Salesforce et HubSpot synchronisés dans les deux sens.',
    offer: 'CRM et intégrations',
    period: '',
    context: 'Salesforce et HubSpot utilisés côte à côte, avec des données à faire circuler entre les deux.',
    done: [
      'Une intégration bidirectionnelle entre Salesforce et HubSpot : contacts et opportunités circulent dans les deux sens, sans ressaisie.',
    ],
    facts: [],
    // Figures shown on the old site (+45 % conversion, −60 % processing time) await the client's confirmation.
    result: null,
    quote: null,
    hub: {
      center: 'HubSpot',
      nodes: [{ label: 'Salesforce' }, { label: 'Contacts' }, { label: 'Opportunités' }, { label: 'Équipes commerciales' }],
    },
    published: true,
  },
  {
    slug: 'la-tribune',
    client: 'La Tribune',
    sector: 'Média économique',
    title: '113 000 contacts triés.',
    offer: 'CRM et intégrations',
    period: 'Janvier 2026',
    context:
      'Des années de contacts dormaient dans un ancien export Salesforce. Il fallait les trier et les nettoyer, puis les faire entrer dans HubSpot sans créer de doublons.',
    done: [
      'Un nettoyage complet des contacts : noms, téléphones et emails remis au même format, valeurs inexploitables écartées.',
      'Des fiches entreprises fiabilisées : noms, adresses et sites web harmonisés, comptes invalides retirés.',
      'Un rapprochement par email avec la base HubSpot existante, pour importer les nouveaux contacts sans doublon.',
      'Un travail entièrement traçable : les données d’origine sont conservées, et chaque correction est documentée.',
    ],
    facts: [
      { value: '113 000', label: 'contacts analysés' },
      { value: '23 300', label: 'contacts importés dans HubSpot' },
      { value: '9 242', label: 'entreprises nettoyées' },
    ],
    result: null,
    // Approved by the client (confirmed by Rafik, 25 Dec 2026).
    quote: {
      text: 'HubEasy a tout de suite compris notre enjeu et a été efficace. Nous avons pu nous reposer sur son expérience du nettoyage de données.',
      author: 'La Tribune',
    },
    hub: {
      center: 'HubSpot',
      nodes: [
        { label: 'Export Salesforce' },
        { label: 'Contacts' },
        { label: 'Entreprises' },
        { label: 'Nettoyage' },
        { label: 'Dédoublonnage' },
      ],
    },
    published: true,
  },
  {
    slug: 'icn',
    client: 'ICN Business School',
    sector: 'École de commerce',
    title: 'Parents et étudiants reliés.',
    offer: 'CRM et intégrations',
    period: '2025-2026',
    partner: { name: 'Indexel', url: 'https://www.indexel.com' },
    context:
      'Dans une école, un projet d’études se décide souvent en famille. ICN disposait d’un HubSpot déjà riche, et voulait mieux relier les fiches des étudiants à celles de leurs parents.',
    done: [
      'Un audit complet de HubSpot : données, automatisations, sources de contacts, score et relances.',
      'Un formulaire en plusieurs étapes, qui distingue dès le départ un étudiant d’un parent.',
      'Une automatisation qui retrouve la fiche du parent, ou la crée, puis la relie à celle de l’étudiant.',
      'Des recommandations concrètes pour des formulaires plus courts, des relances selon le comportement et un score plus juste.',
    ],
    facts: [],
    result: null,
    // Approved by the client (confirmed by Rafik, 25 Dec 2026).
    quote: {
      text: 'HubEasy a su nous montrer le modèle de données qu’il fallait dans notre cas précis. Grâce à cela, nous avons pu corriger de nombreux bugs dans nos données.',
      author: 'ICN Business School',
    },
    hub: {
      center: 'HubSpot',
      nodes: [
        { label: 'Étudiants' },
        { label: 'Parents' },
        { label: 'Formulaires' },
        { label: 'Relances' },
        { label: 'Score' },
      ],
    },
    published: true,
  },
  {
    slug: 'ouidou',
    client: 'Ouidou',
    sector: 'Services numériques',
    title: 'Du clic au client.',
    offer: 'CRM et intégrations',
    period: 'Été 2026',
    partner: { name: 'Indexel', url: 'https://www.indexel.com' },
    context:
      'Ouidou lançait des campagnes LinkedIn et Google pour trouver de nouveaux clients. Il fallait que chaque lead arrive dans HubSpot, soit suivi par un commercial et reste rattaché à sa campagne.',
    done: [
      'LinkedIn Ads et ses formulaires reliés à HubSpot : les leads arrivent dans le CRM sans ressaisie.',
      'Un seul parcours de lead, quel que soit le canal : LinkedIn, Google Ads ou formulaire du site.',
      'Trois événements de conversion, du prospect qualifié au client, pour juger les campagnes sur les ventes et pas seulement sur les clics.',
      'Un tableau de bord qui suit chaque campagne, du premier lead jusqu’à la transaction.',
      'Une présentation aux commerciaux et trois tutoriels vidéo pour prendre l’outil en main.',
    ],
    facts: [
      { value: '1', label: 'parcours de lead pour tous les canaux' },
      { value: '3', label: 'événements de conversion suivis' },
      { value: '3', label: 'tutoriels vidéo pour l’équipe' },
    ],
    result: null,
    // Approved by the client (confirmed by Rafik, 25 Dec 2026).
    quote: {
      text: 'HubEasy a été ultra disponible et à l’écoute tout au long de la mission. Nous avons mis en place notre système de création de leads avec LinkedIn, avec des tableaux de bord ultra précis. Notre équipe commerciale a enfin pu voir et reconnaître le travail de l’équipe marketing.',
      author: 'Ouidou',
    },
    hub: {
      center: 'HubSpot',
      nodes: [
        { label: 'LinkedIn Ads' },
        { label: 'Google Ads' },
        { label: 'Site web' },
        { label: 'Commerciaux' },
        { label: 'Tableau de bord' },
      ],
    },
    published: true,
  },
];

export const publishedCases = CASES.filter((c) => c.published);

/**
 * Cases shown on this deployment: on previews and locally, unpublished cases are shown too,
 * so they can be reviewed before the client agrees to publication.
 */
export const visibleCases = process.env.VERCEL_ENV === 'production' ? publishedCases : CASES;
export const getCase = (slug: string) => CASES.find((c) => c.slug === slug);
