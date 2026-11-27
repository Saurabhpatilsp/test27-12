"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check } from "lucide-react";
import { websiteContent } from "@/data/website-content";
import NextPage from "@/components/NextPage";

export default function PromisesPage() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section className="section-page promises-page">
      <header className="section-heading">
        <p className="eyebrow">Little promises</p>
        <h1>Not just words. Little things I want to do better.</h1>
      </header>
      <div className="promise-list">
        {websiteContent.promises.map((promise, index) => {
          const isOpen = open === index;
          return (
            <motion.button type="button" className={`promise-card ${isOpen ? "open" : ""}`} key={promise.title} onClick={() => setOpen(isOpen ? null : index)} aria-expanded={isOpen}>
              <span className="promise-check"><Check size={16} /></span>
              <span className="promise-title">{promise.title}</span>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.span className="promise-explanation" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }}>
                    {promise.explanation}
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>
          );
        })}
      </div>
      <blockquote className="promise-quote">“I know promises matter only when actions follow them. I want to show you these things, not just write them.”</blockquote>
      <NextPage href="/birthday">One final surprise...</NextPage>
    </section>
  );
}
