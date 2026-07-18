import Sidebar from "../components/Sidebar";

function Dashboard() {
  const stats = [
    { title: "Research Papers", value: "24", icon: "📄" },
    { title: "AI Summaries", value: "56", icon: "🤖" },
    { title: "Presentations", value: "18", icon: "📊" },
    { title: "Research Notes", value: "41", icon: "📝" },
  ];

  const features = [
    "AI Summary",
    "Literature Review",
    "Research Gap",
    "Paper Comparison",
    "Citation Generator",
    "Presentation Generator",
  ];

  return (
    <div
      style={{
        display: "flex",
        minHeight: "100vh",
        background: "#f5f8fc",
      }}
    >
      <Sidebar />

      <div
        style={{
          flex: 1,
          padding: "40px",
        }}
      >
        {/* Header */}

        <div
          style={{
            background: "linear-gradient(135deg,#2563eb,#3b82f6)",
            color: "white",
            borderRadius: "18px",
            padding: "35px",
            marginBottom: "35px",
          }}
        >
          <h1 style={{ marginBottom: "10px" }}>
            Welcome to ResearchGenie 🚀
          </h1>

          <p style={{ fontSize: "18px" }}>
            Your AI-powered research assistant for summaries, literature
            reviews, citations, presentations and much more.
          </p>
        </div>

        {/* Statistics */}

        <h2 style={{ marginBottom: "20px", color: "#1e3a8a" }}>
          Dashboard Statistics
        </h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
            gap: "20px",
            marginBottom: "40px",
          }}
        >
          {stats.map((item) => (
            <div
              key={item.title}
              style={{
                background: "white",
                borderRadius: "15px",
                padding: "25px",
                boxShadow: "0 10px 25px rgba(0,0,0,.08)",
              }}
            >
              <div
                style={{
                  fontSize: "42px",
                  marginBottom: "10px",
                }}
              >
                {item.icon}
              </div>

              <h1
                style={{
                  color: "#2563eb",
                  marginBottom: "5px",
                }}
              >
                {item.value}
              </h1>

              <p>{item.title}</p>
            </div>
          ))}
        </div>

        {/* Quick AI Tools */}

        <h2 style={{ marginBottom: "20px", color: "#1e3a8a" }}>
          Quick AI Tools
        </h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))",
            gap: "20px",
          }}
        >
          {features.map((feature) => (
            <div
              key={feature}
              style={{
                background: "white",
                padding: "25px",
                borderRadius: "15px",
                boxShadow: "0 10px 20px rgba(0,0,0,.08)",
                transition: ".3s",
                cursor: "pointer",
              }}
            >
              <h3
                style={{
                  color: "#2563eb",
                  marginBottom: "10px",
                }}
              >
                {feature}
              </h3>

              <p style={{ color: "#555" }}>
                Generate {feature.toLowerCase()} instantly using AI with a
                single click.
              </p>
            </div>
          ))}
        </div>

        {/* Recent Activity */}

        <div
          style={{
            marginTop: "45px",
            background: "white",
            borderRadius: "15px",
            padding: "30px",
            boxShadow: "0 10px 20px rgba(0,0,0,.08)",
          }}
        >
          <h2
            style={{
              marginBottom: "20px",
              color: "#1e3a8a",
            }}
          >
            Recent Activity
          </h2>

          <ul
            style={{
              lineHeight: "2.3",
              color: "#444",
            }}
          >
            <li>📄 Uploaded "Machine Learning in Healthcare.pdf"</li>
            <li>🤖 AI Summary generated successfully</li>
            <li>📚 Literature Review created</li>
            <li>📊 PowerPoint Presentation exported</li>
            <li>📝 Research Notes generated</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;