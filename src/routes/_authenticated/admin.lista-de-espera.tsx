import { useMemo } from "react";
import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { Download, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { LoadingBlock, PageTitle } from "@/components/glass";
import { AdminEmpty, AdminError } from "@/components/admin/Shared";
import { supabase } from "@/integrations/supabase/client";
import { displayProfilePhone } from "@/lib/phone";

type Lead = { id: string; created_at: string; name: string; whatsapp: string; city: string | null; apps: string | null; pain: string | null; source: string | null };

const leadsQuery = queryOptions({
  queryKey: ["admin", "waitlist"],
  staleTime: 15_000,
  queryFn: async (): Promise<Lead[]> => {
    const from = supabase.from as unknown as (t: string) => {
      select: (c: string) => { order: (c: string, o: { ascending: boolean }) => { limit: (n: number) => Promise<{ data: Lead[] | null; error: unknown }> } };
    };
    const { data, error } = await from("waitlist_leads").select("*").order("created_at", { ascending: false }).limit(2000);
    if (error) throw error;
    return data ?? [];
  },
});

export const Route = createFileRoute("/_authenticated/admin/lista-de-espera")({
  loader: ({ context }) => context.queryClient.ensureQueryData(leadsQuery),
  head: () => ({ meta: [{ title: "Lista de espera — Administração · Gestão Motoca Pro" }, { name: "robots", content: "noindex" }] }),
  pendingComponent: () => <LoadingBlock label="Carregando lista de espera..." />,
  errorComponent: () => <AdminError title="Não foi possível carregar a lista de espera" />,
  component: WaitlistAdminPage,
});

function top(items: string[]): { label: string; n: number }[] {
  const m = new Map<string, number>();
  for (const i of items) m.set(i, (m.get(i) ?? 0) + 1);
  return [...m.entries()].map(([label, n]) => ({ label, n })).sort((a, b) => b.n - a.n).slice(0, 5);
}

function csvCell(v: string | null) {
  const t = (v ?? "").replace(/"/g, '""');
  return /^[=+\-@]/.test(t) ? `"'${t}"` : `"${t}"`;
}

function WaitlistAdminPage() {
  const { data } = useSuspenseQuery(leadsQuery);
  const pains = useMemo(() => top(data.map((l) => l.pain ?? "").filter(Boolean)), [data]);
  const apps = useMemo(() => top(data.flatMap((l) => (l.apps ?? "").split(", ").filter(Boolean))), [data]);
  const cities = useMemo(() => top(data.map((l) => (l.city ?? "").trim()).filter(Boolean)), [data]);

  function exportCsv() {
    const head = ["Data", "Nome", "WhatsApp", "Cidade", "Apps", "Maior dor", "Origem"];
    const rows = data.map((l) => [new Date(l.created_at).toLocaleString("pt-BR"), l.name, l.whatsapp, l.city, l.apps, l.pain, l.source].map((v) => csvCell(v ?? "")).join(","));
    const blob = new Blob(["﻿" + [head.map((h) => csvCell(h)).join(","), ...rows].join("\n")], { type: "text/csv;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `lista-de-espera-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(a.href);
  }

  const Rank = ({ title, items }: { title: string; items: { label: string; n: number }[] }) => (
    <div className="rounded-2xl border border-border bg-card/60 p-4">
      <p className="text-xs font-bold tracking-wide text-muted-foreground uppercase">{title}</p>
      <ul className="mt-3 space-y-2 text-sm">
        {items.length ? items.map((i) => (
          <li key={i.label} className="flex items-start justify-between gap-3"><span>{i.label}</span><span className="font-bold text-accent">{i.n}</span></li>
        )) : <li className="text-muted-foreground">Sem dados ainda</li>}
      </ul>
    </div>
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <PageTitle title="Lista de espera" subtitle={`${data.length} ${data.length === 1 ? "interessado" : "interessados"} captados antes do lançamento.`} />
        {data.length ? <Button variant="outline" size="sm" onClick={exportCsv}><Download className="size-4" />Exportar CSV</Button> : null}
      </div>

      {data.length ? (
        <>
          <div className="grid gap-3 md:grid-cols-3">
            <Rank title="Maiores dores" items={pains} />
            <Rank title="Apps em que rodam" items={apps} />
            <Rank title="Cidades" items={cities} />
          </div>
          <div className="overflow-x-auto rounded-2xl border border-border">
            <table className="w-full min-w-[820px] text-left text-sm">
              <thead className="border-b border-border bg-card/60 text-xs text-muted-foreground uppercase">
                <tr><th className="px-4 py-3">Data</th><th className="px-4 py-3">Nome</th><th className="px-4 py-3">WhatsApp</th><th className="px-4 py-3">Cidade</th><th className="px-4 py-3">Apps</th><th className="px-4 py-3">Maior dor</th><th className="px-4 py-3">Origem</th></tr>
              </thead>
              <tbody>
                {data.map((l) => (
                  <tr key={l.id} className="border-b border-border/60 align-top last:border-0">
                    <td className="px-4 py-3 whitespace-nowrap text-muted-foreground">{new Date(l.created_at).toLocaleDateString("pt-BR")}</td>
                    <td className="px-4 py-3 font-medium">{l.name}</td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <a href={`https://wa.me/${l.whatsapp.replace(/\D/g, "")}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-accent hover:underline">
                        <MessageCircle className="size-4" />{displayProfilePhone(l.whatsapp)}
                      </a>
                    </td>
                    <td className="px-4 py-3">{l.city}</td>
                    <td className="px-4 py-3">{l.apps}</td>
                    <td className="px-4 py-3">{l.pain}</td>
                    <td className="px-4 py-3 text-muted-foreground">{l.source}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      ) : (
        <AdminEmpty label="Ainda não há cadastros. Quando alguém entrar pela página de captura, aparece aqui." />
      )}
    </div>
  );
}
