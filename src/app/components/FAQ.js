"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useSiteData } from "./SiteProvider";

export default function FAQ() {
  const { site } = useSiteData();
  const items = site.faqs || [];
  const [openId, setOpenId] = useState(0);

  if (!items.length) return null;

  return (
    <section
      className="border-y border-slate-200 bg-slate-50/80 px-4 py-16 sm:px-6 sm:py-24"
      aria-labelledby="faq-heading"
    >
      <div className="mx-auto max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="text-center"
        >
          <h2
            id="faq-heading"
            className="font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl"
          >
            {site.faqsTitle || "Frequently asked questions"}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
            {site.faqsSubtitle || "Quick answers about admissions and batches."}
          </p>
        </motion.div>

        <ul className="mt-10 space-y-3">
          {items.map((item, idx) => {
            const id = `faq-panel-${idx}`;
            const isOpen = openId === idx;
            const question = item.question || item.q;
            const answer = item.answer || item.a;
            if (!question || !answer) return null;

            return (
              <motion.li
                key={idx}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-20px" }}
                transition={{ delay: idx * 0.04, duration: 0.35 }}
                className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-card"
              >
                <h3 className="m-0 text-left text-base font-semibold">
                  <button
                    type="button"
                    id={`faq-trigger-${idx}`}
                    aria-expanded={isOpen}
                    aria-controls={id}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-slate-900 transition hover:bg-slate-50/80"
                    onClick={() => setOpenId(isOpen ? -1 : idx)}
                  >
                    <span className="font-display pr-2">{question}</span>
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-500 transition ${
                        isOpen ? "rotate-180 border-red-200 bg-red-50 text-[#b23626]" : ""
                      }`}
                      aria-hidden
                    >
                      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </span>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen ? (
                    <motion.div
                      id={id}
                      role="region"
                      aria-labelledby={`faq-trigger-${idx}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="border-t border-slate-100 px-5 pb-5 pt-3 text-sm leading-relaxed text-slate-600">
                        {answer}
                      </p>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
