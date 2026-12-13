"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";

export function Header() {
  const [open, setOpen] = useState(false);
  const closeMenu = () => setOpen(false);

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="brand" href="/" aria-label="Metal Crowns Limited home" onClick={closeMenu}>
          <Image src="/images/mcl-logo.png" alt="" width={43} height={43} />
          <span className="brand-name">METAL CROWNS<small>LIMITED &middot; EST. 1978</small></span>
        </Link>
        <button className="mobile-menu" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>
          <span /><span />
        </button>
        <nav className={`main-nav ${open ? "nav-open" : ""}`} aria-label="Main navigation">
          <Link href="/about" onClick={closeMenu}>About</Link>
          <Link href="/products" onClick={closeMenu}>Products</Link>
          <Link href="/quality" onClick={closeMenu}>Quality</Link>
          <Link href="/guala-closures" onClick={closeMenu}>Guala Closures</Link>
          <Link href="/sustainability" onClick={closeMenu}>Sustainability</Link>
        </nav>
        <Link className="nav-cta" href="/contact">Let&apos;s talk <ArrowUpRight size={16} /></Link>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div>
          <Link className="brand footer-brand" href="/">
            <Image src="/images/mcl-logo.png" alt="" width={43} height={43} />
            <span className="brand-name">METAL CROWNS<small>LIMITED &middot; EST. 1978</small></span>
          </Link>
          <p>Packaging the moments that bring us together.</p>
        </div>
        <div className="footer-col">
          <span className="footer-label">Explore</span>
          <Link href="/about">About Metal Crowns</Link>
          <Link href="/products">Our products</Link>
          <Link href="/guala-closures">Guala Closures</Link>
          <Link href="/quality">Quality &amp; certifications</Link>
          <Link href="/sustainability">Sustainability</Link>
        </div>
        <div className="footer-col">
          <span className="footer-label">Connect</span>
          <a href="mailto:contactus@metalcrowns.com">contactus@metalcrowns.com</a>
          <a href="tel:+254202444875">+254 20 244 4875 / 6</a>
          <span>Nanyuki Road, Nairobi, Kenya</span>
          <a href="https://www.metalcrowns.co.ke/contact" target="_blank" rel="noreferrer">Official website <ArrowUpRight size={14} /></a>
        </div>
        <div className="footer-signoff">Since <b>1978</b><span>Made for what&apos;s next.</span></div>
      </div>
      <div className="footer-bottom"><span>&copy; {new Date().getFullYear()} Metal Crowns Limited. All rights reserved.</span><span>Manufacturing with care in East Africa.</span></div>
    </footer>
  );
}
