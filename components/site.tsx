import Image from "next/image";
import Link from "next/link";
import { github } from "@/lib/content";

export function Brand({ light = false }: { light?: boolean }) {
  return <Link className={`brand ${light ? "brand-light" : ""}`} href="/" aria-label="Gox home"><Image src="/gox-mark.svg" alt="" width={36} height={36} /><span>gox<span className="brand-dot">.</span></span></Link>;
}

export function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return <span aria-hidden="true" className="arrow">{diagonal ? "↗" : "→"}</span>;
}

export function Header() {
  return <header className="site-header"><div className="container header-inner"><Brand /><nav aria-label="Main navigation" className="main-nav"><Link href="/docs/introduction">Documentation</Link><Link href="/ui-kit">UI kit</Link><a href={github} target="_blank" rel="noreferrer">GitHub <Arrow diagonal /></a></nav><Link className="header-cta" href="/docs/quick-start">Get started <Arrow /></Link></div></header>;
}

export function Footer() {
  return <footer className="site-footer"><div className="container footer-inner"><div><Brand light /><p>Build the app you meant to build.</p></div><div className="footer-links"><Link href="/docs/introduction">Docs</Link><Link href="/ui-kit">UI kit</Link><a href={github} target="_blank" rel="noreferrer">GitHub ↗</a></div><span className="footer-end">Gox framework · v1.0.0</span></div></footer>;
}
