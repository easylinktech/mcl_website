import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { site } from "@/lib/site";

export const runtime = "nodejs";

const allowedFamilies = new Set(["", "Metal crown caps", "Plastic closures", "Not sure yet"]);
const attempts = new Map<string, { count: number; resetAt: number }>();
const windowMs = 10 * 60 * 1000;
const maxAttempts = 5;

function stringField(value: unknown, maxLength: number) {
  return typeof value === "string" && value.length <= maxLength ? value.trim() : null;
}

function json(message: string, status: number) {
  return NextResponse.json({ message }, { status, headers: { "Cache-Control": "no-store" } });
}

export async function POST(request: NextRequest) {
  if (!request.headers.get("content-type")?.includes("application/json")) return json("Invalid request.", 415);

  let fields: Record<string, unknown>;
  try {
    const raw = await request.text();
    if (raw.length > 12_000) return json("Enquiry is too long.", 413);
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return json("Invalid enquiry.", 400);
    fields = parsed as Record<string, unknown>;
  } catch {
    return json("Invalid enquiry.", 400);
  }

  // An off-screen field catches basic automated submissions without burdening visitors.
  if (fields.website) return json("Enquiry received.", 200);

  const name = stringField(fields.name, 100);
  const company = stringField(fields.company, 120);
  const email = stringField(fields.email, 254);
  const phone = stringField(fields.phone ?? "", 50);
  const productFamily = stringField(fields.productFamily ?? "", 40);
  const message = stringField(fields.message, 4_000);
  if (!name || !company || !email || phone === null || productFamily === null || !message || !allowedFamilies.has(productFamily) || !/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(email) || /[\u0000-\u001f\u007f]/.test(name + company + phone)) {
    return json("Please check the required fields and email address.", 400);
  }

  const smtpUser = process.env.SMTP_USER;
  const smtpPassword = process.env.SMTP_APP_PASSWORD;
  const smtpHost = process.env.SMTP_HOST || "smtp.zoho.com";
  const smtpPort = Number(process.env.SMTP_PORT || 465);
  const recipient = process.env.ENQUIRY_TO_EMAIL || site.email;
  if (!smtpUser || !smtpPassword || !Number.isInteger(smtpPort) || smtpPort < 1 || smtpPort > 65535) {
    return json("Enquiries are temporarily unavailable. Please contact us by email or phone.", 503);
  }

  const key = request.headers.get("x-real-ip") || request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || email.toLowerCase();
  const now = Date.now();
  if (attempts.size > 2_000) for (const [entryKey, entry] of attempts) if (entry.resetAt <= now) attempts.delete(entryKey);
  const previous = attempts.get(key);
  if (previous && previous.resetAt > now && previous.count >= maxAttempts) return json("Please wait a few minutes before sending another enquiry.", 429);
  attempts.set(key, previous && previous.resetAt > now ? { count: previous.count + 1, resetAt: previous.resetAt } : { count: 1, resetAt: now + windowMs });

  try {
    const transport = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpPort === 465,
      requireTLS: smtpPort !== 465,
      auth: { user: smtpUser, pass: smtpPassword },
      connectionTimeout: 10_000,
      greetingTimeout: 10_000,
      socketTimeout: 20_000,
    });
    await transport.sendMail({
      from: { name: "Metal Crowns Website", address: smtpUser },
      to: recipient,
      replyTo: { name, address: email },
      subject: `${productFamily || "General"} enquiry — Metal Crowns`,
      text: [
        "New website enquiry",
        "",
        `Product family: ${productFamily || "To be discussed"}`,
        `Name: ${name}`,
        `Company: ${company}`,
        `Email: ${email}`,
        `Phone: ${phone || "Not provided"}`,
        "",
        "Requirement:",
        message,
      ].join("\n"),
    });
    return json("Enquiry sent. Our team will respond by email.", 200);
  } catch (error) {
    console.error("Enquiry delivery failed:", error instanceof Error ? error.name : "Unknown error");
    return json("We could not send your enquiry right now. Please try again or contact us directly.", 502);
  }
}
