import Link from "next/link";
import { site } from "@/config/site";

export default function Home() {
  return (
    <section className="space-y-10">
      <div className="cp-card p-8 md:p-10">
        <h1 className="text-4xl md:text-6xl font-bold cp-gradient-text neon-text">{site.name}</h1>
        <p className="mt-4 text-lg text-cp-fg/80 max-w-2xl">{site.tagline}</p>
        <div className="mt-6 flex flex-wrap gap-3">
          {site.socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-md border border-cp-border text-cp-cyan hover:text-cp-magenta hover:border-cp-magenta transition-colors"
            >
              {s.label}
            </a>
          ))}
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="cp-card p-6">
          <h2 className="text-xl font-semibold text-cp-yellow">About</h2>
          <p className="mt-2 text-cp-fg/80">
            Full‑stack developer specializing in React, Next.js, and API design. This
            site demonstrates a functional frontend and backend using Next.js App Router.
          </p>
        </div>
        <div className="cp-card p-6">
          <h2 className="text-xl font-semibold text-cp-yellow">Quick Links</h2>
          <ul className="mt-2 space-y-2">
            <li>
              <Link className="text-cp-cyan hover:text-cp-magenta" href="/dashboard">
                Dashboard →
              </Link>
            </li>
            <li>
              <Link className="text-cp-cyan hover:text-cp-magenta" href="/contact">
                Contact →
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
