import { site } from "@/config/site";

async function fetchProjects() {
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL ?? ""}/api/projects`, {
    // cache: "no-store" keeps server data fresh for demo
    cache: "no-store",
  });
  if (!res.ok) throw new Error("Failed to fetch projects");
  return (await res.json()) as { id: string; name: string; url: string; description: string }[];
}

export default async function Projects() {
  const projects = await fetchProjects();
  return (
    <div className="grid md:grid-cols-2 gap-6">
      {projects.map((p) => (
        <a key={p.id} href={p.url} target="_blank" rel="noopener noreferrer" className="cp-card p-5 group">
          <h3 className="text-lg font-semibold text-cp-cyan group-hover:text-cp-magenta transition-colors">{p.name}</h3>
          <p className="mt-1 text-cp-fg/75">{p.description}</p>
        </a>
      ))}
    </div>
  );
}
