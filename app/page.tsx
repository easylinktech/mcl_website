import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { HeroGallery } from "@/components/HeroGallery";
import { EnquiryTrigger } from "@/components/EnquiryTrigger";
import { EnquiryBand, Photo, TextLink } from "@/components/Primitives";
import { site } from "@/lib/site";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const customers = [
  { name: "Coca-Cola", src: "/images/customers/coca-cola.png", width: 500, height: 157 },
  { name: "Pepsi", src: "/images/customers/pepsi.png", width: 300, height: 300 },
  { name: "Castel", src: "/images/customers/castel.png", width: 270, height: 270 },
  { name: "Heineken", src: "/images/customers/heineken.png", width: 500, height: 120 },
  { name: "Diageo", src: "/images/customers/diageo.png", width: 500, height: 109 },
  { name: "AB InBev", src: "/images/customers/ab-inbev.png", width: 500, height: 93 },
];

export default function Home() {
  return <main id="main-content">
    <section className="home-hero shell"><div className="home-hero-copy"><p className="eyebrow">Metal Crowns Limited · Since {site.founded}</p><h1><span>Crown caps and</span><span className="hero-emphasis">plastic closures</span><span className="hero-headline-tail">for beverage bottling.</span></h1><p className="lede">Closure manufacturing for bottlers that need a dependable fit, a consistent seal and room for brand expression.</p><div className="actions"><Link className="button" href="/products">Explore products <ArrowUpRight size={18} /></Link><EnquiryTrigger className="button button-outline">Request a quote</EnquiryTrigger></div><div className="hero-footnote">Metal crowns <span /> Plastic closures <span /> East Africa</div></div><div className="hero-photo-pair"><HeroGallery /></div></section>

    <section className="section shell"><div className="section-heading"><div><p className="eyebrow">Choose a product family</p><h2>Start with the bottle.<br />Build around the beverage.</h2></div><p>Whether you are specifying a glass-bottle crown or a plastic closure for a PET neck, begin with the bottle finish, line conditions and desired decoration.</p></div><div className="family-grid"><article><Photo src="/images/crown-lined.jpg" alt="Metal crown caps showing fitted liners" /><div><p className="eyebrow">Glass bottles</p><h3>Metal crown caps</h3><p>Pry-off crowns with clear or opaque liners and printed decoration options.</p><TextLink href="/products#crowns">Explore crowns</TextLink></div></article><article><Photo src="/images/closures-detail.jpg" alt="Close view of plastic beverage closures" /><div><p className="eyebrow">PET & glass necks</p><h3>Plastic closures</h3><p>Documented formats include MCA glass neck and PCO 1810, PCO 1881, 30/25 and 29/25.</p><TextLink href="/products#closures">Explore closures</TextLink></div></article></div></section>

    <section className="customer-section" aria-labelledby="customer-heading"><div className="shell customer-intro"><p className="eyebrow">Our customers</p><h2 id="customer-heading">Trusted across the beverage industry.</h2><p>We supply major beverage brands and regional producers.</p></div><div className="customer-marquee"><div className="customer-marquee-track"><div className="customer-marquee-group">{customers.map(customer => <span className="customer-logo" key={customer.name}><Image src={customer.src} alt={customer.name} width={customer.width} height={customer.height} /></span>)}</div><div className="customer-marquee-group" aria-hidden="true">{customers.map(customer => <span className="customer-logo" key={customer.name}><Image src={customer.src} alt="" width={customer.width} height={customer.height} /></span>)}</div></div></div></section>

    <section className="blue-feature"><div className="shell blue-feature-grid"><div><p className="eyebrow">Format & finish</p><h2>A closure is a system, not an isolated component.</h2><p>Neck finish, closure construction, liner or seal, beverage, bottling conditions and print all affect the specification. Our published range is a starting point for a technical conversation.</p><TextLink href="/products#formats">Review documented formats</TextLink></div><div className="feature-list"><div><strong>01</strong><span>Confirm the bottle neck and beverage</span></div><div><strong>02</strong><span>Choose the closure and seal construction</span></div><div><strong>03</strong><span>Discuss colour, print, embossing or coding</span></div></div></div></section>

    <section className="section shell split-section"><Photo src="/images/production-line.jpg" alt="Metal Crowns production machinery" sizes="(max-width: 760px) 100vw, 52vw" /><div><p className="eyebrow">Manufacturing & quality</p><h2>Made for the demands of a bottling line.</h2><p>Crown forming and lining, plastic closure moulding, print and quality checks are part of the production story. The right specification begins before the first cap reaches the line.</p><TextLink href="/quality#manufacturing">See manufacturing capabilities</TextLink></div></section>

    <section className="section section-rule shell company-teaser"><div><p className="eyebrow">A regional manufacturer</p><h2>From East Africa, connected to a wider closure network.</h2></div><div><p>Metal Crowns has manufactured beverage closures since 1978. Its work in Nairobi and Dar es Salaam is now part of Guala Closures’ Crown Division.</p><div className="link-stack"><TextLink href="/about">About Metal Crowns</TextLink><TextLink href="/guala-closures">Our Guala connection</TextLink></div></div></section>
    <EnquiryBand />
  </main>;
}
