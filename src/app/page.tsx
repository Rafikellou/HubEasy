import Image from 'next/image';
import type { Metadata } from 'next';
import { HubDiagram } from '@/components/HubDiagram';
import { ArrowLink, ButtonLink, CardGrid, Container, CtaBand, Eyebrow, Faq, H2, Lede, Section, Steps } from '@/components/ui';
import { visibleCases } from '@/content/cases';
import { ClientLogo } from '@/components/ClientLogo';
import { BYOU_URL, CLIENTS, FOUNDER, TAGLINE } from '@/content/site';

export const metadata: Metadata = {
  title: { absolute: `HubEasy · ${TAGLINE}` },
  alternates: { canonical: '/' },
};

const LOOP = [
  { index: '1', title: 'Processus', text: 'Qui fait quoi, et ce qui mérite vraiment d’être automatisé.' },
  { index: '2', title: 'Données', text: 'Un CRM propre, dédoublonné, structuré.' },
  { index: '3', title: 'Intégrations', text: 'CRM, ERP, facturation, e-commerce et site, synchronisés.' },
  { index: '4', title: 'Agent IA', text: 'Conçu sur mesure, branché sur des données justes.', highlight: true },
  { index: '5', title: 'Mesure', text: 'Un groupe témoin et des tableaux de bord, pour prouver le résultat.' },
];

const METHOD = [
  { title: 'Diagnostic', text: 'Nous regardons vos outils, vos données et vos processus.' },
  { title: 'Feuille de route', text: 'Le projet est découpé en phases, avec un livrable clair pour chacune.' },
  { title: 'Devis par phase', text: 'Un forfait par phase, jamais un décompte d’heures. Vous savez ce que vous payez et ce que vous recevez.' },
  { title: 'Livraison et mesure', text: 'Chaque phase est livrée et mesurée, puis nous décidons ensemble de la suite.' },
];

const FAQ = [
  {
    q: 'Qu’est-ce qu’une agence IA connectée au CRM ?',
    a: 'Une agence qui conçoit des agents IA et les branche sur vos outils existants (CRM, ERP, facturation), après avoir remis vos processus et vos données en ordre. C’est ce qui permet à l’agent de donner des réponses justes.',
  },
  {
    q: 'Combien coûte un projet ?',
    a: 'Il n’y a pas de grille : chaque projet commence par un diagnostic, puis chaque phase fait l’objet d’un devis forfaitaire. Vous payez des livrables, pas des heures.',
  },
  {
    q: 'Travaillez-vous seulement avec HubSpot ?',
    a: 'Non. Nous sommes partenaire HubSpot et experts Salesforce. Nous connectons aussi des ERP, des outils de facturation comme Pennylane, l’e-commerce comme Shopify et des outils métier via n8n.',
  },
  {
    q: 'Faut-il changer de CRM pour utiliser vos agents IA ?',
    a: 'Non. Nos agents se branchent sur le CRM que vous utilisez déjà. Byou est une option, pas une condition.',
  },
];

export default function HomePage() {
  // Télécom Paris leads once it can be published; until then the Egerie case takes its place.
  const featured = visibleCases.find((c) => c.slug === 'telecom-paris') ?? visibleCases.find((c) => c.slug === 'egerie')!;
  const others = visibleCases.filter((c) => c.slug !== featured.slug);

  return (
    <>
      <section className="pt-14 pb-14 sm:pt-[72px]">
        <Container className="flex flex-wrap items-center gap-12">
          <div className="min-w-0 flex-[1_1_460px]">
            <Eyebrow>Agence IA connectée au CRM · Partenaire HubSpot</Eyebrow>
            <h1 className="mb-5 text-[38px] font-bold leading-[1.05] sm:text-[56px]">{TAGLINE}</h1>
            <p className="mb-7 max-w-[560px] text-[19px] text-muted">
              Agents IA, applications et sites sur mesure, branchés sur votre CRM, votre ERP, votre facturation et votre
              e-commerce. Nous prenons en charge toute la boucle, des processus jusqu’à la mesure des résultats.
            </p>
            <div className="flex flex-wrap gap-3">
              <ButtonLink href="/diagnostic">Réserver un diagnostic</ButtonLink>
              <ButtonLink href="/cas-clients" variant="outline">Voir les cas clients</ButtonLink>
            </div>
          </div>
          <div className="flex min-w-0 flex-[1_1_440px] justify-center">
            <HubDiagram
              centerSub="HubSpot, Byou…"
              label="Le CRM au centre, relié à l’ERP, la facturation, l’e-commerce, le site et deux agents IA"
              nodes={[
                { label: 'ERP' },
                { label: 'Agent marketing', agent: true },
                { label: 'Site web' },
                { label: 'Agent commercial', agent: true },
                { label: 'E-commerce' },
                { label: 'Facturation' },
              ]}
            />
          </div>
        </Container>
        <Container className="mt-12">
          <div className="flex flex-wrap items-center gap-x-10 gap-y-6 text-[15px] text-muted">
            <span>Ils nous font confiance</span>
            <ul className="flex flex-wrap items-center gap-x-10 gap-y-6">
              {CLIENTS.map((c) => (
                <li key={c.slug}>
                  <ClientLogo client={c} />
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <div className="bg-ink text-white">
        <Container className="flex flex-wrap items-center justify-between gap-3 py-3.5 text-[15px]">
          <span>Nous lançons Byou, notre propre CRM.</span>
          <a href="#byou" className="font-semibold text-orange-soft hover:text-white">Découvrir Byou →</a>
        </Container>
      </div>

      <Section tone="stone">
        <H2 className="max-w-[760px]">Un agent IA ne vaut que ce que valent vos données.</H2>
        <Lede className="mb-10">
          La plupart des projets IA s’arrêtent au même endroit : l’agent est branché sur un CRM mal tenu, il se trompe, et
          l’équipe cesse de s’en servir. Nous commençons par ce qui le fait marcher.
        </Lede>
        <CardGrid items={LOOP} min={200} />
      </Section>

      <Section>
        <H2 className="mb-9">Ce que nous faisons</H2>
        <div className="grid gap-4" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(min(280px, 100%), 1fr))' }}>
          <div className="rounded-[18px] border-2 border-orange p-7">
            <h3 className="mb-2.5 text-2xl font-bold">Agents IA sur mesure</h3>
            <p className="mb-4 text-muted">
              Des agents marketing, commerciaux et back-office qui travaillent dans vos outils : qualification, préparation
              de rendez-vous, relances, qualité des données.
            </p>
            <ArrowLink href="/agents-ia">Découvrir les agents</ArrowLink>
          </div>
          <div className="rounded-[18px] border border-line p-7">
            <h3 className="mb-2.5 text-2xl font-bold">Applications et sites connectés</h3>
            <p className="mb-4 text-muted">Des sites et des portails alimentés par votre CRM, sans ressaisie.</p>
            <ArrowLink href="/apps-et-sites">Voir les apps et sites</ArrowLink>
          </div>
          <div className="rounded-[18px] border border-line p-7">
            <h3 className="mb-2.5 text-2xl font-bold">Accompagnement IA</h3>
            <p className="mb-4 text-muted">Un diagnostic, la formation de vos équipes, puis un pilotage mensuel.</p>
            <ArrowLink href="/methode#accompagnement">Voir l’accompagnement</ArrowLink>
          </div>
        </div>
        <a
          href="/crm-et-integrations"
          className="mt-4 flex flex-wrap items-baseline gap-x-6 gap-y-2 rounded-[18px] bg-ink px-7 py-[22px] text-white no-underline hover:text-white"
        >
          <span className="font-display text-xl font-bold">Le socle : CRM et intégrations →</span>
          <span className="text-[15px] text-line-strong">
            Partenaire HubSpot · expert Salesforce · migrations Salesforce → HubSpot · ERP, Pennylane, Shopify, téléphonie, n8n
          </span>
        </a>
      </Section>

      <Section tone="stone">
        <div className="flex flex-wrap items-center gap-10">
          <div className="min-w-0 flex-[3_1_480px]">
            <Eyebrow>
              Cas client{featured.partner ? ` · avec l’agence ${featured.partner.name}` : ''}
            </Eyebrow>
            <h2 className="mb-4 text-3xl font-bold leading-[1.12] sm:text-4xl">
              {featured.client}{"\u00a0"}: {featured.title.charAt(0).toLowerCase() + featured.title.slice(1)}
            </h2>
            <p className="mb-6 text-muted">{featured.context}</p>
            <ArrowLink href={`/cas-clients/${featured.slug}`}>Lire le cas</ArrowLink>
          </div>
          <div className="grid min-w-0 flex-[2_1_300px] gap-3.5">
            {featured.facts.map((f) => (
              <div key={f.label} className="rounded-2xl bg-white p-5">
                <p className="font-display text-[28px] font-bold leading-[1.1] text-orange-text sm:text-[34px]">{f.value}</p>
                <p className="mt-1.5 text-[15px]">{f.label}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-10 grid gap-3" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(min(220px, 100%), 1fr))' }}>
          {others.map((c) => (
            <a
              key={c.slug}
              href={`/cas-clients/${c.slug}`}
              className="rounded-2xl bg-white p-5 text-ink no-underline hover:text-ink hover:shadow-md"
            >
              <p className="font-display text-lg font-bold">{c.client}</p>
              <p className="mt-1 text-[15px] text-muted">{c.title}</p>
            </a>
          ))}
        </div>
      </Section>

      <Section>
        <H2 className="mb-9">Comment nous travaillons</H2>
        <Steps items={METHOD} />
        <p className="mt-6"><ArrowLink href="/methode">Voir la méthode en détail</ArrowLink></p>
      </Section>

      <section className="pb-16 sm:pb-[88px]">
        <Container className="flex flex-wrap items-center gap-10">
          <Image
            src={FOUNDER.photo}
            alt="Rafik Kellou, fondateur de HubEasy"
            width={260}
            height={260}
            className="h-[200px] w-[200px] flex-none rounded-3xl object-cover sm:h-[260px] sm:w-[260px]"
          />
          <div className="min-w-0 flex-[1_1_420px]">
            <h2 className="mb-3.5 text-3xl font-bold leading-[1.12] sm:text-4xl">Votre interlocuteur, du premier appel à la livraison.</h2>
            <p className="mb-4 max-w-[640px] text-muted">
              HubEasy a été fondée par Rafik Kellou. {FOUNDER.bio} Il est certifié {FOUNDER.certification}. Vous parlez
              directement à celui qui conçoit et qui livre : pas de chef de projet relais, pas de junior.
            </p>
            <ArrowLink href="/a-propos">En savoir plus sur HubEasy</ArrowLink>
          </div>
        </Container>
      </section>

      <section id="byou" className="scroll-mt-20 bg-ink py-16 text-white sm:py-[88px]">
        <Container className="flex flex-wrap items-center gap-10">
          <div className="min-w-0 flex-[3_1_480px]">
            <p className="mb-4 text-sm font-semibold text-orange-soft">Byou · sur invitation</p>
            <h2 className="mb-4 text-3xl font-bold leading-[1.1] sm:text-[42px]">Nous lançons Byou, notre propre CRM.</h2>
            <p className="max-w-[680px] text-line-strong">
              Un CRM qui vous appartient, avec six assistants IA intégrés. Pour ce projet, Rafik s’est associé à Ahmed.
              Concevoir et faire tourner notre propre logiciel nous impose la même exigence sur vos projets. Nous restons
              partenaire HubSpot et expert Salesforce : Byou répond à un autre besoin.
            </p>
          </div>
          <ButtonLink href={BYOU_URL} variant="outline" className="border-white text-white hover:bg-white hover:text-ink">
            Découvrir Byou
          </ButtonLink>
        </Container>
      </section>

      <Faq items={FAQ} />
      <CtaBand />
    </>
  );
}
