"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import s from "./enquiry.module.css";

const AUDIENCE = ["Crew", "Captains", "Owners", "Charter guests", "Brokers and managers", "Other yacht businesses"];
// Matches Ben's 2027 show calendar in the partner invitation.
const SHOWS = [
  "Superyacht Tech Show (Feb)",
  "Palma (Apr)",
  "Cannes (Sep)",
  "Monaco (Sep)",
  "FLIBS (Oct)",
  "Dubai (Nov)",
  "METSTRADE (Nov)",
  "Antigua (Dec)",
  "Not sure yet",
];
const CAMERA = ["Yes, love it", "With a bit of encouragement", "We'd rather stay behind it"];
const BUDGET = ["Under £500", "£500 to £1,000", "£1,000 to £2,000", "£2,000 to £5,000", "Over £5,000", "Not set yet"];
const PAID = ["Yes, regularly", "Yes, once or twice", "Not yet"];

type Status = "idle" | "sending" | "error";

function Choices({ name, options, multi, required }: { name: string; options: string[]; multi?: boolean; required?: boolean }) {
  return (
    <div className={s.chips}>
      {options.map((o, i) => (
        <label key={o} className={s.chip}>
          <input
            type={multi ? "checkbox" : "radio"}
            name={name}
            value={o}
            id={`${name}-${i}`}
            required={required && !multi}
          />
          <span>{o}</span>
        </label>
      ))}
    </div>
  );
}

export default function EnquiryForm() {
  const [status, setStatus] = useState<Status>("idle");
  const router = useRouter();

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const one = (k: string) => String(fd.get(k) ?? "");
    const body = {
      name: one("name"),
      company: one("company"),
      role: one("role"),
      email: one("email"),
      whatsapp: one("whatsapp"),
      social: one("social"),
      goal: one("goal"),
      blocker: one("blocker"),
      audience: fd.getAll("audience").map(String),
      shows: fd.getAll("shows").map(String),
      ownEvents: one("ownEvents"),
      content: one("content"),
      camera: one("camera"),
      budget: one("budget"),
      paidBefore: one("paidBefore"),
      website: one("website"),
    };
    setStatus("sending");
    try {
      const res = await fetch("/api/partner-enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const json = await res.json().catch(() => ({ ok: false }));
      if (!res.ok || !json.ok) throw new Error("send failed");
      router.push("/2027/thanks");
    } catch {
      setStatus("error");
    }
  }

  return (
    <form className={s.form} onSubmit={submit}>
      <section className={s.block}>
        <h2>About you</h2>
        <div className={s.grid}>
          <label className={s.field}>
            <span>Your name *</span>
            <input id="name" name="name" required maxLength={120} autoComplete="name" />
          </label>
          <label className={s.field}>
            <span>Company *</span>
            <input id="company" name="company" required maxLength={120} autoComplete="organization" />
          </label>
          <label className={s.field}>
            <span>Your role</span>
            <input id="role" name="role" maxLength={120} placeholder="Founder, marketing manager..." />
          </label>
          <label className={s.field}>
            <span>Email *</span>
            <input id="email" name="email" type="email" required maxLength={200} autoComplete="email" />
          </label>
          <label className={s.field}>
            <span>WhatsApp number</span>
            <input id="whatsapp" name="whatsapp" type="tel" maxLength={40} autoComplete="tel" />
          </label>
          <label className={s.field}>
            <span>Instagram or website</span>
            <input id="social" name="social" maxLength={200} placeholder="@yourbrand" />
          </label>
        </div>
      </section>

      <section className={s.block}>
        <h2>Your 2027</h2>
        <label className={s.field}>
          <span>What would make 2027 a great year for your brand? *</span>
          <small>A number is perfect, like 5,000 app sign-ups, 20 charter bookings or 50 new stockists.</small>
          <textarea id="goal" name="goal" required rows={3} maxLength={3000} />
        </label>

        <label className={s.field}>
          <span>What&apos;s getting in the way of that right now?</span>
          <small>The thing you&apos;d fix tomorrow if you could.</small>
          <textarea id="blocker" name="blocker" rows={3} maxLength={3000} />
        </label>

        <div className={s.field} role="group" aria-labelledby="q-audience">
          <span id="q-audience">Who do you most want to reach?</span>
          <small>Pick as many as you like.</small>
          <Choices name="audience" options={AUDIENCE} multi />
        </div>

        <div className={s.field} role="group" aria-labelledby="q-shows">
          <span id="q-shows">Which yacht shows will you be at in 2027?</span>
          <Choices name="shows" options={SHOWS} multi />
          <small className={s.after}>Hosting your own events? Tell me where and roughly when.</small>
          <input id="ownEvents" name="ownEvents" maxLength={300} aria-label="Your own events" />
        </div>
      </section>

      <section className={s.block}>
        <h2>Where you&apos;re at</h2>
        <label className={s.field}>
          <span>What content are you putting out at the moment, and do you run any ads?</span>
          <small>No judgement if the answer is not much yet.</small>
          <textarea id="content" name="content" rows={3} maxLength={3000} />
        </label>

        <div className={s.field} role="group" aria-labelledby="q-camera">
          <span id="q-camera">Would you or your team be up for being on camera with me?</span>
          <Choices name="camera" options={CAMERA} />
        </div>

        <div className={s.field} role="group" aria-labelledby="q-budget">
          <span id="q-budget">Roughly what&apos;s your monthly budget for marketing and content in 2027? *</span>
          <small>Just so I suggest something that fits. Nobody will hold you to it.</small>
          <Choices name="budget" options={BUDGET} required />
        </div>

        <div className={s.field} role="group" aria-labelledby="q-paidBefore">
          <span id="q-paidBefore">Have you paid for content or creators before?</span>
          <Choices name="paidBefore" options={PAID} />
        </div>

        <label className={s.trap} aria-hidden="true">
          Leave this empty
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </section>

      <div className={s.send}>
        <button type="submit" disabled={status === "sending"}>
          {status === "sending" ? "Sending..." : "Send to Ben →"}
        </button>
        {status === "error" ? (
          <p className={s.err} role="alert">
            That didn&apos;t send, sorry! Try again, or email me at ben@tongueinteak.com.
          </p>
        ) : (
          <p className={s.note}>Your answers come straight to my inbox and nowhere else.</p>
        )}
      </div>
    </form>
  );
}
