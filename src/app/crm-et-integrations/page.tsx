import type { Metadata } from 'next';
import { OfferPage } from '@/components/OfferPage';
import { visibleCases } from '@/content/cases';

export const metadata: Metadata = {
  title: 'CRM et intégrations : HubSpot, Salesforce, ERP, Pennylane',
  description:
    'Partenaire HubSpot et expert Salesforce : mise en place et nettoyage de CRM, migrations Salesforce vers HubSpot, intégrations ERP, Pennylane, Shopify, téléphonie et n8n.',
};

export default function CrmPage() {
  const egerie = visibleCases.find((c) => c.slug === 'egerie');
  const septeo = visibleCases.find((c) => c.slug === 'septeo');

  return (
    <OfferPage
      path="/crm-et-integrations"
      eyebrow="CRM et intégrations · le socle"
      title={<>Un CRM propre et <span className="hl">relié</span>.</>}
      intro="Le CRM est le cœur de vos ventes et de votre marketing. Nous le mettons en place, le remettons en ordre et le relions à vos autres outils : c’est aussi le socle de tout projet IA."
      serviceName="Intégration CRM, migration Salesforce vers HubSpot et connexion aux outils métier"
      itemsTitle="Nos chantiers"
      items={[
        { title: 'HubSpot', text: 'Mise en place, refonte et nettoyage, en tant que partenaire HubSpot.' },
        {
          title: 'Salesforce et migrations',
          text: 'Expertise Salesforce, et migrations de Salesforce vers HubSpot, appels enregistrés et pièces jointes compris.',
          caseSlug: egerie?.slug,
        },
        {
          title: 'Synchronisation Salesforce et HubSpot',
          text: 'Quand les deux outils restent en place, contacts et opportunités circulent dans les deux sens, sans ressaisie.',
          caseSlug: septeo?.slug,
        },
        { title: 'Facturation', text: 'Synchronisation des devis et des factures avec Pennylane, y compris les contrats pluriannuels.' },
        { title: 'ERP, e-commerce et téléphonie', text: 'Shopify, ERP, téléphonie et outils métier, reliés par API ou par n8n.' },
        {
          title: 'Organisation commerciale (RevOps)',
          text: 'Cycle de vie des contacts, tableaux de bord, remises partenaires automatiques, accès sécurisés (SSO).',
        },
      ]}
      photo={{ key: 'reunionEchange', chip: { label: 'CRM', text: 'Données propres et reliées', tone: 'ok' } }}
      hub={{
        nodes: [
          { label: 'Salesforce' },
          { label: 'Pennylane' },
          { label: 'ERP' },
          { label: 'Shopify' },
          { label: 'Téléphonie' },
          { label: 'n8n' },
        ],
        label: 'Le CRM au centre, relié à Salesforce, Pennylane, l’ERP, Shopify, la téléphonie et n8n',
      }}
      example={
        egerie && {
          case: egerie,
          text: 'Pour cet éditeur de cybersécurité, nous avons migré Salesforce vers HubSpot : plus de 1 300 entreprises nettoyées et ramenées à cinq étapes de cycle de vie, plus de 6 000 produits historiques reclassés, et des devis synchronisés avec Pennylane.',
        }
      }
      faq={[
        {
          q: 'Une migration de Salesforce vers HubSpot est-elle risquée ?',
          a: 'Elle l’est sans méthode. Nous faisons l’inventaire, nettoyons avant de migrer, répétons la migration, puis basculons quand tout est vérifié.',
        },
        {
          q: 'L’intégration native HubSpot-Pennylane suffit-elle ?',
          a: 'Souvent, oui, et nous la mettons en place quand elle suffit. Nous construisons une synchronisation sur mesure quand vos devis l’exigent, par exemple pour des contrats pluriannuels.',
        },
        {
          q: 'Travaillez-vous aussi sur Salesforce sans migrer ?',
          a: 'Oui : intégrations, nettoyage et connexion de Salesforce à vos autres outils.',
        },
      ]}
    />
  );
}
