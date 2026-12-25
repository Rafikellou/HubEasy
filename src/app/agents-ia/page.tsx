import type { Metadata } from 'next';
import { AskLuke } from '@/components/AskLuke';
import { OfferPage } from '@/components/OfferPage';
import { visibleCases } from '@/content/cases';

export const metadata: Metadata = {
  title: 'Agents IA sur mesure, branchés sur votre CRM',
  description:
    'Des agents IA marketing, commerciaux et back-office qui travaillent dans vos outils, branchés sur un CRM aux données vérifiées. Exemples réels chez Qlower, Egerie et AMF.',
};

const shown = (slug: string) => (visibleCases.some((c) => c.slug === slug) ? slug : undefined);

export default function AgentsIaPage() {
  return (
    <OfferPage
      path="/agents-ia"
      eyebrow="Agents IA"
      title={<>Des agents qui <span className="hl">agissent</span>.</>}
      intro="Un agent IA exécute une tâche de bout en bout : il lit vos données, prend une décision simple et agit dans vos outils. Nous les concevons sur mesure, et nous ne les branchons sur votre CRM qu’après avoir vérifié que vos données tiennent la route."
      serviceName="Conception d’agents IA sur mesure connectés au CRM"
      itemsTitle="Nos agents"
      items={[
        {
          title: 'Agent marketing',
          text: 'Il segmente les contacts, rédige et ajuste les parcours d’emails, et mesure leur effet face à un groupe témoin. C’est le système en cours chez Qlower.',
          caseSlug: shown('qlower'),
        },
        {
          title: 'Agent qualité des données',
          text: 'Un assistant qui aide les commerciaux à garder un CRM propre au quotidien, déployé chez Egerie.',
          caseSlug: shown('egerie'),
        },
        {
          title: 'Agent commercial',
          text: 'Il qualifie les demandes entrantes et prépare les rendez-vous, avec les informations du CRM.',
        },
        {
          title: 'Agent back-office',
          text: 'Transcription et résumé des appels directement dans HubSpot, comme chez AMF.',
          caseSlug: shown('amf'),
        },
        {
          title: 'Luke',
          text: (
            <>
              L’agent de ce site. Il répond aux visiteurs et enregistre chaque contact dans Byou, notre CRM.{' '}
              <AskLuke>Essayez-le</AskLuke>
            </>
          ),
        },
      ]}
      photo={{ key: 'duoOrdinateur', chip: { label: 'Agent commercial', text: 'Demande qualifiée · score A' } }}
      hub={{
        nodes: [
          { label: 'Agent marketing', agent: true },
          { label: 'Emails' },
          { label: 'Agent commercial', agent: true },
          { label: 'Agenda' },
          { label: 'Agent back-office', agent: true },
          { label: 'Téléphonie' },
        ],
        label: 'Trois agents IA reliés au CRM, chacun à côté de l’outil dans lequel il agit',
      }}
      stepsTitle="Cinq étapes"
      steps={[
        { title: 'Cadrage', text: 'Une tâche précise et un indicateur pour juger du résultat.' },
        { title: 'Données', text: 'Vérification et, si besoin, nettoyage avant tout branchement.' },
        { title: 'Prototype', text: 'L’agent est testé sur vos cas réels, pas sur une démonstration.' },
        {
          title: 'Mise en production',
          text: 'L’agent n’agit que dans le périmètre autorisé, et les actions sensibles passent par une validation humaine.',
        },
        { title: 'Mesure', text: 'Un groupe témoin ou un avant/après, puis des ajustements.' },
      ]}
      faq={[
        {
          q: 'Quel modèle d’IA utilisez-vous ?',
          a: 'Celui qui convient à la tâche, à son coût et à vos contraintes : Claude, les modèles d’OpenAI ou d’autres. Nous ne sommes liés à aucun fournisseur.',
        },
        {
          q: 'Mes données servent-elles à entraîner l’IA ?',
          a: 'Non. Nous passons par les offres professionnelles (API) des fournisseurs, qui n’utilisent pas vos données pour entraîner leurs modèles.',
        },
        {
          q: 'Faut-il un CRM parfait pour commencer ?',
          a: 'Non. Le diagnostic dit ce qui doit être corrigé avant de brancher un agent, et ce correctif fait partie du projet.',
        },
      ]}
    />
  );
}
