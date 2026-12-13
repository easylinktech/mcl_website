import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function GualaFeature() {
  return (
    <section className="guala-home section-pad">
      <div className="guala-home-copy">
        <div className="eyebrow"><span /> Part of Guala Closures</div>
        <h2>Local expertise.<br /><em>Global connection.</em></h2>
        <p>Metal Crowns brings East African crown cap experience into a wider network of closure makers serving beverage, food and pharmaceutical brands around the world.</p>
        <Link className="arrow-link" href="/guala-closures">Explore the Group connection <ArrowUpRight size={17} /></Link>
      </div>
      <div className="guala-home-image"><Image src="/images/closure-filling.jpg" alt="A closure filling line at the Metal Crowns factory" fill className="cover-img" /><span>PROTECTION. FUNCTION. BRAND EXPRESSION.</span></div>
    </section>
  );
}
