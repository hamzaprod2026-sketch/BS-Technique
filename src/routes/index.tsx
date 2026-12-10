import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight,
  Boxes,
  CheckCircle2,
  Clock,
  Cog,
  Factory,
  FileUp,
  Gauge,
  Layers,
  Mail,
  MapPin,
  Phone,
  Ruler,
  Scissors,
  ShieldCheck,
  Truck,
  Zap,
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Toaster } from "@/components/ui/sonner";
import { DevisForm } from "@/components/DevisForm";
import heroLaser from "@/assets/hero-laser.jpg";
import cnc from "@/assets/cnc.jpg";
import soudure from "@/assets/soudure.jpg";
import pieces from "@/assets/pieces.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "BS Technique | Mécano-soudure, découpe laser & usinage CNC au Maroc" },
      {
        name: "description",
        content:
          "Sous-traitance industrielle de précision : mécano-soudure, découpe laser fibre, usinage CNC sur acier, inox et aluminium. Devis technique sous 48 h.",
      },
      {
        property: "og:title",
        content: "BS Technique | Mécano-soudure, découpe laser & usinage CNC",
      },
      {
        property: "og:description",
        content:
          "Pièces sur mesure à partir de vos plans : laser fibre, CNC 3 et 5 axes, mécano-soudure TIG/MIG. Tolérances jusqu'à ±0,02 mm.",
      },
    ],
  }),
  component: Landing,
});

const services = [
  {
    icon: Zap,
    title: "Découpe laser",
    image: heroLaser,
    desc: "Laser fibre haute puissance sur tôles acier, inox et aluminium. Découpes complexes, angles vifs, état de bord propre sans reprise.",
    specs: ["Acier jusqu'à 20 mm", "Inox jusqu'à 12 mm", "Alu jusqu'à 10 mm", "Format 3000 × 1500 mm"],
  },
  {
    icon: Factory,
    title: "Mécano-soudure",
    image: soudure,
    desc: "Châssis, bâtis, carters et ensembles soudés. Soudure TIG / MIG-MAG, gabarits de montage et contrôle géométrique après assemblage.",
    specs: ["TIG, MIG-MAG", "Acier, inox, aluminium", "Redressage & planage", "Ensembles jusqu'à 3 t"],
  },
  {
    icon: Cog,
    title: "Usinage CNC",
    image: cnc,
    desc: "Fraisage et tournage à commande numérique pour pièces unitaires ou séries. Reprises d'usinage sur ensembles soudés.",
    specs: ["Fraisage 3 et 5 axes", "Tournage CNC", "Tolérance ±0,02 mm", "Rugosité Ra 0,8"],
  },
  {
    icon: Layers,
    title: "Pliage & formage",
    image: pieces,
    desc: "Pliage de précision sur presse plieuse CNC, roulage et perçage. Mise en forme conforme au développé issu de vos fichiers.",
    specs: ["Pliage jusqu'à 3000 mm", "Roulage de tôles", "Perçage / taraudage", "Poinçonnage"],
  },
];

const capacites = [
  { icon: Boxes, label: "Matériaux", value: "Acier S235/S355, inox 304 & 316L, aluminium 5754/6060, acier galvanisé" },
  { icon: Ruler, label: "Dimensions", value: "Tôles jusqu'à 3000 × 1500 mm — ensembles soudés jusqu'à 6 m" },
  { icon: Gauge, label: "Tolérances", value: "Usinage ±0,02 mm — découpe ±0,1 mm — pliage ±0,5°" },
  { icon: Layers, label: "Épaisseurs", value: "De 0,5 mm à 20 mm selon matière et procédé" },
  { icon: Factory, label: "Séries", value: "Prototype unitaire, petites et moyennes séries, production récurrente" },
  { icon: FileUp, label: "Formats acceptés", value: "DXF, DWG, STEP, IGES, PDF coté — ou pièce échantillon" },
];

const parc = [
  { name: "Laser fibre 3 kW", detail: "Table 3000 × 1500 mm, changeur de palettes" },
  { name: "Centre d'usinage 3 axes", detail: "Course 1000 × 500 × 500 mm" },
  { name: "Centre d'usinage 5 axes", detail: "Pièces complexes en une seule prise" },
  { name: "Tour CNC", detail: "Ø 400 mm, longueur 1000 mm" },
  { name: "Presse plieuse CNC 135 t", detail: "Longueur de pliage 3000 mm" },
  { name: "Postes TIG / MIG-MAG", detail: "Tables de bridage et gabarits dédiés" },
];

const benefices = [
  { icon: Gauge, title: "Précision maîtrisée", desc: "Contrôle dimensionnel sur chaque lot, rapport de contrôle sur demande." },
  { icon: Clock, title: "Délais tenus", desc: "Planning de production communiqué au lancement et suivi jusqu'à la livraison." },
  { icon: Layers, title: "Flexibilité", desc: "Du prototype à la série récurrente, sans changement d'interlocuteur." },
  { icon: ShieldCheck, title: "Qualité d'exécution", desc: "Finitions soignées, ébavurage, traitements de surface sous-traités et suivis." },
];

const process = [
  { step: "01", title: "Réception des plans", desc: "Vous transmettez vos fichiers DXF, STEP ou PDF cotés." },
  { step: "02", title: "Étude technique", desc: "Analyse de faisabilité, choix du procédé, optimisation matière." },
  { step: "03", title: "Devis chiffré", desc: "Prix, délai et conditions détaillés sous 48 h ouvrées." },
  { step: "04", title: "Production", desc: "Découpe, pliage, usinage, soudure et contrôle en atelier." },
  { step: "05", title: "Contrôle & livraison", desc: "Contrôle dimensionnel, conditionnement et livraison sur site." },
];

const faq = [
  {
    q: "Quels sont vos délais de réponse et de production ?",
    a: "Le devis technique est transmis sous 48 h ouvrées après réception des plans. Les délais de production vont de 5 jours ouvrés pour un prototype simple à 3-4 semaines pour un ensemble mécano-soudé complexe.",
  },
  {
    q: "Quels formats de fichiers acceptez-vous ?",
    a: "DXF et DWG pour la découpe, STEP et IGES pour les pièces volumiques, PDF coté pour les plans de définition. Nous acceptons également une pièce échantillon à reproduire.",
  },
  {
    q: "Travaillez-vous les petites séries et les pièces unitaires ?",
    a: "Oui. Notre organisation est conçue pour absorber aussi bien une pièce unitaire de maintenance qu'une série récurrente de plusieurs milliers de pièces.",
  },
  {
    q: "Réalisez-vous la conception si je n'ai pas de plan ?",
    a: "Oui. Notre bureau d'études reprend votre cahier des charges ou votre croquis et établit les plans de fabrication avant validation.",
  },
  {
    q: "Quelles matières pouvez-vous transformer ?",
    a: "Acier au carbone, inox 304 et 316L, aluminium, acier galvanisé. D'autres matières sont possibles après étude de faisabilité.",
  },
  {
    q: "Livrez-vous en dehors du Maroc ?",
    a: "Oui, nous travaillons avec des donneurs d'ordre à l'export. Les conditions de transport sont précisées dans le devis.",
  },
];

function Landing() {
  return (
    <div className="min-h-screen bg-background">
      <Toaster />
      <Header />
      <main>
        <Hero />
        <Services />
        <Capacites />
        <Parc />
        <Benefices />
        <Realisations />
        <Process />
        <CtaTechnique />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        <a href="#top" className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center bg-primary font-display text-sm font-bold text-primary-foreground">
            BS
          </span>
          <span className="font-display text-lg font-semibold tracking-wide">BS Technique</span>
        </a>
        <nav className="hidden items-center gap-7 text-sm text-muted-foreground lg:flex">
          <a href="#services" className="transition-colors hover:text-foreground">Services</a>
          <a href="#capacites" className="transition-colors hover:text-foreground">Capacités</a>
          <a href="#parc" className="transition-colors hover:text-foreground">Parc machines</a>
          <a href="#realisations" className="transition-colors hover:text-foreground">Réalisations</a>
          <a href="#process" className="transition-colors hover:text-foreground">Process</a>
          <a href="#faq" className="transition-colors hover:text-foreground">FAQ</a>
        </nav>
        <Button asChild size="sm" className="font-display tracking-wide">
          <a href="#devis">Demander un devis</a>
        </Button>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden border-b border-border">
      <img
        src={heroLaser}
        alt="Découpe laser fibre d'une tôle d'acier en atelier"
        width={1920}
        height={1088}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0" style={{ background: "var(--gradient-hero)" }} />
      <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:py-32">
        <p className="label-tech">Sous-traitance industrielle — Maroc</p>
        <h1 className="mt-5 max-w-3xl font-display text-4xl leading-[1.05] font-semibold sm:text-5xl lg:text-6xl">
          Mécano-soudure, découpe laser et usinage CNC de précision
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
          Nous fabriquons vos pièces et ensembles métalliques à partir de vos plans : acier, inox et
          aluminium, tolérances jusqu'à ±0,02 mm, délais annoncés et tenus.
        </p>
        <div className="mt-9 flex flex-wrap gap-3">
          <Button asChild size="lg" className="font-display tracking-wide">
            <a href="#devis">
              Demander un devis <ArrowRight className="h-4 w-4" />
            </a>
          </Button>
          <Button asChild size="lg" variant="outline" className="font-display tracking-wide">
            <a href="#devis">
              <FileUp className="h-4 w-4" /> Envoyer vos plans
            </a>
          </Button>
        </div>
        <dl className="mt-14 grid max-w-3xl grid-cols-2 gap-px overflow-hidden border border-border bg-border sm:grid-cols-4">
          {[
            ["±0,02 mm", "Tolérance usinage"],
            ["20 mm", "Acier découpé"],
            ["48 h", "Réponse devis"],
            ["1 → 10 000", "Pièces par lot"],
          ].map(([value, label]) => (
            <div key={label} className="bg-card px-4 py-5">
              <dt className="font-display text-2xl font-semibold text-foreground">{value}</dt>
              <dd className="mt-1 font-mono text-[0.7rem] tracking-wider text-muted-foreground uppercase">
                {label}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function SectionHead({ tag, title, intro }: { tag: string; title: string; intro?: string }) {
  return (
    <div className="max-w-3xl">
      <p className="label-tech">{tag}</p>
      <h2 className="mt-4 font-display text-3xl font-semibold sm:text-4xl">{title}</h2>
      {intro ? <p className="mt-4 text-muted-foreground">{intro}</p> : null}
    </div>
  );
}

function Services() {
  return (
    <section id="services" className="surface-grid border-b border-border">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <SectionHead
          tag="Nos métiers"
          title="Quatre procédés, un seul interlocuteur"
          intro="De la tôle brute à l'ensemble mécano-soudé fini, toutes les opérations sont réalisées et coordonnées dans notre atelier."
        />
        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {services.map((s) => (
            <article key={s.title} className="panel group overflow-hidden rounded-lg">
              <div className="relative h-52 overflow-hidden">
                <img
                  src={s.image}
                  alt={s.title}
                  loading="lazy"
                  width={1024}
                  height={768}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent" />
              </div>
              <div className="p-6">
                <div className="flex items-center gap-3">
                  <s.icon className="h-5 w-5 text-primary" />
                  <h3 className="font-display text-xl font-semibold">{s.title}</h3>
                </div>
                <p className="mt-3 text-sm text-muted-foreground">{s.desc}</p>
                <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                  {s.specs.map((spec) => (
                    <li key={spec} className="flex items-center gap-2 font-mono text-xs text-steel-foreground">
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-primary" />
                      {spec}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Capacites() {
  return (
    <section id="capacites" className="border-b border-border bg-steel">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <SectionHead
          tag="Capacités techniques"
          title="Les données dont votre bureau d'études a besoin"
        />
        <div className="mt-12 grid gap-px overflow-hidden border border-border bg-border md:grid-cols-2 lg:grid-cols-3">
          {capacites.map((c) => (
            <div key={c.label} className="bg-card p-6">
              <c.icon className="h-5 w-5 text-primary" />
              <h3 className="mt-4 font-display text-lg font-semibold">{c.label}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{c.value}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Parc() {
  return (
    <section id="parc" className="border-b border-border">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:items-center">
        <div>
          <SectionHead
            tag="Parc machines"
            title="Un atelier équipé pour tenir les cadences"
            intro="Nos moyens de production couvrent l'ensemble de la chaîne : débit, mise en forme, usinage et assemblage."
          />
          <ul className="mt-10 divide-y divide-border border-y border-border">
            {parc.map((m) => (
              <li key={m.name} className="flex items-start gap-4 py-4">
                <Cog className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <div>
                  <p className="font-display text-base font-semibold">{m.name}</p>
                  <p className="font-mono text-xs text-muted-foreground">{m.detail}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <img
          src={cnc}
          alt="Centre d'usinage CNC en production"
          loading="lazy"
          width={1024}
          height={768}
          className="panel h-full max-h-[540px] w-full rounded-lg object-cover"
        />
      </div>
    </section>
  );
}

function Benefices() {
  return (
    <section className="border-b border-border bg-steel">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <SectionHead tag="Pourquoi BS Technique" title="Un sous-traitant que vos plannings peuvent suivre" />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {benefices.map((b) => (
            <div key={b.title} className="panel rounded-lg p-6">
              <b.icon className="h-6 w-6 text-primary" />
              <h3 className="mt-4 font-display text-lg font-semibold">{b.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{b.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Realisations() {
  const items = [
    { img: pieces, title: "Pièces usinées de précision", detail: "Inox 316L & aluminium — tolérance ±0,02 mm" },
    { img: soudure, title: "Châssis mécano-soudés", detail: "Acier S355 — contrôle géométrique après soudure" },
    { img: heroLaser, title: "Tôlerie découpée laser", detail: "Séries de platines acier 8 mm — ±0,1 mm" },
  ];
  return (
    <section id="realisations" className="border-b border-border">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <SectionHead
          tag="Réalisations"
          title="Exemples de pièces et d'ensembles produits"
          intro="Projets représentatifs de notre activité pour l'agroalimentaire, l'automobile et la maintenance industrielle."
        />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {items.map((it) => (
            <figure key={it.title} className="panel overflow-hidden rounded-lg">
              <img
                src={it.img}
                alt={it.title}
                loading="lazy"
                width={1024}
                height={768}
                className="h-56 w-full object-cover"
              />
              <figcaption className="p-5">
                <p className="font-display text-base font-semibold">{it.title}</p>
                <p className="mt-1 font-mono text-xs text-muted-foreground">{it.detail}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function Process() {
  return (
    <section id="process" className="surface-grid border-b border-border bg-steel">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <SectionHead tag="Process" title="Du plan à la livraison" />
        <ol className="mt-12 grid gap-px overflow-hidden border border-border bg-border lg:grid-cols-5">
          {process.map((p) => (
            <li key={p.step} className="bg-card p-6">
              <span className="font-mono text-xs tracking-widest text-primary">{p.step}</span>
              <h3 className="mt-3 font-display text-lg font-semibold">{p.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{p.desc}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function CtaTechnique() {
  return (
    <section className="border-b border-border bg-primary/10">
      <div className="mx-auto flex max-w-7xl flex-col items-start gap-6 px-4 py-14 sm:px-6 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h2 className="font-display text-2xl font-semibold sm:text-3xl">
            Envoyez vos plans, recevez un devis chiffré sous 48 h
          </h2>
          <p className="mt-2 text-muted-foreground">
            DXF, DWG, STEP, IGES ou PDF coté — analyse de faisabilité incluse.
          </p>
        </div>
        <Button asChild size="lg" className="font-display tracking-wide">
          <a href="#devis">
            <FileUp className="h-4 w-4" /> Envoyer vos plans
          </a>
        </Button>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="border-b border-border">
      <div className="mx-auto max-w-4xl px-4 py-20 sm:px-6">
        <SectionHead tag="FAQ" title="Questions fréquentes" />
        <Accordion type="single" collapsible className="mt-10">
          {faq.map((f) => (
            <AccordionItem key={f.q} value={f.q}>
              <AccordionTrigger className="text-left font-display text-base tracking-wide uppercase">
                {f.q}
              </AccordionTrigger>
              <AccordionContent className="text-sm text-muted-foreground">{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="devis" className="bg-steel">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <SectionHead
            tag="Demande de devis"
            title="Parlons de votre pièce"
            intro="Renseignez votre besoin et joignez vos fichiers : notre bureau d'études revient vers vous avec un chiffrage et un délai."
          />
          <ul className="mt-10 space-y-5 text-sm">
            <li className="flex items-center gap-3">
              <Phone className="h-4 w-4 text-primary" />
              <a href="tel:+212000000000" className="hover:text-primary">+212 (0)5 00 00 00 00</a>
            </li>
            <li className="flex items-center gap-3">
              <Mail className="h-4 w-4 text-primary" />
              <a href="mailto:contact@bstechnique.ma" className="hover:text-primary">
                contact@bstechnique.ma
              </a>
            </li>
            <li className="flex items-center gap-3">
              <MapPin className="h-4 w-4 text-primary" />
              Zone industrielle — Maroc
            </li>
            <li className="flex items-center gap-3">
              <Truck className="h-4 w-4 text-primary" />
              Livraison Maroc et export
            </li>
            <li className="flex items-center gap-3">
              <Scissors className="h-4 w-4 text-primary" />
              Devis technique gratuit
            </li>
          </ul>
        </div>
        <DevisForm />
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-8 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p className="font-display tracking-wide text-foreground">
          BS Technique — Mécano-soudure · Découpe laser · Usinage CNC
        </p>
        <p className="font-mono text-xs">© {new Date().getFullYear()} BS Technique. Maroc.</p>
      </div>
    </footer>
  );
}
