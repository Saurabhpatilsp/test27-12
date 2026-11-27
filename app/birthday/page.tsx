"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Heart, PartyPopper } from "lucide-react";
import { websiteContent } from "@/data/website-content";

function getRemaining() {
  const difference = Math.max(0, new Date(websiteContent.birthdayDate).getTime() - Date.now());
  return {
    days: Math.floor(difference / 86400000),
    hours: Math.floor((difference / 3600000) % 24),
    minutes: Math.floor((difference / 60000) % 60),
    seconds: Math.floor((difference / 1000) % 60),
  };
}

export default function BirthdayPage() {
  const [remaining, setRemaining] = useState(getRemaining);
  const [now, setNow] = useState(0);
  const unlocked = now >= new Date(websiteContent.birthdayDate).getTime();

  useEffect(() => {
    const timer = window.setInterval(() => {
      setRemaining(getRemaining());
      setNow(Date.now());
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  if (!unlocked) {
    return (
      <section className="birthday-page birthday-locked">
        <div className="gift-mark"><PartyPopper size={36} /></div>
        <p className="eyebrow">A final surprise</p>
        <h1>One more little surprise is waiting for you...</h1>
        <div className="locked-countdown">
          <div><strong>{remaining.days}</strong><span>days</span></div>
          <div><strong>{remaining.hours}</strong><span>hours</span></div>
          <div><strong>{remaining.minutes}</strong><span>minutes</span></div>
          <div><strong>{remaining.seconds}</strong><span>seconds</span></div>
        </div>
      </section>
    );
  }

  return (
    <section className="birthday-page birthday-reveal">
      <div className="confetti" aria-hidden="true">{Array.from({ length: 24 }).map((_, index) => <i key={index} />)}</div>
      <motion.div initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }} className="birthday-hero">
        <p className="eyebrow">Today is all yours</p>
        <h1>{websiteContent.birthday.heading}</h1>
        <motion.div className="cake" initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.5 }}>
          <div className="candles"><i /><i /><i /></div>
          <div className="cake-top" />
          <div className="cake-base" />
        </motion.div>
      </motion.div>
      <article className="birthday-letter paper-letter">
        <p className="letter-kicker">For you</p>
        <p className="handwriting">{websiteContent.birthday.letter}</p>
        <p className="handwriting closing">{websiteContent.letter.closing}</p>
      </article>
      <div className="birthday-gallery">
        {websiteContent.gallery.map((image, index) => (
          <motion.div className="gallery-photo" key={image} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.12 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={image} alt={`Favorite moment ${index + 1}`} onError={(event) => { event.currentTarget.style.display = "none"; }} />
            <div className="gallery-placeholder"><Heart size={28} /><span>Favorite photo</span></div>
          </motion.div>
        ))}
      </div>
      <p className="final-message">{websiteContent.birthday.finalMessage}</p>
      <Heart className="final-heart" size={30} fill="currentColor" />
    </section>
  );
}
