import { NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";

/**
 * Enquiry API — validates submissions server-side and appends them to a
 * local JSON store (data/enquiries.json, git-ignored). This is a real,
 * working backend: the contact form genuinely stores enquiries.
 *
 * NOTE: outbound email notification is intentionally NOT claimed — staff
 * retrieve enquiries from the store until an SMTP/form service is
 * configured.
 */

// When DATA_DIR is set (managed hosting), the store lives in the writable
// data directory instead of the app directory.
const STORE_DIR = process.env.DATA_DIR
  ? path.join(process.env.DATA_DIR, "enquiries")
  : path.join(process.cwd(), "data");
const STORE_PATH = path.join(STORE_DIR, "enquiries.json");

type EnquiryPayload = {
  name?: string;
  email?: string;
  phone?: string;
  enquiryType?: string;
  courseInterest?: string | null;
  message?: string;
  consent?: boolean;
  company?: string; // honeypot
};

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const phoneRe = /^[0-9+\-\s]{8,15}$/;

export async function POST(request: Request) {
  let body: EnquiryPayload;
  try {
    body = (await request.json()) as EnquiryPayload;
  } catch {
    return NextResponse.json({ success: false, error: "Invalid request body." }, { status: 400 });
  }

  // Honeypot: silently accept bot submissions without storing them.
  if (typeof body.company === "string" && body.company.trim() !== "") {
    return NextResponse.json({ success: true });
  }

  const name = (body.name ?? "").trim();
  const email = (body.email ?? "").trim();
  const phone = (body.phone ?? "").trim();
  const enquiryType = (body.enquiryType ?? "").trim();
  const message = (body.message ?? "").trim();

  const fieldErrors: Record<string, string> = {};
  if (name.length < 2) fieldErrors.name = "Please enter your full name.";
  if (!emailRe.test(email)) fieldErrors.email = "Please enter a valid email address.";
  if (!phoneRe.test(phone)) fieldErrors.phone = "Please enter a valid phone number.";
  if (!enquiryType) fieldErrors.enquiryType = "Please choose an enquiry type.";
  if (message.length < 10) fieldErrors.message = "Please tell us a little more.";
  if (!body.consent) fieldErrors.consent = "Consent is required.";

  if (Object.keys(fieldErrors).length > 0) {
    return NextResponse.json(
      { success: false, error: "Validation failed.", fieldErrors },
      { status: 400 }
    );
  }

  const record = {
    id: `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`,
    receivedAt: new Date().toISOString(),
    name,
    email,
    phone,
    enquiryType,
    courseInterest: body.courseInterest ?? null,
    message,
  };

  try {
    await fs.mkdir(path.dirname(STORE_PATH), { recursive: true });
    let existing: unknown[] = [];
    try {
      existing = JSON.parse(await fs.readFile(STORE_PATH, "utf8"));
      if (!Array.isArray(existing)) existing = [];
    } catch {
      existing = [];
    }
    existing.push(record);
    await fs.writeFile(STORE_PATH, JSON.stringify(existing, null, 2) + "\n", "utf8");
  } catch (err) {
    console.error("[enquiry] storage failed:", err);
    return NextResponse.json(
      { success: false, error: "Could not store the enquiry right now." },
      { status: 500 }
    );
  }

  return NextResponse.json({ success: true, id: record.id });
}
