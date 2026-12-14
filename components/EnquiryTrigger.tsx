"use client";

import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import { openEnquiryEvent } from "@/lib/site";

export function EnquiryTrigger({ children, className = "button", family }: { children: ReactNode; className?: string; family?: string }) {
  return <button type="button" className={className} onClick={event => window.dispatchEvent(new CustomEvent(openEnquiryEvent, { detail: { focusTarget: event.currentTarget, family } }))}>{children}<ArrowUpRight size={18} aria-hidden="true" /></button>;
}
