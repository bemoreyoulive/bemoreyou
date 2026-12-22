import s from "./enquiry.module.css";

// Exact figures from @bemorebs Instagram account insights, 1 Sep to 16 Dec 2026 (107 days),
// exported 17 Dec 2026. Change figures are Instagram's own, vs 17 May to 31 Aug 2026.
const ROWS: { label: string; value: string; change: string }[] = [
  { label: "Views", value: "1,710,987", change: "1,010.8%" },
  { label: "Content interactions", value: "46,893", change: "1,308.2%" },
];

function IgGlyph() {
  return (
    <svg className={s.igGlyph} viewBox="0 0 24 24" aria-hidden="true">
      <defs>
        <radialGradient id="ig-grad" cx="28%" cy="108%" r="140%">
          <stop offset="0" stopColor="#ffd776" />
          <stop offset="0.12" stopColor="#fdc468" />
          <stop offset="0.4" stopColor="#f3554f" />
          <stop offset="0.62" stopColor="#d1307d" />
          <stop offset="0.9" stopColor="#5a4fd0" />
        </radialGradient>
      </defs>
      <rect width="24" height="24" rx="6.5" fill="url(#ig-grad)" />
      <rect x="5" y="5" width="14" height="14" rx="4.2" fill="none" stroke="#fff" strokeWidth="1.8" />
      <circle cx="12" cy="12" r="3.3" fill="none" stroke="#fff" strokeWidth="1.8" />
      <circle cx="16.4" cy="7.6" r="1.05" fill="#fff" />
    </svg>
  );
}

export default function InsightsCard() {
  return (
    <section className={s.insights} aria-label="Instagram insights for @bemorebs, 1 September to 16 December 2026">
      <div className={s.igHead}>
        <IgGlyph />
        <div className={s.igWho}>
          <strong>Account insights</strong>
          <span>@bemorebs</span>
        </div>
        <span className={s.igChip}>1 Sep - 16 Dec 2026</span>
      </div>

      {ROWS.map((r) => (
        <div key={r.label} className={s.igRow}>
          <span className={s.igLabel}>{r.label}</span>
          <span className={s.igValue}>
            {r.value}
            <span className={s.igUp}>
              <span aria-hidden="true">▲ </span>
              {r.change}
            </span>
          </span>
        </div>
      ))}

      <div className={`${s.igRow} ${s.igSplit}`}>
        <div className={s.igSplitTop}>
          <span className={s.igLabel}>Views from non-followers</span>
          <span className={s.igValue}>75.5%</span>
        </div>
        <div className={s.igBar} role="img" aria-label="75.5% of views came from non-followers, 24.5% from followers">
          <span style={{ width: "75.5%" }} />
        </div>
        <div className={s.igKey}>
          <span><i className={s.dotNon} />Non-followers 75.5%</span>
          <span><i className={s.dotFol} />Followers 24.5%</span>
        </div>
      </div>

      <div className={s.igFoot}>
        Source: Instagram account insights, 1 September to 16 December 2026 (107 days). Changes are against the 107
        days before.
      </div>
    </section>
  );
}
