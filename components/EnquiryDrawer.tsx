"use client";

import { ArrowUpRight, CircleCheck, Mail, MapPin, Phone, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import { openEnquiryEvent, site } from "@/lib/site";

export function EnquiryDrawer() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const familyRef = useRef<HTMLSelectElement>(null);
  const returnFocusRef = useRef<HTMLElement | null>(null);
  const [open, setOpen] = useState(false);
  const [view, setView] = useState<"form" | "details">("form");
  const [selectedFamily, setSelectedFamily] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "error" | "success">("idle");
  const [feedback, setFeedback] = useState("");

  const show = useCallback((focusTarget?: HTMLElement, family?: string) => {
    if (dialogRef.current?.open) return;
    returnFocusRef.current = focusTarget || triggerRef.current;
    setView("form");
    setSelectedFamily(family || "");
    setStatus("idle");
    setFeedback("");
    formRef.current?.reset();
    if (familyRef.current) familyRef.current.value = family || "";
    dialogRef.current?.showModal();
    setOpen(true);
    requestAnimationFrame(() => nameRef.current?.focus());
  }, []);

  useEffect(() => {
    const handleOpen = (event: Event) => { const detail = (event as CustomEvent<{ focusTarget?: HTMLElement; family?: string }>).detail; show(detail?.focusTarget, detail?.family); };
    window.addEventListener(openEnquiryEvent, handleOpen);
    return () => window.removeEventListener(openEnquiryEvent, handleOpen);
  }, [show]);

  function close() {
    dialogRef.current?.close();
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    const fields = new FormData(event.currentTarget);
    const get = (name: string) => String(fields.get(name) || "").trim();
    setStatus("sending");
    setFeedback("");
    try {
      const response = await fetch("/api/enquiry", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name: get("name"), company: get("company"), email: get("email"), phone: get("phone"), productFamily: get("productFamily"), message: get("message"), website: get("website") }) });
      const result: unknown = await response.json();
      const message = result && typeof result === "object" && "message" in result && typeof result.message === "string" ? result.message : "Something went wrong. Please try again.";
      if (!response.ok) throw new Error(message);
      setFeedback(message);
      setStatus("success");
      formRef.current?.reset();
    } catch (error) {
      setFeedback(error instanceof Error ? error.message : "Something went wrong. Please try again.");
      setStatus("error");
    }
  }

  return <>
    <button ref={triggerRef} type="button" className="enquiry-float" aria-label="Open sales and technical enquiry" aria-haspopup="dialog" aria-expanded={open} onClick={() => show(triggerRef.current || undefined)}><Mail size={24} aria-hidden="true" /></button>
    <dialog ref={dialogRef} className="enquiry-drawer" aria-labelledby="enquiry-drawer-title" aria-describedby="enquiry-drawer-description" onClose={() => { setOpen(false); if (returnFocusRef.current?.isConnected) returnFocusRef.current.focus(); else triggerRef.current?.focus(); }} onClick={event => { if (event.target === dialogRef.current) close(); }}>
      <div className="enquiry-drawer-inner">
        <div className="enquiry-drawer-head"><div><p className="eyebrow">Metal Crowns Limited</p><h2 id="enquiry-drawer-title">Let&apos;s discuss your closure.</h2><p id="enquiry-drawer-description">Send an enquiry or get in touch directly.</p></div><button type="button" className="enquiry-drawer-close" aria-label="Close enquiry" onClick={close}><X size={22} aria-hidden="true" /></button></div>
        <div className="enquiry-drawer-switch" aria-label="Enquiry options"><button type="button" aria-pressed={view === "form"} onClick={() => setView("form")}>Enquiry form</button><button type="button" aria-pressed={view === "details"} onClick={() => setView("details")}>Contact details</button></div>
        <div className="enquiry-view-window"><div className={`enquiry-view-track${view === "details" ? " is-details" : ""}`}>
        <div className="enquiry-view-panel enquiry-drawer-body" aria-hidden={view !== "form"} inert={view !== "form"}>
          {status === "success" ? <div className="enquiry-success" role="status"><CircleCheck size={42} aria-hidden="true" /><h3>Enquiry sent.</h3><p>{feedback}</p><p>We&apos;ll reply to the email address you provided.</p><button type="button" className="text-link" onClick={() => { setStatus("idle"); requestAnimationFrame(() => nameRef.current?.focus()); }}>Send another enquiry <ArrowUpRight size={17} aria-hidden="true" /></button></div> : <form ref={formRef} onSubmit={submit}>
            <div className="enquiry-form-grid">
              <label className="enquiry-field-wide">Product family<select ref={familyRef} name="productFamily" defaultValue={selectedFamily}><option value="">Select a product</option><option>Metal crown caps</option><option>Plastic closures</option><option>Not sure yet</option></select></label>
              <label><span>Your name <b aria-hidden="true">*</b></span><input ref={nameRef} name="name" type="text" autoComplete="name" required /></label>
              <label><span>Company <b aria-hidden="true">*</b></span><input name="company" type="text" autoComplete="organization" required /></label>
              <label><span>Work email <b aria-hidden="true">*</b></span><input name="email" type="email" autoComplete="email" required /></label>
              <label>Phone<input name="phone" type="tel" autoComplete="tel" /></label>
              <label className="enquiry-field-wide"><span>What do you need? <b aria-hidden="true">*</b></span><textarea name="message" rows={3} placeholder="Bottle finish, beverage, volumes, decoration or technical question." required /></label>
            </div>
            <label className="enquiry-honeypot" aria-hidden="true">Website<input name="website" type="text" tabIndex={-1} autoComplete="off" /></label>
            <p className="enquiry-email-note">Your enquiry is sent directly to our team. Required fields are marked *.</p>
            {status === "error" && <p className="enquiry-error" role="alert">{feedback} <button type="button" onClick={() => setView("details")}>View contact details</button></p>}
            <button className="button enquiry-submit" type="submit" disabled={status === "sending"}>{status === "sending" ? "Sending enquiry…" : "Send enquiry"} <ArrowUpRight size={18} aria-hidden="true" /></button>
          </form>}
        </div>
        <div className="enquiry-view-panel enquiry-contact-panel" aria-hidden={view !== "details"} inert={view !== "details"}><p className="eyebrow">Contact Metal Crowns</p><h3>Reach the team directly.</h3><a href={`mailto:${site.email}`}><Mail size={20} aria-hidden="true" /><span><small>Email</small><strong>{site.email}</strong></span><ArrowUpRight size={17} aria-hidden="true" /></a><a href={`tel:${site.phoneHref}`}><Phone size={20} aria-hidden="true" /><span><small>Telephone</small><strong>{site.phoneDisplay}</strong></span><ArrowUpRight size={17} aria-hidden="true" /></a><div className="enquiry-contact-address"><MapPin size={20} aria-hidden="true" /><span><small>Visit or write</small><strong>{site.address}</strong><a href={site.mapUrl} target="_blank" rel="noopener noreferrer">Open in Google Maps <ArrowUpRight size={15} aria-hidden="true" /></a></span></div><button type="button" className="text-link" onClick={() => { setView("form"); requestAnimationFrame(() => nameRef.current?.focus()); }}>Back to enquiry form <ArrowUpRight size={17} aria-hidden="true" /></button></div>
        </div></div>
      </div>
    </dialog>
  </>;
}
