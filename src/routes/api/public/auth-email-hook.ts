import * as React from "react";
import { render } from "@react-email/render";
import { createFileRoute } from "@tanstack/react-router";
import { Webhook } from "standardwebhooks";
import { SignupEmail } from "@/lib/email-templates/signup";
import { InviteEmail } from "@/lib/email-templates/invite";
import { MagicLinkEmail } from "@/lib/email-templates/magic-link";
import { RecoveryEmail } from "@/lib/email-templates/recovery";
import { EmailChangeEmail } from "@/lib/email-templates/email-change";
import { ReauthenticationEmail } from "@/lib/email-templates/reauthentication";
import { buildRecoveryConfirmUrl } from "@/lib/recovery-link";

// Supabase Auth "Send Email" hook (Authentication > Hooks > Send Email > HTTPS).
// Verifies the Standard Webhooks signature, renders the PT-BR templates and sends via Resend.
// Env: SEND_EMAIL_HOOK_SECRET (v1,whsec_...), RESEND_API_KEY, SUPABASE_URL, optional EMAIL_FROM, SITE_URL.
const SITE_NAME = "Gestão Motoca Pro";
const DEFAULT_SITE_URL = "https://gestaomotocapro.com.br";
const MAX_BODY_BYTES = 64 * 1024;

type HookPayload = {
  user: { email: string; new_email?: string | null };
  email_data: {
    token: string;
    token_hash: string;
    token_new?: string;
    token_hash_new?: string;
    redirect_to: string;
    email_action_type: string;
    site_url: string;
  };
};

const SUBJECTS: Record<string, string> = {
  signup: "Confirme seu e-mail",
  invite: "Você recebeu um convite",
  magiclink: "Seu link de acesso",
  recovery: "Redefina sua senha",
  email_change: "Confirme seu novo e-mail",
  reauthentication: "Seu código de verificação",
};

function verifyUrl(tokenHash: string, type: string, redirectTo: string): string {
  const base = (process.env["SUPABASE_URL"] ?? "").replace(/\/$/, "");
  const url = new URL(`${base}/auth/v1/verify`);
  url.searchParams.set("token", tokenHash);
  url.searchParams.set("type", type);
  if (redirectTo) url.searchParams.set("redirect_to", redirectTo);
  return url.toString();
}

function element(type: string, p: HookPayload, url: string, to: string): React.ReactElement | null {
  const siteUrl = process.env["SITE_URL"] ?? DEFAULT_SITE_URL;
  switch (type) {
    case "signup":
      return React.createElement(SignupEmail, { siteName: SITE_NAME, siteUrl, recipient: to, confirmationUrl: url });
    case "invite":
      return React.createElement(InviteEmail, { siteName: SITE_NAME, siteUrl, confirmationUrl: url });
    case "magiclink":
      return React.createElement(MagicLinkEmail, { siteName: SITE_NAME, confirmationUrl: url });
    case "recovery":
      return React.createElement(RecoveryEmail, {
        siteName: SITE_NAME,
        confirmationUrl: buildRecoveryConfirmUrl(url, p.email_data.token_hash) ?? url,
      });
    case "email_change":
      return React.createElement(EmailChangeEmail, {
        siteName: SITE_NAME,
        oldEmail: p.user.email,
        email: p.user.email,
        newEmail: p.user.new_email ?? "",
        confirmationUrl: url,
      });
    case "reauthentication":
      return React.createElement(ReauthenticationEmail, { token: p.email_data.token });
    default:
      return null;
  }
}

async function send(to: string, subject: string, html: string): Promise<void> {
  const apiKey = process.env["RESEND_API_KEY"];
  if (!apiKey) throw new Error("RESEND_API_KEY not configured");
  const from = process.env["EMAIL_FROM"] ?? `${SITE_NAME} <noreply@gestaomotocapro.com.br>`;
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from, to: [to], subject, html }),
  });
  if (!res.ok) throw new Error(`Resend ${res.status}`);
}

export const Route = createFileRoute("/api/public/auth-email-hook")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const secret = process.env["SEND_EMAIL_HOOK_SECRET"];
        if (!secret) return Response.json({ error: "not_configured" }, { status: 500 });

        const rawBody = await request.text();
        if (new TextEncoder().encode(rawBody).byteLength > MAX_BODY_BYTES) {
          return Response.json({ error: "payload_too_large" }, { status: 413 });
        }

        let payload: HookPayload;
        try {
          const wh = new Webhook(secret.replace(/^v1,whsec_/, ""));
          payload = wh.verify(rawBody, Object.fromEntries(request.headers)) as HookPayload;
        } catch {
          return Response.json({ error: "invalid_signature" }, { status: 401 });
        }

        const type = payload.email_data.email_action_type;
        const subject = SUBJECTS[type];
        if (!subject) return Response.json({ error: "unsupported_type" }, { status: 400 });

        // email_change may send one message to the old address and one to the new address.
        const targets: { to: string; hash: string }[] = [{ to: payload.user.email, hash: payload.email_data.token_hash }];
        if (type === "email_change" && payload.user.new_email && payload.email_data.token_hash_new) {
          targets.push({ to: payload.user.new_email, hash: payload.email_data.token_hash_new });
        }

        try {
          for (const t of targets) {
            const url = verifyUrl(t.hash, type, payload.email_data.redirect_to);
            const el = element(type, payload, url, t.to);
            if (!el) return Response.json({ error: "unsupported_type" }, { status: 400 });
            await send(t.to, subject, await render(el));
          }
        } catch (error) {
          console.error("[auth-email-hook] send failed", error instanceof Error ? error.message : error);
          return Response.json({ error: { http_code: 500, message: "email_send_failed" } }, { status: 500 });
        }
        return Response.json({});
      },
    },
  },
});
