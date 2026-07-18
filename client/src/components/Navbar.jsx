import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "18px 8%",
        background: "#ffffff",
        boxShadow: "0 2px 12px rgba(0,0,0,0.08)",
        position: "sticky",
        top: 0,
        zIndex: 1000,
      }}
    >
      {/* Logo */}
      <Link
        to="/"
        style={{
          textDecoration: "none",
          color: "#2563eb",
        }}
      >
        <h2
          style={{
            margin: 0,
            fontSize: "30px",
            fontWeight: "700",
          }}
        >
          🚀 ResearchGenie
        </h2>
      </Link>

      {/* Navigation Links */}
      <div
        style={{
          display: "flex",
          gap: "18px",
          alignItems: "center",
        }}
      >
        <Link to="/" style={{ textDecoration: "none" }}>
          <button className="nav-btn">Home</button>
        </Link>

        <Link to="/dashboard" style={{ textDecoration: "none" }}>
          <button className="nav-btn">Dashboard</button>
        </Link>

        <Link to="/login" style={{ textDecoration: "none" }}>
          <button className="nav-btn">Login</button>
        </Link>

        <Link to="/register" style={{ textDecoration: "none" }}>
          <button className="signup-btn">Sign Up</button>
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;