import type { Metadata } from 'next';
import { CardGrid, CtaBand, Faq, H2, JsonLd, Lede, PageHero, Section, Steps } from '@/components/ui';
import { SITE_URL } from '@/content/site';

export const metadata: Metadata = {
  title: 'Notre méthode : diagnostic, feuille de route, devis par phase',
  description:
    'Pas de grille de prix ni de décompte d’heures : un diagnostic, une feuille de route découpée en phases, et un devis forfaitaire par phase pour un livrable défini à l’avance.',
};

const STEPS = [
  {
    title: 'Diagnostic',
    text: 'Nous examinons vos outils, vos données et vos processus. Vous recevez un état des lieux, des priorités et une feuille de route découpée en phases.',
  },
  { title: 'Devis par phase', text: 'Chaque phase a son livrable et son prix forfaitaire. Vous décidez phase par phase.' },
  { title: 'Livraison', text: 'Chaque phase est livrée, testée avec vos équipes, puis mise en production.' },
  {
    title: 'Mesure',
    text: 'Nous vérifions l’effet sur l’indicateur choisi au départ, puis nous décidons ensemble de la suite.',
  },
];

export default function MethodePage() {
  return (
    <>
      <PageHero
        eyebrow="Méthode"
        title="Un diagnostic, une feuille de route, des phases livrées."
        intro="Vous savez à chaque étape ce que vous payez et ce que vous recevez. Pas de grille de prix, pas de décompte d’heures : un devis par phase, pour un livrable défini à l’avance."
      />

      <Section tone="stone">
        <H2 className="mb-9">Quatre étapes, toujours les mêmes</H2>
        <div className="rounded-[18px] bg-white">
          <Steps items={STEPS} />
        </div>
        <p className="mt-8 max-w-[720px]">
          <strong>Ce que nous vous demandons :</strong> un référent de votre côté, des accès à vos outils et des retours
          réguliers pendant chaque phase.
        </p>
      </Section>

      <Section id="accompagnement" className="scroll-mt-20">
        <H2>Accompagnement IA, dans la durée</H2>
        <Lede className="mb-10">
          Un outil ne sert que s’il est utilisé. Après la livraison, nous pouvons former vos équipes et piloter vos outils
          chaque mois.
        </Lede>
        <CardGrid
          min={260}
          items={[
            {
              title: 'Formation des équipes',
              text: 'Vos équipes apprennent à se servir des agents et du CRM dans leur travail de tous les jours.',
            },
            {
              title: 'Pilotage mensuel',
              text: 'Un point régulier, un rapport d’activité et les évolutions de la période, comme chez AMF.',
            },
            {
              title: 'Mesure continue',
              text: 'Les indicateurs choisis au départ sont suivis, et les agents ajustés quand ils dérivent.',
            },
          ]}
        />
      </Section>

      <Faq
        items={[
          {
            q: 'Pourquoi ne pas afficher de prix ?',
            a: 'Parce qu’un même besoin coûte très différemment selon l’état de vos données et de vos outils. Le diagnostic donne un prix juste, phase par phase.',
          },
          { q: 'Peut-on s’arrêter après le diagnostic ?', a: 'Oui. La feuille de route vous appartient.' },
          {
            q: 'Proposez-vous un accompagnement dans la durée ?',
            a: 'Oui : un pilotage mensuel, avec un point régulier et un rapport d’activité, comme chez AMF.',
          },
        ]}
      />
      <CtaBand />

      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'HowTo',
          name: 'Mener un projet IA et CRM avec HubEasy',
          url: `${SITE_URL}/methode`,
          step: STEPS.map((s, i) => ({ '@type': 'HowToStep', position: i + 1, name: s.title, text: s.text })),
        }}
      />
    </>
  );
}
