import { createFileRoute } from "@tanstack/react-router";
import { LandingPage } from "@/components/LandingPage";

// Landing completa (com plano) guardada em espera até o lançamento. Fora do Google.
export const Route = createFileRoute("/lancamento")({
  head: () => ({
    meta: [{ title: "Gestão Motoca Pro" }, { name: "robots", content: "noindex, nofollow" }],
  }),
  component: LandingPage,
});
