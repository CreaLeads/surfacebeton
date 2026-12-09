'use client';

import { useEffect, useState } from 'react';
import PageHeader from '@/components/PageHeader';
import DevisForm, { TYPES } from '@/components/DevisForm';

export default function ContactPage() {
  const [type, setType] = useState(undefined);

  useEffect(() => {
    const t = new URL(window.location.href).searchParams.get('type');
    setType(TYPES.includes(t) ? t : null);
  }, []);

  return (
    <>
      <PageHeader
        eyebrow="Devis gratuit"
        title="Parlons de votre chantier."
        subtitle="Trois questions, une minute. Nous vous rappelons sous 48 h ouvrées. Île-de-France."
        breadcrumb="Devis"
      />

      <section className="bg-soft py-16 md:py-24">
        <div className="container-x grid grid-cols-1 gap-10 lg:grid-cols-[1.4fr_1fr]">
          {type === undefined ? <div className="h-[420px] rounded-xl border border-line bg-white" /> : <DevisForm initialType={type} />}

          <aside className="space-y-5">
            <div className="rounded-xl border border-line bg-white p-8">
              <h2 className="font-display text-xl font-bold text-ink">Comment ça se passe</h2>
              <ol className="mt-5 space-y-4 text-[15px] text-ink">
                {['Vous décrivez votre projet en une minute.', 'Nous vous rappelons sous 48 h ouvrées.', 'Visite du support, puis devis détaillé et gratuit.'].map((t, i) => (
                  <li key={t} className="flex gap-3">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-ink text-xs font-bold text-white">{i + 1}</span>
                    <span className="pt-0.5">{t}</span>
                  </li>
                ))}
              </ol>
            </div>
            <div className="rounded-xl border border-line bg-white p-8 text-[15px]">
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-muted">Par e-mail</p>
              <a href="mailto:surfacebeton@icloud.com" className="mt-1 block font-semibold text-ink hover:text-accent">
                surfacebeton@icloud.com
              </a>
              <p className="mt-5 text-[11px] font-bold uppercase tracking-[0.16em] text-muted">Zone d’intervention</p>
              <p className="mt-1 font-semibold text-ink">Toute l’Île-de-France</p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
