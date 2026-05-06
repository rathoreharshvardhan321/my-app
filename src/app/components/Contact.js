"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { useSiteData } from "./SiteProvider";
import { formatAddress } from "@/lib/site-helpers";
import { formatPhoneDisplayFromTel, telHref } from "@/lib/phone";

export default function Contact() {
  const { site, courses } = useSiteData();
  const [form, setForm] = useState({
    name: "",
    phone: "",
    course: "",
    area: "",
    message: "",
  });
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");

  async function onSubmit(e) {
    e.preventDefault();
    setError("");
    setStatus("submitting");
    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error || "Could not submit enquiry");
        setStatus("idle");
        return;
      }
      setForm({ name: "", phone: "", course: "", area: "", message: "" });
      setStatus("sent");
    } catch {
      setError("Could not submit enquiry");
      setStatus("idle");
    }
  }

  return (
    <section id="enroll" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:py-28">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.45 }}
      >
        <h2 className="font-display text-3xl font-bold text-slate-900 sm:text-4xl">
          Enroll Now
        </h2>
        <p className="mt-3 max-w-xl text-slate-500">
          Fill the form and our team will call you with batch details and demo class slot.
        </p>
      </motion.div>
      <div className="mt-10 grid gap-8 lg:grid-cols-[1fr,min(100%,320px)] lg:items-start">
        <form
          onSubmit={onSubmit}
          className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card sm:p-8"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="text-sm font-semibold text-slate-700">
              Student Name *
              <input
                value={form.name}
                onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
                required
                className="mt-2 w-full rounded-lg border border-slate-200 px-3 py-2 outline-none focus:border-red-300"
                placeholder="e.g. Ananya"
              />
            </label>
            <label className="text-sm font-semibold text-slate-700">
              Phone *
              <input
                value={form.phone}
                onChange={(e) => setForm((prev) => ({ ...prev, phone: e.target.value }))}
                required
                className="mt-2 w-full rounded-lg border border-slate-200 px-3 py-2 outline-none focus:border-red-300"
                placeholder="10-digit number"
              />
            </label>
          </div>
          <label className="mt-4 block text-sm font-semibold text-slate-700">
            Course *
            <select
              value={form.course}
              onChange={(e) => setForm((prev) => ({ ...prev, course: e.target.value }))}
              required
              className="mt-2 w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-slate-900 outline-none focus:border-red-300"
            >
              <option value="" disabled>
                Select a course
              </option>
              {(courses || []).map((c) => (
                <option key={c.id} value={c.title}>
                  {c.title}
                </option>
              ))}
              <option value="Other — see message">Other (explain in message)</option>
            </select>
          </label>
          <label className="mt-4 block text-sm font-semibold text-slate-700">
            Class / Area (optional)
            <input
              value={form.area}
              onChange={(e) => setForm((prev) => ({ ...prev, area: e.target.value }))}
              className="mt-2 w-full rounded-lg border border-slate-200 px-3 py-2 outline-none focus:border-red-300"
              placeholder="e.g. Class 10, Rohini"
            />
          </label>
          <label className="mt-4 block text-sm font-semibold text-slate-700">
            Message (optional)
            <textarea
              value={form.message}
              onChange={(e) => setForm((prev) => ({ ...prev, message: e.target.value }))}
              rows={3}
              className="mt-2 w-full rounded-lg border border-slate-200 px-3 py-2 outline-none focus:border-red-300"
              placeholder="Share goals or preferred time"
            />
          </label>
          <button
            type="submit"
            disabled={status === "submitting"}
            className="mt-6 w-full rounded-xl bg-[#c23b2a] px-6 py-3 text-sm font-bold text-white shadow-md shadow-red-500/20 transition hover:bg-[#a63224] disabled:opacity-70 sm:w-auto"
          >
            {status === "submitting" ? "Submitting..." : "Submit Enquiry"}
          </button>
          {status === "sent" ? (
            <p className="mt-3 text-sm font-medium text-emerald-600">
              Enquiry submitted. We will call you shortly.
            </p>
          ) : null}
          {error ? <p className="mt-3 text-sm font-medium text-red-600">{error}</p> : null}
        </form>

        <aside className="rounded-2xl border border-slate-200 bg-gradient-to-b from-white to-slate-50/80 p-6 shadow-card lg:sticky lg:top-24">
          <h3 className="font-display text-lg font-bold text-slate-900">Admissions</h3>
          <p className="mt-3 text-sm text-slate-600">
            Call:{" "}
            <a className="font-semibold text-[#b23626] hover:text-[#8f2b1f]" href={telHref(site.phoneTel)}>
              {formatPhoneDisplayFromTel(site.phoneTel)}
            </a>
          </p>
          {formatAddress(site) ? (
            <p className="mt-3 text-sm leading-relaxed text-slate-600">{formatAddress(site)}</p>
          ) : null}
          <p className="mt-2 text-sm text-slate-600">Timing: {site.hours}</p>
          <a
            href="/contact"
            className="mt-6 inline-block w-full rounded-xl bg-[#22c55e] px-4 py-3 text-center text-sm font-bold text-white shadow-md shadow-emerald-500/25 transition hover:bg-[#16a34a]"
          >
            Admission Help
          </a>
        </aside>
      </div>
    </section>
  );
}
