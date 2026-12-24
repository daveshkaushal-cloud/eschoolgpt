"use client";

import { useState, useId } from "react";
import { CheckCircle2, AlertCircle, Loader2, Send } from "lucide-react";
import { courses } from "@/data/courses";
import { aiCourses } from "@/data/ai-courses";
import { cn } from "@/lib/utils";

type FormState = {
  name: string;
  email: string;
  phone: string;
  enquiryType: string;
  courseInterest: string;
  message: string;
  consent: boolean;
  company: string; // honeypot
};

const initial: FormState = {
  name: "",
  email: "",
  phone: "",
  enquiryType: "",
  courseInterest: "",
  message: "",
  consent: false,
  company: "",
};

const enquiryTypes = [
  "Technical Academics — course enquiry",
  "E-School AI Academy — programme enquiry",
  "Summer training",
  "Internship",
  "Placement assistance",
  "Software development project",
  "Other",
];

type Errors = Partial<Record<keyof FormState, string>>;

function validate(form: FormState): Errors {
  const errors: Errors = {};
  if (form.name.trim().length < 2) errors.name = "Please enter your full name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim()))
    errors.email = "Please enter a valid email address.";
  if (!/^[0-9+\-\s]{8,15}$/.test(form.phone.trim()))
    errors.phone = "Please enter a valid phone number.";
  if (!form.enquiryType) errors.enquiryType = "Please choose what this enquiry is about.";
  if (form.message.trim().length < 10)
    errors.message = "Please tell us a little more (at least 10 characters).";
  if (!form.consent) errors.consent = "Please allow us to contact you back.";
  return errors;
}

const inputClasses =
  "w-full rounded-edge border border-navy-200 bg-ivory-50 px-4 py-3 text-[0.95rem] text-navy-900 placeholder:text-navy-300 transition-colors focus:border-accent-500 focus:outline-none focus:ring-2 focus:ring-accent-500/20";

const labelClasses = "block text-[0.85rem] font-semibold text-navy-800 mb-1.5";

export function EnquiryForm() {
  const [form, setForm] = useState<FormState>(initial);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const formId = useId();

  const set = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const courseOptions: Record<string, string[]> = {
    "Technical Academics — course enquiry": courses.map((c) => c.title),
    "E-School AI Academy — programme enquiry": aiCourses.map((c) => c.title),
    "Summer training": ["Programming foundations", "Web development", "Mobile development", "Cloud & data", "AI Academy tracks"],
  };

  const availableCourses = form.enquiryType ? (courseOptions[form.enquiryType] ?? []) : [];

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const validation = validate(form);
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      return;
    }
    setStatus("submitting");
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          phone: form.phone.trim(),
          enquiryType: form.enquiryType,
          courseInterest: form.courseInterest || null,
          message: form.message.trim(),
          consent: form.consent,
          company: form.company,
        }),
      });
      if (!res.ok) throw new Error(`Request failed: ${res.status}`);
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div
        role="status"
        className="flex flex-col items-start gap-4 border border-lime-600/50 bg-lime-400/10 p-8"
      >
        <CheckCircle2 aria-hidden className="size-9 text-lime-600" />
        <h3 className="font-heading text-[1.3rem] font-semibold text-navy-900">
          Your enquiry has been recorded.
        </h3>
        <p className="text-[0.95rem] leading-relaxed text-navy-600">
          Thank you, {form.name.split(" ")[0] || "there"} — your enquiry has
          been submitted and stored securely. Our team reviews enquiries
          regularly and will contact you on the details you provided.
        </p>
        <p className="text-[0.8rem] leading-relaxed text-navy-500">
          Note: automated email confirmations are not yet configured on this
          website — your submission is safely recorded for staff follow-up.
        </p>
        <button
          type="button"
          onClick={() => {
            setForm(initial);
            setStatus("idle");
          }}
          className="mt-2 font-heading text-[0.9rem] font-semibold text-accent-600 link-underline"
        >
          Submit another enquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="border border-navy-200/70 bg-ivory-100/50 p-7 md:p-9">
      {status === "error" ? (
        <div role="alert" className="mb-6 flex items-start gap-3 border border-red-300 bg-red-50 p-4 text-[0.88rem] text-red-800">
          <AlertCircle aria-hidden className="mt-0.5 size-5 shrink-0" />
          <p>
            Something went wrong submitting your enquiry — please check your
            connection and try again, or contact us directly once contact
            details are published.
          </p>
        </div>
      ) : null}

      <div className="grid gap-5 sm:grid-cols-2">
        {/* Honeypot — invisible to humans, catches naive bots */}
        <input
          type="text"
          name="company"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          value={form.company}
          onChange={(e) => set("company", e.target.value)}
          className="absolute -left-[9999px] h-0 w-0 opacity-0"
        />

        <div>
          <label htmlFor={`${formId}-name`} className={labelClasses}>
            Full name <span aria-hidden className="text-accent-600">*</span>
          </label>
          <input
            id={`${formId}-name`}
            type="text"
            autoComplete="name"
            className={cn(inputClasses, errors.name && "border-red-400")}
            value={form.name}
            onChange={(e) => set("name", e.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? `${formId}-name-err` : undefined}
            placeholder="e.g. Aditi Sharma"
          />
          {errors.name ? (
            <p id={`${formId}-name-err`} className="mt-1.5 text-[0.8rem] text-red-600">{errors.name}</p>
          ) : null}
        </div>

        <div>
          <label htmlFor={`${formId}-phone`} className={labelClasses}>
            Phone <span aria-hidden className="text-accent-600">*</span>
          </label>
          <input
            id={`${formId}-phone`}
            type="tel"
            autoComplete="tel"
            className={cn(inputClasses, errors.phone && "border-red-400")}
            value={form.phone}
            onChange={(e) => set("phone", e.target.value)}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? `${formId}-phone-err` : undefined}
            placeholder="Your contact number"
          />
          {errors.phone ? (
            <p id={`${formId}-phone-err`} className="mt-1.5 text-[0.8rem] text-red-600">{errors.phone}</p>
          ) : null}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor={`${formId}-email`} className={labelClasses}>
            Email <span aria-hidden className="text-accent-600">*</span>
          </label>
          <input
            id={`${formId}-email`}
            type="email"
            autoComplete="email"
            className={cn(inputClasses, errors.email && "border-red-400")}
            value={form.email}
            onChange={(e) => set("email", e.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? `${formId}-email-err` : undefined}
            placeholder="you@example.com"
          />
          {errors.email ? (
            <p id={`${formId}-email-err`} className="mt-1.5 text-[0.8rem] text-red-600">{errors.email}</p>
          ) : null}
        </div>

        <div>
          <label htmlFor={`${formId}-type`} className={labelClasses}>
            This enquiry is about <span aria-hidden className="text-accent-600">*</span>
          </label>
          <select
            id={`${formId}-type`}
            className={cn(inputClasses, "appearance-none", !form.enquiryType && "text-navy-300", errors.enquiryType && "border-red-400")}
            value={form.enquiryType}
            onChange={(e) => {
              set("enquiryType", e.target.value);
              set("courseInterest", "");
            }}
            aria-invalid={Boolean(errors.enquiryType)}
            aria-describedby={errors.enquiryType ? `${formId}-type-err` : undefined}
          >
            <option value="" disabled>
              Choose a division or purpose
            </option>
            {enquiryTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
          {errors.enquiryType ? (
            <p id={`${formId}-type-err`} className="mt-1.5 text-[0.8rem] text-red-600">{errors.enquiryType}</p>
          ) : null}
        </div>

        <div>
          <label htmlFor={`${formId}-course`} className={labelClasses}>
            Specific interest <span className="font-normal text-navy-400">(optional)</span>
          </label>
          <select
            id={`${formId}-course`}
            className={cn(inputClasses, "appearance-none", !form.courseInterest && "text-navy-300")}
            value={form.courseInterest}
            onChange={(e) => set("courseInterest", e.target.value)}
            disabled={availableCourses.length === 0}
          >
            <option value="">
              {availableCourses.length === 0 ? "Choose an enquiry type first" : "Select a programme"}
            </option>
            {availableCourses.map((course) => (
              <option key={course} value={course}>
                {course}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor={`${formId}-message`} className={labelClasses}>
            Your message <span aria-hidden className="text-accent-600">*</span>
          </label>
          <textarea
            id={`${formId}-message`}
            rows={5}
            className={cn(inputClasses, "resize-y", errors.message && "border-red-400")}
            value={form.message}
            onChange={(e) => set("message", e.target.value)}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? `${formId}-message-err` : undefined}
            placeholder="Tell us your background and what you want to achieve — a course, a project, a career change…"
          />
          {errors.message ? (
            <p id={`${formId}-message-err`} className="mt-1.5 text-[0.8rem] text-red-600">{errors.message}</p>
          ) : null}
        </div>

        <div className="sm:col-span-2">
          <label className="flex items-start gap-3 text-[0.88rem] leading-relaxed text-navy-700">
            <input
              type="checkbox"
              checked={form.consent}
              onChange={(e) => set("consent", e.target.checked)}
              aria-invalid={Boolean(errors.consent)}
              className="mt-1 size-4 shrink-0 accent-accent-500"
            />
            <span>
              I agree to be contacted by E-School about this enquiry. My
              details are used only for this purpose.
              {errors.consent ? (
                <span className="block mt-1 text-[0.8rem] text-red-600">{errors.consent}</span>
              ) : null}
            </span>
          </label>
        </div>
      </div>

      <button
        type="submit"
        disabled={status === "submitting"}
        className="mt-7 inline-flex items-center justify-center gap-2.5 rounded-edge bg-accent-500 px-7 py-3.5 font-heading text-[0.95rem] font-semibold text-white transition-colors hover:bg-accent-600 disabled:opacity-60"
      >
        {status === "submitting" ? (
          <>
            <Loader2 aria-hidden className="size-4 animate-spin" />
            Submitting…
          </>
        ) : (
          <>
            <Send aria-hidden className="size-4" />
            Submit Enquiry
          </>
        )}
      </button>
    </form>
  );
}
