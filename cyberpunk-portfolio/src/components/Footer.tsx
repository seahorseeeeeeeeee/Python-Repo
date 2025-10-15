import Link from "next/link";
import { site } from "@/config/site";

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-cp-border/60 bg-black/20 backdrop-blur-sm">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 text-sm flex flex-col sm:flex-row items-center gap-4 justify-between">
        <p className="text-cp-fg/70">© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
        <div className="flex items-center gap-4">
          {site.socials.map((s) => (
            <Link key={s.label} href={s.href} className="text-cp-cyan hover:text-cp-magenta transition-colors">
              {s.label}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}
