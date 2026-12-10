import { useEffect, useState, type FormEvent } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Check, CheckCircle2, ChevronsUpDown, Fuel, Instagram, Loader2, PiggyBank, Wallet, Wrench } from "lucide-react";
import { Logo } from "@/components/Logo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Command, CommandEmpty, CommandInput, CommandItem, CommandList } from "@/components/ui/command";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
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

const TICKER = [
  "O APP DOS MOTOBOYS",
  "SAIBA QUANTO REALMENTE SOBRA",
  "FATURAMENTO NÃO É LUCRO",
  "CHEGA DE DINHEIRO QUE SOME",
  "GANHOS · GASTOS · COMBUSTÍVEL · MANUTENÇÃO",
  "FEITO PARA QUEM VIVE SOBRE DUAS RODAS",
] as const;

// Só mostra o contador quando já há gente suficiente (evita "0 pessoas na lista").
const MIN_COUNT_TO_SHOW = 10;

function Ticker() {
  const row = TICKER.map((t) => (
    <span key={t} className="flex items-center gap-6 px-6 text-sm font-extrabold tracking-wider whitespace-nowrap">
      {t}<span aria-hidden="true">◆</span>
    </span>
  ));
  return (
    <div className="overflow-hidden border-b border-black/20 bg-accent py-2.5 text-accent-foreground" role="marquee" aria-label={TICKER.join(". ")}>
      <div className="wl-marquee-track" aria-hidden="true">{row}{row}</div>
    </div>
  );
}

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

const UFS = ["AC", "AL", "AP", "AM", "BA", "CE", "DF", "ES", "GO", "MA", "MT", "MS", "MG", "PA", "PB", "PR", "PE", "PI", "RJ", "RN", "RS", "RO", "RR", "SC", "SP", "SE", "TO"] as const;
const cityCache = new Map<string, string[]>();

function useCities(uf: string) {
  const [cities, setCities] = useState<string[] | null>(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    setFailed(false);
    if (!uf) return setCities(null);
    const cached = cityCache.get(uf);
    if (cached) return setCities(cached);
    setCities(null);
    let off = false;
    fetch(`https://servicodados.ibge.gov.br/api/v1/localidades/estados/${uf}/municipios?orderBy=nome`)
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error("ibge"))))
      .then((rows: { nome: string }[]) => {
        const names = rows.map((x) => x.nome);
        cityCache.set(uf, names);
        if (!off) setCities(names);
      })
      .catch(() => { if (!off) setFailed(true); });
    return () => { off = true; };
  }, [uf]);
  return { cities, failed };
}

function CityPicker({ uf, value, onChange }: { uf: string; value: string; onChange: (v: string) => void }) {
  const { cities, failed } = useCities(uf);
  const [open, setOpen] = useState(false);
  if (failed) {
    return <Input id="wl-city" value={value} onChange={(e) => onChange(e.target.value)} maxLength={80} className="h-12" placeholder="Digite sua cidade" />;
  }
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button id="wl-city" type="button" variant="outline" role="combobox" aria-expanded={open} disabled={!uf || !cities} className="h-12 w-full justify-between rounded-md px-3 font-normal">
          <span className={cn("truncate", !value && "text-muted-foreground")}>{!uf ? "Escolha o estado primeiro" : !cities ? "Carregando cidades..." : value || "Selecione sua cidade"}</span>
          <ChevronsUpDown className="size-4 shrink-0 opacity-50" aria-hidden="true" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="dark w-[var(--radix-popover-trigger-width)] p-0" align="start">
        <Command>
          <CommandInput placeholder="Buscar cidade..." />
          <CommandList>
            <CommandEmpty>Nenhuma cidade encontrada.</CommandEmpty>
            {(cities ?? []).map((c) => (
              <CommandItem key={c} value={c} onSelect={() => { onChange(c); setOpen(false); }}>
                <Check className={cn("mr-2 size-4", value === c ? "opacity-100" : "opacity-0")} aria-hidden="true" />{c}
              </CommandItem>
            ))}
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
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
  const [uf, setUf] = useState("");
  const [city, setCity] = useState("");
  const [apps, setApps] = useState<(typeof APPS)[number][]>([]);
  const [pain, setPain] = useState<(typeof PAINS)[number] | "">("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);
  const [whatsappUrl, setWhatsappUrl] = useState("");
  const [count, setCount] = useState<number | null>(null);
  const [formVisible, setFormVisible] = useState(true);

  useEffect(() => {
    let off = false;
    (supabase.rpc as unknown as (fn: string) => Promise<{ data: number | null }>)("waitlist_count")
      .then(({ data }) => { if (!off && typeof data === "number") setCount(data); })
      .catch(() => undefined);
    const el = document.getElementById("entrar-na-lista");
    if (!el) return () => { off = true; };
    const io = new IntersectionObserver(([e]) => setFormVisible(!!e?.isIntersecting), { threshold: 0.15 });
    io.observe(el);
    return () => { off = true; io.disconnect(); };
  }, []);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    const whatsapp = normalizeBrazilianMobile(phone);
    if (name.trim().length < 2) return setError("Digite seu nome.");
    if (!whatsapp) return setError("Digite um WhatsApp válido, com DDD. Ex.: (11) 91234-5678.");
    if (!uf) return setError("Selecione o seu estado.");
    if (city.trim().length < 2) return setError("Selecione a sua cidade.");
    if (apps.length === 0) return setError("Marque pelo menos um app em que você roda.");
    if (!pain) return setError("Escolha qual é a sua maior dor hoje.");
    setBusy(true);
    try {
      const { error: err } = await (supabase.rpc as unknown as (fn: string, args: Record<string, unknown>) => Promise<{ error: unknown }>)("join_waitlist", {
        _name: name.trim(),
        _whatsapp: whatsapp,
        _city: `${city.trim()} - ${uf}`,
        _apps: apps.join(", "),
        _pain: pain,
        _source: sourceFromUrl(),
      });
      if (err) throw err;
      trackEvent("Lead", { content_name: "Lista de espera" });
      const url = waitlistWhatsAppUrl({ name, city: `${city.trim()} - ${uf}`, apps, pain });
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
      <Ticker />

      <main>
        <section className="relative overflow-hidden">
          <div className="lp-grid pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
          <div className="lp-glow pointer-events-none absolute top-1/3 left-1/2 size-[520px] -translate-x-1/2 lg:left-[75%]" aria-hidden="true" />
          <div className="relative mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16 lg:py-20">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-3 py-1.5 text-xs font-bold tracking-wide text-accent uppercase">
                <span className="wl-pulse size-2 rounded-full bg-accent" aria-hidden="true" />Lançamento em breve · quem entra na lista é avisado primeiro
              </p>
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
                    {count !== null && count >= MIN_COUNT_TO_SHOW ? (
                      <p className="mt-3 inline-flex items-center gap-2 rounded-full bg-accent/10 px-3 py-1.5 text-sm font-semibold text-accent">
                        <span className="wl-pulse size-2 rounded-full bg-accent" aria-hidden="true" />{count} motoboys já estão na lista
                      </p>
                    ) : null}
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="wl-name" className="text-sm font-semibold">Seu nome</label>
                    <Input id="wl-name" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} maxLength={100} className="h-12" placeholder="Como te chamam" />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="wl-phone" className="text-sm font-semibold">WhatsApp</label>
                    <Input id="wl-phone" inputMode="tel" autoComplete="tel-national" value={phone} onChange={(e) => setPhone(formatBrazilianMobile(e.target.value))} className="h-12" placeholder="(11) 91234-5678" />
                  </div>
                  <div className="grid grid-cols-[110px_1fr] gap-3">
                    <div className="space-y-2">
                      <label htmlFor="wl-uf" className="text-sm font-semibold">Estado</label>
                      <Select value={uf} onValueChange={(v) => { setUf(v); setCity(""); }}>
                        <SelectTrigger id="wl-uf" className="h-12"><SelectValue placeholder="UF" /></SelectTrigger>
                        <SelectContent className="dark">{UFS.map((u) => <SelectItem key={u} value={u}>{u}</SelectItem>)}</SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="wl-city" className="text-sm font-semibold">Sua cidade</label>
                      <CityPicker uf={uf} value={city} onChange={setCity} />
                    </div>
                  </div>
                  <fieldset className="space-y-2">
                    <legend className="text-sm font-semibold">Em qual app você roda? <span className="font-normal text-muted-foreground">(pode marcar mais de um)</span></legend>
                    <MultiChips options={APPS} value={apps} onChange={setApps} label="Apps em que você roda" />
                  </fieldset>
                  <div className="space-y-2">
                    <label htmlFor="wl-pain" className="text-sm font-semibold">Qual é a sua maior dor hoje?</label>
                    <Select value={pain} onValueChange={(v) => setPain(v as (typeof PAINS)[number])}>
                      <SelectTrigger id="wl-pain" className="h-auto min-h-12 py-2 text-left whitespace-normal"><SelectValue placeholder="Selecione uma opção" /></SelectTrigger>
                      <SelectContent className="dark">{PAINS.map((p) => <SelectItem key={p} value={p}>{p}</SelectItem>)}</SelectContent>
                    </Select>
                  </div>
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

      {!done && !formVisible ? (
        <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/95 p-3 backdrop-blur lg:hidden">
          <Button asChild className="h-12 w-full rounded-full text-base font-bold">
            <a href="#entrar-na-lista">Quero ser avisado do lançamento <ArrowRight /></a>
          </Button>
        </div>
      ) : null}

      <footer className="border-t border-border pb-16 lg:pb-0">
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
