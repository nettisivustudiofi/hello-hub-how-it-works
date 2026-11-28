import { createFileRoute } from "@tanstack/react-router";
import { Mail, Facebook } from "lucide-react";
import { ContactForm, EMAIL, FACEBOOK, MAILTO, PageHero, meta } from "@/components/site";

export const Route = createFileRoute("/yhteys")({
  head: () => meta("Yhteys – Nettisivustudio.fi", "Pyydä ilmainen luonnos lomakkeella, sähköpostilla tai Facebookissa."),
  component: Yhteys,
});

function Yhteys() {
  return (
    <>
      <PageHero eyebrow="Yhteys" title="Pyydä ilmainen luonnos." text="Valitse itsellesi sopivin tapa – vastaan mahdollisimman pian." />
      <section className="mx-auto grid max-w-6xl gap-8 px-5 pb-24 md:grid-cols-[1.3fr_1fr]">
        <div className="rounded-3xl border border-border bg-card p-8">
          <h2 className="text-2xl font-bold">Lähetä viesti</h2>
          <div className="mt-6"><ContactForm /></div>
        </div>
        <div className="grid content-start gap-4">
          <a href={MAILTO} className="group rounded-3xl bg-secondary p-8 text-secondary-foreground">
            <Mail className="size-8 text-primary" />
            <h2 className="mt-4 text-2xl font-bold">Sähköposti</h2>
            <p className="mt-1 break-all opacity-75 group-hover:opacity-100">{EMAIL}</p>
          </a>
          <a href={FACEBOOK} target="_blank" rel="noreferrer" className="group rounded-3xl border border-border bg-card p-8">
            <Facebook className="size-8 text-primary" />
            <h2 className="mt-4 text-2xl font-bold">Facebook</h2>
            <p className="mt-1 text-muted-foreground group-hover:text-foreground">facebook.com/nettisivustudiofi</p>
          </a>
          <div className="rounded-3xl border border-border bg-card p-6">
            <h2 className="text-sm font-semibold uppercase tracking-widest text-primary">Suorat linkit</h2>
            <ul className="mt-3 grid gap-2 text-sm">
              <li>
                <a href={MAILTO} className="break-all font-medium underline underline-offset-4 hover:text-primary">
                  {EMAIL}
                </a>
              </li>
              <li>
                <a href={FACEBOOK} target="_blank" rel="noreferrer" className="break-all font-medium underline underline-offset-4 hover:text-primary">
                  {FACEBOOK.replace("https://www.", "")}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
