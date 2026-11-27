"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Camera, Heart, X } from "lucide-react";
import { websiteContent } from "@/data/website-content";
import NextPage from "@/components/NextPage";

export default function MemoriesPage() {
  const [selected, setSelected] = useState<(typeof websiteContent.memories)[number] | null>(null);
  return (
    <section className="section-page memories-page">
      <header className="section-heading">
        <p className="eyebrow">Our little universe</p>
        <h1>Moments worth keeping</h1>
        <p>Add your favorite photographs in <code>src/data/website-content.ts</code>.</p>
      </header>
      <div className="polaroid-grid">
        {websiteContent.memories.map((memory, index) => (
          <motion.button
            type="button"
            className="polaroid"
            key={memory.id}
            initial={{ opacity: 0, y: 20, rotate: index % 2 ? 2 : -2 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -8, rotate: index % 2 ? -1 : 1 }}
            onClick={() => setSelected(memory)}
          >
            <div className="photo-placeholder">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={memory.image} alt={memory.caption} onError={(event) => { event.currentTarget.style.display = "none"; }} />
              <div className="placeholder-art"><Camera size={28} /><span>Our photo</span></div>
            </div>
            <span className="polaroid-caption">{memory.caption}</span>
          </motion.button>
        ))}
      </div>
      <div className="memory-extras">
        <article><span>Inside jokes</span><h2>A place for all the things only we understand.</h2></article>
        <article><span>Unforgettable moments</span><h2>The memories that changed an ordinary day into ours.</h2></article>
      </div>
      <NextPage href="/reasons">Keep telling me what I love...</NextPage>
      <AnimatePresence>
        {selected && (
          <motion.div className="modal-backdrop" role="dialog" aria-modal="true" aria-label="Memory details" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSelected(null)}>
            <motion.div className="memory-modal" initial={{ scale: 0.92, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.94, y: 10 }} onClick={(event) => event.stopPropagation()}>
              <button type="button" className="modal-close" aria-label="Close memory" onClick={() => setSelected(null)}><X size={20} /></button>
              <div className="modal-photo"><Heart size={36} /><span>{selected.category}</span></div>
              <h2>{selected.caption}</h2>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
