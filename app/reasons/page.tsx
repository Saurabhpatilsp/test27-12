"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import { websiteContent } from "@/data/website-content";
import NextPage from "@/components/NextPage";

export default function ReasonsPage() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section className="section-page reasons-page">
      <header className="section-heading">
        <p className="eyebrow">Things I don&apos;t say enough</p>
        <h1>Some things I should tell you more often...</h1>
        <p>Tap each little card.</p>
      </header>
      <div className="reason-grid">
        {websiteContent.appreciationMessages.map((message, index) => {
          const isOpen = open === index;
          return (
            <motion.button
              type="button"
              className={`reason-card reason-${(index % 4) + 1} ${isOpen ? "revealed" : ""}`}
              key={message}
              onClick={() => setOpen(isOpen ? null : index)}
              whileTap={{ scale: 0.98 }}
              aria-expanded={isOpen}
            >
              <span className="reason-number">{String(index + 1).padStart(2, "0")}</span>
              <Heart size={22} fill={isOpen ? "currentColor" : "none"} />
              <motion.p key={isOpen ? "open" : "closed"} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                {isOpen ? message : "Tap to open"}
              </motion.p>
            </motion.button>
          );
        })}
      </div>
      <NextPage href="/countdown">One beautiful day at a time...</NextPage>
    </section>
  );
}
