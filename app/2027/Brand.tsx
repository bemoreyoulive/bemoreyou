import s from "./enquiry.module.css";

// Shared look with tongueinteak.com: the top bar, and Ben's face first on phones.
export function TopBar() {
  return (
    <div className={s.top}>
      <a href="https://tongueinteak.com/">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/2027-ben-toon.png" alt="" width={44} height={44} />
        Tongue in Teak
      </a>
    </div>
  );
}

export function Hello({ say }: { say: string }) {
  return (
    <div className={s.hello} role="img" aria-label={`Ben laughing on a superyacht deck, with a speech bubble saying: ${say}`}>
      <b>{say}</b>
      <span>Hiya, I&apos;m Ben 👋</span>
    </div>
  );
}
