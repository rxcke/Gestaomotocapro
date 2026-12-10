import assert from "node:assert/strict";
import { test } from "node:test";
import { waitlistWhatsAppUrl } from "./waitlist-whatsapp";

test("monta o link do WhatsApp com os dados do cadastro", () => {
  const url = waitlistWhatsAppUrl({ name: " João ", city: "Fortaleza", apps: ["iFood", "Rappi"], pain: "Manutenção surpresa" });
  assert.equal(url.startsWith("https://wa.me/5531983662706?text="), true);
  const text = decodeURIComponent(url.split("?text=")[1] ?? "");
  assert.match(text, /Sou João, de Fortaleza/);
  assert.match(text, /iFood, Rappi/);
  assert.match(text, /Manutenção surpresa/);
});
