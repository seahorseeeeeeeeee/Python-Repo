"use client";

import { useState } from "react";

export default function ContactPage() {
  const [status, setStatus] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function onSubmit(formData: FormData) {
    setLoading(true);
    setStatus(null);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        body: JSON.stringify({
          name: formData.get("name"),
          email: formData.get("email"),
          message: formData.get("message"),
        }),
        headers: {
          "Content-Type": "application/json",
        },
      });
      if (!res.ok) throw new Error("Failed");
      setStatus("Message sent! Check server logs.");
    } catch (err) {
      setStatus("Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="space-y-6">
      <div className="cp-card p-6">
        <h1 className="text-2xl font-semibold text-cp-yellow">Contact</h1>
        <p className="mt-2 text-cp-fg/80">Send a message using the form. The backend route logs submissions.</p>
      </div>

      <form action={onSubmit} className="cp-card p-6 grid gap-4 max-w-xl">
        <label className="grid gap-2">
          <span className="text-sm text-cp-fg/70">Name</span>
          <input name="name" required className="px-3 py-2 rounded-md bg-black/20 border border-cp-border outline-none focus:border-cp-magenta" />
        </label>
        <label className="grid gap-2">
          <span className="text-sm text-cp-fg/70">Email</span>
          <input name="email" type="email" required className="px-3 py-2 rounded-md bg-black/20 border border-cp-border outline-none focus:border-cp-magenta" />
        </label>
        <label className="grid gap-2">
          <span className="text-sm text-cp-fg/70">Message</span>
          <textarea name="message" rows={5} required className="px-3 py-2 rounded-md bg-black/20 border border-cp-border outline-none focus:border-cp-magenta" />
        </label>
        <button disabled={loading} className="px-4 py-2 rounded-md border border-cp-border text-cp-cyan hover:text-cp-magenta hover:border-cp-magenta transition-colors disabled:opacity-60">
          {loading ? "Sending…" : "Send"}
        </button>
        {status && <p className="text-sm text-cp-fg/70">{status}</p>}
      </form>
    </section>
  );
}
