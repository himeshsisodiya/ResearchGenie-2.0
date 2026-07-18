function FeatureCard({ icon, title, description }) {
  return (
    <div className="feature-card">
      <div
        style={{
          fontSize: "48px",
          marginBottom: "15px",
        }}
      >
        {icon}
      </div>

      <h3
        style={{
          color: "#2563eb",
          marginBottom: "15px",
          fontSize: "22px",
        }}
      >
        {title}
      </h3>

      <p
        style={{
          color: "#555",
          lineHeight: "1.7",
          fontSize: "15px",
        }}
      >
        {description}
      </p>
    </div>
  );
}

export default FeatureCard;