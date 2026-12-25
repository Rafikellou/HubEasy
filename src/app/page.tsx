import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowLink, ButtonLink, Container, CtaBand, Eyebrow, Faq, H2, Steps } from '@/components/ui';
import { visibleCases } from '@/content/cases';
import { ClientLogo } from '@/components/ClientLogo';
import { HeroScene } from '@/components/HeroScene';
import { LoopDiagram } from '@/components/LoopDiagram';
import { Chip, Photo } from '@/components/Photo';
import { Reveal } from '@/components/Reveal';
import { BYOU_URL, CLIENTS, FOUNDER, TAGLINE, getClient } from '@/content/site';
import { cn } from '@/lib/utils';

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

const TOOLS = ['HubSpot', 'Salesforce', 'Byou', 'Pennylane', 'Shopify', 'n8n', 'ERP', 'Téléphonie', 'WordPress', 'SharePoint'];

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

/* ---------- Mini interfaces used as illustrations (decorative, fictional data) ---------- */

function MiniDuplicates() {
  const rows = [
    { name: 'Claire Martin', mail: 'c.martin@lumen.fr', tag: 'Doublon' },
    { name: 'MARTIN Claire', mail: 'claire.martin@lumen.fr', tag: 'Doublon' },
    { name: 'Atelier Lumen', mail: '—', tag: 'Sans secteur' },
    { name: 'Hugo Bertin', mail: 'h.bertin@nova.fr', tag: null },
  ];
  return (
    <div aria-hidden className="rounded-2xl border border-line bg-white p-3 text-[12.5px] shadow-sm">
      <div className="mb-2 grid grid-cols-[1.1fr_1.3fr_auto] gap-3 px-2 text-[11px] text-muted">
        <span>Contact</span>
        <span>E-mail</span>
        <span>État</span>
      </div>
      {rows.map((r) => (
        <div key={r.name} className="grid grid-cols-[1.1fr_1.3fr_auto] items-center gap-3 border-t border-line px-2 py-2">
          <span className="truncate font-semibold">{r.name}</span>
          <span className="truncate text-muted">{r.mail}</span>
          {r.tag ? (
            <span className="rounded-full bg-[#fde8e4] px-2 py-0.5 text-[10.5px] font-semibold text-[#b42318]">{r.tag}</span>
          ) : (
            <span className="rounded-full bg-stone px-2 py-0.5 text-[10.5px] text-muted">OK</span>
          )}
        </div>
      ))}
    </div>
  );
}

function MiniSync() {
  const rows = [
    { from: 'CRM', to: 'ERP', state: 'Ressaisie à la main', bad: true },
    { from: 'CRM', to: 'Facturation', state: 'Export du vendredi', bad: true },
    { from: 'Site', to: 'CRM', state: 'Copié-collé', bad: true },
  ];
  return (
    <div aria-hidden className="space-y-2 text-[12.5px]">
      {rows.map((r) => (
        <div key={r.to + r.from} className="flex items-center gap-3 rounded-xl border border-line bg-white px-3 py-2.5 shadow-sm">
          <span className="rounded-md bg-stone px-2 py-0.5 font-semibold">{r.from}</span>
          <svg viewBox="0 0 40 8" className="h-2 w-10 flex-none text-line-strong" aria-hidden>
            <path d="M0 4h34" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 3" />
            <path d="M32 1l4 3-4 3" fill="none" stroke="currentColor" strokeWidth="1.5" />
          </svg>
          <span className="rounded-md bg-stone px-2 py-0.5 font-semibold">{r.to}</span>
          <span className="ml-auto flex items-center gap-1.5 text-[11.5px] text-[#b54708]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#f79009]" />
            {r.state}
          </span>
        </div>
      ))}
    </div>
  );
}

function MiniUsage() {
  const weeks = [92, 78, 55, 34, 18];
  return (
    <div aria-hidden className="rounded-2xl border border-white/10 bg-white/[0.04] p-4 text-[12px]">
      <div className="mb-3 flex justify-between text-line-strong">
        <span>Utilisation de l’agent par l’équipe</span>
        <span>5 semaines</span>
      </div>
      <div className="flex h-28 items-end gap-3">
        {weeks.map((w, i) => (
          <div key={i} className="flex h-full flex-1 flex-col items-center gap-1.5">
            <div className="flex w-full flex-1 items-end">
              <div className="w-full rounded-md bg-gradient-to-t from-agent/50 to-agent" style={{ height: `${w}%`, opacity: 1 - i * 0.15 }} />
            </div>
            <span className="text-[10.5px] text-line-strong">S{i + 1}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function ProblemCard({
  index,
  title,
  text,
  dark,
  children,
}: {
  index: string;
  title: string;
  text: string;
  dark?: boolean;
  children: React.ReactNode;
}) {
  return (
    <Reveal
      className={cn(
        'grid grid-cols-1 items-center gap-8 rounded-[28px] border p-7 sm:p-10 md:grid-cols-2',
        dark ? 'border-ink bg-ink text-white' : 'border-line bg-white',
      )}
    >
      <div>
        <span
          className={cn(
            'mb-5 inline-block rounded-full border px-3 py-1 text-[12px] font-semibold',
            dark ? 'border-white/20 text-line-strong' : 'border-line text-muted',
          )}
        >
          {index}
        </span>
        <h3 className="mb-3 text-[28px] leading-[1.05] font-bold sm:text-[34px]">{title}</h3>
        <p className={cn('max-w-[440px]', dark ? 'text-line-strong' : 'text-muted')}>{text}</p>
      </div>
      <div>{children}</div>
    </Reveal>
  );
}

export default function HomePage() {
  // Télécom Paris leads; Egerie takes its place if that case is ever unpublished.
  const featured = visibleCases.find((c) => c.slug === 'telecom-paris') ?? visibleCases.find((c) => c.slug === 'egerie')!;
  const others = visibleCases.filter((c) => c.slug !== featured.slug);

  return (
    <>
      {/* ---------- Hero ---------- */}
      <section className="relative -mt-[76px] overflow-hidden bg-paper pt-[124px] pb-20 sm:pt-[150px] sm:pb-28">
        <div aria-hidden className="dot-grid pointer-events-none absolute inset-x-0 top-0 h-[640px]" />
        <div aria-hidden className="pointer-events-none absolute top-[38%] left-1/2 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-orange/15 blur-[120px]" />

        <Container className="relative">
          <a
            href="#byou"
            className="mb-8 inline-flex items-center gap-2.5 rounded-full border border-line bg-white py-1.5 pr-4 pl-1.5 text-[13.5px] text-ink no-underline shadow-sm transition-colors hover:border-line-strong hover:text-ink"
          >
            <span className="rounded-full bg-ink px-2.5 py-0.5 text-[12px] font-semibold text-white">Nouveau</span>
            Nous lançons Byou, notre propre CRM
            <span aria-hidden className="text-muted">→</span>
          </a>

          <Eyebrow>Agence IA connectée au CRM · Partenaire HubSpot</Eyebrow>
          {/* Hero title: the method in its order. The full tagline stays just below and in the page metadata. */}
          <h1 className="mb-10 text-[64px] leading-[0.92] font-bold tracking-[-0.05em] sm:text-[120px] lg:text-[156px]">
            <span className="word-in inline-block" style={{ animationDelay: '0ms' }}>CRM.</span>{' '}
            <span className="word-in inline-block" style={{ animationDelay: '180ms' }}>Data.</span>{' '}
            <span className="word-in inline-block" style={{ animationDelay: '360ms' }}>
              <span className="hl">IA</span>.
            </span>
          </h1>

          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[1fr_1fr] lg:gap-16">
            <p className="font-display text-[26px] leading-[1.15] font-semibold tracking-[-0.025em] sm:text-[34px]">{TAGLINE}</p>
            <div>
              <p className="mb-7 text-[18px] text-muted">
                Agents IA, applications et sites sur mesure, branchés sur votre CRM, votre ERP, votre facturation et votre
                e-commerce. Nous prenons en charge toute la boucle, des processus jusqu’à la mesure des résultats.
              </p>
              <div className="flex flex-wrap gap-3">
                <ButtonLink href="/diagnostic" variant="dark">
                  Réserver un diagnostic
                </ButtonLink>
                <ButtonLink href="/cas-clients" variant="outline">
                  Voir les cas clients
                </ButtonLink>
              </div>
              <p className="mt-5 text-[13.5px] text-muted">30 minutes, gratuit · Certifié {FOUNDER.certification}</p>
            </div>
          </div>

          <div className="mx-auto mt-16 max-w-[1040px] sm:mt-20">
            <HeroScene />
          </div>
        </Container>
      </section>

      {/* ---------- Logos ---------- */}
      <section className="border-y border-line bg-white">
        <Container className="flex flex-col items-center gap-8 py-10">
          <p className="flex-none text-[12.5px] font-semibold tracking-[0.12em] text-muted uppercase">Ils nous font confiance</p>
          {/* Two identical lists: the track moves by half its width, so the loop has no visible jump. */}
          <div className="logo-marquee w-full overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
            <div className="marquee flex w-max">
              {[false, true].map((copy) => (
                <ul key={String(copy)} aria-hidden={copy || undefined} className="flex flex-none items-center">
                  {CLIENTS.map((c) => (
                    <li key={c.slug} className="flex-none pr-14 sm:pr-20">
                      <ClientLogo client={c} />
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* ---------- Problem ---------- */}
      <section className="bg-paper py-20 sm:py-28">
        <Container>
          <Reveal>
            <Eyebrow>Le problème</Eyebrow>
            <H2 className="max-w-[860px]">
              Mauvaises données, <span className="text-muted">mauvais agent.</span>
            </H2>
            <p className="mb-12 max-w-[640px] text-[18px] text-muted">
              Un agent IA ne vaut que ce que valent vos données. La plupart des projets IA s’arrêtent au même endroit, et le
              scénario est presque toujours le même.
            </p>
          </Reveal>

          <div className="space-y-4">
            <ProblemCard
              index="01 · Données"
              title="CRM en désordre"
              text="Doublons, fiches incomplètes, champs remplis au hasard. L’agent apprend de ce qu’il trouve, et il trouve du bruit."
            >
              <MiniDuplicates />
            </ProblemCard>
            <ProblemCard
              index="02 · Intégrations"
              title="Outils isolés"
              text="Le CRM ignore ce que sait l’ERP, la facturation vit dans son coin. L’agent répond avec une partie de l’information."
            >
              <MiniSync />
            </ProblemCard>
            <ProblemCard
              index="03 · Adoption"
              title="L’équipe décroche"
              text="Quelques réponses fausses suffisent : l’équipe cesse de s’en servir, et le projet IA s’arrête là."
              dark
            >
              <MiniUsage />
            </ProblemCard>
          </div>

          <Reveal className="mt-20 sm:mt-24">
            <p className="max-w-[900px] font-display text-[34px] leading-[1.05] font-bold tracking-[-0.035em] sm:text-[52px]">
              Nous commençons par <span className="hl hl-anim">la base.</span>
            </p>
          </Reveal>
        </Container>
      </section>

      {/* ---------- Loop ---------- */}
      <section className="py-20 sm:py-28">
        <Container className="grid grid-cols-1 items-center gap-14 lg:grid-cols-[1fr_1.1fr]">
          <Reveal className="flex justify-center">
            <LoopDiagram stages={LOOP} />
          </Reveal>
          <div>
            <Reveal>
              <Eyebrow>Notre approche</Eyebrow>
              <H2 className="mb-10">Toute la <span className="hl">boucle</span>.</H2>
            </Reveal>
            <ol className="space-y-1">
              {LOOP.map((item, i) => (
                <Reveal as="li" key={item.title} delay={i * 80}>
                  <div
                    className={cn(
                      'flex gap-5 rounded-2xl px-5 py-4 transition-colors',
                      item.highlight ? 'bg-agent text-white' : 'hover:bg-stone',
                    )}
                  >
                    <span className={cn('font-display text-lg font-bold tabular-nums', item.highlight ? 'text-white/70' : 'text-orange-text')}>
                      0{item.index}
                    </span>
                    <div>
                      <p className="font-display text-lg font-bold">{item.title}</p>
                      <p className={cn('text-[15px]', item.highlight ? 'text-white/85' : 'text-muted')}>{item.text}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </ol>
          </div>
        </Container>
      </section>

      {/* ---------- People ---------- */}
      <section className="overflow-hidden bg-paper py-20 sm:py-28">
        <Container className="grid grid-cols-1 items-center gap-14 lg:grid-cols-[1fr_1.3fr]">
          <Reveal>
            <Eyebrow>Pour vos équipes</Eyebrow>
            <H2>
              Des outils <span className="hl hl-anim">adoptés</span>.
            </H2>
            <p className="mb-8 max-w-[520px] text-[18px] text-muted">
              Un outil ne sert que s’il est utilisé. Nous concevons avec les personnes qui s’en serviront, nous les formons, puis
              nous ajustons avec elles jusqu’à ce que l’outil fasse partie de leur journée.
            </p>
            <ArrowLink href="/methode#accompagnement">Voir l’accompagnement</ArrowLink>
          </Reveal>
          <Reveal delay={100} className="grid grid-cols-5 grid-rows-2 gap-4 [height:clamp(360px,48vw,560px)]">
            <Photo
              photo="equipeAutourOrdinateur"
              className="col-span-3 row-span-2"
              sizes="(min-width: 1024px) 420px, 60vw"
              chip={<Chip label="Agent commercial" text="Rendez-vous préparé" />}
            />
            <Photo photo="explicationEcran" className="col-span-2" sizes="(min-width: 1024px) 280px, 40vw" />
            <Photo
              photo="atelierTableau"
              className="col-span-2"
              sizes="(min-width: 1024px) 280px, 40vw"
              chip={<Chip label="Formation" text="Équipe autonome" tone="ok" />}
              chipPosition="bottom-right"
            />
          </Reveal>
        </Container>
      </section>

      {/* ---------- Offers (bento) ---------- */}
      <section className="py-20 sm:py-28">
        <Container>
          <Reveal>
            <Eyebrow>Ce que nous faisons</Eyebrow>
            <H2 className="mb-12 max-w-[760px]">Trois offres, un socle.</H2>
          </Reveal>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            <Reveal className="md:row-span-2">
              <Link
                href="/agents-ia"
                className="group grain flex h-full flex-col overflow-hidden rounded-[28px] bg-ink p-8 text-white no-underline hover:text-white"
              >
                <div aria-hidden className="pointer-events-none absolute -right-24 -bottom-24 h-72 w-72 rounded-full bg-agent/40 blur-3xl" />
                <span className="mb-6 inline-flex w-fit rounded-full bg-agent px-3 py-1 text-[12px] font-semibold">Le cœur</span>
                <h3 className="mb-3 text-[30px] leading-[1.05] font-bold">Agents IA</h3>
                <p className="mb-8 text-line-strong">
                  Des agents marketing, commerciaux et back-office qui travaillent dans vos outils : qualification, préparation
                  de rendez-vous, relances, qualité des données.
                </p>
                <div aria-hidden className="relative mt-auto space-y-2 text-[13px]">
                  {['Lead qualifié · score A', 'Rendez-vous préparé pour demain', 'Relance envoyée après validation', 'Doublons fusionnés cette nuit'].map(
                    (t, i) => (
                      <div
                        key={t}
                        className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.06] px-3.5 py-2.5 transition-transform duration-300 group-hover:translate-x-1"
                        style={{ transitionDelay: `${i * 40}ms` }}
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-orange" />
                        {t}
                      </div>
                    ),
                  )}
                </div>
                <span className="mt-8 inline-flex items-center gap-1.5 font-semibold text-orange-soft">
                  Découvrir les agents <span className="transition-transform group-hover:translate-x-1">→</span>
                </span>
              </Link>
            </Reveal>

            <Reveal delay={80}>
              <OfferCard href="/apps-et-sites" title="Apps et sites" cta="Voir les apps et sites">
                Des sites et des portails alimentés par votre CRM, sans ressaisie.
              </OfferCard>
            </Reveal>
            <Reveal delay={160}>
              <OfferCard href="/methode#accompagnement" title="Accompagnement" cta="Voir l’accompagnement">
                Un diagnostic, la formation de vos équipes, puis un pilotage mensuel.
              </OfferCard>
            </Reveal>

            <Reveal delay={120} className="md:col-span-1 lg:col-span-2">
              <Link
                href="/crm-et-integrations"
                className="group flex h-full flex-col justify-between gap-6 overflow-hidden rounded-[28px] border border-line bg-white p-8 text-ink no-underline transition-shadow hover:text-ink hover:shadow-[0_20px_50px_-25px_rgb(27_25_22/0.3)]"
              >
                <div>
                  <span className="mb-4 inline-flex rounded-full border border-line px-3 py-1 text-[12px] font-semibold text-muted">Le socle</span>
                  <h3 className="mb-2 text-[26px] leading-[1.1] font-bold">CRM et intégrations</h3>
                  <p className="max-w-[560px] text-muted">
                    Partenaire HubSpot, expert Salesforce, migrations Salesforce → HubSpot, et vos outils reliés entre eux.
                  </p>
                </div>
                <div aria-hidden className="relative -mx-8 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]">
                  <div className="marquee flex w-max gap-2.5">
                    {[...TOOLS, ...TOOLS].map((t, i) => (
                      <span key={i} className="rounded-full border border-line bg-paper px-4 py-2 text-[14px] font-semibold whitespace-nowrap">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </Link>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* ---------- Featured case ---------- */}
      <section className="bg-paper py-20 sm:py-28">
        <Container>
          <Reveal className="mb-12 flex flex-wrap items-end justify-between gap-6">
            <div>
              <Eyebrow>Cas client{featured.partner ? ` · avec l’agence ${featured.partner.name}` : ''}</Eyebrow>
              <H2 className="mb-3 max-w-[820px]">{featured.client}</H2>
              <p className="max-w-[640px] font-display text-[22px] leading-[1.2] font-semibold tracking-[-0.02em] text-muted sm:text-[26px]">
                {featured.title}
              </p>
            </div>
            <ArrowLink href={`/cas-clients/${featured.slug}`}>Lire le cas</ArrowLink>
          </Reveal>

          <Reveal className="grid grid-cols-1 overflow-hidden rounded-[28px] border border-line sm:grid-cols-3">
            {featured.facts.map((f) => (
              <div key={f.label} className="border-b border-line p-8 last:border-b-0 sm:border-r sm:border-b-0 sm:last:border-r-0">
                <p
                  className={cn(
                    'mb-2 font-display leading-none font-bold tracking-[-0.04em]',
                    f.value.length > 7 ? 'text-[34px] sm:text-[40px]' : 'text-[44px] sm:text-[56px]',
                  )}
                >
                  {f.value}
                </p>
                <p className="text-muted">{f.label}</p>
              </div>
            ))}
          </Reveal>

          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {others.map((c, i) => {
              const client = getClient(c.slug);
              return (
                <Reveal key={c.slug} delay={i * 70}>
                  <Link
                    href={`/cas-clients/${c.slug}`}
                    className="group flex h-full flex-col rounded-[22px] border border-line bg-white p-6 text-ink no-underline transition-all duration-300 hover:-translate-y-1 hover:text-ink hover:shadow-[0_20px_40px_-24px_rgb(27_25_22/0.35)]"
                  >
                    <div className="mb-6 flex h-10 items-center">{client ? <ClientLogo client={client} scale={0.9} /> : <p className="font-display text-lg font-bold">{c.client}</p>}</div>
                    <p className="mb-4 text-[15px] text-muted">{c.title}</p>
                    <span className="mt-auto text-[14px] font-semibold text-orange-text">
                      Lire le cas <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
                    </span>
                  </Link>
                </Reveal>
              );
            })}
            {/* Fills the last cell of the grid when the number of cases is odd. */}
            {others.length % 2 === 1 && (
              <Reveal delay={others.length * 70}>
                <Link
                  href="/cas-clients"
                  className="group flex h-full flex-col justify-between gap-6 rounded-[22px] bg-ink p-6 text-white no-underline transition-transform duration-300 hover:-translate-y-1 hover:text-white"
                >
                  <span className="font-display text-[22px] leading-[1.1] font-bold">Tous les cas</span>
                  <span className="text-[14px] font-semibold text-orange-soft">
                    Voir la liste <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
                  </span>
                </Link>
              </Reveal>
            )}
          </div>
        </Container>
      </section>

      {/* ---------- Method ---------- */}
      <section className="py-20 sm:py-28">
        <Container>
          <Reveal className="mb-12 flex flex-wrap items-end justify-between gap-6">
            <div>
              <Eyebrow>Méthode</Eyebrow>
              <H2 className="mb-0">Quatre étapes</H2>
            </div>
            <ArrowLink href="/methode">Voir la méthode en détail</ArrowLink>
          </Reveal>
          <Reveal>
            <Steps items={METHOD} />
          </Reveal>
        </Container>
      </section>

      {/* ---------- Founder ---------- */}
      <section className="bg-paper py-20 sm:py-28">
        <Container className="grid grid-cols-1 items-center gap-12 md:grid-cols-[auto_1fr]">
          <Reveal className="relative mx-auto w-fit">
            <div aria-hidden className="absolute inset-0 translate-x-3 translate-y-3 rounded-[32px] bg-orange" />
            <Image
              src={FOUNDER.photo}
              alt="Rafik Kellou, fondateur de HubEasy"
              width={300}
              height={300}
              className="relative h-[240px] w-[240px] rounded-[32px] object-cover sm:h-[300px] sm:w-[300px]"
            />
            <div className="absolute -bottom-5 left-5 rounded-2xl border border-line bg-white px-4 py-2.5 shadow-lg">
              <p className="font-display text-[15px] font-bold">Rafik Kellou</p>
              <p className="text-[12.5px] text-muted">Fondateur</p>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <Eyebrow>Votre interlocuteur</Eyebrow>
            <H2 className="max-w-[680px]">Un seul <span className="hl">interlocuteur</span>.</H2>
            <p className="mb-6 max-w-[640px] text-[18px] text-muted">
              HubEasy a été fondée par Rafik Kellou. {FOUNDER.bio} Il est certifié {FOUNDER.certification}. Vous parlez
              directement à celui qui conçoit et qui livre : pas de chef de projet relais, pas de junior.
            </p>
            <ArrowLink href="/a-propos">En savoir plus sur HubEasy</ArrowLink>
          </Reveal>
        </Container>
      </section>

      {/* ---------- Byou ---------- */}
      <section id="byou" className="grain scroll-mt-24 overflow-hidden bg-ink py-20 text-white sm:py-28">
        <div aria-hidden className="pointer-events-none absolute top-0 right-0 h-[500px] w-[700px] translate-x-1/4 -translate-y-1/3 rounded-full bg-agent/30 blur-[120px]" />
        <Container className="relative grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.2fr_1fr]">
          <Reveal>
            <p className="mb-5 flex items-center gap-3 text-[12.5px] font-semibold tracking-[0.12em] text-line-strong uppercase">
              <span aria-hidden className="h-px w-6 bg-orange" />
              Byou · sur invitation
            </p>
            <h2 className="mb-5 text-[36px] leading-[1.02] font-bold sm:text-[54px]">Byou, notre CRM.</h2>
            <p className="mb-8 max-w-[600px] text-line-strong">
              Un CRM qui vous appartient, avec six assistants IA intégrés. Pour ce projet, Rafik s’est associé à Ahmed.
              Concevoir et faire tourner notre propre logiciel nous impose la même exigence sur vos projets. Nous restons
              partenaire HubSpot et expert Salesforce : Byou répond à un autre besoin.
            </p>
            <ButtonLink href={BYOU_URL} variant="outline" className="border-white/25 bg-white/5 text-white hover:border-white hover:bg-white hover:text-ink">
              Découvrir Byou
            </ButtonLink>
          </Reveal>
          <Reveal delay={120} className="grid grid-cols-2 gap-3" as="ul">
            {[
              ['Propriété', 'Un CRM qui vous appartient'],
              ['IA intégrée', 'Six assistants dans le logiciel'],
              ['Sur mesure', 'Adapté à votre métier'],
              ['Migration', 'Vos données reprises'],
            ].map(([k, v]) => (
              <li key={k} className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur-sm">
                <p className="mb-1 font-display text-lg font-bold">{k}</p>
                <p className="text-[14px] text-line-strong">{v}</p>
              </li>
            ))}
          </Reveal>
        </Container>
      </section>

      <Faq items={FAQ} />
      <CtaBand />
    </>
  );
}

function OfferCard({ href, title, cta, children }: { href: string; title: string; cta: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="group flex h-full flex-col rounded-[28px] border border-line bg-white p-8 text-ink no-underline transition-all duration-300 hover:-translate-y-1 hover:text-ink hover:shadow-[0_20px_50px_-25px_rgb(27_25_22/0.3)]"
    >
      <h3 className="mb-3 text-[26px] leading-[1.1] font-bold">{title}</h3>
      <p className="mb-8 text-muted">{children}</p>
      <span className="mt-auto font-semibold text-orange-text">
        {cta} <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
      </span>
    </Link>
  );
}
