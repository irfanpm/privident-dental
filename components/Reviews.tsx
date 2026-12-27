import { REVIEWS, RATING, GOOGLE_LISTING } from "@/lib/reviews";
import Words from "./Words";

const Stars = ({ size = 15 }: { size?: number }) => (
  <span className="rv-stars" aria-hidden="true" style={{ fontSize: size }}>★★★★★</span>
);
const G = () => (
  <svg className="rv-g" viewBox="0 0 48 48" aria-hidden="true">
    <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/>
    <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/>
    <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"/>
    <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/>
  </svg>
);
const initial = (n: string) => n.replace(/^Dr\.?\s*/i, "").charAt(0);

/** Real Google reviews on a light background, as cards. Links to the listing to read them all. */
export default function Reviews() {
  return (
    <section className="rv-sec" aria-labelledby="rv-title">
      <div className="wrap">
        <div className="rv-head">
          <div>
            <div className="tr-kicker"><i />What dentists say</div>
            <h2 id="rv-title"><Words text="Trusted by clinics | *across Kerala.*" /></h2>
          </div>
          <a className="rv-score" href={GOOGLE_LISTING} target="_blank" rel="noopener" aria-label={`Rated ${RATING.value} out of 5 from ${RATING.count} Google reviews. Read all on Google`}>
            <G />
            <b>{RATING.value.toFixed(1)}</b>
            <span><Stars /><small>{RATING.count} Google reviews</small></span>
          </a>
        </div>

        <ul className="rv-grid" role="list">
          {REVIEWS.map((r) => (
            <li key={r.name} className="rv-card">
              <div className="rv-card-top"><Stars size={14} /><G /></div>
              <blockquote>{r.text}</blockquote>
              <p className="rv-who">
                <span className="rv-av" aria-hidden="true">{initial(r.name)}</span>
                <span><b>{r.name}</b><small>{r.tag ?? "Google review"}</small></span>
              </p>
            </li>
          ))}
        </ul>

        <div className="rv-foot">
          <a className="btn btn-ghost" href={GOOGLE_LISTING} target="_blank" rel="noopener">
            Read all {RATING.count} reviews on Google <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </section>
  );
}
