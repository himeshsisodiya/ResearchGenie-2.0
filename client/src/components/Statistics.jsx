function Statistics() {
  const stats = [
    {
      number: "10+",
      title: "AI Features",
    },
    {
      number: "8+",
      title: "Citation Formats",
    },
    {
      number: "2",
      title: "Paper Comparison",
    },
    {
      number: "24/7",
      title: "AI Assistance",
    },
    {
      number: "100%",
      title: "Research Focused",
    },
    {
      number: "AI",
      title: "Powered by Gemini",
    },
  ];

  return (
    <section
      style={{
        padding: "80px 10%",
        background: "#ffffff",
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
        📊 ResearchGenie at a Glance
      </h2>

      <p
        style={{
          color: "#555",
          maxWidth: "800px",
          margin: "0 auto 50px",
          lineHeight: "1.8",
          fontSize: "18px",
        }}
      >
        ResearchGenie combines multiple AI-powered tools into one platform,
        helping students and researchers understand research papers faster and
        more efficiently.
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px,1fr))",
          gap: "30px",
        }}
      >
        {stats.map((item, index) => (
          <div
            key={index}
            style={{
              background: "#f8fbff",
              padding: "30px",
              borderRadius: "18px",
              boxShadow: "0 8px 20px rgba(0,0,0,0.08)",
              transition: "0.3s",
            }}
          >
            <h1
              style={{
                color: "#2563eb",
                fontSize: "42px",
                marginBottom: "10px",
              }}
            >
              {item.number}
            </h1>

            <p
              style={{
                fontSize: "18px",
                color: "#444",
                fontWeight: "500",
              }}
            >
              {item.title}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Statistics;