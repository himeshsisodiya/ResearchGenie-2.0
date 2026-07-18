import "./Sidebar.css";

function Sidebar() {
  const menuItems = [
    "🏠 Dashboard",
    "📄 Upload Papers",
    "🤖 AI Summary",
    "📖 Literature Review",
    "📝 Research Notes",
    "📚 Citation Generator",
    "🔍 Research Gap",
    "⚖️ Compare Papers",
    "💬 Chat with Paper",
    "📊 Paper Information",
    "🎞️ PPT Generator",
    "📄 PDF Generator",
  ];

  return (
    <div className="sidebar">
      <div className="logo">
        <h2>🚀 ResearchGenie</h2>
        <p>AI Research Assistant</p>
      </div>

      <hr />

      <ul>
        {menuItems.map((item, index) => (
          <li
            key={index}
            className={index === 0 ? "active" : ""}
          >
            {item}
          </li>
        ))}
      </ul>

      <div className="sidebar-footer">
        <p>Version 1.0</p>
        <p>Powered by Gemini AI</p>
      </div>
    </div>
  );
}

export default Sidebar;