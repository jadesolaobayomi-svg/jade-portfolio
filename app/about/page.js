import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

export default function AboutPage() {
  return (
    <div className="page">
      <Navbar />

      <main className="container">
        <section className="section">
          <h1 className="section-title">About Me</h1>
          <p className="section-subtitle">
            I’m passionate about building technology and experiences that make life
            easier, more inclusive, and more beautiful.
          </p>

          <p style={{ marginTop: "0.8rem" }}>
            I’m <strong>Jadesola Obayomi</strong>, an Information Technology major at
            Kean University. I love working on creative and helpful projects —
            whether it’s designing user-friendly digital tools, coordinating
            community programs, or helping someone feel confident through hairstyling.
          </p>

          <br />

          <h2 className="section-title">What I’m Good At</h2>
          <ul className="pill-list">
            <li>JavaScript & Web Development</li>
            <li>React / Next.js</li>
            <li>UI/UX & Design Principles</li>
            <li>IT Support & Troubleshooting</li>
            <li>Project Coordination</li>
            <li>Content Creation & Branding</li>
          </ul>

          <br />

          <h2 className="section-title">My Values</h2>
          <p>
            I love the intersection of{" "}
            <strong>technology, creativity, and service</strong>.
            I want to build a career where I can use tech skills to empower and support others.
          </p>
        </section>
      </main>

      <Footer />
    </div>
  );
}
