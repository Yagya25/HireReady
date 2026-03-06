import { motion } from "framer-motion";

export default function WelcomePage({ name, setName, onNext }) {
  return (
    <motion.div
      className="page welcome-page"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -40 }}
      transition={{ duration: 0.5 }}
    >
      <div className="glass-card welcome-card">
        <div className="brand-area">
          <div className="logo-ring">
            <span className="logo-emoji">⚡</span>
          </div>
          <h1 className="brand-title">HireReady</h1>
          <p className="brand-sub">AI-Powered Resume Analyzer</p>
        </div>

        <div className="form-group">
          <label htmlFor="welcome-name">What's your name?</label>
          <input
            id="welcome-name"
            type="text"
            placeholder="e.g. Yagya"
            value={name}
            onChange={(e) => setName(e.target.value)}
            autoFocus
          />
        </div>

        <button
          className="cta-btn"
          disabled={!name.trim()}
          onClick={onNext}
        >
          Let's Go →
        </button>
      </div>
    </motion.div>
  );
}
