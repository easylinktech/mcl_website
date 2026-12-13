import Image from "next/image";
import { ArrowUpRight, Check } from "lucide-react";

const necks = [
  ["Glass", "28 mm MCA2", "AF8 RGB two-piece closure"],
  ["PET", "1810", "AF7 CSD two-piece closure"],
  ["PET", "1881", "1881 CSD 8 single-piece closure"],
  ["PET", "3025", "Single-piece closure"],
  ["PET", "2925", "Single-piece closure"],
];

const monthlyLines = [
  ["Line 1", "1881 CSD 8", "55 million pcs"],
  ["Line 2", "AB 29/25", "30 million pcs"],
  ["Line 3", "30/25", "25 million pcs"],
  ["Line 4", "AF8 RGB / AF7 CSD", "25 million pcs"],
];

export function ProductFormats() {
  return (
    <>
      <section className="production-detail section-pad">
        <div className="production-detail-heading"><div className="eyebrow"><span /> Built for production</div><h2>Precise on the line.<br /><em>Distinctive in the hand.</em></h2><p>Metal Crowns combines established forming equipment with product decoration options that help brands add character to their packaging.</p></div>
        <div className="production-steps">
          <article><span>01 / CROWNS</span><h3>Form the shell</h3><p>A PTC multiple-punch mechanical press shapes the metal crown to the required profile and gauge.</p></article>
          <article><span>02 / CROWNS</span><h3>Fit the liner</h3><p>PMC forming machines place and form clear or opaque liners inside each crown.</p></article>
          <article><span>03 / CLOSURES</span><h3>Compress mould</h3><p>SACMI compression moulding supports consistent closure geometry, including Double Seal Technology and Slit Flex Band options.</p></article>
        </div>
      </section>
      <section className="machine-specs section-pad">
        <div className="eyebrow"><span /> Production equipment in the profile</div>
        <h2>Specialist lines.<br /><em>Repeatable results.</em></h2>
        <div className="machine-spec-grid">
          <article><small>CROWN PRESS</small><b>PTC 027</b><span>Multiple-punch mechanical press for stage-one crown forming.</span></article>
          <article><small>CROWN LINING</small><b>PMC 500 &times; 3</b><span>Three PMC 500 machines form and fit crown liners.</span></article>
          <article><small>CROWN LINING</small><b>PMC 300</b><span>Additional final-forming and liner capability.</span></article>
          <article><small>CROWN LINING</small><b>PMC 250</b><span>Additional final-forming and liner capability.</span></article>
          <article><small>UTC PROMOTION</small><b>LINX 7900</b><span>Under-the-crown coding and promotional printing.</span></article>
          <article><small>PRINTING</small><b>Crabtree</b><span>Three-colour, single-pass printing capability.</span></article>
        </div>
        <div className="printing-room-note"><b>Print preparation &amp; finish</b><span>Plate-making studio, ink preparation room, and UV unit for drying print. Promotion samples can be printed through the UTC process.</span></div>
      </section>
      <section className="neck-section section-pad">
        <div className="neck-section-copy"><div className="eyebrow"><span /> Plastic closure formats</div><h2>A fit for<br /><em>the bottle neck.</em></h2><p>Closure formats vary by bottle finish and product requirements. These examples are drawn from the company profile; our team can confirm the current tooling and specification for your project.</p><div className="neck-table">{necks.map(([material, finish, design]) => <div key={finish}><span>{material}</span><b>{finish}</b><small>{design}</small><Check size={15} /></div>)}</div><div className="monthly-capacity"><div className="monthly-heading"><b>Monthly line capacity</b><small>As listed in the company profile</small></div>{monthlyLines.map(([line, finish, capacity]) => <div key={line}><span>{line}</span><b>{finish}</b><small>{capacity}</small></div>)}<div className="monthly-total"><span>Four listed lines combined</span><b>135 million pcs/month</b></div></div></div>
        <div className="neck-gallery"><div><Image src="/images/crowns-stage-two.jpg" alt="Crown cap machinery at a production plant" fill className="cover-img" /><span>CROWN FORMING</span></div><div><Image src="/images/crown-printing.jpg" alt="Crown cap printing line" fill className="cover-img" /><span>DECORATION</span></div></div>
      </section>
      <section className="decoration-band"><div className="decoration-photo"><Image src="/images/closures-blue.jpg" alt="Printed and colored plastic closure samples" fill className="cover-img" /></div><div className="decoration-copy"><div className="eyebrow light"><span /> Make the closure yours</div><h2>Designed to carry<br /><em>your brand.</em></h2><p>Decoration possibilities include up to three colours of top print, mould-based embossing or debossing, and under-the-cap promotion through UV or fiber laser coding. Crown promotion can also be printed below the liner or ink-jet coded beneath the cap.</p><div className="laser-speeds"><div><strong>2,000</strong><span>cycles per minute<br />stand-alone fiber laser</span></div><div><strong>1,400</strong><span>cycles per minute<br />online UV laser</span></div></div><a className="text-link light-link" href="mailto:contactus@metalcrowns.com?subject=Closure%20specification">Ask about decoration options <ArrowUpRight size={16} /></a></div></section>
    </>
  );
}
