import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { z } from "zod";
import { toast } from "sonner";
import { Mail, Facebook, Send, MessageSquare, Menu, X } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

export const EMAIL = "nettisivustudiofi@gmail.com";
export const FACEBOOK = "https://www.facebook.com/nettisivustudiofi";
export const MAILTO = `mailto:${EMAIL}?subject=${encodeURIComponent("Pyydän ilmaisen luonnoksen")}`;

const nav = [
  { to: "/", label: "Etusivu" },
  { to: "/palvelut", label: "Palvelut" },
  { to: "/miten-se-toimii", label: "Miten se toimii" },
  { to: "/yhteys", label: "Yhteys" },
] as const;

export function Logo() {
  return (
    <Link to="/" className="flex items-center gap-2.5 text-lg font-bold" aria-label="Nettisivustudio.fi">
      <LogoMark />
      <span>nettisivustudio<span className="text-primary">.fi</span></span>
    </Link>
  );
}

export function LogoMark() {
  return (
    <svg viewBox="0 0 140 140" className="size-9 shrink-0" aria-hidden>
      <rect width="140" height="140" rx="16" className="fill-secondary" />
      <path d="M38 108 V52 M38 74 Q38 52 62 52 Q86 52 86 76 V108" fill="none" className="stroke-secondary-foreground" strokeWidth="14" strokeLinecap="square" strokeLinejoin="round" />
      <rect x="98" y="94" width="14" height="14" className="fill-primary" />
    </svg>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <Logo />
        <nav className="hidden items-center gap-7 md:flex">
          {nav.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              activeProps={{ className: "text-foreground" }}
              activeOptions={{ exact: true }}
            >
              {n.label}
            </Link>
          ))}
          <FormButton size="sm">Pyydä luonnos</FormButton>
        </nav>
        <button
          className="md:hidden"
          aria-label={open ? "Sulje valikko" : "Avaa valikko"}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <nav className="flex flex-col gap-1 border-t border-border px-5 py-3 md:hidden">
          {nav.map((n) => (
            <Link key={n.to} to={n.to} onClick={() => setOpen(false)} className="py-2 font-medium">
              {n.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-3">
        <div>
          <div className="text-lg font-bold">
            nettisivustudio<span className="text-primary">.fi</span>
          </div>
          <p className="mt-3 text-sm opacity-70">
            Nettisivut yrityksille nopeasti ja edullisesti.
          </p>
        </div>
        <div className="flex flex-col gap-2 text-sm">
          {nav.map((n) => (
            <Link key={n.to} to={n.to} className="opacity-80 hover:opacity-100">
              {n.label}
            </Link>
          ))}
        </div>
        <div className="flex flex-col gap-3 text-sm">
          <a href={`mailto:${EMAIL}`} className="flex items-center gap-2 opacity-80 hover:opacity-100">
            <Mail className="size-4" /> {EMAIL}
          </a>
          <a href={FACEBOOK} target="_blank" rel="noreferrer" className="flex items-center gap-2 opacity-80 hover:opacity-100">
            <Facebook className="size-4" /> Facebook
          </a>
        </div>
      </div>
      <div className="border-t border-secondary-foreground/10 py-5 text-center text-xs opacity-60">
        © Nettisivustudio.fi
      </div>
      <FloatingFormButton />
    </footer>
  );
}

export function ContactLinks() {
  return (
    <div className="flex flex-wrap gap-3">
      <Button asChild variant="outline" size="lg">
        <a href={MAILTO}>
          <Mail /> Lähetä sähköpostia
        </a>
      </Button>
      <Button asChild variant="outline" size="lg">
        <a href={FACEBOOK} target="_blank" rel="noreferrer">
          <Facebook /> Facebook
        </a>
      </Button>
    </div>
  );
}

const schema = z.object({
  name: z.string().trim().min(1, "Kirjoita nimesi").max(100),
  email: z.string().trim().email("Tarkista sähköpostiosoite").max(255),
  company: z.string().trim().max(150),
  service: z.string().max(50),
  message: z.string().trim().min(1, "Kirjoita lyhyt viesti").max(2000),
});

const services = ["Uudet nettisivut", "Sivujen uudistus", "Muokkaukset", "En ole varma"];

export function ContactForm({ onDone }: { onDone?: () => void }) {
  const [service, setService] = useState(services[0]!);
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const parsed = schema.safeParse({
      name: fd.get("name") ?? "",
      email: fd.get("email") ?? "",
      company: fd.get("company") ?? "",
      service,
      message: fd.get("message") ?? "",
    });
    if (!parsed.success) {
      const errs: Record<string, string> = {};
      for (const i of parsed.error.issues) errs[String(i.path[0])] = i.message;
      setErrors(errs);
      return;
    }
    setErrors({});
    setSending(true);
    const { error } = await supabase.from("contact_requests").insert({
      ...parsed.data,
      company: parsed.data.company || null,
    });
    setSending(false);
    if (error) {
      toast.error("Lähetys ei onnistunut. Kokeile uudelleen tai laita sähköpostia.");
      return;
    }
    setSent(true);
    toast.success("Kiitos! Viestisi on vastaanotettu.");
    onDone?.();
  }

  if (sent) {
    return (
      <div className="rounded-2xl bg-accent/50 p-8 text-center">
        <h3 className="text-2xl font-bold">Kiitos viestistä!</h3>
        <p className="mt-2 text-muted-foreground">Palaan asiaan sähköpostitse.</p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="grid gap-4" noValidate>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Nimi" name="name" error={errors["name"]} />
        <Field label="Sähköposti" name="email" type="email" error={errors["email"]} />
      </div>
      <Field label="Yritys (vapaaehtoinen)" name="company" />
      <div className="grid gap-2">
        <Label>Mitä tarvitset?</Label>
        <div className="flex flex-wrap gap-2">
          {services.map((s) => (
            <button
              type="button"
              key={s}
              onClick={() => setService(s)}
              aria-pressed={service === s}
              className={`rounded-full border px-4 py-1.5 text-sm transition-colors ${
                service === s
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-card hover:border-primary"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>
      <div className="grid gap-2">
        <Label htmlFor="message">Kerro lyhyesti yrityksestäsi ja toiveistasi</Label>
        <Textarea id="message" name="message" rows={4} maxLength={2000} />
        {errors["message"] && <p className="text-sm text-destructive">{errors["message"]}</p>}
      </div>
      <Button type="submit" size="lg" disabled={sending}>
        <Send /> {sending ? "Lähetetään…" : "Lähetä viesti"}
      </Button>
    </form>
  );
}

function Field({ label, name, type = "text", error }: { label: string; name: string; type?: string; error?: string | undefined }) {
  return (
    <div className="grid gap-2">
      <Label htmlFor={name}>{label}</Label>
      <Input id={name} name={name} type={type} />
      {error && <p className="text-sm text-destructive">{error}</p>}
    </div>
  );
}

export function FormButton({ children, size = "lg", variant = "default" }: { children: React.ReactNode; size?: "sm" | "lg"; variant?: "default" | "outline" }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button size={size} variant={variant} onClick={() => setOpen(true)}>
        {children}
      </Button>
      <FormDialog open={open} onOpenChange={setOpen} />
    </>
  );
}

function FormDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (o: boolean) => void }) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="text-2xl">Pyydä ilmainen luonnos</DialogTitle>
          <DialogDescription>Täytä lomake, niin otan yhteyttä.</DialogDescription>
        </DialogHeader>
        <ContactForm />
      </DialogContent>
    </Dialog>
  );
}

function FloatingFormButton() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-5 right-5 z-40 flex items-center gap-2 rounded-full bg-primary px-5 py-3 font-medium text-primary-foreground shadow-xl transition-transform hover:scale-105"
      >
        <MessageSquare className="size-5" /> Ota yhteyttä
      </button>
      <FormDialog open={open} onOpenChange={setOpen} />
    </>
  );
}

export function PageHero({ eyebrow, title, text }: { eyebrow: string; title: string; text: string }) {
  return (
    <section className="mx-auto max-w-6xl px-5 pb-10 pt-16 md:pt-24">
      <p className="text-sm font-semibold uppercase tracking-widest text-primary">{eyebrow}</p>
      <h1 className="mt-3 max-w-3xl text-4xl font-bold md:text-6xl">{title}</h1>
      <p className="mt-5 max-w-2xl text-lg text-muted-foreground">{text}</p>
    </section>
  );
}

export function CtaBand() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-20">
      <div className="rounded-3xl bg-secondary px-8 py-14 text-secondary-foreground md:px-14">
        <h2 className="max-w-2xl text-3xl font-bold md:text-5xl">
          Katso ilmaiseksi, miltä sivusi voisivat näyttää.
        </h2>
        <p className="mt-4 max-w-xl opacity-75">
          Laita viestiä lomakkeella, sähköpostilla tai Facebookissa, niin sovitaan jatkosta.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <FormButton>Pyydä ilmainen luonnos</FormButton>
          <Button asChild size="lg" variant="outline" className="border-secondary-foreground/30 bg-transparent text-secondary-foreground hover:bg-secondary-foreground/10 hover:text-secondary-foreground">
            <a href={MAILTO}><Mail /> Sähköposti</a>
          </Button>
          <Button asChild size="lg" variant="outline" className="border-secondary-foreground/30 bg-transparent text-secondary-foreground hover:bg-secondary-foreground/10 hover:text-secondary-foreground">
            <a href={FACEBOOK} target="_blank" rel="noreferrer"><Facebook /> Facebook</a>
          </Button>
        </div>
      </div>
    </section>
  );
}

export function meta(title: string, description: string) {
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}
