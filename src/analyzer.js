// ── Built-in Resume Analyzer ──────────────────────────────────────
// No API key needed — runs entirely in the browser.

export function analyzeResume(resumeText, profile) {
  const text = resumeText.toLowerCase();
  const lines = resumeText.split("\n").filter((l) => l.trim());
  const wordCount = resumeText.split(/\s+/).length;

  let score = 50; // Start at 50 and adjust
  const tips = [];
  const improvements = [];

  // ──── 1. Contact Information ────
  const hasEmail = /[\w.-]+@[\w.-]+\.\w{2,}/.test(resumeText);
  const hasPhone = /(\+?\d[\d\s-]{7,}\d)/.test(resumeText);
  const hasLinkedIn = /linkedin\.com/i.test(resumeText);
  const hasGitHub = /github\.com/i.test(resumeText);

  if (hasEmail) score += 3;
  else { score -= 5; improvements.push("Add your email address — recruiters need a way to contact you."); }

  if (hasPhone) score += 2;
  else improvements.push("Consider adding a phone number for easier contact.");

  if (hasLinkedIn) score += 3;
  else tips.push("Add your LinkedIn profile URL to boost credibility.");

  if (hasGitHub && (profile.stream === "cse" || profile.stream === "it")) {
    score += 3;
  } else if (!hasGitHub && (profile.stream === "cse" || profile.stream === "it")) {
    tips.push("Add your GitHub profile — recruiters in tech love seeing your code contributions.");
  }

  // ──── 2. Section Detection ────
  const sectionKeywords = {
    education: ["education", "academic", "university", "college", "degree", "b.tech", "b.e.", "bachelor"],
    experience: ["experience", "internship", "work history", "employment", "intern"],
    skills: ["skills", "technical skills", "technologies", "tools", "proficiency"],
    projects: ["projects", "personal projects", "academic projects", "project work"],
    achievements: ["achievements", "awards", "certifications", "honors", "accomplishments", "certificate"],
    summary: ["summary", "objective", "about me", "profile summary", "career objective"],
  };

  const foundSections = {};
  for (const [section, keywords] of Object.entries(sectionKeywords)) {
    foundSections[section] = keywords.some((kw) => text.includes(kw));
  }

  if (foundSections.education) score += 5;
  else { score -= 5; improvements.push("Add an Education section — list your degree, college, and expected graduation year."); }

  if (foundSections.experience) score += 7;
  else {
    if (profile.year === "3rd Year" || profile.year === "4th Year") {
      improvements.push("Add an Experience/Internship section — even short internships or freelance work count.");
      score -= 5;
    } else {
      tips.push("Consider adding any internships, volunteering, or part-time work experience.");
    }
  }

  if (foundSections.skills) score += 5;
  else { score -= 5; improvements.push("Add a dedicated Skills section highlighting your technical and soft skills."); }

  if (foundSections.projects) score += 7;
  else { score -= 3; improvements.push("Add a Projects section — showcase 2-3 relevant projects with brief descriptions."); }

  if (foundSections.achievements) score += 3;
  else tips.push("Consider adding achievements, certifications, or awards to stand out.");

  if (foundSections.summary) score += 3;
  else tips.push("Add a short Profile Summary (2-3 lines) at the top to give recruiters a quick overview.");

  // ──── 3. Goal-specific Skills Check ────
  const goalSkills = {
    "AI / Machine Learning": ["python", "machine learning", "deep learning", "tensorflow", "pytorch", "scikit", "numpy", "pandas", "nlp", "computer vision", "neural network"],
    "Software Development": ["java", "c++", "python", "data structures", "algorithms", "oop", "design patterns", "git", "agile", "rest api"],
    "Web Development": ["html", "css", "javascript", "react", "node", "express", "mongodb", "sql", "bootstrap", "tailwind", "typescript", "next.js", "vue"],
    "Cyber Security": ["security", "penetration testing", "firewall", "linux", "networking", "nmap", "wireshark", "encryption", "vulnerability", "ethical hacking"],
    "Data Science": ["python", "sql", "pandas", "numpy", "visualization", "tableau", "power bi", "statistics", "r programming", "data analysis"],
    "Cloud / DevOps": ["aws", "azure", "docker", "kubernetes", "ci/cd", "jenkins", "terraform", "linux", "cloud", "devops"],
    "Full Stack Development": ["html", "css", "javascript", "react", "node", "express", "mongodb", "sql", "api", "full stack", "backend", "frontend"],
    "Embedded Systems": ["embedded", "microcontroller", "arduino", "raspberry pi", "c programming", "rtos", "firmware", "iot"],
    "VLSI Design": ["vlsi", "verilog", "vhdl", "fpga", "asic", "cadence", "synopsys", "digital design"],
    "Design & CAD": ["autocad", "solidworks", "catia", "cad", "3d modeling", "design", "proe", "creo", "fusion 360"],
    "Robotics": ["robotics", "ros", "arduino", "sensors", "actuators", "control systems", "automation", "matlab"],
  };

  const relevantSkills = goalSkills[profile.goal] || [];
  const foundSkills = relevantSkills.filter((skill) => text.includes(skill));
  const missingSkills = relevantSkills.filter((skill) => !text.includes(skill));

  if (foundSkills.length >= 4) {
    score += 8;
    tips.push(`Great! Your resume mentions key ${profile.goal} skills: ${foundSkills.slice(0, 5).join(", ")}.`);
  } else if (foundSkills.length >= 2) {
    score += 4;
    tips.push(`You mention some relevant skills (${foundSkills.join(", ")}), but consider adding more.`);
  } else {
    score -= 5;
    improvements.push(`Your resume lacks key skills for ${profile.goal}. Consider adding: ${missingSkills.slice(0, 4).join(", ")}.`);
  }

  if (missingSkills.length > 0 && foundSkills.length >= 2) {
    tips.push(`To strengthen your ${profile.goal} profile, consider learning: ${missingSkills.slice(0, 3).join(", ")}.`);
  }

  // ──── 4. Resume Length ────
  if (wordCount < 100) {
    score -= 10;
    improvements.push("Your resume is too short. Aim for at least 300-500 words with detailed descriptions.");
  } else if (wordCount < 250) {
    score -= 5;
    improvements.push("Your resume seems a bit short. Add more details about your projects, skills, and experiences.");
  } else if (wordCount > 1200) {
    score -= 3;
    tips.push("Your resume is quite long. For a student, try to keep it to 1 page (400-600 words).");
  } else {
    score += 3;
  }

  // ──── 5. Action Verbs ────
  const actionVerbs = ["developed", "built", "designed", "implemented", "created", "managed", "led", "analyzed", "improved", "optimized", "collaborated", "achieved", "launched", "deployed", "researched"];
  const foundVerbs = actionVerbs.filter((v) => text.includes(v));

  if (foundVerbs.length >= 3) {
    score += 5;
  } else {
    tips.push("Use strong action verbs like 'Developed', 'Built', 'Implemented', 'Led' to describe your experiences.");
  }

  // ──── 6. Quantifiable Results ────
  const hasNumbers = /\d+%|\d+\s*(users|clients|projects|team|members|reduction|increase|improvement)/i.test(resumeText);
  if (hasNumbers) {
    score += 5;
    tips.push("Nice! You've included quantifiable results — this makes your achievements more impactful.");
  } else {
    improvements.push("Add numbers/metrics to your achievements (e.g., 'Improved load time by 40%', 'Led a team of 5').");
  }

  // ──── 7. Formatting Checks ────
  const hasBulletPoints = /[•\-\*]\s/.test(resumeText);
  if (hasBulletPoints) {
    score += 2;
  } else {
    tips.push("Use bullet points to organize your content — it improves readability for recruiters.");
  }

  // ──── 8. Year-specific Tips ────
  if (profile.year === "1st Year" || profile.year === "2nd Year") {
    tips.push("As a " + profile.year + " student, focus on showcasing coursework, personal projects, and any volunteering/club activities.");
    if (!foundSections.projects) {
      improvements.push("Start building personal projects and document them — this is the #1 way to stand out early.");
    }
  }

  if (profile.year === "4th Year" && !foundSections.experience) {
    improvements.push("As a final year student, having internship experience is critical. Highlight any practical work experience you have.");
  }

  // ──── Clamp score ────
  score = Math.max(10, Math.min(98, score));

  // ──── Generate verdict ────
  let verdict;
  if (score >= 80) {
    verdict = "Your resume looks great — ready to apply! ✅";
  } else if (score >= 60) {
    verdict = "Good foundation, but a few improvements will make it stronger ⚡";
  } else if (score >= 40) {
    verdict = "Needs some work — follow the tips below to level up ⚠️";
  } else {
    verdict = "Needs significant improvements — let's fix that! 🔄";
  }

  // ──── 9. Job Suggestions ────
  const jobDatabase = {
    "AI / Machine Learning": [
      { title: "ML Engineer", icon: "🤖", desc: "Build & deploy machine learning models at scale for products used by millions.", salary: "$90K–$160K", skills: ["python", "tensorflow", "pytorch"] },
      { title: "Data Scientist", icon: "📊", desc: "Analyze complex datasets, build predictive models, and drive business decisions with data.", salary: "$85K–$145K", skills: ["python", "pandas", "statistics"] },
      { title: "AI Research Scientist", icon: "🧬", desc: "Push the boundaries of AI through cutting-edge research in deep learning and NLP.", salary: "$110K–$200K", skills: ["deep learning", "neural network", "nlp"] },
      { title: "Computer Vision Engineer", icon: "👁️", desc: "Develop systems that interpret and understand visual information from cameras and sensors.", salary: "$95K–$155K", skills: ["computer vision", "python", "deep learning"] },
      { title: "NLP Engineer", icon: "💬", desc: "Build intelligent systems that understand and generate human language.", salary: "$100K–$170K", skills: ["nlp", "python", "deep learning"] },
    ],
    "Software Development": [
      { title: "Software Engineer", icon: "💻", desc: "Design, develop, and maintain software applications that solve real-world problems.", salary: "$80K–$150K", skills: ["java", "data structures", "algorithms"] },
      { title: "Backend Developer", icon: "⚙️", desc: "Build robust server-side logic, APIs, and database architectures.", salary: "$75K–$140K", skills: ["java", "rest api", "data structures"] },
      { title: "Mobile App Developer", icon: "📱", desc: "Create native or cross-platform mobile applications for iOS and Android.", salary: "$80K–$145K", skills: ["java", "oop", "git"] },
      { title: "Systems Engineer", icon: "🖥️", desc: "Design and manage complex IT infrastructure and distributed systems.", salary: "$85K–$150K", skills: ["c++", "algorithms", "design patterns"] },
      { title: "QA / Test Engineer", icon: "🧪", desc: "Ensure software quality through testing strategies, automation, and CI/CD pipelines.", salary: "$65K–$120K", skills: ["git", "agile", "python"] },
    ],
    "Web Development": [
      { title: "Frontend Developer", icon: "🎨", desc: "Craft beautiful, responsive user interfaces with modern JavaScript frameworks.", salary: "$70K–$130K", skills: ["html", "css", "react"] },
      { title: "Full Stack Developer", icon: "🔄", desc: "Handle both frontend and backend — build complete web applications end to end.", salary: "$80K–$150K", skills: ["react", "node", "mongodb"] },
      { title: "Backend Developer", icon: "🗄️", desc: "Design APIs, manage databases, and build the server logic that powers web apps.", salary: "$75K–$140K", skills: ["node", "express", "sql"] },
      { title: "UI/UX Engineer", icon: "✨", desc: "Bridge design and code — implement pixel-perfect interfaces with smooth interactions.", salary: "$75K–$135K", skills: ["html", "css", "javascript"] },
      { title: "WordPress / CMS Developer", icon: "📝", desc: "Build and customize content-managed websites for businesses and publishers.", salary: "$50K–$95K", skills: ["html", "css", "javascript"] },
    ],
    "Cyber Security": [
      { title: "Security Analyst", icon: "🛡️", desc: "Monitor, detect, and respond to security threats to protect organizational assets.", salary: "$75K–$130K", skills: ["security", "networking", "linux"] },
      { title: "Penetration Tester", icon: "🔓", desc: "Ethically hack systems to find vulnerabilities before malicious actors do.", salary: "$85K–$145K", skills: ["penetration testing", "ethical hacking", "linux"] },
      { title: "SOC Analyst", icon: "📡", desc: "Work in a Security Operations Center to monitor and analyze security events 24/7.", salary: "$65K–$110K", skills: ["networking", "firewall", "security"] },
      { title: "Security Engineer", icon: "🏗️", desc: "Design and implement secure systems, networks, and cloud infrastructure.", salary: "$90K–$160K", skills: ["encryption", "firewall", "linux"] },
      { title: "Forensic Analyst", icon: "🔍", desc: "Investigate cyber incidents, recover digital evidence, and support legal proceedings.", salary: "$70K–$120K", skills: ["linux", "networking", "security"] },
    ],
    "Data Science": [
      { title: "Data Analyst", icon: "📈", desc: "Transform raw data into actionable insights with visualization and statistical analysis.", salary: "$60K–$100K", skills: ["sql", "python", "data analysis"] },
      { title: "Business Intelligence Analyst", icon: "💼", desc: "Create dashboards and reports that help executives make data-driven decisions.", salary: "$70K–$115K", skills: ["tableau", "power bi", "sql"] },
      { title: "Data Engineer", icon: "🔧", desc: "Build and maintain data pipelines and warehouses that power analytics at scale.", salary: "$85K–$145K", skills: ["python", "sql", "pandas"] },
      { title: "Quantitative Analyst", icon: "🧮", desc: "Use mathematical models to analyze financial data and trading strategies.", salary: "$100K–$180K", skills: ["python", "statistics", "numpy"] },
      { title: "Research Analyst", icon: "🔬", desc: "Conduct data-driven research to support product development and market strategy.", salary: "$60K–$105K", skills: ["python", "visualization", "statistics"] },
    ],
    "Cloud / DevOps": [
      { title: "Cloud Engineer", icon: "☁️", desc: "Design, deploy, and manage cloud infrastructure on AWS, Azure, or GCP.", salary: "$90K–$155K", skills: ["aws", "azure", "cloud"] },
      { title: "DevOps Engineer", icon: "🔁", desc: "Automate deployment pipelines, manage infrastructure as code, and ensure uptime.", salary: "$85K–$150K", skills: ["docker", "kubernetes", "ci/cd"] },
      { title: "Site Reliability Engineer", icon: "📊", desc: "Keep services reliable and performant at scale with monitoring and automation.", salary: "$100K–$170K", skills: ["linux", "docker", "kubernetes"] },
      { title: "Platform Engineer", icon: "🧱", desc: "Build internal developer tools and platforms that accelerate engineering teams.", salary: "$95K–$160K", skills: ["terraform", "docker", "aws"] },
      { title: "Infrastructure Engineer", icon: "🌐", desc: "Manage and optimize the underlying infrastructure that runs applications.", salary: "$80K–$140K", skills: ["linux", "cloud", "jenkins"] },
    ],
    "Full Stack Development": [
      { title: "Full Stack Developer", icon: "🔄", desc: "Build complete web applications from database to UI — the jack of all trades.", salary: "$80K–$150K", skills: ["react", "node", "mongodb"] },
      { title: "Software Engineer", icon: "💻", desc: "Design and implement features across the entire application stack.", salary: "$85K–$150K", skills: ["javascript", "api", "sql"] },
      { title: "Technical Lead", icon: "👔", desc: "Lead a team of developers while still contributing to architecture and code.", salary: "$110K–$175K", skills: ["react", "backend", "frontend"] },
      { title: "Startup Developer", icon: "🚀", desc: "Wear many hats — build MVPs, iterate fast, and ship features in early-stage startups.", salary: "$70K–$130K", skills: ["html", "react", "node"] },
      { title: "Freelance Developer", icon: "🎯", desc: "Work independently on client projects — from landing pages to full SaaS platforms.", salary: "$50–$150/hr", skills: ["html", "css", "javascript"] },
    ],
    "Embedded Systems": [
      { title: "Embedded Software Engineer", icon: "🔌", desc: "Write firmware and low-level code for microcontrollers and embedded devices.", salary: "$80K–$140K", skills: ["embedded", "c programming", "microcontroller"] },
      { title: "IoT Developer", icon: "📶", desc: "Build connected devices and IoT platforms that bridge hardware and cloud.", salary: "$75K–$135K", skills: ["iot", "arduino", "firmware"] },
      { title: "Firmware Engineer", icon: "⚡", desc: "Develop low-level software that directly controls hardware components.", salary: "$85K–$145K", skills: ["firmware", "c programming", "rtos"] },
      { title: "Hardware-Software Integration", icon: "🛠️", desc: "Bridge the gap between hardware design and software development.", salary: "$80K–$140K", skills: ["embedded", "microcontroller", "rtos"] },
    ],
    "VLSI Design": [
      { title: "VLSI Design Engineer", icon: "🔬", desc: "Design integrated circuits using HDL languages for semiconductor companies.", salary: "$85K–$150K", skills: ["vlsi", "verilog", "vhdl"] },
      { title: "ASIC Engineer", icon: "💎", desc: "Design application-specific integrated circuits for specialized computing tasks.", salary: "$90K–$160K", skills: ["asic", "verilog", "cadence"] },
      { title: "FPGA Engineer", icon: "🧩", desc: "Program FPGAs for rapid prototyping and specialized digital signal processing.", salary: "$80K–$140K", skills: ["fpga", "vhdl", "digital design"] },
      { title: "Verification Engineer", icon: "✅", desc: "Verify chip designs through simulation, formal methods, and test benches.", salary: "$85K–$150K", skills: ["verilog", "synopsys", "vlsi"] },
    ],
    "Design & CAD": [
      { title: "CAD Designer", icon: "📐", desc: "Create detailed 2D/3D models and engineering drawings for manufacturing.", salary: "$55K–$90K", skills: ["autocad", "solidworks", "3d modeling"] },
      { title: "Product Design Engineer", icon: "🏭", desc: "Design products from concept to manufacturing-ready specifications.", salary: "$70K–$120K", skills: ["solidworks", "catia", "design"] },
      { title: "Mechanical Design Engineer", icon: "⚙️", desc: "Design mechanical components and systems using simulation and FEA tools.", salary: "$65K–$115K", skills: ["cad", "solidworks", "creo"] },
      { title: "Industrial Designer", icon: "🎨", desc: "Combine aesthetics and functionality to design consumer products.", salary: "$60K–$100K", skills: ["design", "3d modeling", "cad"] },
    ],
    "Robotics": [
      { title: "Robotics Engineer", icon: "🤖", desc: "Design and program robots for manufacturing, healthcare, or autonomous navigation.", salary: "$85K–$150K", skills: ["robotics", "ros", "control systems"] },
      { title: "Automation Engineer", icon: "🏭", desc: "Automate industrial processes using PLCs, sensors, and actuator systems.", salary: "$75K–$130K", skills: ["automation", "sensors", "control systems"] },
      { title: "Controls Engineer", icon: "🎛️", desc: "Design control systems for dynamic mechanical and electrical systems.", salary: "$80K–$140K", skills: ["control systems", "matlab", "sensors"] },
      { title: "Drone / UAV Engineer", icon: "🛸", desc: "Develop unmanned aerial vehicles for surveying, delivery, or surveillance.", salary: "$80K–$140K", skills: ["robotics", "arduino", "sensors"] },
    ],
    "Structural Engineering": [
      { title: "Structural Engineer", icon: "🏗️", desc: "Design safe and efficient structures — bridges, buildings, and more.", salary: "$65K–$110K", skills: [] },
      { title: "Construction Project Manager", icon: "📋", desc: "Oversee construction projects from planning to completion.", salary: "$70K–$120K", skills: [] },
    ],
    "Construction Management": [
      { title: "Construction Manager", icon: "🏢", desc: "Manage budgets, timelines, and teams on construction sites.", salary: "$70K–$130K", skills: [] },
      { title: "Site Engineer", icon: "🔨", desc: "Supervise on-site construction activities and ensure quality standards.", salary: "$55K–$95K", skills: [] },
    ],
    "Environmental Engineering": [
      { title: "Environmental Engineer", icon: "🌿", desc: "Solve environmental problems related to water, air, and waste management.", salary: "$65K–$110K", skills: [] },
      { title: "Sustainability Consultant", icon: "♻️", desc: "Help organizations reduce environmental impact and meet sustainability goals.", salary: "$60K–$100K", skills: [] },
    ],
    "Transportation": [
      { title: "Transportation Engineer", icon: "🚉", desc: "Plan and design transportation systems — roads, railways, and traffic systems.", salary: "$65K–$115K", skills: [] },
      { title: "Urban Planner", icon: "🗺️", desc: "Design smart cities and transportation networks for growing urban populations.", salary: "$55K–$100K", skills: [] },
    ],
    "Power Systems": [
      { title: "Power Systems Engineer", icon: "⚡", desc: "Design and manage electrical power generation and distribution systems.", salary: "$70K–$125K", skills: [] },
      { title: "Electrical Design Engineer", icon: "🔋", desc: "Design electrical systems for buildings, plants, and infrastructure.", salary: "$65K–$115K", skills: [] },
    ],
    "Control Systems": [
      { title: "Control Systems Engineer", icon: "🎛️", desc: "Design feedback and control systems for industrial and mechanical applications.", salary: "$75K–$130K", skills: [] },
      { title: "Instrumentation Engineer", icon: "📏", desc: "Develop and maintain instruments used to monitor and control engineering systems.", salary: "$65K–$110K", skills: [] },
    ],
    "Renewable Energy": [
      { title: "Renewable Energy Engineer", icon: "☀️", desc: "Design solar, wind, and other sustainable energy systems.", salary: "$70K–$120K", skills: [] },
      { title: "Energy Consultant", icon: "💡", desc: "Advise organizations on energy efficiency and clean energy transitions.", salary: "$60K–$100K", skills: [] },
    ],
    "Database Administration": [
      { title: "Database Administrator", icon: "🗃️", desc: "Manage, optimize, and secure databases that store critical business data.", salary: "$70K–$125K", skills: [] },
      { title: "Data Engineer", icon: "🔧", desc: "Build data pipelines and ETL processes to support analytics teams.", salary: "$80K–$140K", skills: [] },
    ],
    "Network Engineering": [
      { title: "Network Engineer", icon: "🌐", desc: "Design, implement, and manage computer network infrastructure.", salary: "$70K–$125K", skills: [] },
      { title: "Network Architect", icon: "🏛️", desc: "Plan the architecture and topology of large-scale enterprise networks.", salary: "$90K–$155K", skills: [] },
    ],
    "IT Security": [
      { title: "IT Security Analyst", icon: "🔐", desc: "Protect organizational IT assets from cyber threats and vulnerabilities.", salary: "$75K–$130K", skills: [] },
      { title: "Information Security Manager", icon: "🛡️", desc: "Lead security teams and define organizational security policies.", salary: "$100K–$160K", skills: [] },
    ],
    "Telecommunications": [
      { title: "Telecom Engineer", icon: "📡", desc: "Design and maintain telecommunication networks and systems.", salary: "$65K–$115K", skills: [] },
      { title: "RF Engineer", icon: "📻", desc: "Design radio frequency systems for wireless communication.", salary: "$75K–$130K", skills: [] },
    ],
    "IoT": [
      { title: "IoT Solutions Architect", icon: "🌐", desc: "Design end-to-end IoT solutions connecting sensors, networks, and cloud.", salary: "$90K–$155K", skills: [] },
      { title: "IoT Developer", icon: "📶", desc: "Develop software for connected devices and IoT platforms.", salary: "$75K–$135K", skills: [] },
    ],
    "Signal Processing": [
      { title: "DSP Engineer", icon: "📊", desc: "Design algorithms for digital signal processing in audio, video, and communications.", salary: "$80K–$140K", skills: [] },
      { title: "Audio / Video Engineer", icon: "🎵", desc: "Develop real-time multimedia processing systems and codecs.", salary: "$75K–$130K", skills: [] },
    ],
    "Automotive": [
      { title: "Automotive Engineer", icon: "🚗", desc: "Design and develop vehicle systems — from engines to autonomous driving.", salary: "$70K–$120K", skills: [] },
      { title: "EV Powertrain Engineer", icon: "⚡", desc: "Design electric vehicle powertrains and battery management systems.", salary: "$80K–$140K", skills: [] },
    ],
    "HVAC": [
      { title: "HVAC Engineer", icon: "❄️", desc: "Design heating, ventilation, and air conditioning systems for buildings.", salary: "$60K–$100K", skills: [] },
      { title: "Energy Systems Engineer", icon: "🏠", desc: "Optimize building energy systems for comfort and efficiency.", salary: "$65K–$110K", skills: [] },
    ],
    "Manufacturing": [
      { title: "Manufacturing Engineer", icon: "🏭", desc: "Improve manufacturing processes, quality, and efficiency on the production floor.", salary: "$65K–$110K", skills: [] },
      { title: "Process Engineer", icon: "⚙️", desc: "Design and optimize industrial manufacturing processes.", salary: "$65K–$110K", skills: [] },
    ],
  };

  const jobs = jobDatabase[profile.goal] || jobDatabase["Software Development"];

  // Highlight which job skills match the resume
  const jobSuggestions = jobs.map((job) => {
    const matched = job.skills.filter((s) => text.includes(s));
    return { ...job, matchedSkills: matched };
  });

  // ──── 10. Generate Local AI Summary ────
  const sectionNames = Object.entries(foundSections)
    .filter(([, v]) => v)
    .map(([k]) => k);

  const strengthParts = [];
  const weakParts = [];

  if (sectionNames.length >= 4) {
    strengthParts.push(`well-structured resume with ${sectionNames.length} key sections`);
  } else if (sectionNames.length >= 2) {
    strengthParts.push(`resume covers ${sectionNames.join(", ")}`);
  } else {
    weakParts.push("resume is missing several important sections");
  }

  if (foundSkills.length >= 3) {
    strengthParts.push(`strong relevant skills including ${foundSkills.slice(0, 3).join(", ")}`);
  } else if (foundSkills.length > 0) {
    weakParts.push(`only ${foundSkills.length} relevant skill(s) detected for ${profile.goal}`);
  } else {
    weakParts.push(`no clear ${profile.goal}-related skills found`);
  }

  if (foundSections.experience) {
    strengthParts.push("includes work/internship experience");
  } else if (profile.year === "3rd Year" || profile.year === "4th Year") {
    weakParts.push("missing internship or work experience");
  }

  if (foundSections.projects) {
    strengthParts.push("showcases projects");
  } else {
    weakParts.push("no projects section");
  }

  let aiSummary = `As a ${profile.year} ${profile.goal} aspirant, `;
  if (strengthParts.length > 0) {
    aiSummary += `your strengths include ${strengthParts.join(", ")}. `;
  }
  if (weakParts.length > 0) {
    aiSummary += `Areas to improve: ${weakParts.join(", ")}. `;
  }
  if (score >= 70) {
    aiSummary += `Overall, your resume is competitive and you're on the right track — focus on polishing the details.`;
  } else if (score >= 50) {
    aiSummary += `Your resume has a solid foundation — address the improvements above and you'll be in great shape.`;
  } else {
    aiSummary += `Focus on building out the missing sections and adding relevant skills/projects to strengthen your profile.`;
  }

  // Keep tips/improvements to a reasonable count
  return {
    score,
    verdict,
    tips: tips.slice(0, 6),
    improvements: improvements.slice(0, 5),
    detectedSkills: foundSkills,
    jobSuggestions,
    aiSummary,
  };
}
