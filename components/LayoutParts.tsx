"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { openEnquiryEvent, site } from "@/lib/site";
import { PhoneNumbers } from "@/components/PhoneNumbers";

type Group = "products" | "quality" | "company";
const groups: Record<Group, { label: string; links: { label: string; description: string; href: string }[] }> = {
  products: { label: "Products", links: [
    { label: "All products", description: "Compare both closure families", href: "/products" },
    { label: "Metal crown caps", description: "Pry-off crowns, liners and decoration", href: "/products#crowns" },
    { label: "Plastic closures", description: "Bottle-neck formats and finish options", href: "/products#closures" },
    { label: "Formats & specifications", description: "Review documented neck finishes", href: "/products#formats" },
  ] },
  quality: { label: "Manufacturing & Quality", links: [
    { label: "Manufacturing capabilities", description: "Forming, lining, moulding and printing", href: "/quality#manufacturing" },
    { label: "Quality systems", description: "Process and listed management standards", href: "/quality#standards" },
    { label: "Discuss a specification", description: "Contact the technical team", href: "/contact" },
  ] },
  company: { label: "Company", links: [
    { label: "About Metal Crowns", description: "History and regional presence", href: "/about" },
    { label: "Locations", description: "Nairobi and Dar es Salaam", href: "/about#locations" },
    { label: "Guala Closures", description: "Our connection to the wider group", href: "/guala-closures" },
    { label: "Contact", description: "Sales and technical enquiries", href: "/contact" },
  ] },
};

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState<Group | null>(null);
  const [mobile, setMobile] = useState(false);
  const [mobileGroup, setMobileGroup] = useState<Group | null>(null);
  const headerRef = useRef<HTMLElement>(null);
  const triggers = useRef<Record<Group, HTMLButtonElement | null>>({ products: null, quality: null, company: null });

  useEffect(() => { setOpen(null); setMobile(false); setMobileGroup(null); }, [pathname]);
  useEffect(() => {
    const outside = (event: PointerEvent) => { if (!headerRef.current?.contains(event.target as Node)) { setOpen(null); setMobile(false); } };
    const escape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      if (open) { triggers.current[open]?.focus(); setOpen(null); }
      else if (mobile) { document.getElementById("mobile-toggle")?.focus(); setMobile(false); }
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => { document.removeEventListener("pointerdown", outside); document.removeEventListener("keydown", escape); };
  }, [open, mobile]);

  const close = () => { setOpen(null); setMobile(false); setMobileGroup(null); };
  const openQuote = (event: MouseEvent<HTMLButtonElement>) => { const focusTarget = mobile ? document.getElementById("mobile-toggle") : event.currentTarget; close(); window.dispatchEvent(new CustomEvent(openEnquiryEvent, { detail: { focusTarget } })); };
  return <header className="site-header" ref={headerRef}>
    <div className="header-inner shell">
      <Link className="brand" href="/" aria-label="Metal Crowns Limited home" onClick={close}><Image src="/images/mcl-logo.png" alt="" width={46} height={40} priority /><span>METAL CROWNS<small>LIMITED</small></span></Link>
      <nav className="desktop-nav" aria-label="Primary navigation">
        {(["products", "quality"] as Group[]).map(group => <div className="nav-group" key={group} onMouseEnter={() => setOpen(group)} onMouseLeave={() => setOpen(current => current === group ? null : current)}>
          <button ref={node => { triggers.current[group] = node; }} type="button" className="nav-trigger" aria-expanded={open === group} aria-controls={`${group}-menu`} onClick={() => setOpen(open === group ? null : group)}>{groups[group].label}<ChevronDown size={15} aria-hidden="true" /></button>
          <div className={`dropdown ${group === "products" ? "dropdown-wide" : ""}`} id={`${group}-menu`} hidden={open !== group}>
            {group === "products" && <div className="dropdown-intro"><p className="eyebrow">Closure portfolio</p><h2>Choose the right seal for your line.</h2><p>Start with the bottle finish and product requirements, then discuss fit, liner and decoration with our team.</p><Link href="/products" onClick={close}>Explore all products <ArrowUpRight size={17} /></Link></div>}
            <div className="dropdown-links">{groups[group].links.map(link => <Link href={link.href} onClick={close} key={link.href}><strong>{link.label}<ArrowUpRight size={16} aria-hidden="true" /></strong><span>{link.description}</span></Link>)}{group === "products" && <button type="button" onClick={openQuote} className="dropdown-enquiry">Request a product quote <ArrowUpRight size={16} /></button>}</div>
          </div>
        </div>)}
        <Link className="nav-link" href="/sustainability" onClick={close}>Sustainability</Link>
        <div className="nav-group" onMouseEnter={() => setOpen("company")} onMouseLeave={() => setOpen(current => current === "company" ? null : current)}><button ref={node => { triggers.current.company = node; }} type="button" className="nav-trigger" aria-expanded={open === "company"} aria-controls="company-menu" onClick={() => setOpen(open === "company" ? null : "company")}>Company<ChevronDown size={15} aria-hidden="true" /></button><div className="dropdown dropdown-small" id="company-menu" hidden={open !== "company"}><div className="dropdown-links">{groups.company.links.map(link => <Link href={link.href} onClick={close} key={link.href}><strong>{link.label}<ArrowUpRight size={16} aria-hidden="true" /></strong><span>{link.description}</span></Link>)}</div></div></div>
      </nav>
      <button className="button header-quote" type="button" onClick={openQuote}>Request a quote <ArrowUpRight size={17} aria-hidden="true" /></button>
      <button id="mobile-toggle" className="mobile-toggle" type="button" aria-label={mobile ? "Close navigation" : "Open navigation"} aria-controls="mobile-navigation" aria-expanded={mobile} onClick={() => setMobile(!mobile)}>{mobile ? <X /> : <Menu />}</button>
    </div>
    <nav id="mobile-navigation" className="mobile-nav" aria-label="Mobile navigation" hidden={!mobile}><div className="shell">
      {(["products", "quality", "company"] as Group[]).map(group => <div className="mobile-group" key={group}><button type="button" aria-expanded={mobileGroup === group} aria-controls={`mobile-${group}`} onClick={() => setMobileGroup(mobileGroup === group ? null : group)}>{groups[group].label}<ChevronDown size={18} /></button><div id={`mobile-${group}`} className="mobile-subnav" hidden={mobileGroup !== group}>{groups[group].links.map(link => <Link href={link.href} onClick={close} key={link.href}>{link.label}</Link>)}</div></div>)}
      <Link href="/sustainability" onClick={close}>Sustainability</Link><Link href="/contact" onClick={close}>Contact</Link><button className="button" type="button" onClick={openQuote}>Request a quote <ArrowUpRight size={17} /></button>
    </div></nav>
  </header>;
}

export function Footer() {
  return <footer className="site-footer"><div className="shell footer-grid"><div className="footer-brand"><Link href="/" className="brand"><Image src="/images/mcl-logo.png" alt="" width={46} height={40} /><span>METAL CROWNS<small>LIMITED</small></span></Link><p>Crown caps and plastic closures for beverage bottling.</p></div><div><h2>Explore</h2><Link href="/products">Products</Link><Link href="/quality">Manufacturing & Quality</Link><Link href="/sustainability">Sustainability</Link></div><div><h2>Company</h2><Link href="/about">About & locations</Link><Link href="/guala-closures">Guala Closures</Link><Link href="/contact">Contact</Link></div><div><h2>Get in touch</h2><a href={`mailto:${site.email}`}>{site.email}</a><PhoneNumbers /><p>{site.address}</p></div></div><div className="shell footer-bottom"><span>© {new Date().getFullYear()} Metal Crowns Limited</span><span>Manufacturing beverage closures since {site.founded}</span></div></footer>;
}
