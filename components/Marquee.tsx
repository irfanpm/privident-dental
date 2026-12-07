const items = ["Dental Chairs", "Autoclaves", "Digital X-Ray", "RVG Sensors", "Handpieces", "Clinic Setup", "Installation", "Training", "AMC & Service"];

export default function Marquee() {
  const row = [...items, ...items];
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {row.map((t, i) => <span key={i}>{t}</span>)}
      </div>
    </div>
  );
}
