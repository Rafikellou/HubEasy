import type { Metadata } from 'next';
import { Chip, Photo } from '@/components/Photo';
import { Reveal } from '@/components/Reveal';
import { CardGrid, CtaBand, Eyebrow, Faq, H2, JsonLd, Lede, PageHero, Section, Steps } from '@/components/ui';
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

/** Hero illustration: a roadmap split into phases, each with its deliverable and a fixed price. Fictional. */
function RoadmapCard() {
  const phases = [
    { name: 'Diagnostic', deliverable: 'État des lieux et feuille de route', state: 'Livré' },
    { name: 'Phase 1 · Données', deliverable: 'CRM dédoublonné et structuré', state: 'Livré' },
    { name: 'Phase 2 · Intégrations', deliverable: 'CRM relié à l’ERP et à la facturation', state: 'En cours' },
    { name: 'Phase 3 · Agent IA', deliverable: 'Agent commercial en production', state: 'À décider' },
  ];
  return (
    <div aria-hidden className="w-full max-w-[460px] rounded-[24px] border border-line bg-white p-5 shadow-[0_30px_80px_-30px_rgb(27_25_22/0.35)]">
      <div className="mb-4 flex items-center justify-between px-1">
        <p className="font-display text-[16px] font-semibold">Feuille de route</p>
        <span className="rounded-full bg-stone px-2.5 py-0.5 text-[11px] text-muted">un forfait par phase</span>
      </div>
      <ol className="space-y-2.5">
        {phases.map((p) => (
          <li key={p.name} className="flex items-center gap-3 rounded-xl border border-line px-4 py-3 text-[13px]">
            <span
              className={
                p.state === 'Livré'
                  ? 'h-2.5 w-2.5 flex-none rounded-full bg-[#22a06b]'
                  : p.state === 'En cours'
                    ? 'pulse h-2.5 w-2.5 flex-none rounded-full bg-agent'
                    : 'h-2.5 w-2.5 flex-none rounded-full border border-line-strong'
              }
            />
            <div className="min-w-0 flex-1">
              <p className="font-semibold">{p.name}</p>
              <p className="truncate text-muted">{p.deliverable}</p>
            </div>
            <span className="flex-none text-[11.5px] font-semibold text-muted">{p.state}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

export default function MethodePage() {
  return (
    <>
      <PageHero
        eyebrow="Méthode"
        title={<>Des livrables, <span className="hl">pas des heures</span>.</>}
        aside={<RoadmapCard />}
        intro="Vous savez à chaque étape ce que vous payez et ce que vous recevez. Pas de grille de prix, pas de décompte d’heures : un devis par phase, pour un livrable défini à l’avance."
      />

      <Section>
        <Reveal>
          <Eyebrow>Le déroulé</Eyebrow>
          <H2 className="mb-12">Quatre étapes</H2>
        </Reveal>
        <Reveal>
          <Steps items={STEPS} />
        </Reveal>
        <Reveal className="mt-14 flex flex-wrap items-center gap-3 rounded-[24px] border border-line bg-paper p-6 sm:p-7">
          <p className="mr-3 font-display text-lg font-bold">De votre côté :</p>
          {['un référent', 'des accès à vos outils', 'des retours réguliers pendant chaque phase'].map((t) => (
            <span key={t} className="rounded-full border border-line bg-white px-4 py-2 text-[15px]">
              {t}
            </span>
          ))}
        </Reveal>
      </Section>

      <Section id="accompagnement" tone="stone" className="scroll-mt-24">
        <Eyebrow>Accompagnement IA</Eyebrow>
        <H2>Dans la durée</H2>
        <Lede className="mb-12 text-[18px]">
          Un outil ne sert que s’il est utilisé. Après la livraison, nous pouvons former vos équipes et piloter vos outils
          chaque mois.
        </Lede>
        <Reveal className="mb-16">
          <Photo
            photo="presentationTablette"
            className="h-[clamp(240px,34vw,440px)]"
            chip={<Chip label="Pilotage mensuel" text="Rapport d’activité envoyé" tone="ok" />}
          />
        </Reveal>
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
        tone="white"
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
