import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Lightbulb, ShieldCheck, Sparkles } from "lucide-react";

export const metadata: Metadata = { title: "Guala Closures" };

const markets = [
  { name: "Spirits", image: "spirits.webp", summary: "Security-focused and non-refillable systems help protect product integrity and the identity of premium brands." },
  { name: "Wine", image: "wine.webp", summary: "Screw caps pair dependable sealing with considered bottle presentation and convenient opening." },
  { name: "Beer & beverages", image: "beverages.webp", summary: "Crown corks and aluminium roll-on closures support high speed bottling and brand expression." },
  { name: "Water", image: "water.webp", summary: "Closures help preserve product quality while making a familiar bottle easy to open and recognize." },
  { name: "Condiments & oils", image: "condiments.webp", summary: "Functional closures support controlled pouring and product freshness across kitchen staples." },
  { name: "Pharmaceutical", image: "group-hero.webp", summary: "Specialized closure solutions serve pharmaceutical and nutraceutical packaging requirements." },
];

export default function GualaClosuresPage() {
  return (
    <main>
      <section className="page-hero guala-hero">
        <div className="page-hero-content"><div className="eyebrow light"><span /> MCL &amp; Guala Closures</div><h1>Global expertise.<br /><em>Local connection.</em></h1><p>Metal Crowns is part of a wider closure network: connecting East African manufacturing know-how with Guala Closures&apos; portfolio, innovation and international experience.</p><Link href="#our-place" className="button button-lime">See how we connect <ArrowUpRight size={17} /></Link></div>
        <Image src="/images/guala/group-hero.webp" alt="A collection of Guala Closures designs for beverages, spirits, wine and water" fill priority className="cover-img" />
      </section>

      <section className="guala-intro section-pad" id="our-place">
        <div className="guala-intro-copy"><div className="eyebrow"><span /> The Group</div><h2>Closures for<br /><em>everyday markets.</em></h2><p>Guala Closures develops closure solutions for beverage, food and pharmaceutical packaging. Working with customers and packaging designers, the Group combines protection, functionality and brand expression in products made for different materials, markets and consumer experiences.</p><p>Metal Crowns brings its crown cap heritage and regional footprint to this broader body of expertise. In the MCL Connect intranet overview, Metal Crowns is shown within the Crown Division alongside Astir in Greece and Oricon Enterprises&apos; metal closures division in India.</p><Link className="arrow-link" href="https://www.gualaclosures.com/group/about-us" target="_blank" rel="noreferrer">Meet the Group on its official website <ArrowUpRight size={16} /></Link></div>
        <div className="guala-intro-image"><Image src="/images/guala/innovation.webp" alt="Guala Closures packaging design and innovation" fill className="cover-img" /><span>SHARED KNOW-HOW. CUSTOMER-LED SOLUTIONS.</span></div>
      </section>

      <div className="group-brandline"><span>METAL CROWNS</span><b>+</b><Image src="/images/guala/guala-logo.svg" alt="Guala Closures" width={176} height={42} /></div>

      <section className="group-stats"><div><strong>100+</strong><span>countries reached</span></div><div><strong>40</strong><span>production sites</span></div><div><strong>5,000+</strong><span>people worldwide</span></div><div><strong>5</strong><span>product lines</span></div><small>Group figures reported in the <a href="https://www.gualaclosures.com/sites/default/files/files/allegati/2026-09/ENG_Guala%20Closures%20Nota%201H%202026_FINAL%20signed.pdf#page=7" target="_blank" rel="noreferrer">2026 first-half report</a>.</small></section>
      <div className="group-product-lines"><span>SAFETY</span><span>PRESTIGE</span><span>ROLL-ON</span><span>CROWN</span><span>PHARMA</span></div>

      <section className="guala-portfolio section-pad"><div className="section-heading"><div><div className="eyebrow"><span /> A broad packaging portfolio</div><h2>Different markets.<br /><em>One careful seal.</em></h2></div><p>From secure spirits closures to everyday beverage and food packaging, the Group works across end markets with distinct technical and brand needs.</p></div><div className="guala-market-grid">{markets.map((market, index) => <article className="guala-market-card" key={market.name}><div className="guala-market-image"><Image src={`/images/guala/${market.image}`} alt={`${market.name} closure solutions`} fill className="cover-img" /><span>0{index + 1}</span></div><div className="guala-market-copy"><h3>{market.name}</h3><p>{market.summary}</p></div></article>)}</div></section>

      <section className="division-section"><div className="division-image"><Image src="/images/guala/sustainability.webp" alt="Guala Closures sustainable packaging design" fill className="cover-img" /></div><div className="division-copy"><div className="eyebrow light"><span /> Metal Crowns &amp; the Crown Division</div><h2>Our place in<br /><em>the bigger picture.</em></h2><p>The Group&apos;s Crown Division brings together established crown cap makers with different histories and regional strengths. Metal Crowns adds East African production capacity and customer relationships to this network.</p><p>For customers, the connection means a local manufacturing partner supported by wider packaging knowledge, while preserving the direct service and regional expertise that have shaped Metal Crowns since 1978.</p><Link className="button button-lime" href="/about">More about Metal Crowns <ArrowRight size={17} /></Link></div></section>

      <section className="guala-pillars section-pad"><div className="eyebrow"><span /> What connects the Group</div><h2>Better ideas, made<br /><em>ready for production.</em></h2><div className="pillar-grid"><article><div className="pillar-icon"><ShieldCheck /></div><span>01 / PROTECTION</span><h3>Protect what matters</h3><p>Closure design starts with protecting product quality, supporting safe use and maintaining consumer confidence.</p></article><article><div className="pillar-icon"><Lightbulb /></div><span>02 / INNOVATION</span><h3>Make ideas manufacturable</h3><p>Customer collaboration and packaging design help translate creative concepts into solutions that perform on industrial lines.</p></article><article><div className="pillar-icon"><Sparkles /></div><span>03 / RESPONSIBILITY</span><h3>Keep improving</h3><p>Guala Closures has described sustainability as a priority since 2011, with a focus on environmental responsibility, inclusion and stakeholder wellbeing.</p><Link className="arrow-link" href="https://www.gualaclosures.com/sustainability/approach" target="_blank" rel="noreferrer">The Group&apos;s approach <ArrowUpRight size={15} /></Link></article></div></section>

      <section className="guala-outro"><div className="eyebrow light"><span /> Learn more</div><h2>One regional partner.<br /><em>A global connection.</em></h2><p>Explore the full Guala Closures portfolio, technology and sustainability information from the Group.</p><div className="guala-outro-actions"><Link className="button button-lime" href="https://www.gualaclosures.com/" target="_blank" rel="noreferrer">Visit Guala Closures <ArrowUpRight size={17} /></Link><Link className="text-link light-link" href="/contact">Talk to Metal Crowns <ArrowRight size={16} /></Link></div><small>Portfolio photography is from the Guala Closures resources shown on MCL Connect. Current Group details should be confirmed on the official site.</small></section>
    </main>
  );
}
