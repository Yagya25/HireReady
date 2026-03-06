import { motion, AnimatePresence } from "framer-motion";
import { STREAMS, YEAR_OPTIONS } from "../data";

export default function ProfilePage({ profile, setProfile, onNext, onBack }) {
  // Internal step: 0=year, 1=stream, 2=goal
  const hasYear = !!profile.year;
  const hasStream = !!profile.stream;
  const hasGoal = !!profile.goal;

  const selectedStream = STREAMS.find((s) => s.id === profile.stream);

  const handleYear = (yr) => setProfile((p) => ({ ...p, year: yr }));
  const handleStream = (id) =>
    setProfile((p) => ({ ...p, stream: id, goal: "" }));
  const handleGoal = (g) => setProfile((p) => ({ ...p, goal: g }));

  return (
    <motion.div
      className="page profile-page"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -40 }}
      transition={{ duration: 0.5 }}
    >
      <div className="glass-card profile-card">
        <button className="back-btn" onClick={onBack}>
          ← Back
        </button>

        {/* YEAR */}
        <div className="profile-section">
          <h2 className="section-label">Which year are you in?</h2>
          <div className="chip-row">
            {YEAR_OPTIONS.map((yr) => (
              <button
                key={yr}
                className={`chip ${profile.year === yr ? "chip-active" : ""}`}
                onClick={() => handleYear(yr)}
              >
                {yr}
              </button>
            ))}
          </div>
        </div>

        {/* STREAM */}
        <AnimatePresence>
          {hasYear && (
            <motion.div
              className="profile-section"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.35 }}
            >
              <h2 className="section-label">Pick your stream</h2>
              <div className="stream-grid">
                {STREAMS.map((s) => (
                  <button
                    key={s.id}
                    className={`stream-card ${profile.stream === s.id ? "stream-active" : ""}`}
                    onClick={() => handleStream(s.id)}
                  >
                    <span className="stream-icon">{s.icon}</span>
                    <span className="stream-name">{s.label}</span>
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* GOAL */}
        <AnimatePresence>
          {hasStream && selectedStream && (
            <motion.div
              className="profile-section"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.35 }}
            >
              <h2 className="section-label">What are you aiming for?</h2>
              <div className="chip-row">
                {selectedStream.goals.map((g) => (
                  <button
                    key={g}
                    className={`chip ${profile.goal === g ? "chip-active" : ""}`}
                    onClick={() => handleGoal(g)}
                  >
                    {g}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <button
          className="cta-btn"
          disabled={!hasYear || !hasStream || !hasGoal}
          onClick={onNext}
        >
          Next →
        </button>
      </div>
    </motion.div>
  );
}
