import { useEffect, useState } from "react";
import { motion } from "framer-motion";

function ScoreRing({ score }) {
  const [displayed, setDisplayed] = useState(0);

  useEffect(() => {
    let start = 0;
    const step = () => {
      start += 1;
      if (start > score) return;
      setDisplayed(start);
      requestAnimationFrame(step);
    };
    const t = setTimeout(step, 400);
    return () => clearTimeout(t);
  }, [score]);

  const color =
    score >= 75 ? "#22c55e" : score >= 50 ? "#eab308" : "#ef4444";

  return (
    <div className="score-ring-wrapper">
      <svg viewBox="0 0 120 120" className="score-ring-svg">
        <circle
          cx="60" cy="60" r="52"
          fill="none"
          stroke="rgba(255,255,255,0.06)"
          strokeWidth="10"
        />
        <circle
          cx="60" cy="60" r="52"
          fill="none"
          stroke={color}
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={`${(displayed / 100) * 327} 327`}
          transform="rotate(-90 60 60)"
          style={{ transition: "stroke-dasharray 0.05s linear" }}
        />
      </svg>
      <div className="score-number" style={{ color }}>
        {displayed}
      </div>
    </div>
  );
}

export default function ResultsPage({ result, onUploadAnother, onStartOver, onViewJobs }) {
  if (!result) return null;

  const { score, verdict, tips, improvements, aiSummary, aiPowered } = result;

  const verdictStyle =
    score >= 75
      ? "verdict-good"
      : score >= 50
        ? "verdict-ok"
        : "verdict-bad";

  return (
    <motion.div
      className="page results-page"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -40 }}
      transition={{ duration: 0.5 }}
    >
      <div className="glass-card results-card">
        <h2 className="section-label results-heading">
          Resume Analysis
          {aiPowered && <span className="ai-badge">🤖 AI Powered</span>}
        </h2>

        <ScoreRing score={score} />

        <div className={`verdict-badge ${verdictStyle}`}>{verdict}</div>

        {aiSummary && (
          <motion.div
            className="ai-summary-box"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <h3>🧠 AI Summary</h3>
            <p>{aiSummary}</p>
          </motion.div>
        )}

        {tips && tips.length > 0 && (
          <div className="result-block">
            <h3>💡 Tips</h3>
            <ul className="tip-list">
              {tips.map((t, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.6 + i * 0.1 }}
                >
                  {t}
                </motion.li>
              ))}
            </ul>
          </div>
        )}

        {improvements && improvements.length > 0 && (
          <div className="result-block">
            <h3>🔧 Suggested Changes</h3>
            <ul className="tip-list">
              {improvements.map((imp, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.8 + i * 0.1 }}
                >
                  {imp}
                </motion.li>
              ))}
            </ul>
          </div>
        )}

        <div className="results-actions">
          <button className="cta-btn" onClick={onViewJobs}>
            View Job Suggestions →
          </button>
          <button className="ghost-btn" onClick={onUploadAnother}>
            Upload Another Resume
          </button>
          <button className="ghost-btn" onClick={onStartOver}>
            Start Over
          </button>
        </div>
      </div>
    </motion.div>
  );
}
