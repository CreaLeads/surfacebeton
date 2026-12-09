// Demande de devis du site : enregistrée comme lead SurfaceBéton dans le dashboard CreaLeads.
// Variables d'environnement (Vercel) : SUPABASE_URL et SUPABASE_SERVICE_ROLE_KEY.
import { NextResponse } from 'next/server';

const CLIENT_SURFACEBETON = 'daa74066-b1d5-42c1-a690-ceb43b29cf51';

const TYPES = ['Entrepôt / logistique', 'Atelier / industrie', 'Parking', 'Toiture', 'Commerce / bureaux', 'Garage particulier', 'Autre'];
const SURFACES = ['Moins de 100 m²', '100 à 500 m²', '500 à 2 000 m²', 'Plus de 2 000 m²', 'Je ne sais pas'];

const propre = (v, max = 200) => (typeof v === 'string' ? v.trim().slice(0, max) : '');

export async function POST(req) {
  let body;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ erreur: 'Requête illisible.' }, { status: 400 });
  }

  // Champ piège : invisible pour un humain, rempli par les robots.
  if (propre(body.site_web)) return NextResponse.json({ ok: true });

  const lead = {
    type: TYPES.includes(body.type) ? body.type : 'Autre',
    surface: SURFACES.includes(body.surface) ? body.surface : 'Je ne sais pas',
    codePostal: propre(body.codePostal, 10),
    societe: propre(body.societe, 120),
    nom: propre(body.nom, 120),
    telephone: propre(body.telephone, 30),
    email: propre(body.email, 160),
    message: propre(body.message, 2000),
  };

  if (!lead.nom || lead.telephone.replace(/\D/g, '').length < 9 || !/^\d{5}$/.test(lead.codePostal)) {
    return NextResponse.json({ erreur: 'Nom, téléphone et code postal sont obligatoires.' }, { status: 400 });
  }
  if (lead.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(lead.email)) {
    return NextResponse.json({ erreur: "L'adresse e-mail n'est pas valide." }, { status: 400 });
  }

  const url = process.env.SUPABASE_URL;
  const cle = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !cle) {
    console.error('Demande de devis non enregistrée : SUPABASE_URL ou SUPABASE_SERVICE_ROLE_KEY manquant.');
    return NextResponse.json({ erreur: "Le formulaire est momentanément indisponible. Écrivez-nous à surfacebeton@icloud.com." }, { status: 503 });
  }

  const pro = lead.type !== 'Garage particulier';
  const res = await fetch(`${url}/rest/v1/leads`, {
    method: 'POST',
    headers: { apikey: cle, Authorization: `Bearer ${cle}`, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
    body: JSON.stringify({
      client_id: CLIENT_SURFACEBETON,
      source: 'SITE_SURFACEBETON',
      nom: lead.nom,
      societe: lead.societe || null,
      telephone: lead.telephone,
      email: lead.email || null,
      code_postal: lead.codePostal,
      projet: lead.type,
      surface: lead.surface,
      profil: pro ? 'un_professionnel' : 'un_particulier',
      notes: lead.message || null,
    }),
  });

  if (!res.ok) {
    console.error('Insertion du lead refusée', res.status, await res.text().catch(() => ''));
    return NextResponse.json({ erreur: "Votre demande n'a pas pu être envoyée. Réessayez ou écrivez-nous à surfacebeton@icloud.com." }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
