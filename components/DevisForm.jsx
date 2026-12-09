'use client';

import { useState } from 'react';

export const TYPES = ['Entrepôt / logistique', 'Atelier / industrie', 'Parking', 'Toiture', 'Commerce / bureaux', 'Garage particulier', 'Autre'];
const SURFACES = ['Moins de 100 m²', '100 à 500 m²', '500 à 2 000 m²', 'Plus de 2 000 m²', 'Je ne sais pas'];

const champ =
  'w-full rounded-md border border-line bg-white px-3.5 py-3 text-[15px] text-ink placeholder:text-muted/70 focus:border-ink focus:outline-none focus:ring-2 focus:ring-ink/10';

export default function DevisForm({ initialType = null, compact = false, id }) {
  const [etape, setEtape] = useState(initialType ? 2 : 1);
  const [f, setF] = useState({
    type: initialType || '',
    surface: '',
    codePostal: '',
    societe: '',
    nom: '',
    telephone: '',
    email: '',
    message: '',
    site_web: '',
  });
  const [envoi, setEnvoi] = useState('idle'); // idle | envoi | ok | erreur
  const [erreur, setErreur] = useState('');
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const etape2Ok = f.surface && /^\d{5}$/.test(f.codePostal);
  const etape3Ok = f.nom.trim() && f.telephone.replace(/\D/g, '').length >= 9;

  async function envoyer(e) {
    e.preventDefault();
    if (!etape3Ok) return;
    setEnvoi('envoi');
    setErreur('');
    try {
      const r = await fetch('/api/devis', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(f) });
      const j = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(j.erreur || "Votre demande n'a pas pu être envoyée.");
      setEnvoi('ok');
    } catch (err) {
      setErreur(err.message);
      setEnvoi('erreur');
    }
  }

  if (envoi === 'ok') {
    return (
      <div id={id} className="rounded-xl border border-line bg-white p-8 text-center shadow-card">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-accent-soft text-accent">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>
        </div>
        <p className="font-display text-xl font-bold text-ink">Demande reçue.</p>
        <p className="mt-2 text-[15px] text-muted">Nous vous rappelons sous 48 h ouvrées pour organiser la visite technique.</p>
      </div>
    );
  }

  return (
    <form id={id} onSubmit={envoyer} className={`rounded-xl border border-line bg-white shadow-card ${compact ? 'p-5 md:p-6' : 'p-6 md:p-8'}`} aria-label="Demande de devis">
      <div className="mb-5 flex items-center justify-between">
        <p className="font-display text-[17px] font-bold text-ink">Demande de devis gratuite</p>
        <p className="text-xs font-semibold text-muted">Étape {etape}/3</p>
      </div>
      <div className="mb-6 grid grid-cols-3 gap-1.5" aria-hidden="true">
        {[1, 2, 3].map((n) => (
          <span key={n} className={`h-1 rounded-full ${n <= etape ? 'bg-accent' : 'bg-line'}`} />
        ))}
      </div>

      {/* Champ piège pour les robots */}
      <input type="text" name="site_web" value={f.site_web} onChange={set('site_web')} tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

      {etape === 1 && (
        <fieldset>
          <legend className="mb-3 text-[15px] font-semibold text-ink">Quel type de surface ?</legend>
          <div className="grid grid-cols-2 gap-2">
            {TYPES.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => {
                  setF({ ...f, type: t });
                  setEtape(2);
                }}
                className={`min-h-[52px] rounded-md border px-3 py-2.5 text-left text-[14px] font-medium transition-colors ${
                  f.type === t ? 'border-accent bg-accent-soft text-ink' : 'border-line text-ink hover:border-ink'
                } ${t === 'Autre' ? 'col-span-2 sm:col-span-1' : ''}`}
              >
                {t}
              </button>
            ))}
          </div>
        </fieldset>
      )}

      {etape === 2 && (
        <div className="space-y-5">
          <p className="text-sm text-muted">
            {f.type} ·{' '}
            <button type="button" className="font-semibold text-ink underline underline-offset-2" onClick={() => setEtape(1)}>
              modifier
            </button>
          </p>
          <fieldset>
            <legend className="mb-3 text-[15px] font-semibold text-ink">Surface approximative</legend>
            <div className="grid grid-cols-2 gap-2">
              {SURFACES.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setF({ ...f, surface: s })}
                  className={`min-h-[48px] rounded-md border px-3 py-2 text-left text-[14px] font-medium transition-colors ${
                    f.surface === s ? 'border-accent bg-accent-soft' : 'border-line hover:border-ink'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </fieldset>
          <label className="block">
            <span className="mb-1.5 block text-[15px] font-semibold text-ink">Code postal du chantier</span>
            <input className={champ} inputMode="numeric" maxLength={5} placeholder="78000" value={f.codePostal} onChange={(e) => setF({ ...f, codePostal: e.target.value.replace(/\D/g, '') })} />
          </label>
          <div className="flex gap-2">
            <button type="button" onClick={() => setEtape(1)} className="btn-outline-dark !px-5">
              Retour
            </button>
            <button type="button" disabled={!etape2Ok} onClick={() => setEtape(3)} className="btn-primary flex-1 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:translate-y-0">
              Continuer
            </button>
          </div>
        </div>
      )}

      {etape === 3 && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="mb-1.5 block text-sm font-semibold text-ink">Société</span>
              <input className={champ} autoComplete="organization" value={f.societe} onChange={set('societe')} placeholder="Facultatif pour un particulier" />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-sm font-semibold text-ink">Nom et prénom *</span>
              <input className={champ} autoComplete="name" required value={f.nom} onChange={set('nom')} />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-sm font-semibold text-ink">Téléphone *</span>
              <input className={champ} type="tel" autoComplete="tel" required value={f.telephone} onChange={set('telephone')} />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-sm font-semibold text-ink">E-mail</span>
              <input className={champ} type="email" autoComplete="email" value={f.email} onChange={set('email')} />
            </label>
          </div>
          <label className="block">
            <span className="mb-1.5 block text-sm font-semibold text-ink">Votre projet en deux mots</span>
            <textarea className={`${champ} min-h-[90px]`} value={f.message} onChange={set('message')} placeholder="Activité, état du sol, contraintes (circulation, délais, site occupé…)" />
          </label>
          {envoi === 'erreur' && <p className="rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">{erreur}</p>}
          <div className="flex gap-2">
            <button type="button" onClick={() => setEtape(2)} className="btn-outline-dark !px-5">
              Retour
            </button>
            <button type="submit" disabled={!etape3Ok || envoi === 'envoi'} className="btn-primary flex-1 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:translate-y-0">
              {envoi === 'envoi' ? 'Envoi…' : 'Recevoir mon devis'}
            </button>
          </div>
          <p className="text-xs text-muted">Gratuit et sans engagement. Vos coordonnées servent uniquement à vous recontacter pour ce projet.</p>
        </div>
      )}
    </form>
  );
}
