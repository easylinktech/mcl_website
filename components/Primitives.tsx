import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { EnquiryTrigger } from "@/components/EnquiryTrigger";

export function PageIntro({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <section className="page-intro shell">
      <p className="eyebrow">{eyebrow}</p>
      <h1>{title}</h1>
      <p className="lede">{description}</p>
    </section>
  );
}

export function Photo({
  src,
  alt,
  className = "",
  priority = false,
  sizes = "(max-width: 760px) 100vw, 50vw",
}: {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  sizes?: string;
}) {
  return (
    <div className={`photo ${className}`}>
      <Image src={src} alt={alt} fill priority={priority} sizes={sizes} />
    </div>
  );
}

export function TextLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <Link className="text-link" href={href}>
      {children}
      <ArrowUpRight size={18} aria-hidden="true" />
    </Link>
  );
}

export function EnquiryBand({
  title = "Ready to discuss a closure?",
  copy = "Tell us about your bottle, beverage and production requirements. Our team can help identify the right next step.",
  family,
}: {
  title?: string;
  copy?: string;
  family?: string;
}) {
  return (
    <section className="enquiry-band">
      <div className="shell enquiry-band-inner">
        <div>
          <p className="eyebrow">Sales & technical enquiries</p>
          <h2>{title}</h2>
          <p>{copy}</p>
        </div>
        <EnquiryTrigger className="button button-inverse" family={family}>Request a quote</EnquiryTrigger>
      </div>
    </section>
  );
}

export function SpecTable({
  caption,
  headings,
  rows,
}: {
  caption: string;
  headings: readonly string[];
  rows: readonly (readonly string[])[];
}) {
  return (
    <div
      className="table-scroll"
      role="region"
      aria-label={caption}
      tabIndex={0}
    >
      <table>
        <caption>{caption}</caption>
        <thead>
          <tr>
            {headings.map((heading) => (
              <th scope="col" key={heading}>
                {heading}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, index) => (
            <tr key={index}>
              {row.map((cell, cellIndex) =>
                cellIndex === 0 ? (
                  <th scope="row" key={cellIndex}>
                    {cell}
                  </th>
                ) : (
                  <td key={cellIndex}>{cell}</td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
