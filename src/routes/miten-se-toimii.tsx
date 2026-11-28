import { createFileRoute } from "@tanstack/react-router";
import { CtaBand, PageHero, meta } from "@/components/site";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export const Route = createFileRoute("/miten-se-toimii")({
  head: () => meta("Miten se toimii – Nettisivustudio.fi", "Ota yhteyttä, katso ilmainen luonnos ja saa sivut valmiiksi nopeasti."),
  component: How,
});

const steps = [
  { title: "Ota yhteyttä", text: "Kerro lyhyesti yrityksestäsi ja siitä, mitä sivuilta tarvitset. Lomake, sähköposti tai Facebook – mikä vain sopii." },
  { title: "Katso luonnos", text: "Näytän ilmaiseksi, miltä sivut suunnilleen näyttäisivät. Luonnos ei sido sinua mihinkään." },
  { title: "Sivut valmiiksi", text: "Jos luonnos miellyttää, viimeistelen sivut nopealla aikataululla ja teen tarvittavat muutokset." },
];

const faq = [
  { q: "Maksaako luonnos jotain?", a: "Ei. Suuntaa antava luonnos on ilmainen, eikä se sitouta sinua mihinkään." },
  { q: "Mitä minun pitää valmistella?", a: "Riittää, että kerrot yrityksestäsi ja toiveistasi. Logo, kuvat ja tekstit auttavat, mutta niitä voidaan miettiä yhdessä." },
  { q: "Toimivatko sivut puhelimella?", a: "Kyllä. Kaikki sivut tehdään toimimaan sekä puhelimella että tietokoneella." },
  { q: "Voinko vain muokata vanhoja sivujani?", a: "Totta kai. Pienetkin muutokset, kuten tekstien tai kuvien vaihto, onnistuvat." },
];

function How() {
  return (
    <>
      <PageHero eyebrow="Miten se toimii" title="Kolme askelta valmiisiin sivuihin." text="Nopea aikataulu ja selkeä eteneminen – tiedät koko ajan, missä mennään." />
      <section className="mx-auto max-w-6xl px-5 pb-16">
        <ol className="grid gap-5 md:grid-cols-3">
          {steps.map((s, i) => (
            <li key={s.title} className="relative rounded-3xl border border-border bg-card p-8">
              <span className="inline-grid size-10 place-items-center rounded-lg bg-secondary font-bold text-secondary-foreground">{i + 1}</span>
              <h2 className="mt-4 text-2xl font-bold">{s.title}</h2>
              <p className="mt-2 text-muted-foreground">{s.text}</p>
            </li>
          ))}
        </ol>
      </section>
      <section className="mx-auto max-w-3xl px-5 py-10">
        <h2 className="text-3xl font-bold md:text-4xl">Usein kysyttyä</h2>
        <Accordion type="single" collapsible className="mt-6">
          {faq.map((f) => (
            <AccordionItem key={f.q} value={f.q}>
              <AccordionTrigger className="text-left text-base">{f.q}</AccordionTrigger>
              <AccordionContent className="text-muted-foreground">{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>
      <CtaBand />
    </>
  );
}
