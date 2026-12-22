"use client";

import { useState, type FormEvent } from "react";
import s from "./enquiry.module.css";

const AUDIENCE = ["Crew", "Captains", "Owners", "Charter guests", "Brokers and managers", "Other yacht businesses"];
const SHOWS = [
  "BOOT Düsseldorf",
  "Superyacht Tech Show",
  "Palma",
  "Cannes",
  "Monaco",
  "FLIBS",
  "METSTRADE",
  "Antigua",
  "Our own events",
  "Not sure yet",
];
const STAGE = [
  "Not launched yet",
  "Launched, finding our first customers",
  "Up and running with regular customers",
  "Established and growing",
];
const BUDGET = ["Under £500", "£500 to £1,000", "£1,000 to £2,000", "£2,000 to £5,000", "Over £5,000", "Not set yet"];
const PAID = ["Yes, regularly", "Yes, once or twice", "Not yet"];

type Status = "idle" | "sending" | "sent" | "error";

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
      audience: fd.getAll("audience").map(String),
      shows: fd.getAll("shows").map(String),
      showsOther: one("showsOther"),
      content: one("content"),
      stage: one("stage"),
      budget: one("budget"),
      paidBefore: one("paidBefore"),
      extra: one("extra"),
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
      setStatus("sent");
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <section className={s.done} aria-live="polite">
        <h2>Cheers, that&apos;s landed!</h2>
        <p>I&apos;ll have a proper read and get back to you by email to book in a call.</p>
        <p>Speak soon, Ben :)</p>
      </section>
    );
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
          <small>
            If you&apos;ve got a number in mind, even better: sign-ups, bookings, sales, followers, whatever matters
            most to you.
          </small>
          <textarea id="goal" name="goal" required rows={4} maxLength={3000} />
        </label>

        <fieldset className={s.field}>
          <legend>Who do you most want to reach?</legend>
          <small>Pick as many as you like.</small>
          <Choices name="audience" options={AUDIENCE} multi />
        </fieldset>

        <fieldset className={s.field}>
          <legend>Which yacht shows or events are you going to in 2027?</legend>
          <Choices name="shows" options={SHOWS} multi />
          <input id="showsOther" name="showsOther" maxLength={300} placeholder="Any others?" className={s.after} />
        </fieldset>

        <label className={s.field}>
          <span>What content are you putting out at the moment, and what&apos;s working?</span>
          <small>Instagram, LinkedIn, TikTok, ads, anything. No judgement if the answer is not much yet.</small>
          <textarea id="content" name="content" rows={3} maxLength={3000} />
        </label>
      </section>

      <section className={s.block}>
        <h2>Where you&apos;re at</h2>
        <fieldset className={s.field}>
          <legend>Where&apos;s the business at? *</legend>
          <Choices name="stage" options={STAGE} required />
        </fieldset>

        <fieldset className={s.field}>
          <legend>Roughly what&apos;s your monthly budget for marketing and content in 2027? *</legend>
          <small>Just so I suggest something that fits. Nobody will hold you to it.</small>
          <Choices name="budget" options={BUDGET} required />
        </fieldset>

        <fieldset className={s.field}>
          <legend>Have you paid for content or creators before?</legend>
          <Choices name="paidBefore" options={PAID} />
        </fieldset>

        <label className={s.field}>
          <span>Anything else I should know?</span>
          <textarea id="extra" name="extra" rows={3} maxLength={3000} />
        </label>

        <label className={s.trap} aria-hidden="true">
          Leave this empty
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </section>

      <div className={s.send}>
        <button type="submit" disabled={status === "sending"}>
          {status === "sending" ? "Sending..." : "Send to Ben"}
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
