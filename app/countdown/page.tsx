"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { LockKeyhole, Sparkles } from "lucide-react";
import { websiteContent } from "@/data/website-content";
import NextPage from "@/components/NextPage";

function getRemaining() {
  const difference = Math.max(0, new Date(websiteContent.birthdayDate).getTime() - Date.now());
  return {
    days: Math.floor(difference / 86400000),
    hours: Math.floor((difference / 3600000) % 24),
    minutes: Math.floor((difference / 60000) % 60),
    seconds: Math.floor((difference / 1000) % 60),
  };
}

function formatUnlockDate(value: string) {
  const date = new Date(value);
  const day = date.toLocaleDateString(undefined, { month: "short", day: "numeric" });
  const time = date.toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" });
  return `${day} at ${time}`;
}

export default function CountdownPage() {
  const [remaining, setRemaining] = useState(getRemaining);
  const [openDay, setOpenDay] = useState<number | null>(null);
  const [now, setNow] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setRemaining(getRemaining());
      setNow(Date.now());
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section className="section-page countdown-page">
      <header className="section-heading countdown-heading">
        <p className="eyebrow">30 days of you</p>
        <h1>Until we celebrate you</h1>
      </header>
      <div className="countdown-clock" aria-live="polite">
        {([["Days", remaining.days], ["Hours", remaining.hours], ["Minutes", remaining.minutes], ["Seconds", remaining.seconds]] as const).map(([label, value]) => (
          <div key={label}><strong>{String(value).padStart(2, "0")}</strong><span>{label}</span></div>
        ))}
      </div>
      <div className="days-grid">
        {websiteContent.countdown.map((item) => {
          const unlocked = now >= new Date(item.unlockDate).getTime();
          const isOpen = openDay === item.day;
          const unlockLabel = formatUnlockDate(item.unlockDate);
          return (
            <motion.button
              type="button"
              key={item.day}
              className={`day-card ${unlocked ? "unlocked" : "locked"} ${isOpen ? "open" : ""}`}
              onClick={() => setOpenDay(isOpen ? null : item.day)}
              whileTap={{ scale: 0.96 }}
              aria-label={unlocked
                ? `Open day ${item.day}, ${item.type}`
                : `Preview day ${item.day}, unlocks ${unlockLabel}, contains a ${item.type.toLowerCase()} surprise`}
              aria-expanded={isOpen}
            >
              <span className="day-number">{item.day}</span>
              {unlocked ? <Sparkles size={16} /> : <LockKeyhole size={14} />}
              <AnimatePresence>
                {isOpen && (
                  <motion.span className="day-message" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }}>
                    {unlocked ? item.message : (
                      <>
                        <span>Opens {unlockLabel}</span>
                        <span className="day-detail-type">{item.type} surprise</span>
                      </>
                    )}
                  </motion.span>
                )}
              </AnimatePresence>
              <span className="day-type">{unlocked ? item.type : isOpen ? "Preview" : "Locked"}</span>
            </motion.button>
          );
        })}
      </div>
      <NextPage href="/promises">The promises behind all the words...</NextPage>
    </section>
  );
}
