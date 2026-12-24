import type { Metadata } from 'next';
import { Container } from '@/components/ui';
import { CONTACT_EMAIL } from '@/content/site';

export const metadata: Metadata = { title: 'Mentions légales', robots: { index: false, follow: true } };

/** Source: attestation d'immatriculation au RNE (INPI), à jour au 6 novembre 2025. */
const COMPANY = {
  name: 'Rafik Kellou, entrepreneur individuel (EI)',
  tradeName: 'HubEasy',
  siren: '833 192 529',
  siret: '833 192 529 00075',
  ape: '6202A, conseil en systèmes et logiciels informatiques',
  address: '2 rue des Forgettes, 76000 Rouen, France',
  director: 'Rafik Kellou',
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
            <li>Éditeur : {COMPANY.name}</li>
            <li>Nom commercial : {COMPANY.tradeName}</li>
            <li>SIREN : {COMPANY.siren}, immatriculé au Registre national des entreprises</li>
            <li>SIRET : {COMPANY.siret}</li>
            <li>Code APE : {COMPANY.ape}</li>
            <li>Adresse : {COMPANY.address}</li>
            <li>TVA : {COMPANY.vat}</li>
            <li>Directeur de la publication : {COMPANY.director}</li>
            <li>Contact : <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></li>
          </ul>
          <h2>Hébergement</h2>
          <p>Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis (vercel.com).</p>
          <h2>Propriété intellectuelle</h2>
          <p>
            Les textes, visuels et éléments graphiques de ce site appartiennent à Rafik Kellou (HubEasy), sauf mention contraire. Les noms
            et marques des clients et partenaires cités appartiennent à leurs propriétaires et sont cités avec leur accord.
          </p>
          <h2>Responsabilité</h2>
          <p>
            Nous faisons notre possible pour que les informations de ce site soient exactes. Si vous constatez une erreur,
            écrivez-nous à <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
          </p>
          <h2>Droit applicable</h2>
          <p>Ce site est soumis au droit français. Tout litige relève des tribunaux français compétents.</p>
        </div>
      </Container>
    </section>
  );
}
