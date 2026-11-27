"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { Heart, KeyRound, LockKeyhole } from "lucide-react";
import { motion } from "framer-motion";
import { websiteContent } from "@/data/website-content";

const PASSWORD = "0000";

export default function LoginPage() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (password !== PASSWORD) {
      setError("That doesn't look quite right. Try again.");
      setPassword("");
      return;
    }

    sessionStorage.setItem("birthday-access", "granted");
    router.replace("/");
  }

  return (
    <section className="login-page">
      <div className="login-glow login-glow-one" aria-hidden="true" />
      <div className="login-glow login-glow-two" aria-hidden="true" />
      <motion.div
        className="login-card"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="login-heart"><Heart size={22} fill="currentColor" /></div>
        <p className="eyebrow">A little something, just for you</p>
        <h1>Our little story</h1>
        <p className="login-description">
          This page is for <span>{websiteContent.herName}</span>. Enter the little secret to come in.
        </p>
        <form className="login-form" onSubmit={handleSubmit}>
          <label htmlFor="story-password">Your secret passcode</label>
          <div className="password-field">
            <KeyRound size={17} aria-hidden="true" />
            <input
              id="story-password"
              type="password"
              inputMode="numeric"
              autoComplete="off"
              maxLength={4}
              pattern="[0-9]{4}"
              value={password}
              onChange={(event) => {
                setPassword(event.target.value.replace(/\D/g, "").slice(0, 4));
                setError("");
              }}
              placeholder="••••"
              aria-describedby={error ? "login-error" : "login-hint"}
              aria-invalid={Boolean(error)}
              required
            />
            <LockKeyhole size={16} aria-hidden="true" />
          </div>
          {error ? <p className="login-error" id="login-error" role="alert">{error}</p> : <p className="login-hint" id="login-hint">A tiny key to a very big heart.</p>}
          <button className="login-submit" type="submit">
            <span>Open your story</span>
            <Heart size={16} fill="currentColor" />
          </button>
        </form>
        <span className="login-footnote">Made with love, for you</span>
      </motion.div>
    </section>
  );
}
