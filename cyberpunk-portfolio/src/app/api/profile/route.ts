import { NextResponse } from "next/server";

export async function GET() {
  const profile = {
    name: "Your Name",
    title: "Full‑Stack Developer",
    summary:
      "I craft neon‑lit interfaces and robust APIs. Focused on React, Next.js, Node, and cloud runtimes.",
    socials: [
      { label: "GitHub", href: "https://github.com/your-username" },
      { label: "LinkedIn", href: "https://www.linkedin.com/in/your-username/" },
      { label: "X/Twitter", href: "https://x.com/your-username" },
      { label: "Email", href: "mailto:you@example.com" },
    ],
  };
  return NextResponse.json(profile);
}
