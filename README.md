<div align="center">
  <img src="https://raw.githubusercontent.com/yagya/HireReady/main/public/vite.svg" alt="HireReady Logo" width="80" height="80">
  <h1 align="center">HireReady</h1>
  <p align="center">
    <strong>AI-Powered Resume Analyzer & Career Opportunities Guide 🚀</strong>
  </p>
  <p align="center">
    <a href="https://github.com/yagya/HireReady/issues"><img src="https://img.shields.io/github/issues/yagya/HireReady" alt="Issues"></a>
    <a href="https://github.com/yagya/HireReady/network/members"><img src="https://img.shields.io/github/forks/yagya/HireReady" alt="Forks"></a>
    <a href="https://github.com/yagya/HireReady/stargazers"><img src="https://img.shields.io/github/stars/yagya/HireReady" alt="Stars"></a>
    <a href="https://github.com/yagya/HireReady/blob/main/LICENSE"><img src="https://img.shields.io/github/license/yagya/HireReady" alt="License"></a>
  </p>
</div>

---

HireReady is a fast, offline-first resume analysis web application. It uses a built-in rule engine along with **Google's Gemini AI** (optional) to score, analyze, and provide actionable feedback on student and professional resumes. Finally, it uses the candidate's skills to recommend personalized *Career Opportunities*.

## ✨ Features

- **Built-in Local Analyzer:** Parses PDF resumes in the browser. Analyzes formatting, word constraints, contact info, goal-specific skills (for 25+ streams like SWE, AI/ML, Civil, Data Science, etc.), section presence, and action verbs. No API keys required for this base analysis!
- **Gemini AI Integration (Optional):** Add a Gemini API key to get deep, context-aware resume summaries, tailored tips, and suggested improvements using `gemini-flash-latest`.
- **4-Step Animated Flow:** A buttery-smooth, interactive UI powered by `Framer Motion`. 
  - *Welcome* → *Profile Setup* → *PDF Upload (Drag & Drop)* → *Results & AI Summary*
- **Jobs Engine:** After analysis, it generates career role suggestions (titles, descriptions, salary ranges) and highlights which skills you match vs. which you need to learn.
- **Glassmorphism Dark Theme:** Custom particle animated background and sleek gradients for an ultra-premium feel.

---

## 🛠️ Tech Stack

- **Framework:** [React 18](https://react.dev/) + [Vite](https://vitejs.dev/)
- **Styling:** Vanilla CSS (Glassmorphism, Flexbox, CSS Grid)
- **Animations:** [Framer Motion](https://www.framer.com/motion/)
- **PDF Parsing:** [pdfjs-dist](https://mozilla.github.io/pdf.js/) (running entirely client-side)
- **AI Engine:** [Google Generative AI API (@google/generative-ai)](https://ai.google.dev/) (`gemini-flash-latest` model)

---

## 🚀 Getting Started

To run the project locally on your machine, follow these steps:

### 1. Prerequisites

Ensure you have [Node.js](https://nodejs.org/) and npm installed.

### 2. Clone the Repository

```bash
git clone https://github.com/yourusername/HireReady.git
cd HireReady/skillforge
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

If you want the deep AI analysis feature, get a free API key from [Google AI Studio](https://aistudio.google.com/app/apikey). Create a `.env` file in the root directory and add:

```env
VITE_GEMINI_API_KEY=your_gemini_api_key_here
```
*(If you skip this step, the app will gracefully fall back to its robust local parsing engine).*

### 5. Start the Development Server

```bash
npm run dev
```

Your app should now be running at `http://localhost:5173`. 

To host locally on your network (accessible by mobile devices on your same WiFi network), run:
```bash
npx vite --host
```

---

## 📦 Deployment (Vercel / Netlify)

To build the production bundle, run:

```bash
npm run build
```

This will create an optimized `dist/` folder. You can easily deploy this by dragging the `dist/` folder straight into [Netlify Drop](https://app.netlify.com/drop). 
Alternatively, push your code to GitHub and connect it to Vercel or Netlify, making sure to add your `VITE_GEMINI_API_KEY` to the environment variables on the hosting platform.

---

## 🤝 Contributing

Contributions are welcome! If you'd like to add new career streams, improve the local analyzer logic, or enhance the UI:
1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📝 License

Distributed under the MIT License. See `LICENSE` for more information.

<p align="center">Made with ❤️ for students and job seekers.</p>
