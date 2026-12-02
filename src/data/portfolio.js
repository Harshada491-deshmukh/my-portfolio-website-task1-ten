// ALL portfolio content lives here. Edit this file to update the website.
export const profile = {
  name: 'Harshada Deshmukh',
  firstName: 'Harshada Deshmukh',
  headline: 'Frontend Developer | React.js | JavaScript (ES6+)',
  roles: ['Frontend Developer', 'React.js Developer', 'Full-Stack Web Developer', 'AI-Powered Product Builder'],
  location: 'Mumbai,Maharashtra, India',
  phone: 'xxxxxxxxxx',
  email: 'xxxxxx@gmail.com',
  linkedin: 'https://linkedin.com/in/harshada-deshmukh-334601312',
  github: 'https://github.com/Harshada491-deshmukh',
  resume: '/Harshada_Deshmukh_Resume.pdf',
  resumeFileName: 'Harshada_Deshmukh_Resume.pdf',
  intro: 'I build modern, scalable, and user-friendly web applications using the **MERN stack (MongoDB, Express.js, React.js, and Node.js)**, integrating **LLM-powered AI APIs** to create smarter, more efficient solutions. A passionate problem-solver, hackathon enthusiast, and university rank holder in both semesters, eager to explore real-world challenges, collaborate, innovate, and growed through hackathon experiences.',
  summary: [
    'I am an MCA student (2025–27) and Frontend Developer with hands-on experience building full-stack web applications using React.js, JavaScript (ES6+), Node.js, Express.js and Python.',
    'My projects span AI-powered platforms, data dashboards and Chrome extensions. I am a hackathon winner and university rank holder with strong problem-solving, research and teamwork skills.',
    'Currently I am working in "The Entrepreneurship Network" (TEN) startup where I am  adopting my skills while learning things in parallel.',
  ],
  languages: ['English', 'Hindi', 'Marathi'],
  heroStats: [
    { value: 'Rank 2', label: 'MCA Semester I' },
    { value: 'Rank 1', label: 'MCA Semester II' },
    { value: '3', label: 'full-stack projects' },
  ],
}

export const skills = [
  { category: 'Programming Languages', icon: 'Code2', items: ['JavaScript (ES6+)', 'Python'] },
  { category: 'Frontend Development', icon: 'LayoutTemplate', items: ['React.js', 'HTML5', 'CSS3', 'Tailwind CSS', 'Vite', 'Recharts', 'Responsive Web Design'] },
  { category: 'Backend & APIs', icon: 'Server', items: ['Node.js', 'Express.js', 'Flask', 'REST APIs'] },
  { category: 'Databases', icon: 'Database', items: ['MySQL', 'MongoDB'] },
  { category: 'Tools & Platforms', icon: 'Wrench', items: ['Git', 'GitHub', 'VS Code', 'Render'] },
  { category: 'AI & ML', icon: 'Sparkles', items: ['Google Gemini API', 'scikit-learn', 'Claude', 'GitHub Copilot'] },
]

// github / live: add real URLs when available. Empty = button falls back / hidden.
export const projects = [
  {
    title: 'BrandSentinel',
    subtitle: 'Evidence-Based AI Brand Governance & Approval Platform',
    description: 'A full-stack brand-governance platform where every content finding cites an approved guideline, fact or claim.',
    highlights: [
      { value: '73.9% → 95.3%', label: 'precision' },
      { value: '24.8% → 84.4%', label: 'recall' },
    ],
    features: [
      'Rules engine combined with multilingual semantic detection (English, Hindi, Hinglish)',
      'Feedback-based learning and configurable approval chains',
      'Publicly verifiable certificates',
      'Deployed, zero-cost product with a browser extension',
    ],
    tech: ['Node.js', 'Express.js', 'React', 'MongoDB Atlas', 'Google Gemini API', 'Chrome Extension (Manifest V3)', 'Render'],
    github: '', live: '',
  },
  {
    title: 'ProjectAutopsy',
    subtitle: 'GitHub Repository Health Analyzer',
    description: 'A forensic analyzer that diagnoses why open-source projects die, predicts 6-month mortality risk and writes an AI report with a 30-day revival plan.',
    highlights: [{ value: '16', label: 'analysis features' }],
    features: [
      'Predictive scoring and failure-pattern classification',
      'Ghost issue/PR detection and contributor lifecycle graphs',
      'Dependency vulnerability mapping',
      'Batch analysis and repo-vs-repo comparison',
    ],
    tech: ['React 18', 'Vite', 'Tailwind CSS', 'Node.js', 'Express.js', 'Google Gemini 1.5 Flash', 'GitHub REST API', 'Recharts', 'Python ReportLab (PDF)'],
    github: 'https://github.com/Harshada491-deshmukh/projectautopsy.git', live: '',
  },
  {
    title: 'ScamShield',
    subtitle: 'AI-Based Unified Scam & Fraud Detection Platform',
    description: 'Detects scams across websites, SMS/messages and QR/UPI codes, producing a 0–100 trust score with plain-language explanations.',
    highlights: [{ value: '~92%', label: 'ML accuracy' }],
    features: [
      'Ensemble ML models, WHOIS/SSL domain intelligence and typosquatting detection',
      'Fewer false positives on legitimate domains through multi-signal corroboration',
      'Chrome extension with passive auto-scan and live scam-language detection',
      'PDF/complaint-draft generation and real-time analytics dashboard',
    ],
    tech: ['Node.js', 'Express.js', 'MongoDB Atlas', 'Python', 'Flask', 'scikit-learn', 'Google Gemini API', 'Chart.js'],
    github: 'https://github.com/Harshada491-deshmukh/scamshield-pro.git', live: '',
  },
]

export const education = [
  { degree: 'Master of Computer Applications (MCA)', period: '2025 – 2027', school: 'University of Mumbai / Aditya Institute of Management Technology and Research', score: 'SGPA: Sem I 9.20, Sem II 9.35' },
  { degree: 'Bachelor of Science in Information Technology (B.Sc. IT)', period: '2022 – 2025', school: 'University of Mumbai / M L Dahanukar College of Commerce', score: 'CGPA: 8.02' },
  { degree: 'Higher Secondary Certificate (HSC, 12th)', period: '2022', school: 'Maharashtra State Board / M L Dahanukar College of Commerce', score: '77.67%' },
]

export const achievements = [
  { title: 'Rank 1, MCA Semester II (2025–27)', detail: '9.35 SGPA', icon: 'Trophy',
    description: 'Secured the first rank in MCA Semester II with a 9.35 SGPA, showing consistent academic performance.' },
  { title: 'Rank 2, MCA Semester I (2025–27)', detail: '9.20 SGPA', icon: 'Medal',
    description: 'Secured the second rank in MCA Semester I with a 9.20 SGPA, a strong start to my postgraduate studies.' },
  { title: 'Rank 1 (Winner), Smart India Hackathon 2026', detail: 'Internal Round', icon: 'Award',
    description: "Smart India Hackathon is a national-level innovation competition where student teams build solutions to real problem statements. I won first place in my institute's internal round, the stage that selects teams to move forward to Smart India Hackathon." },
  { title: 'Rank 2, Inkloom AI Hackathon', detail: 'CODENEXUS', icon: 'Medal',
    description: 'An overall competition where out of 7000+ people built ai-powered projects,where we got placed second rank at the Inkloom AI Hackathon (CODENEXUS), a competition focused on building AI-based solutions within a limited time.' },
  { title: 'Top 15, ZeroCode', detail: 'IIT Bombay Techfest', icon: 'Star',
    description: 'Reached the top 15 finalists in ZeroCode, a competition held at IIT Techfest, where we built a single-responsive page using Vanilla HTML, CSS and Javascript only using Gemini which enhanced prompt engineering productivity in only allowed 2-3 prompts  ' },
  { title: 'Participant, Bit N Build Event 2026', detail: 'Event 2026', icon: 'Flag',
    description: 'Took part in Bit N Build Event 2026, a hands-on technical event where participants build and present projects and gained experience on working in building projects with limited time.' },
]

export const certifications = [
  { title: 'Full Stack Web Development using MERN', issuer: 'Udemy', year: '2026',
    description: 'Course on building full-stack web applications with MongoDB, Express.js, React and Node.js, the same stack I use in my projects.' },
  { title: 'Introduction to Software Engineering Job Simulation', issuer: 'Commonwealth Bank', year: '2026',
    description: 'Practical job simulation that introduces the kind of tasks software engineers handle in a real company setting.' },
  { title: 'Digital Application Fundamentals', issuer: 'NASSCOM', year: '2025',
    description: 'NASSCOM course covering the fundamentals of digital applications and technologies, building a foundation for modern software work.' },
  { title: 'Digital 101 (30 Hours)', issuer: 'NASSCOM', year: '2025',
    description: 'A 30-hour NASSCOM foundation course on core digital concepts and skills.' },
]

export const navLinks = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
]
