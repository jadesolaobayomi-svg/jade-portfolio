import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

const projects = [
  {
    title: "Smart Grocery Assistant for Visually Impaired Users",
    description:
      "HCI project focused on accessibility and user-centered design.",
    tags: ["HCI", "UX", "Accessibility", "Prototyping"],
  },
  {
    title: "Portfolio Website with AI Career Helper",
    description:
      "This website! Built with Next.js and a mini rule-based AI engine.",
    tags: ["Next.js", "AI Feature", "Web Development"],
  },
  {
    title: "Game Room Setup (Technical Coordinator)",
    description:
      "Class IT project coordinating hardware, networking & equipment setup.",
    tags: ["Project Coordination", "IT Hardware", "Networking"],
  },
];

export default function ProjectsPage() {
  return (
    <div className="page">
      <Navbar />

      <main className="container">
        <section className="section">
          <h1 className="section-title">Projects</h1>
          <p className="section-subtitle">Here’s some of my recent work:</p>

          <div className="grid">
            {projects.map((project) => (
              <article key={project.title} className="card">
                <h2 className="card-title">{project.title}</h2>
                <p className="card-text">{project.description}</p>
                <ul className="pill-list">
                  {project.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
