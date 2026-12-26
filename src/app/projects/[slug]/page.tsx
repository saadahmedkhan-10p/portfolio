import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { projects } from "@/content/projects";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();

  return (
    <main className="case-page">
      <div className="case-topline">
        <Link href="/" className="back-link"><ArrowLeft size={15} /> Back to portfolio</Link>
        <span>SELECTED WORK / {project.number}</span>
      </div>
      <div className={`case-visual visual-${project.visual}`}>
        <span className="visual-kicker">{project.category}</span>
        <div className="visual-title">{project.shortTitle}</div>
        <span className="visual-index">{project.number} / 04</span>
      </div>
      <section className="case-content">
        <p className="eyebrow">{project.category} · {project.period}</p>
        <h1>{project.title}</h1>
        <p className="case-lead">{project.summary}</p>
        <div className="case-meta">
          <div><span>ROLE / CONTRIBUTION</span><strong>{project.role}</strong></div>
          <div><span>TECHNOLOGY</span><strong>{project.stack.join(" · ")}</strong></div>
        </div>
        <div className="case-sections">
          <article><span>01 — CONTEXT</span><h2>The challenge</h2><p>{project.challenge}</p></article>
          <article><span>02 — APPROACH</span><h2>How it was approached</h2><p>{project.approach}</p></article>
          <article><span>03 — SCOPE</span><h2>What it demonstrates</h2><p>{project.demonstrates}</p></article>
          <article className="note"><span>PROJECT NOTE</span><p>{project.note}</p></article>
        </div>
        <Link href="/" className="text-link"><ArrowLeft size={15} /> Return to the full portfolio</Link>
      </section>
    </main>
  );
}
