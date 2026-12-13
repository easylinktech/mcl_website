import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, BadgeCheck, ClipboardCheck, Microscope, ShieldCheck } from "lucide-react";

export const metadata: Metadata = { title: "Quality & Certifications" };

const standards = [
  ["ISO 9001:2015", "Quality management systems"],
  ["ISO 14001:2015", "Environmental management systems"],
  ["ISO 45001:2018", "Occupational health and safety"],
  ["ISO 22000:2018", "Food safety management systems"],
  ["FSSC 22000", "Food Safety System Certification"],
  ["SMETA 7", "Sedex Members Ethical Trade Audit"],
  ["SGP", "Supplier Guidelines Principles Audit; Green status"],
  ["UN Global Compact", "Membership"],
  ["Science Based Targets initiative", "Membership"],
  ["EcoVadis", "Sustainability assessment"],
  ["CyberVadis", "Cybersecurity assessment"],
  ["Kenya Association of Manufacturers", "Industry membership"],
  ["Federation of Kenya Employers", "Employer membership"],
];

export default function QualityPage() {
  return (
    <main>
      <section className="page-hero quality-hero"><div className="page-hero-content"><div className="eyebrow light"><span /> Quality, health &amp; safety</div><h1>Trust in every<br /><em>detail.</em></h1><p>Our approach brings product quality, food safety and workplace care into every stage of closure manufacturing.</p><Link className="button button-lime" href="/contact">Ask about our standards <ArrowUpRight size={17} /></Link></div><Image src="/images/quality-checks.jpg" alt="Closure production equipment on the factory floor" fill priority className="cover-img" /></section>

      <section className="quality-intro section-pad"><div><div className="eyebrow"><span /> Made to be relied on</div><h2>Reliable products<br /><em>start with reliable process.</em></h2></div><div className="quality-copy"><p>Quality is central to our work, from design and material preparation through forming, lining, print and delivery. Our metal crown and plastic closure operations use established production technologies and defined quality management systems to help customers get consistent products on their lines.</p><p>We work with beverage producers whose packaging requirements are exacting. That means careful attention to fit, seal performance, decoration, traceability and food safety, supported by experienced teams across our operations.</p><p>Health and safety is part of the same commitment. The company profile sets zero incidents as the only acceptable outcome for our employees, partners and communities.</p></div></section>

      <section className="quality-process"><div className="quality-process-image"><Image src="/images/crown-lined.jpg" alt="Crown caps with fitted liners" fill className="cover-img" /><span>LINER AND CLOSURE FINISH</span></div><div className="quality-process-copy"><div className="eyebrow light"><span /> From specification to shipment</div><h2>Every step has<br /><em>a purpose.</em></h2><div className="process-list"><article><span>01</span><div><b>Understand the specification</b><p>We align closure format, neck finish, liner, gauge and decoration with the customer&apos;s product and bottling needs.</p></div></article><article><span>02</span><div><b>Manufacture with precision</b><p>Specialist crown and compression moulding lines shape closures designed for reliable fit and repeatable production.</p></div></article><article><span>03</span><div><b>Protect product and people</b><p>Quality, food safety, environmental care and employee safety form part of our management system commitments.</p></div></article></div></div></section>

      <section className="standards-section section-pad"><div className="standards-intro"><div className="eyebrow"><span /> Management systems</div><h2>Standards that<br /><em>guide our work.</em></h2><p>The company profile lists the following certifications, audits and memberships. Please contact our team for current certificate copies and scope details.</p><Image src="/images/printing-studio.jpg" alt="Metal crown printing equipment" width={460} height={300} className="standards-photo" /></div><div className="standards-list">{standards.map(([name, description], index) => <article key={name}><span>0{index + 1}</span><div><b>{name}</b><small>{description}</small></div><BadgeCheck size={19} /></article>)}</div></section>

      <section className="quality-note"><div className="quality-note-icon"><ClipboardCheck /></div><div><div className="eyebrow light"><span /> Customer confidence</div><h2>Built on <em>partnership.</em></h2><p>The profile records Heineken approval for crown cork supply, Coca-Cola authorization for primary packaging to its Africa Operating Unit, and PepsiCo approval for plastic closures and crown caps. Contact us for the documentation relevant to your product.</p><Link className="button button-lime" href="/contact">Request information <ArrowRight size={17} /></Link></div><div className="quality-decoration"><Microscope /></div></section>

      <section className="simple-cta section-pad"><div><div className="eyebrow"><span /> Talk to our team</div><h2>Need a quality<br /><em>or technical document?</em></h2></div><Link href="/contact" className="button button-dark">Contact Metal Crowns <ArrowRight size={17} /></Link></section>
    </main>
  );
}
