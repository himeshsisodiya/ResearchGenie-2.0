import axios from "axios";
import { useRef, useState } from "react";
import API_URL from "../config/api";

function UploadBox() {

  // =====================================================
  // File Inputs
  // =====================================================

  const paper1InputRef = useRef(null);
  const paper2InputRef = useRef(null);

  // =====================================================
  // Loading
  // =====================================================

  const [loading, setLoading] = useState(false);

  // =====================================================
  // Uploaded Paper Names
  // =====================================================

  const [paper1Name, setPaper1Name] = useState("");
  const [paper2Name, setPaper2Name] = useState("");

  // =====================================================
  // Paper Text
  // =====================================================

  const [paper1Text, setPaper1Text] = useState("");
  const [paper2Text, setPaper2Text] = useState("");
  const [fullText, setFullText] = useState("");

  // =====================================================
  // Upload Status
  // =====================================================

  const [message, setMessage] = useState("");
  const [previewText, setPreviewText] = useState("");

  // =====================================================
  // AI Outputs
  // =====================================================

  const [summary, setSummary] = useState("");
  const [paperInfo, setPaperInfo] = useState("");
  const [notes, setNotes] = useState("");
  const [citation, setCitation] = useState("");
  const [literatureReview, setLiteratureReview] = useState("");
  const [researchGap, setResearchGap] = useState("");
  const [comparison, setComparison] = useState("");

  // =====================================================
  // Chat
  // =====================================================

  const [question, setQuestion] = useState("");
  const [chatAnswer, setChatAnswer] = useState("");

  // =====================================================
  // Downloads
  // =====================================================

  const [pptLink, setPptLink] = useState("");
  const [pdfLink, setPdfLink] = useState("");

  // =====================================================
  // Upload Paper 1
  // =====================================================

  const handlePaper1 = async (event) => {

    const file = event.target.files[0];

    if (!file) return;

    setPaper1Name(file.name);

    const formData = new FormData();
    formData.append("pdf", file);

    try {

      setLoading(true);

      const response = await axios.post(
        `${API_URL}/upload`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      setPaper1Text(response.data.fullText);
      setFullText(response.data.fullText);

      setPreviewText(response.data.preview);
      setMessage(response.data.message);

      // Clear previous outputs

      setSummary("");
      setPaperInfo("");
      setNotes("");
      setCitation("");
      setLiteratureReview("");
      setResearchGap("");
      setComparison("");

      setQuestion("");
      setChatAnswer("");

      setPptLink("");
      setPdfLink("");

      alert("✅ Paper 1 uploaded successfully.");

    }

    catch (error) {

      console.error(error);

      alert(
        error.response?.data?.message ||
        "Paper 1 upload failed."
      );

    }

    finally {

      setLoading(false);

    }

  };

  // =====================================================
  // Upload Paper 2
  // =====================================================

  const handlePaper2 = async (event) => {

    const file = event.target.files[0];

    if (!file) return;

    setPaper2Name(file.name);

    const formData = new FormData();
    formData.append("pdf", file);

    try {

      setLoading(true);

      const response = await axios.post(
        `${API_URL}/upload`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      setPaper2Text(response.data.fullText);

      alert("✅ Paper 2 uploaded successfully.");

    }

    catch (error) {

      console.error(error);

      alert(
        error.response?.data?.message ||
        "Paper 2 upload failed."
      );

    }

    finally {

      setLoading(false);

    }

  };

  // =====================================================
  // Helper
  // =====================================================

  function checkPaperUploaded() {

    if (!fullText) {

      alert("Please upload a research paper first.");

      return false;

    }

    return true;

  }
  // =====================================================
  // Generate AI Summary
  // =====================================================

  async function generateSummary() {

    if (!checkPaperUploaded()) return;

    try {

      setLoading(true);

      const response = await axios.post(
        `${API_URL}/ai/summary`,
        {
          text: fullText,
        }
      );

      if (response.data.success) {

        setSummary(response.data.summary);

      } else {

        alert(response.data.message || "Failed to generate summary.");

      }

    }

    catch (error) {

      console.error(error);

      alert(
        error.response?.data?.message ||
        "Failed to generate AI Summary."
      );

    }

    finally {

      setLoading(false);

    }

  }

  // =====================================================
  // Extract Paper Information
  // =====================================================

  async function extractPaperInfo() {

    if (!checkPaperUploaded()) return;

    try {

      setLoading(true);

      const response = await axios.post(
        `${API_URL}/ai/extract`,
        {
          text: fullText,
        }
      );

      if (response.data.success) {

        setPaperInfo(response.data.info);

      } else {

        alert(response.data.message || "Extraction failed.");

      }

    }

    catch (error) {

      console.error(error);

      alert(
        error.response?.data?.message ||
        "Failed to extract paper information."
      );

    }

    finally {

      setLoading(false);

    }

  }

  // =====================================================
  // Generate Research Notes
  // =====================================================

  async function generateNotes() {

    if (!checkPaperUploaded()) return;

    try {

      setLoading(true);

      const response = await axios.post(
        `${API_URL}/ai/notes`,
        {
          text: fullText,
        }
      );

      if (response.data.success) {

        setNotes(response.data.notes);

      } else {

        alert(response.data.message || "Notes generation failed.");

      }

    }

    catch (error) {

      console.error(error);

      alert(
        error.response?.data?.message ||
        "Failed to generate notes."
      );

    }

    finally {

      setLoading(false);

    }

  }

  // =====================================================
  // Generate Citation
  // =====================================================

  async function generateCitation() {

    if (!checkPaperUploaded()) return;

    try {

      setLoading(true);

      const response = await axios.post(
        `${API_URL}/ai/citation`,
        {
          text: fullText,
        }
      );

      if (response.data.success) {

        setCitation(response.data.citation);

      } else {

        alert(response.data.message || "Citation generation failed.");

      }

    }

    catch (error) {

      console.error(error);

      alert(
        error.response?.data?.message ||
        "Failed to generate citation."
      );

    }

    finally {

      setLoading(false);

    }

  }

  // =====================================================
  // Generate Literature Review
  // =====================================================

  async function generateLiteratureReview() {

    if (!checkPaperUploaded()) return;

    try {

      setLoading(true);

      const response = await axios.post(
        `${API_URL}/ai/literature-review`,
        {
          text: fullText,
        }
      );

      if (response.data.success) {

        setLiteratureReview(response.data.review);

      } else {

        alert(response.data.message || "Literature Review failed.");

      }

    }

    catch (error) {

      console.error(error);

      alert(
        error.response?.data?.message ||
        "Failed to generate Literature Review."
      );

    }

    finally {

      setLoading(false);

    }

  }

  // =====================================================
  // Generate Research Gap
  // =====================================================

  async function generateResearchGap() {

    if (!checkPaperUploaded()) return;

    try {

      setLoading(true);

      const response = await axios.post(
        `${API_URL}/ai/research-gap`,
        {
          text: fullText,
        }
      );

      if (response.data.success) {

        setResearchGap(response.data.gap);

      } else {

        alert(response.data.message || "Research Gap generation failed.");

      }

    }

    catch (error) {

      console.error(error);

      alert(
        error.response?.data?.message ||
        "Failed to generate Research Gap."
      );

    }

    finally {

      setLoading(false);

    }

  }
    // =====================================================
  // Chat With Paper
  // =====================================================

  async function askQuestion() {

    if (!checkPaperUploaded()) return;

    if (!question.trim()) {

      alert("Please enter a question.");

      return;

    }

    try {

      setLoading(true);

      const response = await axios.post(
        `${API_URL}/ai/chat`,
        {
          text: fullText,
          question,
        }
      );

      if (response.data.success) {

        setChatAnswer(response.data.answer);

      } else {

        alert(response.data.message || "Failed to get answer.");

      }

    }

    catch (error) {

      console.error(error);

      alert(
        error.response?.data?.message ||
        "Failed to get AI answer."
      );

    }

    finally {

      setLoading(false);

    }

  }

  // =====================================================
  // Compare Two Papers
  // =====================================================

  async function comparePapers() {

    if (!paper1Text || !paper2Text) {

      alert("Please upload both papers first.");

      return;

    }

    try {

      setLoading(true);

      const response = await axios.post(
        `${API_URL}/ai/compare`,
        {
          paper1: paper1Text,
          paper2: paper2Text,
        }
      );

      if (response.data.success) {

        setComparison(response.data.comparison);

      } else {

        alert(response.data.message || "Comparison failed.");

      }

    }

    catch (error) {

      console.error(error);

      alert(
        error.response?.data?.message ||
        "Comparison failed."
      );

    }

    finally {

      setLoading(false);

    }

  }

  // =====================================================
  // Generate Presentation
  // =====================================================

  async function generatePresentation() {

    if (!checkPaperUploaded()) return;

    try {

      setLoading(true);

      const response = await axios.post(
        `${API_URL}/ai/presentation`,
        {
          text: fullText,
        }
      );

      if (response.data.success) {

        setPptLink(
          response.data.download ||
          response.data.downloadLink
        );

      } else {

        alert(response.data.message || "Presentation generation failed.");

      }

    }

    catch (error) {

      console.error(error);

      alert(
        error.response?.data?.message ||
        "Presentation generation failed."
      );

    }

    finally {

      setLoading(false);

    }

  }

  // =====================================================
  // Generate PDF
  // =====================================================

  async function generatePDF(title, content) {

    if (!content) {

      alert("Nothing to export.");

      return;

    }

    try {

      setLoading(true);

      const response = await axios.post(
        `${API_URL}/pdf/generate`,
        {
          title,
          content,
        }
      );

      if (response.data.success) {

        setPdfLink(response.data.download);

      } else {

        alert(response.data.message || "PDF generation failed.");

      }

    }

    catch (error) {

      console.error(error);

      alert(
        error.response?.data?.message ||
        "PDF generation failed."
      );

    }

    finally {

      setLoading(false);

    }

  }

  return (

    <div
      style={{
        width: "95%",
        margin: "30px auto",
        padding: "25px",
        background: "#ffffff",
        borderRadius: "12px",
        boxShadow: "0 0 10px rgba(0,0,0,0.15)",
      }}
    >

      <h1
        style={{
          textAlign: "center",
          color: "#2563eb",
          marginBottom: "10px",
        }}
      >
        📚 ResearchGenie
      </h1>

      <h2
        style={{
          textAlign: "center",
          marginBottom: "30px",
        }}
      >
        AI Research Paper Assistant
      </h2>

      {/* ================= Upload Paper 1 ================= */}

      <div
        style={{
          border: "1px solid #ddd",
          padding: "20px",
          borderRadius: "10px",
          marginBottom: "20px",
        }}
      >

        <h2>📄 Upload Paper 1</h2>

        <button
          onClick={() => paper1InputRef.current.click()}
        >
          Select Paper 1
        </button>

        <input
          type="file"
          accept=".pdf"
          hidden
          ref={paper1InputRef}
          onChange={handlePaper1}
        />

        <br />
        <br />

        {paper1Name && (

          <div
            style={{
              color: "green",
              fontWeight: "bold",
            }}
          >
            ✅ {paper1Name}
          </div>

        )}

      </div>

      {/* ================= Upload Paper 2 ================= */}

      <div
        style={{
          border: "1px solid #ddd",
          padding: "20px",
          borderRadius: "10px",
          marginBottom: "30px",
        }}
      >

        <h2>📄 Upload Paper 2</h2>

        <button
          onClick={() => paper2InputRef.current.click()}
        >
          Select Paper 2
        </button>

        <input
          type="file"
          accept=".pdf"
          hidden
          ref={paper2InputRef}
          onChange={handlePaper2}
        />

        <br />
        <br />

        {paper2Name && (

          <div
            style={{
              color: "green",
              fontWeight: "bold",
            }}
          >
            ✅ {paper2Name}
          </div>

        )}

      </div>

      {/* ================= AI Buttons ================= */}

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
          gap: "15px",
          marginBottom: "30px",
        }}
      >

        <button onClick={generateSummary}>🤖 AI Summary</button>

        <button onClick={extractPaperInfo}>📄 Paper Information</button>

        <button onClick={generateNotes}>📝 Research Notes</button>

        <button onClick={generateCitation}>📚 Citation</button>

        <button onClick={generateLiteratureReview}>📖 Literature Review</button>

        <button onClick={generateResearchGap}>🔍 Research Gap</button>

        <button onClick={generatePresentation}>🎞 Generate PPT</button>

        <button onClick={comparePapers}>⚖ Compare Papers</button>

      </div>
            {/* ================= Chat ================= */}

      <div
        style={{
          marginTop: "20px",
          marginBottom: "30px",
        }}
      >

        <h2>💬 Chat With Paper</h2>

        <input
          type="text"
          placeholder="Ask anything about this paper..."
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          style={{
            width: "100%",
            padding: "12px",
            borderRadius: "8px",
            marginBottom: "10px",
            border: "1px solid #ccc",
          }}
        />

        <button onClick={askQuestion}>
          Ask AI
        </button>

      </div>

      {chatAnswer && (

        <div
          style={{
            background: "#eef8ff",
            padding: "20px",
            borderRadius: "10px",
            marginBottom: "25px",
          }}
        >

          <h2>🤖 AI Answer</h2>

          <pre
            style={{
              whiteSpace: "pre-wrap",
            }}
          >
            {chatAnswer}
          </pre>

        </div>

      )}

      {/* ================= Loading ================= */}

      {loading && (

        <div
          style={{
            marginTop: "20px",
            textAlign: "center",
            color: "#2563eb",
            fontWeight: "bold",
            fontSize: "20px",
          }}
        >

          ⏳ AI is processing...

        </div>

      )}

      {/* ================= Upload Message ================= */}

      {message && (

        <h3
          style={{
            color: "green",
          }}
        >
          {message}
        </h3>

      )}

      {/* ================= PDF Preview ================= */}

      {previewText && (

        <div
          style={{
            marginTop: "30px",
            background: "#f5f5f5",
            padding: "20px",
            borderRadius: "10px",
          }}
        >

          <h2>📖 PDF Preview</h2>

          <pre
            style={{
              whiteSpace: "pre-wrap",
            }}
          >
            {previewText}
          </pre>

        </div>

      )}

      {/* ================= AI Summary ================= */}

      {summary && (

        <div
          style={{
            marginTop: "30px",
            background: "#eef8ff",
            padding: "20px",
            borderRadius: "10px",
          }}
        >

          <h2>🤖 AI Summary</h2>

          <button
            onClick={() =>
              generatePDF("AI Summary", summary)
            }
          >
            📥 Download Summary PDF
          </button>

          <br />
          <br />

          <pre
            style={{
              whiteSpace: "pre-wrap",
            }}
          >
            {summary}
          </pre>

        </div>

      )}

      {/* ================= Paper Information ================= */}

      {paperInfo && (

        <div
          style={{
            marginTop: "30px",
            background: "#fff8e6",
            padding: "20px",
            borderRadius: "10px",
          }}
        >

          <h2>📄 Paper Information</h2>

          <button
            onClick={() =>
              generatePDF("Paper Information", paperInfo)
            }
          >
            📥 Download Paper Information PDF
          </button>

          <br />
          <br />

          <pre
            style={{
              whiteSpace: "pre-wrap",
            }}
          >
            {paperInfo}
          </pre>

        </div>

      )}

      {/* ================= Research Notes ================= */}

      {notes && (

        <div
          style={{
            marginTop: "30px",
            background: "#e8fff0",
            padding: "20px",
            borderRadius: "10px",
          }}
        >

          <h2>📝 Research Notes</h2>

          <button
            onClick={() =>
              generatePDF("Research Notes", notes)
            }
          >
            📥 Download Notes PDF
          </button>

          <br />
          <br />

          <pre
            style={{
              whiteSpace: "pre-wrap",
            }}
          >
            {notes}
          </pre>

        </div>

      )}
            {/* ================= Citation ================= */}

      {citation && (

        <div
          style={{
            marginTop: "30px",
            background: "#f4f0ff",
            padding: "20px",
            borderRadius: "10px",
          }}
        >

          <h2>📚 Citation Generator</h2>

          <button
            onClick={() =>
              generatePDF("Citation", citation)
            }
          >
            📥 Download Citation PDF
          </button>

          <br />
          <br />

          <pre
            style={{
              whiteSpace: "pre-wrap",
            }}
          >
            {citation}
          </pre>

        </div>

      )}

      {/* ================= Literature Review ================= */}

      {literatureReview && (

        <div
          style={{
            marginTop: "30px",
            background: "#f7f9fc",
            padding: "20px",
            borderRadius: "10px",
          }}
        >

          <h2>📖 Literature Review</h2>

          <button
            onClick={() =>
              generatePDF(
                "Literature Review",
                literatureReview
              )
            }
          >
            📥 Download Literature Review PDF
          </button>

          <br />
          <br />

          <pre
            style={{
              whiteSpace: "pre-wrap",
            }}
          >
            {literatureReview}
          </pre>

        </div>

      )}

      {/* ================= Research Gap ================= */}

      {researchGap && (

        <div
          style={{
            marginTop: "30px",
            background: "#fff0f5",
            padding: "20px",
            borderRadius: "10px",
          }}
        >

          <h2>🔍 Research Gap Analysis</h2>

          <button
            onClick={() =>
              generatePDF(
                "Research Gap Analysis",
                researchGap
              )
            }
          >
            📥 Download Research Gap PDF
          </button>

          <br />
          <br />

          <pre
            style={{
              whiteSpace: "pre-wrap",
            }}
          >
            {researchGap}
          </pre>

        </div>

      )}

      {/* ================= Compare Papers ================= */}

      {comparison && (

        <div
          style={{
            marginTop: "30px",
            background: "#eef7ff",
            padding: "20px",
            borderRadius: "10px",
          }}
        >

          <h2>⚖ Compare Two Papers</h2>

          <button
            onClick={() =>
              generatePDF(
                "Comparison Report",
                comparison
              )
            }
          >
            📥 Download Comparison PDF
          </button>

          <br />
          <br />

          <pre
            style={{
              whiteSpace: "pre-wrap",
            }}
          >
            {comparison}
          </pre>

        </div>

      )}

      {/* ================= PowerPoint ================= */}

      {pptLink && (

        <div
          style={{
            marginTop: "30px",
            background: "#eaf7ff",
            padding: "20px",
            borderRadius: "10px",
            textAlign: "center",
          }}
        >

          <h2>🎞 Presentation Ready</h2>

          <a
            href={pptLink}
            target="_blank"
            rel="noopener noreferrer"
          >
            <button>
              ⬇ Download PowerPoint
            </button>
          </a>

        </div>

      )}

      {/* ================= Generated PDF ================= */}

      {pdfLink && (

        <div
          style={{
            marginTop: "30px",
            background: "#f5f5f5",
            padding: "20px",
            borderRadius: "10px",
            textAlign: "center",
          }}
        >

          <h2>📄 PDF Ready</h2>

          <a
            href={pdfLink}
            target="_blank"
            rel="noopener noreferrer"
          >
            <button>
              ⬇ Download PDF
            </button>
          </a>

        </div>

      )}

    </div>

  );

}

export default UploadBox;