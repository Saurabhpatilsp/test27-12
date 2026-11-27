"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Heart } from "lucide-react";
import { websiteContent } from "@/data/website-content";

const navItems = [
  ["/", "Welcome"], ["/letter", "Letter"], ["/memories", "Memories"],
  ["/reasons", "Reasons"], ["/countdown", "Countdown"], ["/promises", "Promises"],
  ["/birthday", "Birthday"],
];

export default function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [visited, setVisited] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [accessGranted, setAccessGranted] = useState(false);

  useEffect(() => {
    const granted = sessionStorage.getItem("birthday-access") === "granted";
    const accessTimer = window.setTimeout(() => {
      setAccessGranted(granted && pathname !== "/login");
      if (granted && pathname !== "/login") {
        const stored = JSON.parse(localStorage.getItem("birthday-visited") || "[]") as string[];
        const next = Array.from(new Set([...stored, pathname]));
        localStorage.setItem("birthday-visited", JSON.stringify(next));
        setVisited(next);
      }
    }, 0);

    if (pathname !== "/login" && !granted) {
      router.replace("/login");
    }

    const timer = window.setTimeout(() => setLoading(false), 900);
    return () => {
      window.clearTimeout(accessTimer);
      window.clearTimeout(timer);
    };
  }, [pathname, router]);

  const progress = Math.round((visited.length / navItems.length) * 100);

  if (pathname === "/login") {
    return <main className="login-container">{children}</main>;
  }

  if (!accessGranted) {
    return (
      <div className="loading-screen" role="status" aria-label="Checking access">
        <Heart fill="currentColor" size={32} />
        <span>just a moment...</span>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="loading-screen" role="status" aria-label="Loading the website">
        <Heart fill="currentColor" size={32} />
        <span>for {websiteContent.herName}</span>
      </div>
    );
  }

  return (
    <div className="site-shell">
      <div className="grain" aria-hidden="true" />
      <div className="ambient-hearts" aria-hidden="true">
        {Array.from({ length: 8 }).map((_, index) => <span key={index}>♥</span>)}
      </div>
      <header className="topbar">
        <Link className="brand" href="/" aria-label="Go to welcome page">
          <Heart size={16} fill="currentColor" />
          <span>For {websiteContent.herName}</span>
        </Link>
      </header>
      <div className="progress-track" aria-label={`${progress}% explored`}>
        <div style={{ width: `${progress}%` }} />
      </div>
      <main className="page-container">{children}</main>
      <nav className="bottom-nav" aria-label="Story chapters">
        {navItems.map(([href, label]) => (
          <Link key={href} href={href} className={pathname === href ? "active" : ""} aria-current={pathname === href ? "page" : undefined}>
            <span className="nav-dot" />
            <span className="nav-label">{label}</span>
          </Link>
        ))}
      </nav>
    </div>
  );
}
