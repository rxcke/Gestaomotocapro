import { useState, type FormEvent } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2, Fuel, Instagram, Loader2, PiggyBank, Wallet, Wrench } from "lucide-react";
import { Logo } from "@/components/Logo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { supabase } from "@/integrations/supabase/client";
import { formatBrazilianMobile, normalizeBrazilianMobile } from "@/lib/phone";
import { trackEvent } from "@/lib/tracking";
import { waitlistWhatsAppUrl } from "@/lib/waitlist-whatsapp";
import { cn } from "@/lib/utils";

const APPS = ["iFood", "Rappi", "99", "Loggi", "Uber Moto", "Particular", "Teleentrega", "Outro"] as const;
const PAINS = [
  "Não sei quanto lucro de verdade",
  "O dinheiro some e não sei para onde foi",
  "Manutenção surpresa",
  "Quero anotar tudo no fim do dia, rápido",
  "Rodo em vários apps e me perco nas contas",
] as const;

const BENEFITS = [
  { icon: Wallet, title: "Ganhos e gastos", text: "Registre o que entrou e o que saiu em poucos toques, no meio do corre." },
  { icon: Fuel, title: "Combustível", text: "Saiba quanto o abastecimento come do seu dia." },
  { icon: Wrench, title: "Manutenção", text: "Controle o custo para manter a moto rodando." },
  { icon: PiggyBank, title: "Quanto sobra", text: "O resultado real do seu trabalho, não só o valor recebido." },
] as const;

function chipClass(on: boolean) {
  return cn(
    "min-h-11 rounded-full border px-4 py-2 text-left text-sm font-medium transition-colors",
    on ? "border-accent bg-accent text-accent-foreground" : "border-border bg-background/40 text-muted-foreground hover:border-accent/60 hover:text-foreground",
  );
}

function SingleChips<T extends string>({ options, value, onChange, label }: { options: readonly T[]; value: T | ""; onChange: (v: T) => void; label: string }) {
  return (
    <div role="radiogroup" aria-label={label} className="flex flex-wrap gap-2">
      {options.map((o) => (
        <button key={o} type="button" role="radio" aria-checked={value === o} onClick={() => onChange(o)} className={chipClass(value === o)}>{o}</button>
      ))}
    </div>
  );
}

function MultiChips<T extends string>({ options, value, onChange, label }: { options: readonly T[]; value: T[]; onChange: (v: T[]) => void; label: string }) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-2">
      {options.map((o) => {
        const on = value.includes(o);
        return (
          <button key={o} type="button" aria-pressed={on} onClick={() => onChange(on ? value.filter((x) => x !== o) : [...value, o])} className={chipClass(on)}>{o}</button>
        );
      })}
    </div>
  );
}

function sourceFromUrl(): string | null {
  if (typeof window === "undefined") return null;
  const q = new URLSearchParams(window.location.search);
  const utm = [q.get("utm_source"), q.get("utm_medium"), q.get("utm_campaign")].filter(Boolean).join("/");
  const src = utm || q.get("ref") || (document.referrer ? new URL(document.referrer).hostname : "") || "direto";
  return src.slice(0, 100);
}

export function WaitlistPage() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");
  const [apps, setApps] = useState<(typeof APPS)[number][]>([]);
  const [pain, setPain] = useState<(typeof PAINS)[number] | "">("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);
  const [whatsappUrl, setWhatsappUrl] = useState("");

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    const whatsapp = normalizeBrazilianMobile(phone);
    if (name.trim().length < 2) return setError("Digite seu nome.");
    if (!whatsapp) return setError("Digite um WhatsApp válido, com DDD. Ex.: (11) 91234-5678.");
    if (city.trim().length < 2) return setError("Digite sua cidade.");
    if (apps.length === 0) return setError("Marque pelo menos um app em que você roda.");
    if (!pain) return setError("Escolha qual é a sua maior dor hoje.");
    setBusy(true);
    try {
      const { error: err } = await (supabase.rpc as unknown as (fn: string, args: Record<string, unknown>) => Promise<{ error: unknown }>)("join_waitlist", {
        _name: name.trim(),
        _whatsapp: whatsapp,
        _city: city.trim(),
        _apps: apps.join(", "),
        _pain: pain,
        _source: sourceFromUrl(),
      });
      if (err) throw err;
      trackEvent("Lead", { content_name: "Lista de espera" });
      const url = waitlistWhatsAppUrl({ name, city, apps, pain });
      setWhatsappUrl(url);
      setDone(true);
      window.setTimeout(() => window.location.assign(url), 1800);
    } catch {
      setError("Não deu para enviar agora. Tente de novo em instantes.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="dark min-h-dvh overflow-x-clip bg-background text-foreground selection:bg-accent selection:text-accent-foreground">
      <header className="border-b border-border">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
          <Logo />
          <Button asChild variant="ghost" className="h-11 rounded-full text-sm">
            <Link to="/auth">Já tenho conta</Link>
          </Button>
        </div>
      </header>

      <main>
        <section className="relative overflow-hidden">
          <div className="lp-grid pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
          <div className="lp-glow pointer-events-none absolute top-1/3 left-1/2 size-[520px] -translate-x-1/2 lg:left-[75%]" aria-hidden="true" />
          <div className="relative mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16 lg:py-20">
            <div>
              <p className="inline-flex items-center rounded-full border border-accent/40 bg-accent/10 px-3 py-1 text-xs font-bold tracking-wide text-accent uppercase">Em breve · Lista de espera</p>
              <h1 className="font-display mt-5 text-4xl leading-[1.05] font-extrabold text-balance sm:text-5xl lg:text-6xl">
                Você trabalha o dia inteiro. <span className="text-accent">Mas sabe quanto realmente sobra?</span>
              </h1>
              <p className="mt-5 max-w-xl text-base text-muted-foreground sm:text-lg">
                O Gestão Motoca Pro é o app para quem vive sobre duas rodas controlar ganhos, gastos, combustível e manutenção, e descobrir o lucro de verdade. Estamos finalizando o lançamento. Deixe seu contato para ser avisado primeiro.
              </p>
              <ul className="mt-8 grid gap-4 sm:grid-cols-2">
                {BENEFITS.map(({ icon: Icon, title, text }) => (
                  <li key={title} className="flex gap-3">
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-accent/15 text-accent"><Icon className="size-5" aria-hidden="true" /></span>
                    <div>
                      <p className="font-semibold">{title}</p>
                      <p className="text-sm text-muted-foreground">{text}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div id="entrar-na-lista" className="rounded-3xl border border-border bg-card/80 p-5 shadow-2xl backdrop-blur sm:p-7">
              {done ? (
                <div className="py-6 text-center" role="status">
                  <CheckCircle2 className="mx-auto size-14 text-accent" aria-hidden="true" />
                  <h2 className="font-display mt-4 text-2xl font-bold">Você está na lista!</h2>
                  <p className="mt-2 text-muted-foreground">Abrindo o nosso WhatsApp para você falar com a gente. Se não abrir sozinho, toque no botão abaixo.</p>
                  <Button asChild className="mt-6 h-14 w-full rounded-full text-base font-bold">
                    <a href={whatsappUrl}>Abrir o WhatsApp <ArrowRight /></a>
                  </Button>
                  <Button asChild variant="ghost" className="mt-2 h-12 rounded-full">
                    <a href="https://www.instagram.com/gestaomotocapro/" target="_blank" rel="noreferrer"><Instagram /> Siga no Instagram</a>
                  </Button>
                </div>
              ) : (
                <form onSubmit={onSubmit} noValidate className="space-y-5">
                  <div>
                    <h2 className="font-display text-2xl font-bold">Quero ser avisado do lançamento</h2>
                    <p className="mt-1 text-sm text-muted-foreground">Leva menos de 1 minuto. Sem compromisso e sem cobrança.</p>
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="wl-name" className="text-sm font-semibold">Seu nome</label>
                    <Input id="wl-name" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} maxLength={100} className="h-12" placeholder="Como te chamam" />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="wl-phone" className="text-sm font-semibold">WhatsApp</label>
                    <Input id="wl-phone" inputMode="tel" autoComplete="tel-national" value={phone} onChange={(e) => setPhone(formatBrazilianMobile(e.target.value))} className="h-12" placeholder="(11) 91234-5678" />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="wl-city" className="text-sm font-semibold">Sua cidade</label>
                    <Input id="wl-city" autoComplete="address-level2" value={city} onChange={(e) => setCity(e.target.value)} maxLength={100} className="h-12" placeholder="Ex.: Fortaleza" />
                  </div>
                  <fieldset className="space-y-2">
                    <legend className="text-sm font-semibold">Em qual app você roda? <span className="font-normal text-muted-foreground">(pode marcar mais de um)</span></legend>
                    <MultiChips options={APPS} value={apps} onChange={setApps} label="Apps em que você roda" />
                  </fieldset>
                  <fieldset className="space-y-2">
                    <legend className="text-sm font-semibold">Qual é a sua maior dor hoje?</legend>
                    <SingleChips options={PAINS} value={pain} onChange={setPain} label="Maior dor hoje" />
                  </fieldset>
                  {error ? <p role="alert" className="rounded-xl border border-destructive/50 bg-destructive/10 px-3 py-2 text-sm text-destructive">{error}</p> : null}
                  <Button type="submit" disabled={busy} className="h-14 w-full rounded-full text-base font-bold">
                    {busy ? <Loader2 className="animate-spin" /> : <>Entrar na lista de espera <ArrowRight /></>}
                  </Button>
                  <p className="text-xs text-muted-foreground">
                    Ao enviar, você aceita receber avisos do lançamento por WhatsApp. Usamos seus dados só para isso, conforme a <Link to="/privacidade" className="underline">política de privacidade</Link>.
                  </p>
                </form>
              )}
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 py-6 text-sm text-muted-foreground sm:flex-row sm:px-6">
          <p>© Gestão Motoca Pro · Juntos, fortalecendo quem vive sobre duas rodas.</p>
          <div className="flex items-center gap-4">
            <a href="https://www.instagram.com/gestaomotocapro/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 hover:text-foreground"><Instagram className="size-4" /> @gestaomotocapro</a>
            <Link to="/privacidade" className="hover:text-foreground">Privacidade</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
