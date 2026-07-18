import FeatureCard from "./FeatureCard";

function Features() {
  return (
    <section
      className="features"
      style={{
        padding: "80px 10%",
        background: "#f8fbff",
        textAlign: "center",
      }}
    >
      <h2
        style={{
          fontSize: "40px",
          color: "#1e3a8a",
          marginBottom: "15px",
        }}
      >
        🚀 Powerful AI Features
      </h2>

      <p
        style={{
          color: "#555",
          fontSize: "18px",
          maxWidth: "800px",
          margin: "0 auto 60px",
          lineHeight: "1.8",
        }}
      >
        ResearchGenie combines Artificial Intelligence with modern research
        tools to help students, researchers, professors, and engineers read,
        understand, compare, and analyze scientific papers in seconds.
      </p>

      <div
        className="feature-container"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px,1fr))",
          gap: "30px",
        }}
      >
        <FeatureCard
          icon="📄"
          title="Upload Research Papers"
          description="Upload one or two PDF research papers and instantly extract their complete text for AI analysis."
        />

        <FeatureCard
          icon="🤖"
          title="AI Summary"
          description="Generate professional executive summaries, objectives, methodology, results, and conclusions."
        />

        <FeatureCard
          icon="💬"
          title="Chat with Paper"
          description="Ask questions in natural language and receive answers based only on the uploaded research paper."
        />

        <FeatureCard
          icon="📚"
          title="Literature Review"
          description="Automatically generate a structured literature review suitable for research projects and publications."
        />

        <FeatureCard
          icon="📖"
          title="Citation Generator"
          description="Generate APA, IEEE, MLA, ACS, Chicago, Harvard, BibTeX, and RIS citations instantly."
        />

        <FeatureCard
          icon="📊"
          title="Research Gap Detection"
          description="Identify limitations, future work, research gaps, and possible novel research directions."
        />

        <FeatureCard
          icon="⚖️"
          title="Compare Two Papers"
          description="Compare objectives, methodologies, materials, experiments, results, advantages, and limitations."
        />

        <FeatureCard
          icon="📽️"
          title="Presentation Generator"
          description="Create a professional PowerPoint presentation automatically from your research paper."
        />

        <FeatureCard
          icon="📑"
          title="Research Notes"
          description="Generate complete study notes including methodology, algorithms, applications, and viva questions."
        />
      </div>
    </section>
  );
}

export default Features;