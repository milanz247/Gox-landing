import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Arrow } from "@/components/site";
import { docs, github } from "@/lib/content";

type Props = PageProps<"/docs/[slug]">;
export function generateStaticParams() { return docs.map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const doc = docs.find((item) => item.slug === slug);
  return { title: doc?.title ?? "Documentation", description: doc?.summary };
}

export default async function Doc({ params }: Props) {
  const { slug } = await params;
  const index = docs.findIndex((item) => item.slug === slug);
  if (index < 0) notFound();
  const page = docs[index];
  return <main className="docs-shell"><div className="container docs-grid"><aside className="docs-sidebar"><div className="docs-sidebar-sticky"><span className="docs-sidebar-label">DOCUMENTATION / V1.0.0</span><nav aria-label="Documentation pages">{docs.map((item, i) => <Link aria-current={item.slug === slug ? "page" : undefined} href={`/docs/${item.slug}`} key={item.slug}><span>{String(i + 1).padStart(2, "0")}</span>{item.title}</Link>)}</nav><a className="docs-source" href={github} target="_blank" rel="noreferrer">View source on GitHub <Arrow diagonal /></a></div></aside><article className="docs-article"><div className="docs-breadcrumb"><Link href="/docs/introduction">Documentation</Link><span>/</span>{page.title}</div><div className="docs-title"><span className="section-kicker">{page.eyebrow.toUpperCase()}</span><h1>{page.title}</h1><p>{page.summary}</p></div><div className="docs-prose">{page.sections.map((section) => <section key={section.heading} id={section.heading.toLowerCase().replaceAll(/[^a-z0-9]+/g, "-")}><h2>{section.heading}</h2><p>{section.body}</p>{section.points && <ul>{section.points.map((point) => <li key={point}>{point}</li>)}</ul>}{section.code && <div className="docs-code"><div><span>EXAMPLE</span><span>copy from docs</span></div><pre><code>{section.code}</code></pre></div>}</section>)}</div><div className="docs-pagination">{index > 0 && <Link href={`/docs/${docs[index - 1].slug}`}><span>← PREVIOUS</span><strong>{docs[index - 1].title}</strong></Link>}{index < docs.length - 1 && <Link href={`/docs/${docs[index + 1].slug}`}><span>NEXT →</span><strong>{docs[index + 1].title}</strong></Link>}</div></article><aside className="docs-toc"><div><span>ON THIS PAGE</span>{page.sections.map((section) => <a href={`#${section.heading.toLowerCase().replaceAll(/[^a-z0-9]+/g, "-")}`} key={section.heading}>{section.heading}</a>)}</div></aside></div></main>;
}
