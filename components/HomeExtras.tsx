"use client";
import { waLink } from "@/lib/site";
import { Arrow, WaIcon } from "./icons";

export function Enquiry() {
  return <section className="hy-enquiry" id="contact">
    <div className="wrap hy-grid">
      <div>
        <div className="tr-kicker"><b>Contact</b><i />Provident Dental</div>
        <h2 className="tr-head">How can<br/>we <em>help?</em></h2>
        <a className="qa-more" href="/contact/">Contact details, map &amp; FAQ <Arrow /></a>
      </div>
      <form onSubmit={e=>{
        e.preventDefault();
        const data=new FormData(e.currentTarget);
        const message="Hi Provident, I'm " + data.get("name") + " from " + data.get("place") + ".\n" + data.get("message");
        window.open(waLink(message),"_blank","noopener");
      }}>
        <label>Your name<input name="name" autoComplete="name" required /></label>
        <label>Town or city<input name="place" autoComplete="address-level2" required /></label>
        <label>What do you need?<textarea name="message" rows={2} required placeholder="Equipment, clinic setup or repairs" /></label>
        <button className="btn btn-primary"><WaIcon /> Continue on WhatsApp</button>
      </form>
    </div>
  </section>;
}
