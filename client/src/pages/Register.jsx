import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleRegister = async () => {
    if (
      !form.name ||
      !form.email ||
      !form.password ||
      !form.confirmPassword
    ) {
      alert("Please fill all fields");
      return;
    }

    if (form.password !== form.confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    try {
      const res = await axios.post(
        "http://localhost:5000/auth/register",
        {
          name: form.name,
          email: form.email,
          password: form.password,
        }
      );

      alert(res.data.message);

      navigate("/login");
    } catch (err) {
      console.error(err);

      alert(
        err.response?.data?.message || "Registration Failed"
      );
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background:
          "linear-gradient(135deg,#1d4ed8,#3b82f6,#60a5fa)",
        padding: "40px",
      }}
    >
      <div
        style={{
          width: "450px",
          background: "#fff",
          borderRadius: "20px",
          padding: "40px",
          boxShadow: "0 20px 50px rgba(0,0,0,.15)",
        }}
      >
        <h1
          style={{
            textAlign: "center",
            color: "#1e40af",
            marginBottom: "10px",
          }}
        >
          Create Account 🚀
        </h1>

        <p
          style={{
            textAlign: "center",
            color: "#666",
            marginBottom: "30px",
          }}
        >
          Join ResearchGenie and accelerate your research.
        </p>

        <input
          type="text"
          name="name"
          placeholder="Full Name"
          value={form.name}
          onChange={handleChange}
          style={{
            width: "100%",
            padding: "14px",
            marginBottom: "18px",
            borderRadius: "10px",
            border: "1px solid #ddd",
          }}
        />

        <input
          type="email"
          name="email"
          placeholder="Email Address"
          value={form.email}
          onChange={handleChange}
          style={{
            width: "100%",
            padding: "14px",
            marginBottom: "18px",
            borderRadius: "10px",
            border: "1px solid #ddd",
          }}
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          style={{
            width: "100%",
            padding: "14px",
            marginBottom: "18px",
            borderRadius: "10px",
            border: "1px solid #ddd",
          }}
        />

        <input
          type="password"
          name="confirmPassword"
          placeholder="Confirm Password"
          value={form.confirmPassword}
          onChange={handleChange}
          style={{
            width: "100%",
            padding: "14px",
            marginBottom: "25px",
            borderRadius: "10px",
            border: "1px solid #ddd",
          }}
        />

        <button
          onClick={handleRegister}
          style={{
            width: "100%",
            padding: "14px",
            border: "none",
            borderRadius: "10px",
            background: "#2563eb",
            color: "white",
            fontSize: "17px",
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          Create Account
        </button>

        <p
          style={{
            textAlign: "center",
            marginTop: "25px",
          }}
        >
          Already have an account?{" "}
          <Link to="/login">Login</Link>
        </p>

        <hr style={{ margin: "30px 0" }} />

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            textAlign: "center",
            gap: "10px",
          }}
        >
          <div>
            <h3 style={{ color: "#2563eb" }}>📄</h3>
            <small>Paper Analysis</small>
          </div>

          <div>
            <h3 style={{ color: "#2563eb" }}>🤖</h3>
            <small>AI Assistant</small>
          </div>

          <div>
            <h3 style={{ color: "#2563eb" }}>📊</h3>
            <small>Presentations</small>
          </div>

          <div>
            <h3 style={{ color: "#2563eb" }}>📚</h3>
            <small>Literature Review</small>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Register;