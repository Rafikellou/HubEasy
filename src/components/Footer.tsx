import Link from 'next/link';
import { BYOU_URL, CONTACT_EMAIL, LINKEDIN_URL, NAV } from '@/content/site';
import { Logo } from './Header';
import { Container } from './ui';

const linkClass = 'text-line-strong no-underline hover:text-white';

export function Footer() {
  return (
    <footer className="bg-ink text-sm text-line-strong">
      <Container className="grid gap-10 py-12 sm:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo className="text-xl text-white" />
          <p className="mt-3 max-w-[340px]">
            Agence IA connectée au CRM · Partenaire HubSpot · Paris
          </p>
          <p className="mt-3">
            <a href={`mailto:${CONTACT_EMAIL}`} className={linkClass}>
              {CONTACT_EMAIL}
            </a>
          </p>
        </div>
        <nav aria-label="Pied de page : offres">
          <p className="mb-3 font-semibold text-white">Ce que nous faisons</p>
          <ul className="space-y-2">
            {NAV.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={linkClass}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Pied de page : HubEasy">
          <p className="mb-3 font-semibold text-white">HubEasy</p>
          <ul className="space-y-2">
            <li><Link href="/a-propos" className={linkClass}>À propos</Link></li>
            <li><Link href="/blog" className={linkClass}>Blog</Link></li>
            <li><Link href="/diagnostic" className={linkClass}>Réserver un diagnostic</Link></li>
            <li><a href={BYOU_URL} className={linkClass} target="_blank" rel="noopener noreferrer">Byou, notre CRM</a></li>
            <li><a href={LINKEDIN_URL} className={linkClass} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
          </ul>
        </nav>
      </Container>
      <Container className="flex flex-wrap justify-between gap-4 border-t border-white/10 py-6">
        <span>© {new Date().getFullYear()} HubEasy</span>
        <span className="flex gap-5">
          <Link href="/mentions-legales" className={linkClass}>Mentions légales</Link>
          <Link href="/confidentialite" className={linkClass}>Confidentialité</Link>
        </span>
      </Container>
    </footer>
  );
}
