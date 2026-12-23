import type { Metadata } from 'next';
import { Container } from '@/components/ui';
import { CONTACT_EMAIL } from '@/content/site';

export const metadata: Metadata = { title: 'Mentions légales', robots: { index: false, follow: true } };

/**
 * TODO before launch: the old site showed placeholder values (SIRET "123 456 789 00012",
 * director "[Nom du dirigeant]"). The real ones must come from Rafik: legal form, SIREN/SIRET,
 * RCS, registered address, publication director. Until then the page says "à compléter".
 */
const COMPANY = {
  name: 'HubEasy',
  legalForm: 'À compléter',
  siren: 'À compléter',
  address: 'À compléter',
  director: 'À compléter',
  vat: 'TVA non applicable, article 293 B du CGI',
};

export default function MentionsLegalesPage() {
  return (
    <section className="py-14 sm:py-[72px]">
      <Container>
        <div className="prose-hub">
          <h1 className="mb-8 text-[38px] font-bold leading-tight sm:text-5xl">Mentions légales</h1>
          <h2>Éditeur du site</h2>
          <ul>
            <li>Raison sociale : {COMPANY.name}</li>
            <li>Forme juridique : {COMPANY.legalForm}</li>
            <li>SIREN : {COMPANY.siren}</li>
            <li>Adresse : {COMPANY.address}</li>
            <li>TVA : {COMPANY.vat}</li>
            <li>Directeur de la publication : {COMPANY.director}</li>
            <li>Contact : <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></li>
          </ul>
          <h2>Hébergement</h2>
          <p>Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis (vercel.com).</p>
          <h2>Propriété intellectuelle</h2>
          <p>
            Les textes, visuels et éléments graphiques de ce site appartiennent à HubEasy, sauf mention contraire. Les noms
            et marques des clients et partenaires cités appartiennent à leurs propriétaires et sont cités avec leur accord.
          </p>
          <h2>Responsabilité</h2>
          <p>
            Nous faisons notre possible pour que les informations de ce site soient exactes. Si vous constatez une erreur,
            écrivez-nous à <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
          </p>
          <h2>Droit applicable</h2>
          <p>Ce site est soumis au droit français. Tout litige relève des tribunaux compétents de Paris.</p>
        </div>
      </Container>
    </section>
  );
}
