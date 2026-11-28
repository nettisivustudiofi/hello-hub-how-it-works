import { createFileRoute } from "@tanstack/react-router";
import { Check, Sparkles, RefreshCw, PenLine } from "lucide-react";
import { CtaBand, FormButton, PageHero, meta } from "@/components/site";

export const Route = createFileRoute("/palvelut")({
  head: () => meta("Palvelut – Nettisivustudio.fi", "Uudet nettisivut, sivujen uudistus ja muokkaukset yrityksille."),
  component: Palvelut,
});

const list = [
  {
    icon: Sparkles,
    title: "Uudet nettisivut",
    text: "Yritykselle kokonaan uudet sivut alusta loppuun, ilmeeltään selkeät ja toimivat myös puhelimella.",
    points: ["Oma ilme yrityksellesi", "Toimii puhelimella ja tietokoneella", "Yhteystiedot ja yhteydenottolomake"],
  },
  {
    icon: RefreshCw,
    title: "Sivujen uudistus",
    text: "Vanhat sivut uuteen asuun. Pidän sen, mikä toimii, ja päivitän loput nykyaikaiseksi.",
    points: ["Nykyaikainen ulkoasu", "Selkeämmät tekstit ja rakenne", "Nopeammin latautuvat sivut"],
  },
  {
    icon: PenLine,
    title: "Muokkaukset",
    text: "Tekstit, kuvat, yhteystiedot tai uusi osio. Pienet muutokset onnistuvat nopeasti ja edullisesti.",
    points: ["Tekstien ja kuvien vaihto", "Uudet osiot ja sivut", "Nopea toteutus"],
  },
];

function Palvelut() {
  return (
    <>
      <PageHero eyebrow="Palvelut" title="Yksinkertaisesti ja selkeästi." text="Ilman turhaa säätöä – valitse mitä tarvitset, tai kysy jos et ole varma." />
      <section className="mx-auto grid max-w-6xl gap-6 px-5 pb-10">
        {list.map(({ icon: I, title, text, points }) => (
          <div key={title} className="grid gap-6 rounded-3xl border border-border bg-card p-8 md:grid-cols-[auto_1fr_auto] md:items-center">
            <div className="grid size-14 place-items-center rounded-2xl bg-accent">
              <I className="size-7 text-accent-foreground" />
            </div>
            <div>
              <h2 className="text-2xl font-bold">{title}</h2>
              <p className="mt-2 text-muted-foreground">{text}</p>
              <ul className="mt-4 grid gap-2 sm:grid-cols-3">
                {points.map((p) => (
                  <li key={p} className="flex items-start gap-2 text-sm">
                    <Check className="mt-0.5 size-4 shrink-0 text-primary" /> {p}
                  </li>
                ))}
              </ul>
            </div>
            <FormButton variant="outline">Kysy tästä</FormButton>
          </div>
        ))}
      </section>
      <CtaBand />
    </>
  );
}
