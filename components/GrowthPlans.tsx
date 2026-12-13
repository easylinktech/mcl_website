import { ArrowUpRight, BatteryCharging, Factory, Leaf, Recycle } from "lucide-react";

const plans = [
  { icon: Recycle, status: "PRODUCT DEVELOPMENT", title: "Lighter closures", copy: "The company profile describes investment in a lightweight closure for standard 26/22 GME 30.40 finishes, with standard slit and tethered slit options." },
  { icon: Leaf, status: "PLANNED", title: "More solar capacity", copy: "Further solar investment is planned to increase renewable generation and continue reducing greenhouse gas emissions." },
  { icon: BatteryCharging, status: "PLANNED", title: "Cleaner print operations", copy: "An air incinerator is planned for the printing line ovens as part of work to manage emissions from production." },
  { icon: Factory, status: "UNDER DISCUSSION", title: "Regional expansion", copy: "The profile notes plans to restart the Ethiopia crown plant and discussions about an in-plant crown manufacturing setup in Burundi." },
];

export function GrowthPlans() {
  return (
    <section className="growth-plans section-pad">
      <div className="eyebrow"><span /> The next chapter</div>
      <h2>Growing with<br /><em>purpose and care.</em></h2>
      <p className="growth-plans-intro">These development priorities are described in the supplied company profile. Timing and status can evolve as projects progress.</p>
      <div className="growth-grid">{plans.map(({ icon: Icon, status, title, copy }) => <article key={title}><span className="growth-icon"><Icon /></span><small>{status}</small><h3>{title}</h3><p>{copy}</p><ArrowUpRight className="growth-arrow" size={17} /></article>)}</div>
    </section>
  );
}
