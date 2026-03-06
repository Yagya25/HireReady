import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import * as pdfjsLib from "pdfjs-dist";
import pdfjsWorker from "pdfjs-dist/build/pdf.worker.min.mjs?url";
import { GoogleGenerativeAI } from "@google/generative-ai";

import "./App.css";
import ParticleBackground from "./components/ParticleBackground";
import WelcomePage from "./components/WelcomePage";
import ProfilePage from "./components/ProfilePage";
import UploadPage from "./components/UploadPage";
import ResultsPage from "./components/ResultsPage";
import JobsPage from "./components/JobsPage";
import { analyzeResume } from "./analyzer";
import { STREAMS } from "./data";

// PDF.js worker
pdfjsLib.GlobalWorkerOptions.workerSrc = pdfjsWorker;

// Gemini API key from .env
const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY || "";

/* ───── helpers ───── */
async function extractTextFromPdf(file) {
  const buffer = await file.arrayBuffer();
  const pdf = await pdfjsLib.getDocument({ data: buffer }).promise;
  let text = "";
  for (let i = 1; i <= pdf.numPages; i++) {
    const page = await pdf.getPage(i);
    const content = await page.getTextContent();
    text += content.items.map((item) => item.str).join(" ") + "\n";
  }
  return text;
}

function buildPrompt(resumeText, profile) {
  const streamLabel =
    STREAMS.find((s) => s.id === profile.stream)?.label || profile.stream;
  return `
You are a professional resume reviewer and career coach.

The student's details:
- Name: ${profile.name}
- College Year: ${profile.year}
- Stream: ${streamLabel}
- Career Goal: ${profile.goal}

Here is their resume text:
"""
${resumeText.slice(0, 6000)}
"""

Analyze this resume for someone aiming for a "${profile.goal}" role in ${streamLabel}.

Return your response in EXACTLY this JSON format and nothing else — no markdown fences, no extra text:
{
  "score": <number 0-100>,
  "verdict": "<one-line verdict>",
  "tips": ["<tip1>", "<tip2>", "<tip3>", "<tip4>", "<tip5>"],
  "improvements": ["<change1>", "<change2>", "<change3>"],
  "aiSummary": "<a 3-4 sentence personalized summary of the resume's strengths, weaknesses, and what the student should focus on next>"
}

Be specific and actionable. Reference actual content from the resume where possible.
`;
}

async function analyzeWithGemini(prompt) {
  const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);
  const model = genAI.getGenerativeModel({ model: "gemini-flash-latest" });
  const result = await model.generateContent(prompt);
  const raw = result.response.text();
  const cleaned = raw.replace(/```json\s*/gi, "").replace(/```/g, "").trim();
  return JSON.parse(cleaned);
}

/* ───── App ───── */
export default function App() {
  const [page, setPage] = useState("welcome");

  const [name, setName] = useState("");
  const [profile, setProfile] = useState({ year: "", stream: "", goal: "" });
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  /* Navigation helpers */
  const goWelcome = () => setPage("welcome");
  const goProfile = () => setPage("profile");
  const goUpload = () => setPage("upload");
  const goResults = () => setPage("results");

  /* Analyze handler */
  const handleAnalyze = async (file) => {
    setAnalyzing(true);
    setError("");
    try {
      const text = await extractTextFromPdf(file);
      if (text.trim().length < 30) {
        throw new Error("Could not extract text from PDF. Make sure it is not a scanned image.");
      }

      // Always run local analysis for job suggestions & detected skills
      const localResult = analyzeResume(text, { ...profile, name });

      // If Gemini API key is configured, use AI analysis
      if (GEMINI_API_KEY) {
        try {
          const prompt = buildPrompt(text, { ...profile, name });
          const aiResult = await analyzeWithGemini(prompt);

          setResult({
            ...aiResult,
            aiPowered: true,
            detectedSkills: localResult.detectedSkills,
            jobSuggestions: localResult.jobSuggestions,
          });
        } catch (aiErr) {
          console.warn("Gemini AI failed, using local analysis:", aiErr.message);
          setResult({ ...localResult, aiPowered: false });
        }
      } else {
        // No API key configured — use local analysis
        await new Promise((r) => setTimeout(r, 1500));
        setResult({ ...localResult, aiPowered: false });
      }

      goResults();
    } catch (err) {
      console.error(err);
      setError(err.message || "Something went wrong.");
    } finally {
      setAnalyzing(false);
    }
  };

  const startOver = () => {
    setPage("welcome");
    setName("");
    setProfile({ year: "", stream: "", goal: "" });
    setResult(null);
    setError("");
  };

  return (
    <div className="app-shell">
      {page !== "jobs" && <ParticleBackground />}

      <AnimatePresence mode="wait">
        {page === "welcome" && (
          <WelcomePage
            key="welcome"
            name={name}
            setName={setName}
            onNext={goProfile}
          />
        )}

        {page === "profile" && (
          <ProfilePage
            key="profile"
            profile={profile}
            setProfile={setProfile}
            onNext={goUpload}
            onBack={goWelcome}
          />
        )}

        {page === "upload" && (
          <UploadPage
            key="upload"
            onAnalyze={handleAnalyze}
            onBack={goProfile}
            analyzing={analyzing}
          />
        )}

        {page === "results" && (
          <ResultsPage
            key="results"
            result={result}
            onUploadAnother={() => setPage("upload")}
            onStartOver={startOver}
            onViewJobs={() => setPage("jobs")}
          />
        )}

        {page === "jobs" && (
          <JobsPage
            key="jobs"
            result={result}
            profile={{ ...profile, name }}
            onBack={() => setPage("results")}
            onStartOver={startOver}
          />
        )}
      </AnimatePresence>

      {error && (
        <div className="global-error">
          <span>⚠️ {error}</span>
          <button onClick={() => setError("")}>✕</button>
        </div>
      )}
    </div>
  );
}