import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Sparkles, RefreshCw, PenLine, Star, Smartphone, Zap, BadgeEuro } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CtaBand, FormButton, meta } from "@/components/site";

export const Route = createFileRoute("/")({
  head: () =>
    meta(
      "Nettisivustudio.fi – nettisivut yrityksellesi",
      "Teen yrityksille uudet nettisivut tai uudistan vanhat. Ilmainen luonnos ennen päätöstä.",
    ),
  component: Index,
});

const services = [
  { icon: Sparkles, title: "Uudet nettisivut", text: "Kokonaan uudet sivut alusta loppuun, selkeät ja toimivat myös puhelimella." },
  { icon: RefreshCw, title: "Sivujen uudistus", text: "Vanhat sivut uuteen asuun. Pidän sen, mikä toimii, ja päivitän loput." },
  { icon: PenLine, title: "Muokkaukset", text: "Tekstit, kuvat, yhteystiedot tai uusi osio – nopeasti ja edullisesti." },
];

// Esimerkkipalautteet: vaihda oikeisiin asiakaspalautteisiin, kun niitä tulee.
const reviews = [
  { text: "Esimerkkipalaute: Sivut valmistuivat nopeasti ja näyttävät tosi hyvältä puhelimella.", name: "Esimerkki – parturi-kampaamo" },
  { text: "Esimerkkipalaute: Ilmainen luonnos auttoi päättämään. Hinta oli selkeä alusta asti.", name: "Esimerkki – rakennusliike" },
  { text: "Esimerkkipalaute: Vanhat sivut uudistettiin, ja yhteydenottoja tulee nyt enemmän.", name: "Esimerkki – kahvila" },
];

function Index() {
  return (
    <>
      <section className="relative overflow-hidden">
        <div className="absolute -right-32 -top-32 size-[28rem] rounded-full bg-accent blur-3xl" aria-hidden />
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 pb-20 pt-16 md:grid-cols-[1.2fr_1fr] md:pt-24">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-sm">
              <span className="size-2 rounded-full bg-primary" /> Ilmainen luonnos ennen päätöstä
            </p>
            <h1 className="mt-6 text-5xl font-bold leading-[1.05] md:text-7xl">
              Nettisivut yrityksellesi <em className="text-primary">nopeasti</em> ja edullisesti.
            </h1>
            <p className="mt-6 max-w-xl text-lg text-muted-foreground">
              Teen yrityksille kokonaan uudet nettisivut tai uudistan olemassa olevia. Näytän ilmaiseksi
              suuntaa antavan luonnoksen siitä, miltä sivusi voisivat näyttää.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <FormButton>Pyydä ilmainen luonnos</FormButton>
              <Button asChild size="lg" variant="outline">
                <Link to="/miten-se-toimii">Miten se toimii <ArrowRight /></Link>
              </Button>
            </div>
          </div>
          <div className="relative" aria-hidden>
            <div className="rotate-2 rounded-2xl border border-border bg-card p-4 shadow-2xl">
              <div className="flex gap-1.5 pb-3">
                <span className="size-2.5 rounded-full bg-primary" />
                <span className="size-2.5 rounded-full bg-accent" />
                <span className="size-2.5 rounded-full bg-muted-foreground/30" />
              </div>
              <div className="space-y-3 rounded-xl bg-muted p-5">
                <div className="h-3 w-1/3 rounded bg-secondary" />
                <div className="h-8 w-4/5 rounded bg-foreground/80" />
                <div className="h-3 w-full rounded bg-muted-foreground/25" />
                <div className="h-3 w-2/3 rounded bg-muted-foreground/25" />
                <div className="h-9 w-32 rounded-full bg-primary" />
                <div className="grid grid-cols-3 gap-2 pt-2">
                  <div className="h-16 rounded-lg bg-card" />
                  <div className="h-16 rounded-lg bg-card" />
                  <div className="h-16 rounded-lg bg-card" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-card">
        <div className="mx-auto grid max-w-6xl gap-6 px-5 py-8 sm:grid-cols-3">
          {[
            { icon: Zap, t: "Nopea aikataulu" },
            { icon: Smartphone, t: "Toimii puhelimella" },
            { icon: BadgeEuro, t: "Edullinen hinta" },
          ].map(({ icon: I, t }) => (
            <div key={t} className="flex items-center gap-3 font-medium">
              <I className="size-5 text-primary" /> {t}
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="text-4xl font-bold md:text-5xl">Palvelut</h2>
          <Link to="/palvelut" className="flex items-center gap-1 font-medium text-primary">
            Kaikki palvelut <ArrowRight className="size-4" />
          </Link>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {services.map(({ icon: I, title, text }) => (
            <div key={title} className="rounded-2xl border border-border bg-card p-7 transition-shadow hover:shadow-lg">
              <div className="grid size-12 place-items-center rounded-xl bg-accent">
                <I className="size-6 text-accent-foreground" />
              </div>
              <h3 className="mt-5 text-xl font-bold">{title}</h3>
              <p className="mt-2 text-muted-foreground">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-muted py-20">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="text-4xl font-bold md:text-5xl">Asiakkaiden palautetta</h2>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {reviews.map((r) => (
              <figure key={r.name} className="rounded-2xl bg-card p-7">
                <div className="flex gap-0.5 text-primary">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="size-4 fill-current" />
                  ))}
                </div>
                <blockquote className="mt-4">{r.text}</blockquote>
                <figcaption className="mt-4 text-sm text-muted-foreground">{r.name}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
