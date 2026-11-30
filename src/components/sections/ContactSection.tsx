"use client";

import React, { useState } from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Mail,
  MessageSquare,
  Phone,
} from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { getContactEmail } from "@/lib/utils";
import { SectionHeading } from "@/components/ui/SectionHeading";

interface FormState {
  name: string;
  email: string;
  message: string;
}

export function ContactSection() {
  const contactEmail = getContactEmail();
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    message: "",
  });
  const [errors, setErrors] = useState<Partial<FormState>>({});
  const [submitted, setSubmitted] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contactEmail);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.phone);
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2200);
    } catch {
      setCopiedPhone(false);
    }
  };

  const validate = (): boolean => {
    const nextErrors: Partial<FormState> = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = "Please enter your name (at least 2 characters).";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = "Please enter a message (at least 10 characters).";
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <section id="contact" className="bg-[#F7F6F2] py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          index="07"
          label="Contact"
          title="Available for Internships & Full-Time Opportunities"
          description="I'm open to opportunities where I can contribute to real-world software engineering and AI projects, collaborate with talented teams, and continue growing as an engineer."
        />

        {/* Quick Action Strip */}
        <div className="mb-10 flex flex-wrap items-center gap-3">
          <a
            href={`mailto:${contactEmail}`}
            className="inline-flex items-center gap-2 rounded-md bg-[#191919] px-5 py-3 text-sm font-medium text-[#F7F6F2] transition-colors hover:bg-[#A85D43]"
          >
            <Mail className="h-4 w-4" />
            <span>Email Me</span>
          </a>
          <a
            href={PROFILE.resumePath}
            download="Machavarapu_Prabhu_Satwika_Resume.pdf"
            className="inline-flex items-center gap-2 rounded-md border border-[#191919] bg-white px-5 py-3 text-sm font-medium text-[#191919] transition-colors hover:border-[#A85D43] hover:text-[#A85D43]"
          >
            <Download className="h-4 w-4" />
            <span>Download Resume</span>
          </a>
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-md border border-[#E5E2DC] bg-white px-5 py-3 text-sm font-medium text-[#191919] transition-colors hover:border-[#191919]"
          >
            <span>LinkedIn</span>
            <ArrowUpRight className="h-4 w-4 text-[#737373]" />
          </a>
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-md border border-[#E5E2DC] bg-white px-5 py-3 text-sm font-medium text-[#191919] transition-colors hover:border-[#191919]"
          >
            <span>GitHub</span>
            <ArrowUpRight className="h-4 w-4 text-[#737373]" />
          </a>
        </div>

        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="space-y-6 lg:col-span-5">
            {/* Direct Email */}
            <div className="rounded-lg border border-[#E5E2DC] bg-white p-6">
              <p className="font-mono text-xs uppercase tracking-wider text-[#737373]">
                Direct Email
              </p>
              <a
                href={`mailto:${contactEmail}`}
                className="mt-2 flex items-center gap-2 font-mono text-sm font-medium text-[#191919] hover:text-[#A85D43] break-all"
              >
                <Mail className="h-4 w-4 shrink-0 text-[#A85D43]" />
                <span>{contactEmail}</span>
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="mt-4 inline-flex items-center gap-2 rounded-md border border-[#E5E2DC] bg-[#F7F6F2] px-3.5 py-2 font-mono text-xs text-[#191919] transition-colors hover:border-[#191919]"
              >
                {copiedEmail ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#A85D43]" />
                    <span>Copied to clipboard</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy email address</span>
                  </>
                )}
              </button>
            </div>

            {/* Direct Phone & WhatsApp */}
            <div className="rounded-lg border border-[#E5E2DC] bg-white p-6">
              <p className="font-mono text-xs uppercase tracking-wider text-[#737373]">
                Phone &amp; WhatsApp
              </p>
              <a
                href={`tel:+${PROFILE.phoneDigits}`}
                className="mt-2 flex items-center gap-2 font-mono text-sm font-medium text-[#191919] hover:text-[#A85D43]"
              >
                <Phone className="h-4 w-4 shrink-0 text-[#A85D43]" />
                <span>{PROFILE.phone}</span>
              </a>
              <div className="mt-4 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={handleCopyPhone}
                  className="inline-flex items-center gap-2 rounded-md border border-[#E5E2DC] bg-[#F7F6F2] px-3.5 py-2 font-mono text-xs text-[#191919] transition-colors hover:border-[#191919]"
                >
                  {copiedPhone ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#A85D43]" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy number</span>
                    </>
                  )}
                </button>
                <a
                  href={`https://wa.me/${PROFILE.phoneDigits}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md border border-[#E5E2DC] bg-[#F7F6F2] px-3.5 py-2 font-mono text-xs text-[#191919] transition-colors hover:border-[#A85D43]"
                >
                  <MessageSquare className="h-3.5 w-3.5 text-[#A85D43]" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            noValidate
            className="rounded-lg border border-[#E5E2DC] bg-white p-6 sm:p-8 lg:col-span-7"
          >
            <h3 className="font-display text-xl font-bold text-[#191919]">
              Send a message
            </h3>
            <p className="mt-1 text-sm text-[#737373]">
              Share details about your team, project, or engineering role.
            </p>

            {submitted && (
              <div className="mt-4 rounded-md border border-[#A85D43]/40 bg-[#F7F6F2] p-4 text-xs text-[#191919]">
                Thank you for reaching out. You can also connect directly via{" "}
                <a
                  href={`mailto:${contactEmail}`}
                  className="font-medium text-[#A85D43] underline"
                >
                  {contactEmail}
                </a>{" "}
                or{" "}
                <a
                  href={`tel:+${PROFILE.phoneDigits}`}
                  className="font-medium text-[#A85D43] underline"
                >
                  {PROFILE.phone}
                </a>
                .
              </div>
            )}

            <div className="mt-6 space-y-4">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-1.5 block font-mono text-xs text-[#191919]"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={form.name}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, name: e.target.value }))
                  }
                  placeholder="Your name"
                  className="w-full rounded-md border border-[#E5E2DC] bg-[#F7F6F2]/60 px-4 py-2.5 text-sm text-[#191919] placeholder-[#737373] outline-none transition-colors focus:border-[#A85D43] focus:bg-white"
                />
                {errors.name && (
                  <p className="mt-1 text-xs text-[#A85D43]">{errors.name}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-1.5 block font-mono text-xs text-[#191919]"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={form.email}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, email: e.target.value }))
                  }
                  placeholder="you@company.com"
                  className="w-full rounded-md border border-[#E5E2DC] bg-[#F7F6F2]/60 px-4 py-2.5 text-sm text-[#191919] placeholder-[#737373] outline-none transition-colors focus:border-[#A85D43] focus:bg-white"
                />
                {errors.email && (
                  <p className="mt-1 text-xs text-[#A85D43]">{errors.email}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block font-mono text-xs text-[#191919]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={form.message}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, message: e.target.value }))
                  }
                  placeholder="Tell me about the problem or opportunity..."
                  className="w-full resize-none rounded-md border border-[#E5E2DC] bg-[#F7F6F2]/60 px-4 py-2.5 text-sm text-[#191919] placeholder-[#737373] outline-none transition-colors focus:border-[#A85D43] focus:bg-white"
                />
                {errors.message && (
                  <p className="mt-1 text-xs text-[#A85D43]">
                    {errors.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center rounded-md bg-[#191919] px-6 py-3 text-sm font-medium text-[#F7F6F2] transition-colors duration-200 hover:bg-[#A85D43] sm:w-auto"
              >
                Send Message
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
