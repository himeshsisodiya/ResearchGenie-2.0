import { Link } from "react-router-dom";

function Navbar() {
  const scrollToUpload = () => {
    const section = document.getElementById("upload-section");

    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
      });
    }
  };

  return (
    <nav
      style={{
        height: "75px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "0 8%",
        background: "#ffffff",
        boxShadow: "0 2px 10px rgba(0,0,0,0.08)",
        position: "sticky",
        top: 0,
        zIndex: 1000,
      }}
    >
      <h2
        style={{
          color: "#2563eb",
          fontWeight: "700",
        }}
      >
        🚀 ResearchGenie
      </h2>

      <div
        style={{
          display: "flex",
          gap: "20px",
          alignItems: "center",
        }}
      >
        <Link to="/" style={linkStyle}>
          Home
        </Link>

        <button
          onClick={scrollToUpload}
          style={buttonLink}
        >
          Upload
        </button>

        <button
          onClick={() => {
            const section = document.getElementById("features");

            if (section) {
              section.scrollIntoView({
                behavior: "smooth",
              });
            }
          }}
          style={buttonLink}
        >
          Features
        </button>

        <Link to="/login" style={linkStyle}>
          Login
        </Link>

        <Link to="/register" style={signupStyle}>
          Sign Up
        </Link>
      </div>
    </nav>
  );
}

const linkStyle = {
  textDecoration: "none",
  color: "#333",
  fontWeight: "600",
};

const buttonLink = {
  background: "transparent",
  border: "none",
  cursor: "pointer",
  color: "#333",
  fontWeight: "600",
  fontSize: "16px",
};

const signupStyle = {
  textDecoration: "none",
  background: "#2563eb",
  color: "#fff",
  padding: "10px 18px",
  borderRadius: "8px",
  fontWeight: "600",
};

export default Navbar;