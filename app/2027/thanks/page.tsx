import type { Metadata } from "next";
import { grotesk, archivo } from "../fonts";
import s from "../enquiry.module.css";

export const metadata: Metadata = {
  title: "Thank you | BeMoreBS",
  robots: { index: false, follow: false },
};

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
          <p>
            I&apos;ll have a proper read and come back to you by email to book in a call, and I&apos;ll bring some
            ideas for your brand with me.
          </p>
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
