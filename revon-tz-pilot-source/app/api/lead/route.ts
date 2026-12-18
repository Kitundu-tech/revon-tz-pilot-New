import { NextResponse } from "next/server";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const CONTACT_EMAIL = "sales@revonglobal.com";
const OFFER_TIER = "Free Pilot Training";

function str(v: unknown, max: number): string {
  return typeof v === "string" ? v.trim().slice(0, max) : "";
}

function looksLikeUrl(v: string): boolean {
  if (/\s/.test(v)) return false;
  return /^(https?:\/\/)?([a-z0-9-]+\.)+[a-z]{2,}(\/\S*)?$/i.test(v) || /^@[\w.]{2,}$/.test(v);
}

function normalizeUrl(v: string): string {
  if (v.startsWith("@")) return `https://instagram.com/${v.slice(1)}`;
  return /^https?:\/\//i.test(v) ? v : `https://${v}`;
}

function escapeHtml(s: string): string {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}

type Lead = { name: string; email: string; storeOrNiche: string; whatsapp: string };

async function createNotionLead(lead: Lead): Promise<boolean> {
  const key = process.env.NOTION_API_KEY;
  const db = process.env.NOTION_CRM_DB_ID;
  if (!key || !db) return false;

  const isUrl = looksLikeUrl(lead.storeOrNiche);
  const notes = [
    "Signed up via the free Revon Global Tanzania dropshipping pilot page.",
    "Confirmed: based in Tanzania and happy to share an honest review if they succeed.",
    isUrl ? null : `Experience / niche: ${lead.storeOrNiche}`,
    isUrl ? null : "(Input was not a URL, so “Store or Niche URL” was left empty.)",
  ]
    .filter(Boolean)
    .join("\n");

  const properties: Record<string, unknown> = {
    Name: { title: [{ text: { content: lead.name } }] },
    Email: { email: lead.email },
    Stage: { select: { name: "Lead" } },
    Source: { select: { name: "Website" } },
    "Offer Tier": { select: { name: OFFER_TIER } },
    Notes: { rich_text: [{ text: { content: notes.slice(0, 1900) } }] },
  };
  if (isUrl) properties["Store or Niche URL"] = { url: normalizeUrl(lead.storeOrNiche) };
  if (lead.whatsapp) properties["WhatsApp / Phone"] = { phone_number: lead.whatsapp };

  try {
    const res = await fetch("https://api.notion.com/v1/pages", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${key}`,
        "Notion-Version": "2022-06-28",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ parent: { database_id: db }, properties }),
    });
    if (!res.ok) {
      console.error("Notion lead create failed", res.status, await res.text().catch(() => ""));
      return false;
    }
    return true;
  } catch (err) {
    console.error("Notion lead create error", err);
    return false;
  }
}

async function sendWelcomeEmail(lead: { name: string; email: string }): Promise<boolean> {
  const key = process.env.RESEND_API_KEY;
  if (!key) return false;
  const from = process.env.RESEND_FROM_EMAIL || "Revon Global <sales@revonglobal.com>";
  const first = lead.name.split(/\s+/)[0] || "there";

  const text = [
    `Hi ${first},`,
    "",
    "Thanks for joining the free Revon Global Tanzania dropshipping pilot.",
    "",
    "We'll email you the next steps, WhatsApp community access, and how to sell verified in-stock products. Everything is free — nothing to buy.",
    "",
    "In the meantime, you can browse Revon Global at https://revonglobal.com.",
    `Questions? Reply to this email or write to ${CONTACT_EMAIL}.`,
    "",
    "— Revon Global · Tanzania Pilot",
  ].join("\n");

  const html = `<div style="font-family:Georgia,serif;color:#1c1f1d;max-width:560px;line-height:1.6">
<p>Hi ${escapeHtml(first)},</p>
<p>Thanks for joining the free Revon Global Tanzania dropshipping pilot.</p>
<p>We&apos;ll email you the next steps, WhatsApp community access, and how to sell verified in-stock products. Everything is free — nothing to buy.</p>
<p>In the meantime, you can browse Revon Global at <a href="https://revonglobal.com" style="color:#0f6b4f">revonglobal.com</a>.</p>
<p>Questions? Reply to this email or write to <a href="mailto:${CONTACT_EMAIL}" style="color:#0f6b4f">${CONTACT_EMAIL}</a>.</p>
<p style="color:#6f7672">— Revon Global · Tanzania Pilot</p>
</div>`;

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [lead.email],
        reply_to: CONTACT_EMAIL,
        subject: "Welcome to the free Revon Global Tanzania dropshipping pilot",
        text,
        html,
      }),
    });
    if (!res.ok) {
      console.error("Resend welcome email failed", res.status, await res.text().catch(() => ""));
      return false;
    }
    return true;
  } catch (err) {
    console.error("Resend welcome email error", err);
    return false;
  }
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request body." }, { status: 400 });
  }

  // Honeypot: bots that fill the hidden field get a quiet success.
  if (str(body.company, 200)) {
    return NextResponse.json({ ok: true, message: "Signup received." });
  }

  const name = str(body.name, 120);
  const email = str(body.email, 200).toLowerCase();
  const storeOrNiche = str(body.storeOrNiche, 300);
  const whatsapp = str(body.whatsapp, 30);
  const confirm = body.confirm === true || body.confirm === "on" || body.confirm === "true";

  const errors: Record<string, string> = {};
  if (name.length < 2) errors.name = "Please enter your full name.";
  if (!EMAIL_RE.test(email)) errors.email = "Please enter a valid email address.";
  if (storeOrNiche.length < 2) errors.storeOrNiche = "Please tell us about your experience, niche, or store.";
  if (whatsapp && !/^[+\d][\d\s()-]{6,29}$/.test(whatsapp)) errors.whatsapp = "Please enter a valid WhatsApp number.";
  if (!confirm) errors.confirm = "Please confirm that you are based in Tanzania and happy to share an honest review if you succeed.";

  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ ok: false, error: Object.values(errors)[0], errors }, { status: 400 });
  }

  const lead: Lead = { name, email, storeOrNiche, whatsapp };
  const notionSaved = await createNotionLead(lead);
  if (!notionSaved) {
    return NextResponse.json(
      {
        ok: false,
        error: "We couldn't save your application. Please try again, or email sales@revonglobal.com.",
      },
      { status: 502 },
    );
  }

  const welcomeEmailSent = await sendWelcomeEmail(lead);

  return NextResponse.json({
    ok: true,
    message: "Signup received. We'll email you the next steps shortly.",
    offerTier: OFFER_TIER,
    integrations: { notionSaved, welcomeEmailSent },
  });
}

export async function GET() {
  return NextResponse.json({
    ok: true,
    service: "Revon Global free Tanzania dropshipping pilot signup",
    configured: {
      notion: Boolean(process.env.NOTION_API_KEY && process.env.NOTION_CRM_DB_ID),
      email: Boolean(process.env.RESEND_API_KEY),
    },
  });
}
