import { motion } from "framer-motion";
import { useEffect, useRef } from "react";

/* ── Corporate-themed background canvas ── */
function CorporateBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let animId;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    // Floating geometric shapes
    const shapes = Array.from({ length: 25 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      size: Math.random() * 30 + 10,
      type: Math.floor(Math.random() * 3), // 0=square, 1=diamond, 2=line
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.3,
      rotation: Math.random() * Math.PI * 2,
      rotSpeed: (Math.random() - 0.5) * 0.01,
      opacity: Math.random() * 0.08 + 0.03,
    }));

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (const s of shapes) {
        ctx.save();
        ctx.translate(s.x, s.y);
        ctx.rotate(s.rotation);
        ctx.strokeStyle = `rgba(100, 180, 255, ${s.opacity})`;
        ctx.lineWidth = 1;

        if (s.type === 0) {
          ctx.strokeRect(-s.size / 2, -s.size / 2, s.size, s.size);
        } else if (s.type === 1) {
          ctx.beginPath();
          ctx.moveTo(0, -s.size / 2);
          ctx.lineTo(s.size / 2, 0);
          ctx.lineTo(0, s.size / 2);
          ctx.lineTo(-s.size / 2, 0);
          ctx.closePath();
          ctx.stroke();
        } else {
          ctx.beginPath();
          ctx.moveTo(-s.size / 2, 0);
          ctx.lineTo(s.size / 2, 0);
          ctx.stroke();
        }

        ctx.restore();

        s.x += s.vx;
        s.y += s.vy;
        s.rotation += s.rotSpeed;
        if (s.x < -50 || s.x > canvas.width + 50) s.vx *= -1;
        if (s.y < -50 || s.y > canvas.height + 50) s.vy *= -1;
      }

      animId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{ position: "fixed", inset: 0, zIndex: 0, pointerEvents: "none" }}
    />
  );
}

export default function JobsPage({ result, profile, onBack, onStartOver }) {
  const { detectedSkills = [], jobSuggestions = [] } = result || {};

  return (
    <>
      {/* Different background for corporate feel */}
      <CorporateBackground />
      <div className="jobs-bg-overlay" />

      <motion.div
        className="page jobs-page"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -40 }}
        transition={{ duration: 0.5 }}
      >
        <div className="jobs-container">
          <button className="back-btn jobs-back" onClick={onBack}>
            ← Back to Results
          </button>

          <div className="jobs-header">
            <h1 className="jobs-title">
              Your Career Opportunities <span className="jobs-emoji">🚀</span>
            </h1>
            <p className="jobs-subtitle">
              Based on your skills and <strong>{profile.goal}</strong> interest, here are jobs you can target
            </p>

            {detectedSkills.length > 0 && (
              <div className="detected-skills">
                <span className="detected-label">Your skills →</span>
                {detectedSkills.map((s, i) => (
                  <span key={i} className="detected-chip">{s}</span>
                ))}
              </div>
            )}
          </div>

          <div className="jobs-grid">
            {jobSuggestions.map((job, i) => (
              <motion.div
                key={i}
                className="job-card"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 + i * 0.1, duration: 0.4 }}
              >
                <div className="job-card-header">
                  <span className="job-icon">{job.icon}</span>
                  <div>
                    <h3 className="job-title">{job.title}</h3>
                    <span className="job-salary">{job.salary}</span>
                  </div>
                </div>
                <p className="job-desc">{job.desc}</p>
                {job.matchedSkills && job.matchedSkills.length > 0 && (
                  <div className="job-match">
                    <span className="match-label">✅ You have:</span>
                    {job.matchedSkills.map((s, j) => (
                      <span key={j} className="match-chip">{s}</span>
                    ))}
                  </div>
                )}
                {job.skills && job.skills.length > 0 && (
                  <div className="job-skills-needed">
                    <span className="needed-label">Skills needed:</span>
                    {job.skills.map((s, j) => (
                      <span
                        key={j}
                        className={`needed-chip ${job.matchedSkills?.includes(s) ? "needed-match" : ""}`}
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                )}
              </motion.div>
            ))}
          </div>

          <div className="jobs-footer">
            <button className="cta-btn" onClick={onStartOver}>
              ✨ Analyze Another Resume
            </button>
          </div>
        </div>
      </motion.div>
    </>
  );
}
