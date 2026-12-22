import type { Metadata } from "next";
import EnquiryForm from "./EnquiryForm";
import InsightsCard from "./InsightsCard";
import { grotesk, archivo } from "./fonts";
import s from "./enquiry.module.css";


export const metadata: Metadata = {
  metadataBase: new URL("https://bemoreyoulive.com"),
  title: "Work with Ben in 2027 | BeMoreBS",
  description:
    "Tell Ben Stickland (@bemorebs) about your yacht brand and your goals for 2027 in about 3 minutes, instead of an intro call.",
  openGraph: {
    title: "Want to go stratospheric in 2027?",
    description: "Tell me about your yacht brand and where you want it to be by the end of 2027.",
    images: ["/2027-ben-monaco.jpg"],
  },
};

export default function Page() {
  return (
    <main className={`${s.page} ${grotesk.variable} ${archivo.variable}`}>
      <header className={s.hero}>
        <div className={s.heroText}>
          <p className={s.kicker}>Ben Stickland · superyacht content creator · @bemorebs</p>
          <h1>Want to go stratospheric in 2027?</h1>
          <p>
            Tell me a bit about your brand and where you want it to be by the end of next year. It takes about 3
            minutes and saves you sitting through an intro call, and if I feel I can really help you get there, the
            next step is for us to jump on a call together.
          </p>
          <p className={s.soft}>
            I&apos;m handpicking who I work with in 2027, and once a category&apos;s gone, it&apos;s gone, so I read
            every one of these myself.
          </p>
          <InsightsCard />
        </div>
        <figure className={s.heroPhoto}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/2027-ben-monaco.jpg" alt="Ben interviewing a guest at the Monaco Yacht Show, both laughing" />
          <figcaption>Monaco Yacht Show 2026</figcaption>
        </figure>
      </header>

      <EnquiryForm />

      <footer className={s.footer}>
        <span>Ben Stickland</span>
        <a href="https://www.instagram.com/bemorebs/">@bemorebs on Instagram</a>
      </footer>
    </main>
  );
}
