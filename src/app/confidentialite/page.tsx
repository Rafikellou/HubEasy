import type { Metadata } from 'next';
import { Container } from '@/components/ui';
import { CONTACT_EMAIL } from '@/content/site';

export const metadata: Metadata = {
  title: 'Politique de confidentialité',
  description: 'Les données que le site hubeasy.fr collecte, pourquoi, où elles sont conservées et comment exercer vos droits.',
};

export default function ConfidentialitePage() {
  return (
    <section className="py-14 sm:py-[72px]">
      <Container>
        <div className="prose-hub">
          <h1 className="mb-8 text-[38px] font-bold leading-tight sm:text-5xl">Politique de confidentialité</h1>
          <p>
            Cette page explique quelles données le site hubeasy.fr collecte, pourquoi, et comment exercer vos droits. Le
            responsable du traitement est HubEasy (voir les <a href="/mentions-legales">mentions légales</a>).
          </p>

          <h2>Ce que nous collectons</h2>
          <ul>
            <li>
              <strong>Le formulaire de diagnostic</strong> : votre besoin, vos outils, votre prénom, votre email
              professionnel, votre entreprise et, si vous demandez à être rappelé, votre téléphone.
            </li>
            <li>
              <strong>Les échanges avec Luke</strong>, l’agent IA du site : vos messages, et les coordonnées que vous lui
              donnez si vous souhaitez être recontacté. La discussion est aussi gardée dans votre navigateur, jusqu’à la
              fermeture de l’onglet, pour que vous puissiez la reprendre.
            </li>
            <li>
              <strong>La mesure d’audience</strong> : des données de navigation (pages vues, appareil) via Google Tag
              Manager.
            </li>
          </ul>

          <h2>Pourquoi</h2>
          <p>
            Pour répondre à votre demande et préparer notre échange. Nous ne vendons pas vos données et ne les utilisons pas
            pour vous envoyer des messages que vous n’avez pas demandés.
          </p>

          <h2>Où vont vos données</h2>
          <ul>
            <li><strong>Byou</strong>, notre CRM : les demandes du formulaire et de Luke y sont enregistrées, ainsi que les rendez-vous que vous réservez.</li>
            <li>
              <strong>Anthropic</strong> (Claude), qui fait fonctionner Luke : vos messages lui sont transmis pour générer
              les réponses, via son offre professionnelle, qui n’utilise pas vos données pour entraîner ses modèles.
            </li>
            <li><strong>Slack</strong> : une notification interne nous prévient de chaque nouvelle demande.</li>
            <li><strong>Vercel</strong> : l’hébergeur du site.</li>
          </ul>
          <p>
            Certains de ces prestataires sont situés hors de l’Union européenne. Les transferts sont encadrés par les
            clauses contractuelles types de la Commission européenne ou par le cadre de protection des données UE-États-Unis.
          </p>

          <h2>Combien de temps</h2>
          <p>
            Trois ans après notre dernier échange pour un prospect, et pendant la relation commerciale puis la durée légale
            pour un client (dix ans pour les factures).
          </p>

          <h2>Vos droits</h2>
          <p>
            Vous pouvez accéder à vos données, les corriger, les supprimer, vous opposer à leur traitement ou en demander
            une copie. Écrivez-nous à <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> : nous répondons sous un mois.
            Vous pouvez aussi saisir la CNIL (cnil.fr).
          </p>
        </div>
      </Container>
    </section>
  );
}
