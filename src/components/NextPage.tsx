"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function NextPage({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link className="next-page" href={href}>
      <span>{children}</span>
      <ArrowRight size={18} />
    </Link>
  );
}
