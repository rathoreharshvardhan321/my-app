"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useSiteData } from "./SiteProvider";
import { formatPhoneDisplayFromTel, telHref } from "@/lib/phone";

export default function ContactForm() {
  const { site, courses } = useSiteData();
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    name: "",
    phone: "",
    course: "",
    message: "",
  });

  async function handleSubmit(e) {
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
      setStatus("sent");
      setForm({ name: "", phone: "", course: "", message: "" });
    } catch {
      setError("Could not submit enquiry");
      setStatus("idle");
    }
  }

  return (
    <AnimatePresence mode="wait">
      {status === "sent" ? (
        <motion.div
          key="ok"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          className="shadow-card rounded-2xl border border-emerald-500/20 bg-emerald-50 p-8"
          role="status"
        >
          <p className="font-display text-lg font-bold text-emerald-700">
            Thank you — we&apos;ll get back to you soon.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-emerald-800/90">
            For an instant response, call{" "}
            <a
              href={telHref(site.phoneTel)}
              className="font-semibold underline tracking-wide hover:text-[#8f2b1f]"
            >
              {formatPhoneDisplayFromTel(site.phoneTel)}
            </a>
            .
          </p>
        </motion.div>
      ) : (
        <motion.form
          key="form"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          onSubmit={handleSubmit}
          className="shadow-card grid gap-5 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8"
        >
          {error ? (
            <p className="text-sm font-medium text-red-600" role="alert">
              {error}
            </p>
          ) : null}
          <div>
            <label htmlFor="name" className="text-sm font-medium text-slate-700">
              Student / parent name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              required
              autoComplete="name"
              value={form.name}
              onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
              className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none ring-red-500/20 transition-shadow focus:border-red-300 focus:ring-2"
            />
          </div>
          <div>
            <label htmlFor="phone" className="text-sm font-medium text-slate-700">
              Mobile number
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              required
              autoComplete="tel"
              placeholder="10-digit mobile"
              value={form.phone}
              onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
              className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none ring-red-500/20 transition-shadow placeholder:text-slate-500 focus:border-red-300 focus:ring-2"
            />
          </div>
          <div>
            <label htmlFor="course" className="text-sm font-medium text-slate-700">
              Program interest
            </label>
            <select
              id="course"
              name="course"
              required
              value={form.course}
              onChange={(e) => setForm((p) => ({ ...p, course: e.target.value }))}
              className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none ring-red-500/20 transition-shadow focus:border-red-300 focus:ring-2"
            >
              <option value="" disabled>
                Select a program
              </option>
              {(courses || []).map((c) => (
                <option key={c.id} value={c.title}>
                  {c.title}
                </option>
              ))}
              <option value="Other — see message">Other (explain below)</option>
            </select>
          </div>
          <div>
            <label htmlFor="message" className="text-sm font-medium text-slate-700">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              rows={4}
              required
              value={form.message}
              onChange={(e) => setForm((p) => ({ ...p, message: e.target.value }))}
              className="mt-2 w-full resize-y rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none ring-red-500/20 transition-shadow focus:border-red-300 focus:ring-2"
            />
          </div>
          <motion.button
            type="submit"
            whileHover={{ scale: 1.02, y: -1 }}
            whileTap={{ scale: 0.98 }}
            disabled={status === "submitting"}
            className="inline-flex justify-center rounded-xl bg-[#c23b2a] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-red-500/25 transition-shadow hover:bg-[#a63224] disabled:opacity-60"
          >
            {status === "submitting" ? "Submitting..." : "Submit enquiry"}
          </motion.button>
        </motion.form>
      )}
    </AnimatePresence>
  );
}
