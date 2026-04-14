"use client";

import { useState } from "react";
import { contactDetails } from "./data";

type Status = "idle" | "loading" | "success" | "error";

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [fields, setFields] = useState({ name: "", email: "", phone: "", message: "" });

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setFields((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");

    const SCRIPT_URL =
      "https://script.google.com/macros/s/AKfycbxXZF8y4gf1CYQ_3KgHy6gmSI0W-LYnRvuZI9zmDRsy-hzB65rO-hrykFQbkmshdMhmYw/exec";

    try {
      // mode: "no-cors" is required for browser → Google Apps Script requests.
      // The browser sends the data but cannot read the response — that is expected.
      await fetch(SCRIPT_URL, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({
          name: fields.name,
          email: fields.email,
          phone: fields.phone,
          message: fields.message,
          timestamp: new Date().toLocaleString("en-PH", { timeZone: "Asia/Manila" }),
        }),
      });

      setStatus("success");
      setFields({ name: "", email: "", phone: "", message: "" });
    } catch {
      setStatus("error");
    }
  }

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[linear-gradient(135deg,_#173328_0%,_#264438_58%,_#10251a_100%)] px-6 py-20 sm:px-8 lg:px-10 lg:py-32"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(215,200,168,0.12),_transparent_24%),radial-gradient(circle_at_bottom_right,_rgba(255,255,255,0.04),_transparent_26%)]" />

      <div className="relative mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
        <div className="rounded-[2.2rem] border border-white/8 bg-white/6 p-8 text-white shadow-[0_30px_80px_rgba(15,23,18,0.18)] backdrop-blur-sm sm:p-10">
          <p className="text-sm font-semibold uppercase tracking-[0.32em] text-[var(--color-sand-300)]">
            Contact us
          </p>
          <h2 className="mt-4 font-display text-5xl leading-[1.02] text-white sm:text-6xl">
            Let us help you find the right home at Bel-Air Residences.
          </h2>
          <p className="mt-6 max-w-xl text-base leading-8 text-white/78">
            Send us your inquiry and our sales team can help with availability, pricing, site
            tours, and model recommendations.
          </p>

          <div className="mt-8 space-y-4">
            {contactDetails.map((detail) => (
              <div
                key={detail.label}
                className="rounded-[1.6rem] border border-white/10 bg-white/8 px-5 py-5 backdrop-blur"
              >
                <p className="text-xs uppercase tracking-[0.25em] text-white/52">{detail.label}</p>
                <p className="mt-3 text-base font-semibold text-white">{detail.value}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-[2.2rem] border border-white/8 bg-white/8 p-6 text-white shadow-[0_30px_80px_rgba(15,23,18,0.12)] backdrop-blur-sm sm:p-8">
          {status === "success" ? (
            <div className="flex h-full flex-col items-center justify-center gap-4 py-12 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#dff2e2]">
                <svg className="h-8 w-8 text-[#1d5a2a]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="font-display text-3xl text-white">Inquiry Sent!</h3>
              <p className="max-w-xs text-sm leading-7 text-white/70">
                Thank you! Your inquiry has been received. Our sales team will be in touch with you shortly.
              </p>
              <button
                type="button"
                onClick={() => setStatus("idle")}
                className="mt-2 rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Send Another
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="grid gap-5">
              <div>
                <label htmlFor="name" className="mb-2 block text-sm font-semibold text-white">
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  placeholder="Enter your full name"
                  value={fields.name}
                  onChange={handleChange}
                  className="w-full rounded-[1.5rem] border border-white/10 bg-[var(--color-cream-100)] px-5 py-4 text-[var(--color-forest-900)] outline-none transition focus:border-[var(--color-sand-300)] focus:bg-white"
                />
              </div>

              <div>
                <label htmlFor="email" className="mb-2 block text-sm font-semibold text-white">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  placeholder="Enter your email address"
                  value={fields.email}
                  onChange={handleChange}
                  className="w-full rounded-[1.5rem] border border-white/10 bg-[var(--color-cream-100)] px-5 py-4 text-[var(--color-forest-900)] outline-none transition focus:border-[var(--color-sand-300)] focus:bg-white"
                />
              </div>

              <div>
                <label htmlFor="phone" className="mb-2 block text-sm font-semibold text-white">
                  Phone
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  placeholder="Enter your phone number"
                  value={fields.phone}
                  onChange={handleChange}
                  className="w-full rounded-[1.5rem] border border-white/10 bg-[var(--color-cream-100)] px-5 py-4 text-[var(--color-forest-900)] outline-none transition focus:border-[var(--color-sand-300)] focus:bg-white"
                />
              </div>

              <div>
                <label htmlFor="message" className="mb-2 block text-sm font-semibold text-white">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={6}
                  required
                  placeholder="Tell us what property details you would like to know"
                  value={fields.message}
                  onChange={handleChange}
                  className="w-full rounded-[1.5rem] border border-white/10 bg-[var(--color-cream-100)] px-5 py-4 text-[var(--color-forest-900)] outline-none transition focus:border-[var(--color-sand-300)] focus:bg-white"
                />
              </div>

              {status === "error" && (
                <p className="rounded-xl bg-red-500/15 px-4 py-3 text-sm text-red-300">
                  Something went wrong. Please try again or contact us directly.
                </p>
              )}

              <button
                type="submit"
                disabled={status === "loading"}
                className="inline-flex items-center justify-center rounded-full border border-white/10 bg-[var(--color-forest-900)] px-6 py-4 text-sm font-semibold uppercase tracking-[0.22em] text-white transition hover:bg-[var(--color-forest-800)] disabled:opacity-60"
              >
                {status === "loading" ? "Sending..." : "Send Inquiry"}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
