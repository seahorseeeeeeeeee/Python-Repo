import { Suspense } from "react";
import Projects from "@/components/Projects";

export const dynamic = "force-dynamic";

export default function DashboardPage() {
  return (
    <section className="space-y-6">
      <div className="cp-card p-6">
        <h1 className="text-2xl font-semibold text-cp-yellow">Dashboard</h1>
        <p className="mt-2 text-cp-fg/80">Overview of site data from backend routes.</p>
      </div>
      <Suspense fallback={<div className="cp-card p-6">Loading projects…</div>}>
        <Projects />
      </Suspense>
    </section>
  );
}
