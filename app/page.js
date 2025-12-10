import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import AICareerAdvisor from "../components/AICareerAdvisor";
import Link from "next/link";

export default function HomePage() {
  return (
    <div className="page">
      <Navbar />

      <main className="container">
        {/* HERO SECTION */}
        <section className="hero">
          <div className="hero-left">
            <p className="hero-tag">Hi, I'm</p>
            <h1 className="hero-title">
              <span>Jadesola Obayomi</span>
            </h1>
            <p className="hero-subtitle">
              Information Technology major at Kean University, blending{" "}
              <span className="hero-highlight">technology, design, and people</span>{" "}
              to create helpful digital experiences and content.
            </p>
            <div className="hero-buttons">
              <Link href="/projects" className="btn-primary">
                View my projects
              </Link>
              <Link href="/about" className="btn-secondary">
                Learn more about me
              </Link>
            </div>
          </div>

          <div className="hero-right">
            <div className="hero-card">
              <p>Current Focus</p>
              <ul>
                <li>Web development & JavaScript frameworks</li>
                <li>Human-Computer Interaction & UX</li>
                <li>IT project coordination & support</li>
              </ul>
            </div>
          </div>
        </section>

        {/* RESUME + HAIR SECTION */}
        <section className="section">
          <h2 className="section-title">Snapshot of who I am</h2>
          <p className="section-subtitle">
            I’m building a career at the intersection of{" "}
            <strong>IT, creativity, and service</strong> — from coding and project
            work to hairstyling and content creation.
          </p>

          <div className="section-two-column">
            {/* Resume side */}
            <div className="resume-card">
              <h3>Resume Highlights</h3>
              <p className="resume-meta">
                B.S. Information Technology • Kean University • Expected 2026
              </p>
              <ul className="pill-list">
                <li>Web Development (JS, React/Next)</li>
                <li>IT Support & Troubleshooting</li>
                <li>Project & Program Coordination</li>
                <li>Customer & Resident Support</li>
              </ul>

              <div className="section-subtitle" style={{ marginTop: "0.9rem" }}>
                Experience includes Resident Assistant, Home Health Aide,
                Community Service roles, and technical coursework projects.
              </div>

              <div style={{ marginTop: "1rem", display: "flex", gap: "0.7rem", flexWrap: "wrap" }}>
                <a
                  href="/Jadesola_Obayomi_Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  Download Resume (PDF)
                </a>
                <Link href="/contact" className="btn-outline">
                  Contact me about opportunities
                </Link>
              </div>

              <p className="section-subtitle" style={{ marginTop: "0.7rem" }}>
                <em>Note: If you’re my professor, this button uses a static file in the
                public folder for deployment.</em>
              </p>
            </div>

            {/* Hairstyling side */}
            <div className="beauty-card">
              <h3>Beauty & Hairstyling — Styled by Jade</h3>
              <p className="section-subtitle">
                Outside of tech, I’m a hairstylist passionate about making women
                feel confident and beautiful through braids, installs, and
                special-occasion styles.
              </p>

              <ul className="pill-list">
                <li>Protective styles</li>
                <li>Wig installs</li>
                <li>Bridal / event looks</li>
                <li>Content creation & reels</li>
              </ul>

              <p className="section-subtitle" style={{ marginTop: "0.9rem" }}>
                I use my tech skills (design, editing, social media) to brand and
                showcase my work online.
              </p>

              <div style={{ marginTop: "1rem" }}>
                <a
                  href="https://www.instagram.com/_styledby.jade"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                >
                  Visit @_styledby.jade on Instagram
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* AI FEATURE */}
        <AICareerAdvisor />
      </main>

      <Footer />
    </div>
  );
}
