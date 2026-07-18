import { useState } from "react";
import axios from "axios";
import API_URL from "../config/api";

function ChatBox({ pdfText }) {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);

  async function askAI() {
    if (!pdfText) {
      alert("Please upload a research paper first.");
      return;
    }

    if (!question.trim()) {
      alert("Please enter a question.");
      return;
    }

    try {
      setLoading(true);

      const response = await axios.post(
        `${API_URL}/ai/chat`,
        {
          text: pdfText,
          question: question,
        }
      );

      setAnswer(response.data.answer);
    } catch (error) {
      console.log(error);

      alert("Unable to get AI response.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div
      style={{
        marginTop: "40px",
        background: "#ffffff",
        padding: "25px",
        borderRadius: "15px",
        boxShadow: "0 5px 20px rgba(0,0,0,0.08)",
      }}
    >
      <h2
        style={{
          marginBottom: "20px",
          color: "#2563eb",
        }}
      >
        💬 Chat with your Research Paper
      </h2>

      <textarea
        rows="5"
        placeholder="Ask anything about your uploaded research paper..."
        value={question}
        onChange={(e) => setQuestion(e.target.value)}
        style={{
          width: "100%",
          padding: "15px",
          borderRadius: "10px",
          border: "1px solid #ccc",
          resize: "none",
          fontSize: "15px",
        }}
      />

      <button
        onClick={askAI}
        disabled={loading}
        style={{
          marginTop: "20px",
          padding: "12px 28px",
          background: "#2563eb",
          color: "#fff",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer",
          fontSize: "15px",
        }}
      >
        {loading ? "Thinking..." : "Ask AI"}
      </button>

      {answer && (
        <div
          style={{
            marginTop: "30px",
            background: "#eef6ff",
            padding: "20px",
            borderRadius: "12px",
            border: "1px solid #cfe2ff",
          }}
        >
          <h3
            style={{
              color: "#2563eb",
              marginBottom: "10px",
            }}
          >
            AI Response
          </h3>

          <pre
            style={{
              whiteSpace: "pre-wrap",
              fontFamily: "inherit",
              fontSize: "15px",
              lineHeight: "1.7",
            }}
          >
            {answer}
          </pre>
        </div>
      )}
    </div>
  );
}

export default ChatBox;