import type { Metadata } from "next";
import { grotesk, archivo } from "../fonts";
import s from "../enquiry.module.css";

export const metadata: Metadata = {
  title: "Thank you | BeMoreBS",
  robots: { index: false, follow: false },
};

const STEPS: [string, string][] = [
  ["I have a proper look", "I read every one of these myself, so give me a few days to go through yours."],
  ["I get in touch", "I'll drop you an email to let you know my thoughts, and I'd love to jump on a call."],
  [
    "We dig into your 2027",
    "On the call we'll go a bit deeper into what you want to achieve next year, and I'll bring some ideas for your brand.",
  ],
];

export default function Thanks() {
  return (
    <main className={`${s.page} ${grotesk.variable} ${archivo.variable}`}>
      <section className={`${s.hero} ${s.thanks}`}>
        <div className={s.heroText}>
          <p className={s.kicker}>Ben Stickland · superyacht content creator · @bemorebs</p>
          <h1>Thank you so much!</h1>
          <p>
            I really appreciate you taking the time to fill that in. Your answers have come straight to my inbox and
            nowhere else, so they&apos;re just between us.
          </p>
          <h2 className={s.nextTitle}>What happens next</h2>
          <ol className={s.steps}>
            {STEPS.map(([title, text]) => (
              <li key={title}>
                <strong>{title}</strong>
                <span>{text}</span>
              </li>
            ))}
          </ol>
          <p className={s.soft}>Speak soon, Ben :)</p>
          <a className={s.cta} href="https://www.instagram.com/bemorebs/">
            See what I&apos;ve been up to on Instagram
          </a>
        </div>
        <figure className={s.heroPhoto}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/2027-ben-monaco.jpg" alt="Ben interviewing a guest at the Monaco Yacht Show, both laughing" />
          <figcaption>Monaco Yacht Show 2026</figcaption>
        </figure>
      </section>
    </main>
  );
}
