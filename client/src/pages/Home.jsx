import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Features from "../components/Features";
import Statistics from "../components/Statistics";
import UploadBox from "../components/UploadBox";

function Home() {
  return (
    <>
      <Navbar />

      <Hero />

      <div id="features">
    <Features />
</div>

      <Statistics />

      <section
  id="upload-section"
        style={{
          padding: "70px 8%",
          background: "#f5f8fc",
        }}
      >
        <div
          style={{
            textAlign: "center",
            marginBottom: "40px",
          }}
        >
          <h1
            style={{
              fontSize: "42px",
              color: "#1e3a8a",
              marginBottom: "15px",
            }}
          >
            🚀 Start Using ResearchGenie
          </h1>

          <p
            style={{
              maxWidth: "850px",
              margin: "0 auto",
              color: "#555",
              lineHeight: "1.8",
              fontSize: "18px",
            }}
          >
            Upload one or two research papers and instantly generate AI
            summaries, literature reviews, citations, research gaps,
            presentations, notes, paper comparisons, and much more.
          </p>
        </div>

        <UploadBox />
      </section>

      <footer
        style={{
          background: "#0f172a",
          color: "white",
          textAlign: "center",
          padding: "30px",
        }}
      >
        <h2>🚀 ResearchGenie</h2>

        <p>
          AI Powered Research Assistant
        </p>

        <p
          style={{
            color: "#cbd5e1",
            marginTop: "15px",
          }}
        >
          © 2026 ResearchGenie. Developed by Himesh Sisodiya.
        </p>
      </footer>
    </>
  );
}

export default Home;