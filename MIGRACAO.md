# Migração do Lovable para Supabase próprio

Banco: projeto Supabase `gestao-motoca-pro` (dlffxgwvfxafznyadnbq, sa-east-1). Migrações: `supabase/migrations` (base) + `drizzle/migrations` (0000–0043), mais o endurecimento de funções (revoga `anon`).

## Rodar local
```
npm install --legacy-peer-deps
cp .env.example .env   # preencha os segredos
npm run dev            # http://localhost:3000
bun test               # 156 testes
npx vite build         # gera .output (node server)
```

## O que foi trocado
| Antes (Lovable) | Agora |
|---|---|
| `@lovable.dev/vite-tanstack-config` | `vite.config.ts` com tanstackStart + nitro |
| Login Google via Lovable Cloud | `supabase.auth.signInWithOAuth` |
| E-mails de auth via `@lovable.dev/email-js` | Auth Hook "Send Email" → `/api/public/auth-email-hook` + Resend |
| `LOVABLE_API_KEY` (IA) | `OPENAI_API_KEY` (`AI_INSIGHTS_MODEL`) |
| `LOVABLE_CRON_SECRET` | `CRON_SECRET` |
| Telemetria de erro do editor | `src/lib/error-reporting.ts` |

## Passos manuais (painel Supabase / provedores)
1. **Auth → URL Configuration:** Site URL e Redirect URLs (`/auth/callback`, `/auth/confirm`, `/reset-password`).
2. **Auth → Providers → Google:** Client ID/Secret do Google Cloud; redirect do Google = `https://dlffxgwvfxafznyadnbq.supabase.co/auth/v1/callback`.
3. **Auth → Hooks → Send Email:** HTTPS apontando para `https://SEU-DOMINIO/api/public/auth-email-hook`; copie o segredo para `SEND_EMAIL_HOOK_SECRET`.
4. **Resend:** verificar domínio, criar `RESEND_API_KEY`.
5. **Segredos do servidor:** `SUPABASE_SERVICE_ROLE_KEY` e as 8 variáveis `CAKTO_*`.
6. **Cakto:** apontar o webhook para `https://SEU-DOMINIO/api/public/cakto-webhook` só no dia da troca.
7. **Primeiro admin:** inserir em `public.user_roles` (role `admin`) o usuário desejado.
8. **Hospedagem e domínio:** ainda não definidos. `nitro()` gera um servidor Node; para Cloudflare/Vercel defina o preset do Nitro.

## Hostinger (Node.js Web App)
Planos: Business Web Hosting ou Cloud (Startup/Professional/Enterprise).
hPanel → Websites → Add Website → Node.js web app → GitHub → repositório `rxcke/Gestaomotocapro`, branch `independente-supabase` (depois `main`).
- Node: 22 ou superior
- Build command: `npm install --legacy-peer-deps && npm run build`
- Start command / entry file: `node .output/server/index.mjs` (script `npm start`)
- Variáveis de ambiente: todas as de `.env.example` no painel (a porta vem do `PORT` da Hostinger).
- Domínio: apontar `gestaomotocapro.com.br` só depois de testar no endereço temporário da Hostinger.
