import { useState, useRef } from "react";
import { motion } from "framer-motion";

export default function UploadPage({ onAnalyze, onBack, analyzing }) {
  const [file, setFile] = useState(null);
  const [dragOver, setDragOver] = useState(false);
  const inputRef = useRef(null);

  const onDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    const f = e.dataTransfer.files[0];
    if (f && f.type === "application/pdf") setFile(f);
  };

  const onPick = (e) => {
    const f = e.target.files[0];
    if (f) setFile(f);
  };

  const formatSize = (bytes) => {
    if (bytes < 1024) return `${bytes} B`;
    return `${(bytes / 1024).toFixed(1)} KB`;
  };

  /* loading messages cycle */
  const loadMsgs = [
    "Reading your resume…",
    "Extracting key details…",
    "Consulting the AI…",
    "Generating feedback…",
  ];
  const [msgIdx, setMsgIdx] = useState(0);
  useState(() => {
    const id = setInterval(() => setMsgIdx((i) => (i + 1) % loadMsgs.length), 2200);
    return () => clearInterval(id);
  });

  return (
    <motion.div
      className="page upload-page"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -40 }}
      transition={{ duration: 0.5 }}
    >
      <div className="glass-card upload-card">
        <button className="back-btn" onClick={onBack} disabled={analyzing}>
          ← Back
        </button>

        <h2 className="section-label upload-heading">Upload Your Resume</h2>
        <p className="upload-sub">Drop a PDF and let the AI do the magic ✨</p>

        {!analyzing ? (
          <>
            <div
              className={`dropzone ${dragOver ? "dropzone-over" : ""} ${file ? "dropzone-done" : ""}`}
              onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
              onDragLeave={() => setDragOver(false)}
              onDrop={onDrop}
              onClick={() => inputRef.current?.click()}
            >
              <input
                ref={inputRef}
                type="file"
                accept=".pdf"
                hidden
                onChange={onPick}
              />
              {file ? (
                <div className="file-info">
                  <span className="file-icon">📄</span>
                  <span className="file-name">{file.name}</span>
                  <span className="file-size">{formatSize(file.size)}</span>
                </div>
              ) : (
                <div className="drop-prompt">
                  <span className="drop-icon">📂</span>
                  <span>Drag & drop your PDF here</span>
                  <span className="drop-or">or click to browse</span>
                </div>
              )}
            </div>

            <button
              className="cta-btn"
              disabled={!file}
              onClick={() => onAnalyze(file)}
            >
              Analyze My Resume →
            </button>
          </>
        ) : (
          <div className="analyzing-state">
            <div className="spinner" />
            <p className="analyzing-msg">{loadMsgs[msgIdx]}</p>
          </div>
        )}
      </div>
    </motion.div>
  );
}
