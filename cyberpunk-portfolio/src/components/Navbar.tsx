"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { site } from "@/config/site";
import { FaGithub, FaLinkedin, FaXTwitter, FaEnvelope } from "react-icons/fa6";

const socials = [
  { label: "GitHub", href: site.socials[0].href, Icon: FaGithub },
  { label: "LinkedIn", href: site.socials[1].href, Icon: FaLinkedin },
  { label: "X/Twitter", href: site.socials[2].href, Icon: FaXTwitter },
  { label: "Email", href: site.socials[3].href, Icon: FaEnvelope },
];

export default function Navbar() {
  const pathname = usePathname();
  const nav = [
    { href: "/", label: "Home" },
    { href: "/dashboard", label: "Dashboard" },
  ];

  return (
    <header className="relative z-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 flex items-center justify-between">
        <Link href="/" className="group inline-flex items-baseline gap-2">
          <span className="text-2xl font-bold cp-gradient-text">{site.name}</span>
          <span className="text-xs uppercase tracking-[0.2em] text-cp-cyan/75 group-hover:text-cp-cyan transition-colors">
            v1.0
          </span>
        </Link>
        <nav className="flex items-center gap-6">
          <ul className="hidden sm:flex items-center gap-4 text-sm">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`px-3 py-1 rounded-md neon-border/0 hover:neon-border transition-colors ${
                    pathname === item.href ? "text-cp-cyan" : "text-cp-fg/80"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <ul className="flex items-center gap-3">
            {socials.map(({ href, label, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="p-2 rounded-md border border-transparent hover:border-cp-border hover:bg-white/5 transition-colors glow-cyan"
                >
                  <Icon className="w-5 h-5 text-cp-cyan" />
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
