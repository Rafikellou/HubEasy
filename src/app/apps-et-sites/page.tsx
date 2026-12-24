import type { Metadata } from 'next';
import { OfferPage } from '@/components/OfferPage';
import { visibleCases } from '@/content/cases';

export const metadata: Metadata = {
  title: 'Applications et sites alimentés par votre CRM',
  description:
    'Sites, catalogues, portails et formulaires alimentés par Salesforce ou HubSpot, sans ressaisie, avec une surveillance qui prévient avant qu’une erreur ne se voie.',
};

export default function AppsEtSitesPage() {
  // The Télécom Paris case is only named once it can be published.
  const telecom = visibleCases.find((c) => c.slug === 'telecom-paris');
  const amf = visibleCases.find((c) => c.slug === 'amf');

  return (
    <OfferPage
      path="/apps-et-sites"
      eyebrow="Apps et sites"
      title={<>Zéro <span className="hl">ressaisie</span>.</>}
      intro="Quand votre CRM fait référence, votre site et vos outils métier devraient s’en nourrir directement. Nous construisons les ponts qui suppriment la ressaisie, et la surveillance qui prévient avant qu’une erreur ne se voie."
      serviceName="Sites et applications sur mesure connectés au CRM"
      itemsTitle="Ce que nous livrons"
      items={[
        {
          title: 'Sites alimentés par le CRM',
          text: telecom
            ? 'Catalogues, offres ou événements publiés depuis Salesforce ou HubSpot. C’est le cas de Télécom Paris Executive Education.'
            : 'Catalogues, offres ou événements publiés depuis Salesforce ou HubSpot.',
          caseSlug: telecom?.slug,
        },
        {
          title: 'Formulaires et routage',
          text: amf
            ? 'Chaque demande arrive dans le CRM et chez la bonne personne, comme chez AMF.'
            : 'Chaque demande arrive dans le CRM et chez la bonne personne.',
          caseSlug: amf?.slug,
        },
        { title: 'Portails et applications métier', text: 'Des outils internes ou des espaces clients branchés sur vos données.' },
        { title: 'Pages d’inscription et d’événement', text: 'Reliées au CRM dès la première inscription.' },
      ]}
      photo={{ key: 'equipeReunie', chip: { label: 'Site et CRM', text: 'Catalogue à jour, sans ressaisie', tone: 'ok' } }}
      hub={{
        nodes: [
          { label: 'Site web' },
          { label: 'Catalogue' },
          { label: 'Formulaires' },
          { label: 'Rapport de contrôle', agent: true },
          { label: 'Portail client' },
          { label: 'n8n' },
        ],
        label: 'Le CRM au centre, qui alimente le site, le catalogue, les formulaires et un portail client',
      }}
      example={
        telecom && {
          case: telecom,
          text: 'Avec l’agence Indexel, nous avons relié Salesforce au site WordPress de Télécom Paris Executive Education : environ 150 formations, leurs sessions et leurs intervenants s’y publient sans ressaisie. Une nouvelle formation arrive en brouillon, une formation retirée est dépubliée automatiquement. Le catalogue est recalculé chaque nuit, et un rapport de contrôle arrive chaque matin.',
        }
      }
      faq={[
        {
          q: 'Mon site est sur WordPress : faut-il le refaire ?',
          a: telecom
            ? 'Non. Nous nous branchons sur votre site existant, comme chez Télécom Paris.'
            : 'Non. Nous nous branchons sur votre site existant.',
        },
        {
          q: 'Que se passe-t-il si la synchronisation échoue ?',
          a: 'Elle est surveillée : un rapport signale chaque anomalie, et une demande qui ne peut pas être transmise automatiquement déclenche un email pour qu’aucune ne se perde.',
        },
        {
          q: 'Avec quelles technologies travaillez-vous ?',
          a: 'Celles de votre équipe : WordPress, Next.js, n8n et les API des CRM.',
        },
      ]}
    />
  );
}
