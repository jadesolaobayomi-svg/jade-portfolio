import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

export default function ContactPage() {
  return (
    <div className="page">
      <Navbar />

      <main className="container">
        <section className="section">
          <h1 className="section-title">Contact Me</h1>
          <p className="section-subtitle">
            Let’s connect about internship opportunities, collaborations, or content creation ✨
          </p>

          <div className="contact-card">
            <p><strong>Email:</strong> obayomif@kean.edu</p>
            <p><strong>Instagram:</strong> @_styledby.jade</p>
            <p><strong>LinkedIn:</strong> https://www.linkedin.com/mynetwork/grow/</p>
          </div>

          <p style={{ marginTop: "1rem" }}>
            You can also send me a message using this form (demo only):
          </p>

          <form className="contact-form">
            <label>
              Name
              <input type="text" placeholder="Your name" />
            </label>
            <label>
              Email
              <input type="email" placeholder="you@example.com" />
            </label>
            <label>
              Message
              <textarea rows="4" placeholder="How can I help you?" />
            </label>

            <button type="button" className="btn-primary">
              Send (demo)
            </button>
          </form>
        </section>
      </main>

      <Footer />
    </div>
  );
}
