import { useNavigate } from "react-router-dom";

function Hero() {
  const navigate = useNavigate();

  const scrollToUpload = () => {
    const section = document.getElementById("upload-section");

    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
      });
    }
  };

  return (
    <section
      style={{
        padding: "80px 8%",
        background:
          "linear-gradient(135deg, #eef6ff 0%, #ffffff 50%, #eef6ff 100%)",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "60px",
          flexWrap: "wrap",
        }}
      >
        {/* Left Side */}
        <div
          style={{
            flex: 1,
            minWidth: "320px",
          }}
        >
          <h1
            style={{
              fontSize: "54px",
              color: "#0f172a",
              lineHeight: "1.2",
              marginBottom: "20px",
            }}
          >
            AI-Powered
            <br />
            Research Assistant
          </h1>

          <p
            style={{
              fontSize: "19px",
              color: "#555",
              lineHeight: "1.8",
              marginBottom: "35px",
            }}
          >
            Upload research papers and instantly generate
            summaries, literature reviews, research gaps,
            citations, presentations, study notes and chat
            with your papers using Artificial Intelligence.
          </p>

          <div
            style={{
              display: "flex",
              gap: "20px",
              flexWrap: "wrap",
            }}
          >
            <button
              onClick={scrollToUpload}
              style={{
                background: "#2563eb",
                color: "white",
                border: "none",
                padding: "15px 28px",
                borderRadius: "10px",
                fontSize: "17px",
                cursor: "pointer",
                fontWeight: "600",
              }}
            >
              Upload Research Paper
            </button>

            <button
              onClick={() => navigate("/register")}
              style={{
                background: "white",
                color: "#2563eb",
                border: "2px solid #2563eb",
                padding: "15px 28px",
                borderRadius: "10px",
                fontSize: "17px",
                cursor: "pointer",
                fontWeight: "600",
              }}
            >
              Get Started
            </button>
          </div>

          <div
            style={{
              marginTop: "40px",
              display: "flex",
              gap: "25px",
              flexWrap: "wrap",
              color: "#475569",
            }}
          >
            <span>📄 PDF Analysis</span>
            <span>🤖 AI Summary</span>
            <span>📊 PPT Generator</span>
            <span>💬 Chat with Paper</span>
          </div>
        </div>

        {/* Right Side */}
        <div
          style={{
            flex: 1,
            minWidth: "320px",
          }}
        >
          <div
            style={{
              background: "white",
              borderRadius: "20px",
              padding: "30px",
              boxShadow: "0 10px 35px rgba(0,0,0,0.12)",
            }}
          >
            <h3
              style={{
                color: "#2563eb",
                marginBottom: "20px",
              }}
            >
              🚀 ResearchGenie Features
            </h3>

            <div style={{ lineHeight: "2.2", color: "#333" }}>
              <p>✅ AI Summary Generator</p>
              <p>✅ Literature Review</p>
              <p>✅ Citation Generator</p>
              <p>✅ Research Gap Detection</p>
              <p>✅ Study Notes</p>
              <p>✅ Chat with Research Paper</p>
              <p>✅ Compare Two Papers</p>
              <p>✅ PowerPoint Generator</p>
              <p>✅ Paper Information Extraction</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;