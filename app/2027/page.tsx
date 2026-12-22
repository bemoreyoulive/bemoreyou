import type { Metadata } from "next";
import { Space_Grotesk, Archivo } from "next/font/google";
import EnquiryForm from "./EnquiryForm";
import s from "./enquiry.module.css";

const grotesk = Space_Grotesk({ subsets: ["latin"], weight: ["500", "600", "700"], variable: "--f-head" });
const archivo = Archivo({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--f-body" });

export const metadata: Metadata = {
  metadataBase: new URL("https://bemoreyoulive.com"),
  title: "Work with Ben in 2027 | BeMoreBS",
  description:
    "Tell Ben Stickland (@bemorebs) about your yacht brand and your goals for 2027, so your first call starts with ideas.",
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
            minutes, and it means I turn up to our call with ideas for you already.
          </p>
          <p className={s.soft}>
            I&apos;m handpicking who I work with in 2027, and once a category&apos;s gone, it&apos;s gone, so I read
            every one of these myself.
          </p>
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
