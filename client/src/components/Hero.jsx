import Button from "./Button";

function Hero() {
  return (
    <section
      className="hero"
      style={{
        minHeight: "90vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        textAlign: "center",
        padding: "60px 10%",
        background:
          "linear-gradient(135deg,#2563eb 0%, #1e40af 50%, #0f172a 100%)",
        color: "white",
      }}
    >
      <h1
        style={{
          fontSize: "65px",
          fontWeight: "700",
          marginBottom: "20px",
        }}
      >
        🚀 ResearchGenie
      </h1>

      <h2
        style={{
          fontSize: "30px",
          fontWeight: "500",
          marginBottom: "25px",
        }}
      >
        AI Powered Research Assistant
      </h2>

      <p
        style={{
          maxWidth: "900px",
          fontSize: "20px",
          lineHeight: "1.8",
          marginBottom: "45px",
        }}
      >
        Upload research papers, generate AI summaries, create literature
        reviews, identify research gaps, compare papers, generate citations,
        create presentations, and chat with your research paper—all in one
        intelligent platform.
      </p>

      <div
        style={{
          display: "flex",
          gap: "20px",
          flexWrap: "wrap",
          justifyContent: "center",
        }}
      >
        <Button text="🚀 Get Started" />

        <Button text="📄 Explore Features" />
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "60px",
          flexWrap: "wrap",
          marginTop: "70px",
        }}
      >
        <div>
          <h2 style={{ fontSize: "38px" }}>10+</h2>
          <p>AI Features</p>
        </div>

        <div>
          <h2 style={{ fontSize: "38px" }}>8+</h2>
          <p>Citation Formats</p>
        </div>

        <div>
          <h2 style={{ fontSize: "38px" }}>2</h2>
          <p>Paper Comparison</p>
        </div>

        <div>
          <h2 style={{ fontSize: "38px" }}>100%</h2>
          <p>AI Powered</p>
        </div>
      </div>
    </section>
  );
}

export default Hero;