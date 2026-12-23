import { NextRequest, NextResponse } from 'next/server';
import { guard, cleanString, escapeHtml } from '@/lib/api-guard';

// Zapier "catch hook" URL, kept out of the code: anyone holding it can post to the Zap.
const WEBHOOK_URL = process.env.AMF_ZAPIER_WEBHOOK_URL;

/** Keeps only known-shaped answers: string or array of strings, bounded in size. */
function cleanAnswers(raw: unknown): Record<string, string | string[]> | null {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null;
  const out: Record<string, string | string[]> = {};
  for (const [key, value] of Object.entries(raw).slice(0, 40)) {
    if (!/^[a-z_]{1,40}$/.test(key)) continue;
    if (Array.isArray(value)) {
      const items = value.map((v) => cleanString(v, 300)).filter((v): v is string => !!v).slice(0, 20);
      if (items.length) out[key] = items;
    } else {
      const v = cleanString(value, 2000);
      if (v) out[key] = v;
    }
  }
  return Object.keys(out).length ? out : null;
}

export async function POST(request: NextRequest) {
  const blocked = guard(request, { name: 'amf', limit: 5, maxBodyBytes: 50_000 });
  if (blocked) return blocked;

  if (!WEBHOOK_URL) {
    console.error('[chatbot-amf] AMF_ZAPIER_WEBHOOK_URL is not set');
    return NextResponse.json(
      { success: false, message: "Le questionnaire est momentanément indisponible." },
      { status: 503 }
    );
  }

  try {
    const body = await request.json();
    const answers = cleanAnswers(body?.answers);
    if (!answers) {
      return NextResponse.json({ success: false, message: 'Réponses manquantes' }, { status: 400 });
    }
    const contactInfo = {
      name: cleanString(body?.contactInfo?.name, 200),
      email: cleanString(body?.contactInfo?.email, 200),
      company: cleanString(body?.contactInfo?.company, 200),
    };

    // Formatage des réponses pour le webhook
    const questionLabels: Record<string, string> = {
      role: 'Rôle principal',
      interlocutors: 'Interlocuteurs principaux',
      client_needs: 'Besoins clients prioritaires',
      hubspot_usage: 'Utilisation actuelle d\'HubSpot',
      hubspot_tools: 'Outils HubSpot utilisés',
      follow_up_preference: 'Préférence pour les relances',
      data_entry: 'Saisie d\'informations dans HubSpot',
      difficulties: 'Difficultés rencontrées',
      goals_tracking: 'Suivi des objectifs commerciaux',
      other_tools: 'Outils utilisés en parallèle',
      expectations: 'Attentes avec HubSpot',
      improvement: 'Amélioration souhaitée',
      report_content: 'Contenu des rapports commerciaux',
      calls_integration: 'Intégration des appels',
      ai_emails: 'Emails automatiques avec IA',
      hubspot_features: 'Fonctionnalités HubSpot utiles',
      key_improvement: 'Amélioration clé souhaitée'
    };

    // Format simple pour Zapier (ligne par ligne)
    const formatAnswersSimple = (answers: Record<string, string | string[]>) => {
      return Object.entries(answers)
        .map(([key, value]) => {
          const formattedValue = Array.isArray(value) ? value.join(', ') : value;
          return `${questionLabels[key] || key}: ${formattedValue}`;
        })
        .join('\n');
    };

    // Format structuré pour Zapier (plus lisible)
    const formatAnswersStructured = (answers: Record<string, string | string[]>) => {
      return Object.entries(answers)
        .map(([key, value], index) => {
          const question = questionLabels[key] || key;
          const formattedValue = Array.isArray(value) ? value.join(', ') : value;
          return `${index + 1}. ${question}\n   → ${formattedValue}`;
        })
        .join('\n\n');
    };

    // Format HTML pour emails Zapier
    const formatAnswersHTML = (answers: Record<string, string | string[]>) => {
      return Object.entries(answers)
        .map(([key, value]) => {
          const question = questionLabels[key] || key;
          const formattedValue = Array.isArray(value) ? value.join(', ') : value;
          return `<p><strong>${escapeHtml(question)}:</strong><br/>${escapeHtml(formattedValue)}</p>`;
        })
        .join('\n');
    };

    // Format JSON structuré pour traitement avancé
    const formatAnswersJSON = (answers: Record<string, string | string[]>) => {
      return Object.entries(answers)
        .map(([key, value]) => ({
          question: questionLabels[key] || key,
          answer: Array.isArray(value) ? value : [value],
          key: key
        }));
    };

    // Données à envoyer au webhook Zapier
    const webhookData = {
      // Informations de contact
      nom: contactInfo.name || 'Non renseigné',
      email: contactInfo.email || 'Non renseigné',
      entreprise: contactInfo.company || 'Non renseigné',
      
      // Réponses formatées - MULTIPLES FORMATS POUR ZAPIER
      reponses_questionnaire_simple: formatAnswersSimple(answers),
      reponses_questionnaire_structure: formatAnswersStructured(answers),
      reponses_questionnaire_html: formatAnswersHTML(answers),
      reponses_questionnaire_json: JSON.stringify(formatAnswersJSON(answers), null, 2),
      
      // Métadonnées
      date_soumission: new Date().toLocaleString('fr-FR', {
        timeZone: 'Europe/Paris',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      }),
      
      // Réponses individuelles pour faciliter le traitement
      ...Object.fromEntries(
        Object.entries(answers).map(([key, value]) => [
          `reponse_${key}`,
          Array.isArray(value) ? value.join(', ') : value
        ])
      )
    };

    // Envoi vers le webhook Zapier
    const webhookResponse = await fetch(WEBHOOK_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(webhookData),
    });

    if (!webhookResponse.ok) {
      throw new Error(`Webhook error: ${webhookResponse.status}`);
    }

    return NextResponse.json({
      success: true,
      message: 'Données envoyées avec succès',
    });

  } catch (error) {
    console.error('Erreur lors de l\'envoi vers le webhook:', error);
    return NextResponse.json(
      { success: false, message: 'Erreur lors de l\'envoi des données' },
      { status: 500 }
    );
  }
}
