"use client";

import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Heart, Mail } from "lucide-react";
import { useState } from "react";

export default function Home() {
  const router = useRouter();
  const [opened, setOpened] = useState(false);

  const openLetter = () => {
    setOpened(true);
    window.setTimeout(() => router.push("/letter"), 900);
  };

  return (
    <section className="welcome-page">
      <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="welcome-copy">
        <p className="eyebrow">One month of little moments</p>
        <h1>Before your special day arrives...</h1>
        <p className="subheading">I have a little something for you. Something that comes straight from my heart.</p>
      </motion.div>
      <motion.div className={`envelope-wrap ${opened ? "opened" : ""}`} animate={opened ? { y: -8, scale: 1.04 } : { y: [0, -7, 0] }} transition={opened ? { duration: 0.6 } : { duration: 4, repeat: Infinity }}>
        <div className="envelope-shadow" />
        <div className="envelope">
          <div className="letter-preview"><Heart size={28} fill="currentColor" /></div>
          <div className="envelope-flap" />
          <div className="envelope-front" />
        </div>
      </motion.div>
      <motion.button className="glow-button" type="button" onClick={openLetter} disabled={opened} whileTap={{ scale: 0.97 }}>
        <Mail size={18} />
        {opened ? "Opening..." : "Open your letter"}
        <Heart size={16} fill="currentColor" />
      </motion.button>
    </section>
  );
}
