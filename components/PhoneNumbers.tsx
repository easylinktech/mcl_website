import { site } from "@/lib/site";

export function PhoneNumbers() {
  return <span className="phone-number-list">{site.phones.map((phone, index) => <a href={`tel:${phone.replace(/\s/g, "")}`} key={`${phone}-${index}`}>{phone}</a>)}</span>;
}
