import { Resend } from "resend";

// Public 2027 partner enquiry form (bemoreyoulive.com/2027). Emails each submission to Ben.
const resend = new Resend(process.env.RESEND_API_KEY);
const TO = "ben@tongueinteak.com";
const FROM = "BeMoreBS 2027 <enquiries@bemoreyoulive.com>";

const esc = (v: string) =>
  v.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
const line = (v: unknown, n = 200) => (typeof v === "string" ? v.replace(/\s+/g, " ").trim().slice(0, n) : "");
const text = (v: unknown, n = 3000) => (typeof v === "string" ? v.trim().slice(0, n) : "");
const list = (v: unknown) =>
  Array.isArray(v) ? v.filter((x): x is string => typeof x === "string").map((x) => line(x, 100)).slice(0, 20) : [];

export async function POST(req: Request) {
  let b: Record<string, unknown>;
  try {
    b = await req.json();
  } catch {
    return Response.json({ ok: false }, { status: 400 });
  }

  // Honeypot: bots fill the hidden "website" field. Pretend it worked.
  if (line(b.website)) return Response.json({ ok: true });

  const f = {
    name: line(b.name, 120),
    company: line(b.company, 120),
    role: line(b.role, 120),
    email: line(b.email, 200),
    whatsapp: line(b.whatsapp, 40),
    social: line(b.social, 200),
    takeaways: text(b.takeaways),
    goal: text(b.goal),
    audience: list(b.audience),
    shows: list(b.shows),
    ownEvents: line(b.ownEvents, 300),
    content: text(b.content),
    camera: line(b.camera, 100),
    budget: line(b.budget, 100),
    paidBefore: line(b.paidBefore, 100),
  };

  if (!f.name || !f.company || !f.goal || !f.budget || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) {
    return Response.json({ ok: false, error: "missing" }, { status: 400 });
  }

  const rows: [string, string][] = [
    ["Name", f.name],
    ["Company", f.company],
    ["Role", f.role],
    ["Email", f.email],
    ["WhatsApp", f.whatsapp],
    ["Instagram / website", f.social],
    ["Monthly budget", f.budget],
    ["Paid for content before", f.paidBefore],
    ["Key takeaways from 2026", f.takeaways],
    ["Their 2027 goal", f.goal],
    ["Who they want to reach", f.audience.join(", ")],
    ["Shows in 2027", f.shows.join(", ")],
    ["Their own events", f.ownEvents],
    ["Content and ads now", f.content],
    ["Happy on camera", f.camera],
  ];

  const html = `
  <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;background:#EDF5F4;padding:28px 24px;border-radius:12px;color:#0F2A2E">
    <p style="margin:0 0 6px;font-size:13px;color:#0E7C86;font-weight:bold">BeMoreBS 2027 enquiry form</p>
    <h1 style="margin:0 0 4px;font-size:24px;color:#073B42">${esc(f.company)}</h1>
    <p style="margin:0 0 20px;font-size:15px">${esc(f.name)}${f.role ? `, ${esc(f.role)}` : ""} &middot; budget <b>${esc(f.budget)}</b></p>
    <table style="width:100%;border-collapse:collapse;background:#fff;border-radius:10px">
      ${rows
        .filter(([, v]) => v)
        .map(
          ([k, v]) => `<tr>
        <td style="padding:10px 12px;border-bottom:1px solid #DCEBE9;font-size:13px;color:#4F6C6D;vertical-align:top;width:34%">${esc(k)}</td>
        <td style="padding:10px 12px;border-bottom:1px solid #DCEBE9;font-size:14px;white-space:pre-wrap">${esc(v)}</td>
      </tr>`,
        )
        .join("")}
    </table>
    <p style="margin:18px 0 0;font-size:13px;color:#4F6C6D">Hit reply to answer ${esc(f.name)} directly.</p>
  </div>`;

  const plain = rows
    .filter(([, v]) => v)
    .map(([k, v]) => `${k}: ${v}`)
    .join("\n\n");

  try {
    const { error } = await resend.emails.send({
      from: FROM,
      to: TO,
      replyTo: f.email,
      subject: `🛥️ 2027 enquiry: ${f.company} (${f.budget})`,
      html,
      text: plain,
    });
    if (error) {
      console.error("partner-enquiry resend error:", error);
      return Response.json({ ok: false }, { status: 502 });
    }
  } catch (err) {
    console.error("partner-enquiry send failed:", err);
    return Response.json({ ok: false }, { status: 502 });
  }

  return Response.json({ ok: true });
}
