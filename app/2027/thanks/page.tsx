import type { Metadata } from "next";
import { TopBar, Hello } from "../Brand";
import { archivo } from "../fonts";
import s from "../enquiry.module.css";

export const metadata: Metadata = {
  title: "Thank you | Tongue in Teak",
  robots: { index: false, follow: false },
};

const STEPS: [string, string][] = [
  ["I have a good look", "I read every one of these myself, so give me a few days to go through yours."],
  ["I get in touch", "I'll drop you an email to let you know my thoughts and whether I think I can help."],
  [
    "If it's a fit, we jump on a call",
    "If I feel I can really help you, we'll get on a call to dig deeper into what you want to achieve next year, and I'll bring some ideas for your brand.",
  ],
];

export default function Thanks() {
  return (
    <main className={`${s.page} ${archivo.variable}`}>
      <TopBar />
      <section className={`${s.hero} ${s.thanks}`}>
        <Hello say="You legend!" />
        <div className={s.heroText}>
          <p className={s.kicker}>Ex-deckie, often called the breath of fresh air to the superyacht industry</p>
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
