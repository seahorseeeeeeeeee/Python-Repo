import { NextResponse } from "next/server";

const projects = [
  {
    id: "1",
    name: "Neon Scanner",
    url: "https://example.com/neon-scanner",
    description: "Vision-powered scanner with neon UI widgets",
  },
  {
    id: "2",
    name: "Synthwave CMS",
    url: "https://example.com/synthwave-cms",
    description: "Headless CMS skeleton with auth and themes",
  },
  {
    id: "3",
    name: "Cyber API",
    url: "https://example.com/cyber-api",
    description: "Lightweight HTTP APIs with typed handlers",
  },
];

export async function GET() {
  return NextResponse.json(projects);
}
