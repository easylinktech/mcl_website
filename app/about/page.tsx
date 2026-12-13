import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Factory, Globe2, HeartHandshake, ShieldCheck } from "lucide-react";

export const metadata: Metadata = { title: "About Metal Crowns" };

const sites = [
  { city: "Nairobi", country: "Kenya", work: "Crown caps and plastic closures", state: "Manufacturing" },
  { city: "Dar es Salaam", country: "Tanzania", work: "Plastic closures, crown warehousing and distribution", state: "Manufacturing & distribution" },
  { city: "Kampala", country: "Uganda", work: "Plastic closures, crown warehousing and distribution", state: "Manufacturing & distribution" },
  { city: "Dukam", country: "Ethiopia", work: "Crown manufacturing facility; restart is part of the growth plan", state: "Paused due to FX challenges" },
];

export default function AboutPage() {
  return (
    <main>
      <section className="page-hero about-hero">
        <div className="page-hero-content">
          <div className="eyebrow light"><span /> About Metal Crowns &middot; Est. 1978</div>
          <h1>Made here.<br /><em>Made to last.</em></h1>
          <p>East African roots. Generations of packaging know-how. A regional network that helps beverage brands seal their products with confidence.</p>
          <Link href="/contact" className="button button-lime">Talk with our team <ArrowUpRight size={17} /></Link>
        </div>
        <Image src="/images/crowns-pmc-2.jpg" alt="Printing equipment used to decorate crown caps" fill priority className="cover-img" />
      </section>

      <section className="story-section section-pad">
        <div className="story-number">01 <span>&mdash; OUR STORY</span></div>
        <div className="story-copy">
          <div className="eyebrow"><span /> More than four decades of making</div>
          <h2>Packaging built<br />on <em>experience.</em></h2>
          <p>Metal Crowns Limited was incorporated in 1978 and has grown into one of East Africa&apos;s leading manufacturers of metal crown caps and plastic closures for the bottling industry. Our teams combine practical manufacturing knowledge with specialist equipment and a close understanding of what beverage producers need from a closure.</p>
          <p>Today, our installed annual capacity is 6 billion crowns and 3 billion plastic closures. Around 200 people contribute across our plants and operations. The scale is substantial; the purpose is simple: make reliable packaging that protects a product from our customer&apos;s line to the consumer&apos;s hand.</p>
          <div className="story-facts"><div><strong>1978</strong><span>Incorporated</span></div><div><strong>200</strong><span>People across our plants</span></div><div><strong>9 billion</strong><span>Annual installed capacity</span></div></div>
        </div>
      </section>

      <section className="mission-section section-pad">
        <div className="mission-image"><Image src="/images/about-production.jpg" alt="A view of production equipment at a Metal Crowns plant" fill className="cover-img" /><span>MADE WITH CARE IN EAST AFRICA</span></div>
        <div className="mission-copy"><div className="eyebrow"><span /> Our mission</div><h2>Innovation for<br /><em>every opening.</em></h2><p>Our mission is to drive innovation in packaging for the beverage industry. That means understanding the product, the bottling line and the people who open it, then making closures that bring those needs together.</p><p>Quality runs through the full process: materials, forming, lining, decoration and delivery. It is how we earn long-term relationships with international beverage groups and local brands across the region.</p><Link className="arrow-link" href="/products">See what we make <ArrowRight size={17} /></Link></div>
      </section>

      <section className="values-section">
        <div className="values-heading"><div className="eyebrow light"><span /> What guides us</div><h2>Good work, done<br /><em>with purpose.</em></h2></div>
        <div className="values-grid">
          <article><ShieldCheck /><span>01</span><h3>Quality</h3><p>We value precision and consistent performance. Every closure represents a promise to the customer and the person who will use it.</p></article>
          <article><HeartHandshake /><span>02</span><h3>People &amp; safety</h3><p>We aim to provide safe, respectful work for employees, partners and the communities connected to our operations.</p></article>
          <article><Globe2 /><span>03</span><h3>Responsibility</h3><p>We monitor our environmental impact, invest in solar energy and keep looking for practical ways to use materials and resources well.</p></article>
          <article><Factory /><span>04</span><h3>Innovation</h3><p>We invest in production technologies and packaging ideas that answer changing customer, market and sustainability needs.</p></article>
        </div>
      </section>

      <section className="locations-section section-pad" id="locations">
        <div><div className="eyebrow"><span /> Our regional footprint</div><h2>Close to customers.<br /><em>Built across borders.</em></h2><p className="locations-lede">Our network brings manufacturing, warehousing and distribution closer to beverage makers throughout East Africa.</p><div className="east-africa-map"><Image src="/images/east-africa-map.png" alt="Map marking Metal Crowns locations in East Africa" width={500} height={360} /><small>KENYA &middot; TANZANIA &middot; UGANDA &middot; ETHIOPIA</small></div></div>
        <div className="location-list">{sites.map((site, index) => <div className="location-row" key={site.city}><span>0{index + 1}</span><b>{site.city}</b><small>{site.country}</small><span className="location-focus">{site.work}</span><span className="site-state">{site.state}</span></div>)}</div>
      </section>

      <section className="org-section section-pad">
        <div className="eyebrow"><span /> How we are organized</div>
        <h2>Teams built around<br /><em>the work.</em></h2>
        <p className="org-intro">The organization chart in the company profile shows the functions that support safe, dependable production and customer service.</p>
        <div className="org-leadership"><span>BOARD OF DIRECTORS</span><b>&darr;</b><strong>MANAGING DIRECTOR</strong></div>
        <div className="org-groups">
          <article><span>01 / PEOPLE &amp; ADMINISTRATION</span><h3>Human Resources</h3><p>HR assistants, administration support and security supervision.</p></article>
          <article><span>02 / FINANCE &amp; SYSTEMS</span><h3>Finance, IT &amp; Costing</h3><p>Senior, payables and receivables accountants; an IT manager and assistant; cost accountants and costing assistants.</p></article>
          <article><span>03 / MATERIALS &amp; TRADE</span><h3>Warehouse &amp; Trade</h3><p>Warehouse management, raw material and purchasing assistants, and export and import officers.</p></article>
          <article><span>04 / MANUFACTURING</span><h3>Plant Operations</h3><p>Plant management, quality assurance, crown production, plastics, printing and maintenance teams.</p></article>
        </div>
        <div className="org-plant-teams"><span>PLANT SUPPORT TEAMS</span><b>Quality team leader &amp; QCs</b><b>Crown manager, line leaders &amp; machine operators</b><b>Printing manager, graphics designer &amp; printers</b><b>Plastics manager, line leaders &amp; machine operators</b><b>Maintenance manager, electrical engineer, electricians &amp; mechanical technicians</b></div>
      </section>

      <section className="sales-mix-section section-pad">
        <div className="eyebrow"><span /> Historical customer sales mix</div>
        <h2>Our customer mix,<br /><em>as shown in the profile.</em></h2>
        <p className="sales-mix-note">The following 2022&ndash;2024 customer share charts are reproduced from the supplied company profile. They are historical snapshots, not current sales guidance.</p>
        <div className="sales-mix-grid">
          <figure><div><Image src="/images/crown-sales-mix.png" alt="Crown sales customer percentages in 2022, 2023 and 2024" fill className="contain-img" /></div><figcaption><b>Crown sales</b><span>Customer share by year, 2022&ndash;2024</span></figcaption></figure>
          <figure><div><Image src="/images/closure-sales-mix.png" alt="Plastic closure sales customer percentages in 2022, 2023 and 2024" fill className="contain-img" /></div><figcaption><b>Plastic closure sales</b><span>Customer share by year, 2022&ndash;2024</span></figcaption></figure>
        </div>
      </section>

      <section className="clients-section"><p>PACKAGING FOR LEADING BEVERAGE MAKERS</p><div className="client-names"><span>THE COCA-COLA COMPANY</span><span>PepsiCo</span><span>CASTEL</span><span>HEINEKEN</span><span>DIAGEO</span><span>AB InBev</span></div><small>Our customers include these beverage groups, alongside producers from across the region.</small></section>

      <section className="simple-cta section-pad"><div><div className="eyebrow"><span /> Part of a global network</div><h2>Local expertise.<br /><em>Global connection.</em></h2><p className="locations-lede">Discover how Metal Crowns connects to Guala Closures and its worldwide packaging portfolio.</p></div><Link href="/guala-closures" className="button button-dark">Explore Guala Closures <ArrowRight size={17} /></Link></section>
    </main>
  );
}
