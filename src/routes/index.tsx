import { createFileRoute } from "@tanstack/react-router";
import { LandingPage } from "@/components/LandingPage";
import { WaitlistPage } from "@/components/WaitlistPage";
import { LAUNCH_OPEN } from "@/lib/launch";

const TITLE = LAUNCH_OPEN ? "Gestão Motoca Pro | Controle seus ganhos, gastos e lucro" : "Gestão Motoca Pro | Em breve: entre na lista de espera";
const DESC = LAUNCH_OPEN
  ? "Controle seus ganhos, gastos, combustível, manutenção e metas em um só lugar."
  : "O app para quem vive de moto saber quanto realmente sobra. Entre na lista de espera.";

export const Route = createFileRoute("/")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: TITLE },
      {
        name: "description",
        content: !LAUNCH_OPEN
          ? "O app para quem vive de moto saber quanto realmente sobra. Entre na lista de espera e seja avisado primeiro no lançamento."
          : "Controle seus ganhos, gastos, combustível, manutenção e metas em um só lugar. O Gestão Motoca Pro ajuda motoboys e profissionais de moto a entender quanto realmente sobra.",
      },
      { property: "og:title", content: TITLE },
      {
        property: "og:description",
        content: "Controle seus ganhos, gastos, combustível, manutenção e metas em um só lugar.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://gestaomotocapro.com.br/" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESC },
    ],
    links: [{ rel: "canonical", href: "https://gestaomotocapro.com.br/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          name: "Gestão Motoca Pro",
          description: "Controle de ganhos, gastos, combustível, manutenção e metas para motoboys e profissionais de moto.",
          url: "https://gestaomotocapro.com.br/",
          applicationCategory: "FinanceApplication",
          operatingSystem: "Web",
          ...(LAUNCH_OPEN
            ? { offers: [{ "@type": "Offer", name: "Plano Único", price: "119.90", priceCurrency: "BRL", description: "12x de R$ 12,39 no cartão ou R$ 119,90 à vista, acesso por 12 meses" }] }
            : {}),
        }),
      },
    ],
  }),
  component: LAUNCH_OPEN ? LandingPage : WaitlistPage,
});
