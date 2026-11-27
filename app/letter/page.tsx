"use client";

import { motion } from "framer-motion";
import { websiteContent } from "@/data/website-content";
import NextPage from "@/components/NextPage";

export default function LetterPage() {
  return (
    <section className="letter-page">
      <motion.article className="paper-letter" initial={{ opacity: 0, rotate: -1, y: 18 }} animate={{ opacity: 1, rotate: 0, y: 0 }} transition={{ duration: 0.7 }}>
        <p className="letter-kicker">A letter from my heart</p>
        <p className="handwriting greeting">{websiteContent.letter.greeting}</p>
        {websiteContent.letter.paragraphs.map((paragraph, index) => (
          <p className="handwriting" key={index}>{paragraph}</p>
        ))}
        <p className="handwriting closing">{websiteContent.letter.closing}</p>
        <div className="letter-signature">— {websiteContent.myName}</div>
      </motion.article>
      <NextPage href="/memories">There&apos;s more I want you to know...</NextPage>
    </section>
  );
}
