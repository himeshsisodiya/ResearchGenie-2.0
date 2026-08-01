# 📚 ResearchGenie 2.0

> AI-Powered Research Paper Assistant

ResearchGenie 2.0 is an AI-powered web application that helps researchers, students, and academicians analyze research papers efficiently. Users can upload PDF research papers and leverage Google Gemini AI to generate summaries, extract key information, perform literature reviews, identify research gaps, compare multiple papers, chat with research papers, and export results as PDF reports and PowerPoint presentations.

---

## 🚀 Features

### 📄 Research Paper Upload
- Upload research papers in PDF format
- Automatic PDF text extraction
- Preview extracted content

### 🤖 AI Summary
- Executive Summary
- Research Objectives
- Methodology
- Key Results
- Conclusion

### 📑 Paper Information Extraction
Extracts important information such as:
- Title
- Authors
- Affiliations
- Journal
- DOI
- Keywords
- Methodology
- Materials
- Results
- Advantages
- Limitations
- Future Scope

### 📝 Research Notes
Automatically generates structured study notes including:
- Background
- Methodology
- Experimental Setup
- Results
- Applications
- Viva Questions
- Interview Questions

### 📚 Citation Generator
Supports multiple citation styles:
- APA
- IEEE
- ACS
- MLA
- Chicago
- Harvard
- BibTeX
- RIS

### 📖 Literature Review Generator
Creates professional literature reviews with:
- Introduction
- Existing Research
- Research Gap
- Comparative Analysis
- Future Research Directions

### 🔍 Research Gap Analysis
Identifies:
- Existing Challenges
- Research Gap
- Novel Contributions
- Future Research Opportunities

### 💬 Chat With Paper
Ask natural language questions about the uploaded research paper and receive AI-generated answers based only on the paper's content.

### ⚖ Research Paper Comparison
Compare two research papers based on:
- Objectives
- Methodology
- Materials
- Experimental Setup
- Results
- Advantages
- Limitations
- Recommendations

### 📄 PDF Export
Export AI-generated reports as professionally formatted PDF documents.

### 📊 PowerPoint Generator
Automatically creates presentation slides from research papers.

---

# 🛠 Tech Stack

## Frontend
- React.js
- Vite
- Axios
- JavaScript
- HTML5
- CSS3

## Backend
- Node.js
- Express.js

## Database
- MongoDB
- Mongoose

## AI
- Google Gemini API

## File Processing
- PDF-Parse
- Multer

## Document Generation
- PDFKit
- PptxGenJS

## Authentication
- JWT
- bcrypt.js

## Deployment
- Render

## Version Control
- Git
- GitHub

---

# 📂 Project Structure

```
ResearchGenie-2.0/

├── client/
│   ├── src/
│   ├── components/
│   ├── pages/
│   ├── api/
│   └── config/
│
├── server/
│   ├── controllers/
│   ├── routes/
│   ├── config/
│   ├── uploads/
│   ├── generatedPDF/
│   ├── presentations/
│   └── server.js
│
├── package.json
└── README.md
```

---

# ⚙ Installation

## Clone Repository

```bash
git clone https://github.com/YOUR_USERNAME/researchgenie-2.0.git
```

---

## Install Frontend

```bash
cd client
npm install
```

---

## Install Backend

```bash
cd ../server
npm install
```

---

# 🔑 Environment Variables

Create a `.env` file inside the server folder.

```env
PORT=5000

MONGO_URI=your_mongodb_connection

GEMINI_API_KEY=your_google_gemini_api_key

BASE_URL=http://localhost:5000
```

---

# ▶ Running the Project

## Backend

```bash
npm run dev
```

---

## Frontend

```bash
npm run dev
```

---

# 📸 Screenshots

Add screenshots here:

- Home Page
- Upload Paper
- AI Summary
- Research Notes
- Chat With Paper
- Literature Review
- Research Gap
- Compare Papers

---

# 🎯 Future Improvements

- User Authentication Dashboard
- Research History
- Multi-PDF Chat
- AI Citation Verification
- Research Recommendation Engine
- Cloud File Storage
- Team Collaboration
- Dark Mode
- Multi-language Support
- AI Research Assistant Agent

---

# 👨‍💻 Author

**Himesh Sisodiya**

B.Tech Student | Full Stack Developer | AI Enthusiast

GitHub: https://github.com/YOUR_USERNAME

LinkedIn: https://linkedin.com/in/YOUR_LINKEDIN

---

# ⭐ If you like this project

Give this repository a ⭐ on GitHub.

---

## License

This project is licensed under the MIT License.
