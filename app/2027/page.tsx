import type { Metadata } from "next";
import EnquiryForm from "./EnquiryForm";
import InsightsCard from "./InsightsCard";
import { TopBar, Hello } from "./Brand";
import { archivo } from "./fonts";
import s from "./enquiry.module.css";


export const metadata: Metadata = {
  metadataBase: new URL("https://bemoreyoulive.com"),
  title: "Work with Ben in 2027 | Tongue in Teak",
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
    <main className={`${s.page} ${archivo.variable}`}>
      <TopBar />
      <header className={s.hero}>
        <Hello say="How do you spell chamois?" />
        <div className={s.heroText}>
          <p className={s.kicker}>Ex-deckie, often called the breath of fresh air to the superyacht industry</p>
          <h1>Want to go stratospheric in 2027?</h1>
          <p>
            Tell me a bit about your brand and where you want it to be by the end of next year. It takes about 3
            minutes and saves you sitting through an intro call. If your brand and my moustache look like a good match,
            the next step is for us to jump on a call together.
          </p>
          <p className={s.soft}>
            There are only 4 spots for 2027 and 1 per category, so once a category&apos;s gone, it&apos;s gone. Every one
            of these gets read by me.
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
        <a href="https://tongueinteak.com/">tongueinteak.com</a>
        <a href="https://www.instagram.com/bemorebs/">@bemorebs on Instagram</a>
      </footer>
    </main>
  );
}
