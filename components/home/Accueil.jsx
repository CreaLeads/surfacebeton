import Image from 'next/image';
import Link from 'next/link';
import DevisForm from '@/components/DevisForm';

const Check = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#E4570F" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="mt-0.5 shrink-0">
    <path d="M20 6 9 17l-5-5" />
  </svg>
);

const Eyebrow = ({ children }) => (
  <p className="mb-3 text-[12px] font-bold uppercase tracking-[0.18em] text-accent">{children}</p>
);

const H2 = ({ children, className = '' }) => (
  <h2 className={`font-display text-[clamp(28px,3.4vw,42px)] font-extrabold leading-[1.08] tracking-[-0.02em] text-ink ${className}`}>{children}</h2>
);

/* ── Hero ─────────────────────────────────────────────────────────── */
function Hero() {
  return (
    <section className="relative overflow-hidden bg-soft pb-16 pt-[112px] md:pb-24 md:pt-[136px]">
      <div className="container-x grid grid-cols-1 items-start gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
        <div>
          <Eyebrow>Applicateur résine & étanchéité · Île-de-France</Eyebrow>
          <h1 className="font-display text-[clamp(36px,5.4vw,64px)] font-extrabold leading-[1.02] tracking-[-0.03em] text-ink">
            Sols résine et étanchéité pour entrepôts, ateliers et parkings.
          </h1>
          <p className="mt-6 max-w-xl text-[18px] leading-relaxed text-ink/75">
            Préparation du support, application, réception : une seule équipe du début à la fin, depuis plus de 15 ans.
            Devis détaillé sous 48 h.
          </p>
          <ul className="mt-8 grid max-w-xl grid-cols-1 gap-3 sm:grid-cols-2">
            {['Garantie décennale', 'Plus de 100 chantiers livrés', 'Devis gratuit sous 48 h', 'Toute l’Île-de-France'].map((t) => (
              <li key={t} className="flex items-start gap-2.5 text-[15px] font-semibold text-ink">
                <Check /> {t}
              </li>
            ))}
          </ul>
          <div className="relative mt-10 hidden aspect-[16/8] overflow-hidden rounded-xl lg:block">
            <Image src="/manufacture-electronique.jpg" alt="Sol en résine dans un site de production" fill sizes="(min-width: 1024px) 640px, 100vw" className="object-cover" priority />
          </div>
          <p className="mt-6 text-sm text-muted">
            Vous êtes un particulier ?{' '}
            <a href="#particuliers" className="font-semibold text-ink underline underline-offset-4 hover:text-accent">
              Garages et terrasses, c’est par ici
            </a>
          </p>
        </div>
        <div className="lg:sticky lg:top-28">
          <DevisForm compact id="devis-hero" />
        </div>
      </div>
    </section>
  );
}

/* ── Chiffres ─────────────────────────────────────────────────────── */
function Chiffres() {
  const items = [
    ['15+', 'ans de chantiers'],
    ['100+', 'projets livrés'],
    ['10 ans', 'garantie décennale'],
    ['48 h', 'pour votre devis'],
  ];
  return (
    <section className="border-y border-line bg-white" aria-label="Chiffres clés">
      <div className="container-x grid grid-cols-2 md:grid-cols-4">
        {items.map(([v, l], i) => (
          <div key={l} className={`px-4 py-8 text-center md:py-10 ${i % 2 ? 'border-l border-line' : ''} ${i >= 2 ? 'border-t border-line md:border-t-0' : ''} ${i === 2 ? 'md:border-l' : ''}`}>
            <p className="font-display text-[clamp(30px,3.6vw,44px)] font-extrabold tracking-[-0.02em] text-ink">{v}</p>
            <p className="mt-1 text-[13px] font-semibold uppercase tracking-[0.12em] text-muted">{l}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ── Pour qui ─────────────────────────────────────────────────────── */
const SECTEURS = [
  { titre: 'Entrepôts & logistique', texte: 'Sols qui encaissent le trafic des chariots et se nettoient facilement.', img: '/hangar-stockage.jpg', alt: 'Hangar de stockage avec sol résine époxy' },
  { titre: 'Industrie & agroalimentaire', texte: 'Surfaces sans joint, résistantes aux produits et faciles à décontaminer.', img: '/industrie-pharmaceutique.jpg', alt: 'Sol résine dans un site industriel' },
  { titre: 'Ateliers & garages auto', texte: 'Époxy antidérapant, marquage au sol, résistance aux huiles et carburants.', img: '/atelier-automobile.jpg', alt: 'Atelier automobile avec sol époxy antidérapant' },
  { titre: 'Parkings', texte: 'Revêtements de circulation, marquage des places et des allées.', img: '/parking-souterrain.jpg', alt: 'Parking souterrain avec revêtement résine' },
  { titre: 'Toitures & terrasses', texte: 'Étanchéité liquide sans joint et revêtement thermo-réflectif ThermicRoof.', img: '/cool-roof-application.png', alt: 'Application d’un revêtement sur une toiture' },
  { titre: 'Commerces, halls & bureaux', texte: 'Sols décoratifs résistants pour les zones de passage et d’accueil.', img: '/hall-local-professionnel.jpg', alt: 'Hall de local professionnel avec sol résine' },
];

function PourQui() {
  return (
    <section className="bg-white py-20 md:py-28">
      <div className="container-x">
        <div className="max-w-2xl">
          <Eyebrow>Pour qui</Eyebrow>
          <H2>Des sols pensés pour votre activité, pas pour un catalogue.</H2>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SECTEURS.map((s) => (
            <article key={s.titre} className="group overflow-hidden rounded-xl border border-line bg-white transition-shadow hover:shadow-card-hover">
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image src={s.img} alt={s.alt} fill sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.04]" />
              </div>
              <div className="p-6">
                <h3 className="font-display text-[19px] font-bold text-ink">{s.titre}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{s.texte}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Solutions ────────────────────────────────────────────────────── */
const SOLUTIONS = [
  { n: '01', titre: 'Résine époxy & polyuréthane', texte: 'Sols techniques pour l’industrie, la logistique et les ateliers. Époxy pour la dureté en intérieur, polyuréthane pour la souplesse et l’extérieur.', href: '/solutions#epoxy-pu' },
  { n: '02', titre: 'Sols décoratifs', texte: 'Flake, quartz, effet marbré ou granulat pour les halls, commerces et showrooms.', href: '/solutions#decoratif' },
  { n: '03', titre: 'Étanchéité liquide', texte: 'Membrane sans joint pour toitures-terrasses, balcons, parkings sur dalle et bassins.', href: '/solutions#etancheite' },
  { n: '04', titre: 'ThermicRoof', texte: 'Revêtement thermo-réflectif à l’aérogel de silice pour faire baisser la chaleur sous les toitures.', href: '/distribution' },
];

function Solutions() {
  return (
    <section className="bg-soft py-20 md:py-28">
      <div className="container-x grid grid-cols-1 gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <Eyebrow>Nos solutions</Eyebrow>
          <H2>Quatre savoir-faire, une seule équipe.</H2>
          <p className="mt-5 max-w-md text-[16px] leading-relaxed text-muted">
            On choisit le système selon l’usage réel du sol : trafic, produits, température, nettoyage. Pas l’inverse.
          </p>
          <Link href="/solutions" className="btn-outline-dark mt-8">
            Voir le détail des solutions
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {SOLUTIONS.map((s) => (
            <Link key={s.n} href={s.href} className="group rounded-xl border border-line bg-white p-6 transition-all hover:-translate-y-0.5 hover:border-ink hover:shadow-card-hover">
              <p className="font-display text-sm font-bold text-accent">{s.n}</p>
              <h3 className="mt-3 font-display text-[19px] font-bold text-ink">{s.titre}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">{s.texte}</p>
              <p className="mt-4 text-sm font-semibold text-ink group-hover:text-accent">En savoir plus →</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Méthode ──────────────────────────────────────────────────────── */
const ETAPES = [
  ['Visite et diagnostic', 'On vient voir le support : état du béton, humidité, fissures, contraintes du site.'],
  ['Devis détaillé', 'Système choisi, préparation, épaisseurs et planning. Sous 48 h après la visite.'],
  ['Préparation du support', 'Ponçage et traitement du béton. C’est elle qui fait tenir un sol dans le temps.'],
  ['Application', 'Primaire, couches de résine et finition, par notre équipe.'],
  ['Réception', 'On vérifie le chantier avec vous avant de partir.'],
];

function Methode() {
  return (
    <section className="bg-white py-20 md:py-28">
      <div className="container-x">
        <div className="max-w-2xl">
          <Eyebrow>Comment on travaille</Eyebrow>
          <H2>Un chantier carré, de la visite à la réception.</H2>
        </div>
        <ol className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-5">
          {ETAPES.map(([t, d], i) => (
            <li key={t} className="rounded-xl border border-line p-6">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-ink font-display text-sm font-bold text-white">{i + 1}</span>
              <h3 className="mt-4 font-display text-[17px] font-bold text-ink">{t}</h3>
              <p className="mt-2 text-[14px] leading-relaxed text-muted">{d}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ── Réalisations ─────────────────────────────────────────────────── */
const REALISATIONS = [
  { titre: 'Parking souterrain', surface: '3 500 m²', img: '/parking-souterrain.jpg' },
  { titre: 'Entrepôt logistique', surface: '2 400 m²', img: '/entrepot-logistique.jpg' },
  { titre: 'Hangar de stockage, époxy', surface: '1 200 m²', img: '/hangar-stockage.jpg' },
  { titre: 'Atelier automobile, époxy antidérapant', surface: '380 m²', img: '/atelier-automobile.jpg' },
];

function Realisations() {
  return (
    <section className="bg-ink py-20 text-white md:py-28">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="mb-3 text-[12px] font-bold uppercase tracking-[0.18em] text-accent">Réalisations</p>
            <h2 className="font-display text-[clamp(28px,3.4vw,42px)] font-extrabold leading-[1.08] tracking-[-0.02em]">Des chantiers de 45 à 3 500 m².</h2>
          </div>
          <Link href="/realisations" className="btn-outline-light">
            Toutes les réalisations
          </Link>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {REALISATIONS.map((r) => (
            <figure key={r.titre} className="group relative aspect-[16/10] overflow-hidden rounded-xl">
              <Image src={r.img} alt={`${r.titre} — ${r.surface}`} fill sizes="(min-width: 640px) 50vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.04]" />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-5 pt-16">
                <p className="font-display text-lg font-bold">{r.titre}</p>
                <p className="text-sm text-white/75">{r.surface}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── ThermicRoof ──────────────────────────────────────────────────── */
function ThermicRoof() {
  const chiffres = [
    ['-7 °C', 'à l’intérieur en été'],
    ['85 %', 'de réflexion solaire'],
    ['SRI 110', 'indice de réflectance'],
    ['FDES', 'référencée INIES'],
  ];
  return (
    <section className="bg-soft py-20 md:py-28">
      <div className="container-x grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
        <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
          <Image src="/industrie-parfumerie.jpg" alt="Toiture industrielle traitée au revêtement ThermicRoof" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
        </div>
        <div>
          <Eyebrow>Toitures industrielles</Eyebrow>
          <H2>ThermicRoof : moins de chaleur sous le toit, sans travaux lourds.</H2>
          <p className="mt-5 text-[16px] leading-relaxed text-muted">
            Un revêtement à l’aérogel de silice appliqué sur la toiture : il renvoie le rayonnement solaire et freine le passage de la chaleur.
            Pour les entrepôts, ateliers et bâtiments où l’été devient un problème.
          </p>
          <dl className="mt-8 grid grid-cols-2 gap-3">
            {chiffres.map(([v, l]) => (
              <div key={l} className="rounded-xl border border-line bg-white p-5">
                <dt className="font-display text-2xl font-extrabold text-ink">{v}</dt>
                <dd className="mt-1 text-sm text-muted">{l}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-3 text-xs text-muted">Chiffres issus de la fiche technique du produit.</p>
          <Link href="/distribution" className="btn-primary mt-8">
            Découvrir ThermicRoof
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ── Avis ─────────────────────────────────────────────────────────── */
const AVIS = [
  { texte: 'Installation rapide et efficace de résine polyuréthane dans notre entrepôt de 500 m². Excellente qualité.', nom: 'M. Ferguson', role: 'Gérant d’entrepôt, Val-de-Marne' },
  { texte: 'Un travail impeccable sur notre garage. L’équipe est professionnelle et le résultat dépasse nos attentes.', nom: 'Mme Guingand', role: 'Particulier, Yvelines' },
];

function Avis() {
  return (
    <section className="bg-white py-20 md:py-28">
      <div className="container-x">
        <Eyebrow>Ils nous ont fait confiance</Eyebrow>
        <H2 className="max-w-2xl">Ce qu’en disent nos clients.</H2>
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2">
          {AVIS.map((a) => (
            <blockquote key={a.nom} className="rounded-xl border border-line bg-soft p-8">
              <p className="text-accent" aria-label="5 étoiles sur 5">★★★★★</p>
              <p className="mt-4 text-[18px] leading-relaxed text-ink">« {a.texte} »</p>
              <footer className="mt-6">
                <p className="font-semibold text-ink">{a.nom}</p>
                <p className="text-sm text-muted">{a.role}</p>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Particuliers ─────────────────────────────────────────────────── */
function Particuliers() {
  return (
    <section id="particuliers" className="scroll-mt-24 bg-soft py-16 md:py-20">
      <div className="container-x grid grid-cols-1 items-center gap-10 rounded-2xl border border-line bg-white p-6 md:grid-cols-[1fr_1.1fr] md:p-10">
        <div className="grid grid-cols-2 gap-3">
          <div className="relative aspect-square overflow-hidden rounded-lg">
            <Image src="/garage-flake-clair.jpg" alt="Garage résidentiel avec sol résine flake" fill sizes="(min-width: 768px) 25vw, 50vw" className="object-cover" />
          </div>
          <div className="relative aspect-square overflow-hidden rounded-lg">
            <Image src="/terrasse-gravier.jpg" alt="Terrasse en résine granulat" fill sizes="(min-width: 768px) 25vw, 50vw" className="object-cover" />
          </div>
        </div>
        <div>
          <Eyebrow>Particuliers</Eyebrow>
          <h2 className="font-display text-[clamp(24px,2.6vw,32px)] font-extrabold leading-tight text-ink">Garage, terrasse, intérieur : on s’en occupe aussi.</h2>
          <p className="mt-4 text-[16px] leading-relaxed text-muted">
            La même exigence que sur nos chantiers professionnels : préparation du support, résine adaptée, finition propre.
          </p>
          <a href="#devis" className="btn-primary mt-6">
            Demander un devis
          </a>
        </div>
      </div>
    </section>
  );
}

/* ── Zone ─────────────────────────────────────────────────────────── */
const DEPARTEMENTS = ['Paris (75)', 'Seine-et-Marne (77)', 'Yvelines (78)', 'Essonne (91)', 'Hauts-de-Seine (92)', 'Seine-Saint-Denis (93)', 'Val-de-Marne (94)', "Val-d'Oise (95)"];

function Zone() {
  return (
    <section className="bg-white py-20 md:py-24">
      <div className="container-x grid grid-cols-1 gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div>
          <Eyebrow>Zone d’intervention</Eyebrow>
          <H2>Toute l’Île-de-France.</H2>
          <p className="mt-5 max-w-md text-[16px] leading-relaxed text-muted">Nous intervenons dans les huit départements franciliens.</p>
        </div>
        <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {DEPARTEMENTS.map((d) => (
            <li key={d} className="flex items-center gap-3 rounded-lg border border-line px-4 py-3.5 text-[15px] font-semibold text-ink">
              <span className="h-2 w-2 rounded-full bg-accent" /> {d}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ── FAQ ──────────────────────────────────────────────────────────── */
const FAQ = [
  ['Combien coûte un sol résine pour un local professionnel ?', 'Le prix dépend surtout de l’état du support et de sa préparation, du système choisi (époxy, polyuréthane, épaisseur), de la surface et des contraintes du site. C’est pour ça que nous chiffrons après avoir vu le sol : le devis est gratuit et détaillé ligne par ligne.'],
  ['Époxy ou polyuréthane, que choisir ?', 'L’époxy est dur et résistant aux produits chimiques, idéal en intérieur sous trafic. Le polyuréthane est plus souple et supporte mieux les UV et les écarts de température, il convient à l’extérieur et aux supports qui bougent. Nous vous conseillons selon l’usage réel.'],
  ['Êtes-vous assurés ?', 'Oui, nos travaux sont couverts par une garantie décennale.'],
  ['Où intervenez-vous ?', 'Dans toute l’Île-de-France : Paris et les sept départements de la région.'],
  ['Comment se passe la demande de devis ?', 'Vous remplissez le formulaire en une minute. Nous vous rappelons sous 48 h ouvrées pour comprendre le projet et organiser la visite.'],
];

function Faq() {
  return (
    <section className="bg-soft py-20 md:py-28">
      <div className="container-narrow">
        <Eyebrow>Questions fréquentes</Eyebrow>
        <H2>Avant de nous appeler.</H2>
        <div className="mt-10 divide-y divide-line rounded-xl border border-line bg-white">
          {FAQ.map(([q, r]) => (
            <details key={q} className="group px-6 py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[16px] font-semibold text-ink [&::-webkit-details-marker]:hidden">
                {q}
                <span className="text-xl font-light text-accent transition-transform group-open:rotate-45" aria-hidden="true">+</span>
              </summary>
              <p className="mt-3 text-[15px] leading-relaxed text-muted">{r}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Devis final ──────────────────────────────────────────────────── */
function DevisFinal() {
  return (
    <section id="devis" className="scroll-mt-20 bg-white py-20 md:py-28">
      <div className="container-x grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-start">
        <div>
          <Eyebrow>Devis gratuit</Eyebrow>
          <H2>Parlons de votre chantier.</H2>
          <p className="mt-5 max-w-md text-[16px] leading-relaxed text-muted">Trois questions, une minute. Nous vous rappelons sous 48 h ouvrées.</p>
          <ul className="mt-8 space-y-3">
            {['Visite du support avant tout chiffrage', 'Devis détaillé, sans engagement', 'Un seul interlocuteur du devis à la réception'].map((t) => (
              <li key={t} className="flex items-start gap-2.5 text-[15px] font-semibold text-ink">
                <Check /> {t}
              </li>
            ))}
          </ul>
          <p className="mt-8 text-sm text-muted">
            Vous préférez écrire ?{' '}
            <a href="mailto:surfacebeton@icloud.com" className="font-semibold text-ink underline underline-offset-4">
              surfacebeton@icloud.com
            </a>
          </p>
        </div>
        <DevisForm />
      </div>
    </section>
  );
}

export default function Accueil() {
  return (
    <>
      <Hero />
      <Chiffres />
      <PourQui />
      <Solutions />
      <Methode />
      <Realisations />
      <ThermicRoof />
      <Avis />
      <Particuliers />
      <Zone />
      <Faq />
      <DevisFinal />
    </>
  );
}
