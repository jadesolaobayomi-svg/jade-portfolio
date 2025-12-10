import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import AICareerAdvisor from "../../components/AICareerAdvisor";

export default function AIPage() {
  return (
    <div className="page">
      <Navbar />

      <main className="container">
        <section className="section">
          <h1 className="section-title">AI Career Helper</h1>
          <p className="section-subtitle">
            This feature uses a rule-based AI system to recommend career paths
            based on your skills and interests.
          </p>
        </section>

        <AICareerAdvisor />
      </main>

      <Footer />
    </div>
  );
}
