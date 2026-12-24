import { SITE, waLink } from "@/lib/site";
import { Phone, WaIcon } from "./icons";

export default function Floating() {
  return (
    <>
      <a className="fab" href={waLink("Hi Provident!")} target="_blank" rel="noopener" aria-label="Chat on WhatsApp"><WaIcon /></a>
      <nav className="mbar" aria-label="Quick contact">
        <a className="btn btn-ghost" href={`tel:${SITE.phoneRaw}`}><Phone /> Call</a>
        <a className="btn btn-wa" href={waLink("Hi Provident!")} target="_blank" rel="noopener"><WaIcon /> WhatsApp</a>
      </nav>
    </>
  );
}
