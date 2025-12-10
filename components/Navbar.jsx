"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();

  const linkClass = (path) =>
    `nav-link ${pathname === path ? "nav-link-active" : ""}`;

  return (
    <header className="nav">
      <div className="nav-left">
        <Link href="/" className="nav-logo">
          Jadesola<span className="nav-logo-accent">.dev</span>
        </Link>
      </div>
      <nav className="nav-right">
        <Link href="/" className={linkClass("/")}>Home</Link>
        <Link href="/about" className={linkClass("/about")}>About</Link>
        <Link href="/projects" className={linkClass("/projects")}>Projects</Link>
        <Link href="/ai" className={linkClass("/ai")}>AI Helper</Link>
        <Link href="/contact" className={linkClass("/contact")}>Contact</Link>
      </nav>
    </header>
  );
}
