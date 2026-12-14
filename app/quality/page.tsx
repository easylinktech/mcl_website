import type { Metadata } from "next";
import { EnquiryBand, PageIntro, Photo, SpecTable, TextLink } from "@/components/Primitives";

export const metadata: Metadata = { title: "Manufacturing & Quality", description: "See how Metal Crowns approaches crown forming, liner fitting, plastic closure moulding, decoration and quality management.", alternates: { canonical: "/quality" } };
const process = [
  ["Crown forming", "Metal shell forming for the specified crown profile and gauge"],
  ["Liner fitting", "Clear or opaque liners fitted to crown construction"],
  ["Plastic closures", "Compression moulding for documented bottle-neck families"],
  ["Decoration", "Printing, embossing or coding options discussed with the specification"],
] as const;
const standards = [
  ["ISO 9001:2015", "Quality management"], ["ISO 14001:2015", "Environmental management"],
  ["ISO 45001", "Occupational health and safety"], ["ISO 22000", "Food safety management"],
] as const;

export default function Quality() { return <main id="main-content"><PageIntro eyebrow="Manufacturing & quality" title="A closure made to work on your line." description="Production capability and quality management matter together. Start with the technical requirement, then check the process and current documentation with our team." />
  <section className="section shell split-section" id="manufacturing"><Photo src="/images/crown-pmc.jpg" alt="Crown cap manufacturing machinery" sizes="(max-width: 760px) 100vw, 52vw" /><div><p className="eyebrow">Manufacturing</p><h2>From shell and liner to finished closure.</h2><p>Metal Crowns’ published range covers metal crown caps and plastic closures. The existing company material describes crown forming, liner fitting, plastic closure moulding and decoration equipment.</p><p>For a production enquiry, share the bottle drawing, beverage, filling conditions and desired finish. That gives the team a concrete basis for reviewing fit and process choices.</p><TextLink href="/products#formats">Review closure formats</TextLink></div></section>
  <section className="section section-tint"><div className="shell"><div className="section-heading"><div><p className="eyebrow">Process overview</p><h2>Capabilities to discuss</h2></div><p>Equipment and process options depend on the product specification; confirm current availability with the team.</p></div><SpecTable caption="Metal Crowns manufacturing process overview" headings={["Stage", "Purpose"]} rows={process} /></div></section>
  <section className="section shell split-section reverse" id="standards"><Photo src="/images/quality-checks.jpg" alt="Quality-related production equipment at Metal Crowns" /><div><p className="eyebrow">Quality systems</p><h2>Ask for current scope and certificate copies.</h2><p>Metal Crowns’ existing public materials list quality, environmental, occupational health and safety, and food safety management standards. Certificate validity, site scope and product coverage should be checked against current documents.</p><p>Contact the team for current copies relevant to your procurement review.</p><TextLink href="/contact">Request quality information</TextLink></div></section>
  <section className="section section-tint"><div className="shell"><SpecTable caption="Management standards listed on the existing Metal Crowns website" headings={["Standard", "Area"]} rows={standards} /><p className="table-note">Listed standards are sourced from the existing company website. This page does not assert current certification status or scope.</p></div></section>
  <EnquiryBand title="Need a technical or quality review?" copy="Send the bottle specification and the records your procurement team needs. We will route your request to the right contact." />
</main>; }
