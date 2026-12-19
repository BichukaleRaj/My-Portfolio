// Single source of truth mirrored directly from Raj's reconciled .txt files.
// Edit URLs, photo path, or visibility toggles right here.

window.PORTFOLIO_DATA = {
  profile: {
    firstName: "RAJ",
    middleName: "SANJAY",
    lastName: "BICHUKALE",
    fullName: "Raj Sanjay Bichukale",
    shortSignature: "Raj",
    roleTopLeft: ["AI / ML ENGINEER", "GENAI DEVELOPER"],
    statusBadge: "OPEN TO OPPORTUNITIES",
    heroSubtitle: ["AI / ML ENGINEER &", "GENAI DEVELOPER"],
    heroBio:
      "Final-year Computer Engineering student focused on Artificial Intelligence, Machine Learning, and Data Analytics. I build practical RAG, Computer Vision, and LLM-powered applications.",
    heroTagline: "Turning AI concepts into practical, working systems.",
    location: "Pune, India",
    locationFull: "Pune, Maharashtra, India",
    email: "rajbichukale2607@gmail.com",
    enquiryEndpoint: "", // Optional: paste a Formspree / Web3Forms URL to receive submissions silently
    phone: "+91 9146035531",
    showPhone: true, // Set false to hide phone number publicly
    showSchoolScores: true, // Set false to hide HSC/SSC scores publicly
    linkedinUrl: "https://www.linkedin.com/in/raj-bichukale-5306532b9/",
    githubUrl: "https://github.com/BichukaleRaj",
    photoPath: "assets/raj-portrait-casual.jpg", // Other saved options: assets/raj-portrait.jpg (blazer), assets/raj-original.jpg, assets/raj-casual-original.jpg
    isPlaceholderPhoto: false,
    quote:
      "I believe in learning by building—combining strong foundations with practical experimentation to create useful AI systems.",
    quoteFooter: "LET'S BUILD SOMETHING INTELLIGENT.",
  },

  // 100% verified metrics from resume
  heroStats: [
    { value: "8.79", labelLines: ["THIRD YEAR", "SGPA"] },
    { value: "6 MO", labelLines: ["INDUSTRY", "INTERNSHIP"] },
    { value: "3", labelLines: ["VERIFIED", "CERTIFICATIONS"] },
  ],

  projects: [
    {
      id: "campusai",
      number: "01",
      repoUrl: "", // Paste GitHub repo URL here when ready
      title: "CAMPUSAI",
      subtitle: "FINAL YEAR PROJECT · SPPU · TEAM 17",
      cardTheme: "crimson",
      cardEyebrow: "★ FINAL YEAR PROJECT",
      cardHeadline: ["ONE UNIFIED", "CAMPUS AI", "ECOSYSTEM."],
      cardTag: "NEXT.JS · FASTAPI · PGVECTOR · SBERT",
      image: "assets/project-campusai.jpg",
      status: "Final Year Project",
      category: "genai",
      featured: true,
      highlighted: true,
      summary:
        "Final-Year B.E. Computer Engineering project (AY 2026–2027, SPPU — Team 17, Guide: Dr. (Mrs.) N. F. Shaikh). CampusAI connects academic learning, coding practice, AI/ML project & mentor matching, and student-led peer testing inside a single unified platform.",
      tech: [
        "Next.js 14",
        "React 18",
        "TypeScript",
        "FastAPI",
        "PostgreSQL + pgvector",
        "Redis 7",
        "Docker",
        "PyTorch",
        "Sentence-BERT",
        "Scikit-learn",
        "SciPy",
        "RAG",
      ],
      highlights: [
        "Implemented Core: JWT/bcrypt RBAC auth, faculty course/module/resource authoring, quiz publishing & auto-grading, and a 51-table PostgreSQL + pgvector schema across 10 domains.",
        "Standalone Project Similarity Prototype (all-MiniLM-L6-v2): 93.3% accuracy and 0.923 F1-score (40 projects, 30 held-out synthetic pairs).",
        "Standalone Mentor Matching Prototype: 0.9646 NDCG@5 with zero capacity or inactive-faculty violations (30 synthetic queries × 20 mentors).",
        "Standalone Team Matching Prototype: Hybrid semantic + skill ranking using constrained K-Means and the Hungarian Algorithm (150 students × 50 projects).",
        "Planned Integration: Live API wiring for AI engines, isolated Docker coding sandbox workers, syllabus-grounded RAG hint assistant, and peer testing workflow.",
      ],
      architecture: [
        "Next.js 14 + TS",
        "FastAPI + RBAC",
        "PostgreSQL + pgvector",
        "SBERT Prototypes",
        "Redis / Docker",
      ],
      note: "Built by Team 17 (Siddhi Gundecha, Raj Bichukale, Hrishikesh Rathod, Aditya Patil). AI/ML metrics reflect offline prototypes on synthetic datasets; live backend AI/RAG wiring and Docker code workers are planned next.",
    },
    {
      id: "roamio",
      number: "02",
      repoUrl: "", // Paste GitHub repo URL here when ready
      title: "ROAMIO",
      subtitle: "AI TRAVEL PLANNER",
      cardTheme: "dark",
      cardEyebrow: "ROAMIO",
      cardHeadline: ["SMART", "MULTI-DAY", "ITINERARIES."],
      cardTag: "RAG · CHROMADB · GEMINI",
      image: "assets/project-roamio.jpg",
      status: "Built",
      category: "genai",
      featured: true,
      summary:
        "An AI-powered travel planner that generates multi-day itineraries using a destination knowledge base, ChromaDB semantic search, and Google Gemini API.",
      tech: [
        "Python",
        "ChromaDB",
        "Sentence Transformers",
        "Google Gemini API",
        "RAG",
        "Semantic Search",
        "Vector Embeddings",
        "Route Optimization",
      ],
      highlights: [
        "Stores destination-related information in a ChromaDB vector database for retrieval.",
        "Uses Sentence Transformers to create vector embeddings and surface relevant attractions through semantic search.",
        "Integrates the Google Gemini API to generate structured, context-aware multi-day itineraries.",
        "Implements route optimization to sequence attractions daily based on travel time, trip duration, and start/return locations.",
      ],
      architecture: [
        "Destination KB",
        "Embeddings (MiniLM)",
        "ChromaDB Search",
        "Gemini API",
        "Route Optimizer",
      ],
      note: "Development focuses on better attraction sequencing, travel-time awareness, and generalizing across different cities.",
    },
    {
      id: "quality-detector",
      number: "03",
      repoUrl: "", // Paste GitHub repo URL here when ready
      title: "QUALITY DETECTOR",
      subtitle: "FRUIT & VEG CNN",
      cardTheme: "light",
      cardEyebrow: "PYTORCH · CNN",
      cardHeadline: ["Freshness", "Classification", "Engine"],
      cardTag: "COMPUTER VISION",
      image: "assets/project-detector.jpg",
      status: "In Progress",
      category: "cv",
      featured: true,
      summary:
        "A CNN-based image classification system being developed to assess fruit and vegetable quality from images using PyTorch.",
      tech: ["Python", "PyTorch", "CNN", "Computer Vision"],
      highlights: [
        "Applies image preprocessing and data augmentation to improve model generalization.",
        "Builds a PyTorch training and inference pipeline to generate predictions.",
        "Designed to evaluate classification performance reliably on unseen produce images.",
      ],
      architecture: [
        "Image Input",
        "Preprocessing",
        "Augmentation",
        "PyTorch CNN",
        "Quality Prediction",
      ],
      note: "Currently in progress; final metrics and dataset details will be added once evaluation is complete.",
    },
  ],

  education: [
    {
      degree: "B.E., Computer Engineering",
      institution: "Modern Education Society's Wadia College of Engineering, Pune",
      period: "2023–2027",
      detail: "Final Year · Expected June 2027",
      sgpa: [
        { label: "FY", value: "7.81" },
        { label: "SY", value: "8.20" },
        { label: "TY", value: "8.79" },
      ],
      type: "degree",
    },
    {
      degree: "Higher Secondary Certificate (HSC)",
      institution: "Rotary English Medium School, Khed, Ratnagiri",
      period: "2022–2023",
      detail: "73.00%",
      type: "school",
    },
    {
      degree: "Secondary School Certificate (SSC)",
      institution: "N.M. Joshi Vidyabhavan, Goregaon, Raigad",
      period: "2020–2021",
      detail: "95.20%",
      type: "school",
    },
  ],

  certifications: [
    { title: "Machine Learning A–Z", issuer: "Udemy", year: "2026" },
    { title: "Unity Essentials", issuer: "Unity", year: "Verified" },
    { title: "Unity Junior Programmer", issuer: "Unity", year: "Verified" },
  ],

  courses: [
    { title: "PyTorch Bootcamp", note: "Completed the PyTorch Workflow section" },
    { title: "AI Engineer Course / Bootcamp", note: "In progress / studied" },
  ],

  // Compact featured chips matching the poster aesthetic
  featuredSkills: [
    "PYTHON",
    "C++",
    "SQL",
    "PYTORCH",
    "RAG",
    "LLMs",
    "LANGCHAIN",
    "LANGGRAPH",
    "CHROMADB",
    "CNNs",
    "UNITY",
    "BLENDER",
  ],

  skillGroups: [
    {
      group: "Programming",
      items: [
        { name: "Python" },
        { name: "C++" },
        { name: "SQL" },
        { name: "JavaScript" },
      ],
    },
    {
      group: "Core CS",
      items: [
        { name: "DSA" },
        { name: "OOP" },
        { name: "DBMS" },
      ],
    },
    {
      group: "Data Analytics & Science",
      items: [
        { name: "Pandas" },
        { name: "NumPy" },
        { name: "Matplotlib" },
        { name: "Seaborn" },
        { name: "Data Preprocessing" },
        { name: "EDA" },
      ],
    },
    {
      group: "ML & Deep Learning",
      items: [
        { name: "Scikit-learn" },
        { name: "Regression" },
        { name: "Classification" },
        { name: "Clustering" },
        { name: "Random Forest" },
        { name: "CNNs" },
        { name: "Deep Learning" },
        { name: "Computer Vision" },
        { name: "PyTorch" },
      ],
    },
    {
      group: "Generative AI & NLP",
      items: [
        { name: "LLMs" },
        { name: "NLP" },
        { name: "Transformers" },
        { name: "Embeddings" },
        { name: "Semantic Search" },
        { name: "RAG" },
        { name: "Vector Databases" },
        { name: "LangChain" },
        { name: "LangGraph" },
        { name: "Hugging Face" },
        { name: "AI Agents" },
        { name: "Google Gemini API" },
        { name: "Sentence Transformers" },
      ],
    },
    {
      group: "Frameworks & Web / AR-VR",
      items: [
        { name: "Flask" },
        { name: "HTML" },
        { name: "CSS" },
        { name: "JavaScript" },
        { name: "Unity" },
        { name: "Blender" },
      ],
    },
    {
      group: "Tools & Platforms",
      items: [
        { name: "Git & GitHub" },
        { name: "Jupyter Notebook" },
        { name: "VS Code" },
        { name: "Miniconda" },
        { name: "ChromaDB" },
      ],
    },
  ],

  process: [
    {
      num: "01",
      icon: "search",
      title: "DISCOVER",
      desc: "Framing the problem, user requirements, and what a practical solution needs.",
    },
    {
      num: "02",
      icon: "database",
      title: "PREPARE DATA",
      desc: "Preprocessing, augmentation, embeddings, and building vector knowledge bases.",
    },
    {
      num: "03",
      icon: "layers",
      title: "DESIGN MODEL",
      desc: "Choosing CNN architectures, RAG retrieval flows, and LLM prompt strategies.",
    },
    {
      num: "04",
      icon: "code",
      title: "BUILD & INTEGRATE",
      desc: "Implementing PyTorch pipelines, APIs, route optimization, and clean interfaces.",
    },
    {
      num: "05",
      icon: "send",
      title: "EVALUATE & ITERATE",
      desc: "Testing, debugging, measuring behavior, and refining through experimentation.",
    },
  ],

  experience: [
    {
      role: "AR/VR Intern",
      org: "FirebirdVR",
      badge: "6-MONTH INTERNSHIP",
      type: "EXPERIENCE",
      bullets: [
        "Worked on interactive AR/VR applications using Unity and Blender.",
        "Assisted with scene development, asset integration, testing, and debugging.",
      ],
    },
    {
      role: "Academic Technical Assistant",
      org: "Dept. of Computer Engineering, SPPU",
      badge: "ACADEMIC ROLE",
      type: "EXPERIENCE",
      bullets: [
        "Assisted the Head of Department with academic and technical tasks.",
        "Supported departmental activities and coordination.",
      ],
    },
    {
      role: "Publicity Team Head",
      org: "CSI Student Chapter, SPPU",
      badge: "LEADERSHIP",
      type: "LEADERSHIP",
      bullets: [
        "Led publicity and promotional responsibilities for Computer Society of India student chapter activities and events.",
      ],
    },
  ],

  goals: {
    academic: "Postgraduate studies in AI or Data Science at a reputed institute, preferably an IIT.",
    exam: "Preparing for the GATE Data Science & Artificial Intelligence (DA) paper.",
    ambition: "Build useful AI-powered products and eventually launch a technology-driven startup.",
  },

  hobbies: [
    { name: "Gaming", detail: "Playing video games" },
    { name: "Travelling", detail: "Exploring new places & environments" },
    { name: "Food", detail: "Trying different cuisines" },
    { name: "Current Affairs", detail: "Indian & global politics" },
    { name: "Tech & AI", detail: "Tracking new AI developments" },
  ],

  // Client-side grounded knowledge base for the "Ask Raj" assistant widget
  assistantKnowledge: [
    {
      keywords: ["who", "about", "raj", "intro", "introduction", "yourself", "summary", "profile", "name"],
      answer:
        "I'm Raj Sanjay Bichukale, a final-year B.E. Computer Engineering student at SPPU (MES Wadia College of Engineering, Pune, 2023–2027). I focus on AI, Machine Learning, Data Analytics, and Generative AI (RAG, LLMs, embeddings).",
    },
    {
      keywords: ["experience", "intern", "internship", "firebird", "firebirdvr", "work", "job", "hod", "assistant", "department", "ar", "vr"],
      answer:
        "I completed a 6-month AR/VR Internship at FirebirdVR, working on interactive AR/VR applications using Unity and Blender (scene development, asset integration, testing, and debugging). I also worked as an Academic Technical Assistant in the Department of Computer Engineering (SPPU), assisting the HOD with academic and technical tasks.",
    },
    {
      keywords: ["csi", "leader", "leadership", "publicity", "club", "chapter", "committee", "activity"],
      answer:
        "I served as the Publicity Team Head of the Computer Society of India (CSI) Student Chapter (SPPU), handling publicity and promotional responsibilities for chapter activities.",
    },
    {
      keywords: ["roamio", "travel", "planner", "itinerary", "trip", "route", "gemini", "chromadb"],
      answer:
        "Roamio is my AI Travel Planner (Built). It stores destination info in ChromaDB, uses Sentence Transformers for semantic search via vector embeddings, calls the Google Gemini API to generate multi-day itineraries, and applies route optimization based on travel time, trip duration, and start/return locations.",
    },
    {
      keywords: ["fruit", "vegetable", "quality", "detector", "cnn", "image", "vision", "computer vision", "pytorch"],
      answer:
        "Fruit & Vegetable Quality Detector (In Progress) is a CNN-based image classification project in Python and PyTorch. It uses image preprocessing and data augmentation to improve generalization and builds a training/inference pipeline to evaluate classification performance.",
    },
    {
      keywords: ["campus", "campusai", "final year", "capstone", "team 17", "mentor", "matching", "pgvector", "fastapi", "nextjs"],
      answer:
        "CampusAI is my Final-Year B.E. Computer Engineering project (SPPU, AY 2026–2027, Team 17). It unifies academic learning, coding practice, AI/ML project & mentor matching, and peer testing using Next.js 14, FastAPI, PostgreSQL + pgvector (51 tables), Redis, and Docker. Standalone offline AI prototypes achieved 93.3% accuracy / 0.923 F1 on project similarity (all-MiniLM-L6-v2) and 0.9646 NDCG@5 on mentor matching; live AI/RAG and Docker sandbox integration are planned next.",
    },
    {
      keywords: ["project", "projects", "built", "portfolio"],
      answer:
        "My projects include: (1) CampusAI — Final-Year Project [Highlighted], (2) Roamio – AI Travel Planner [Built], and (3) Fruit & Vegetable Quality Detector [In Progress]. Click any project card for full details!",
    },
    {
      keywords: ["skill", "skills", "tech", "stack", "language", "python", "cpp", "c++", "sql", "langchain", "langgraph", "hugging", "flask", "react", "aws", "tensorflow", "blender", "unity"],
      answer:
        "My stack covers Python, C++, SQL, JavaScript; Core CS (DSA, OOP, DBMS); Data Analytics (Pandas, NumPy, Matplotlib, Seaborn, EDA); ML/DL (Scikit-learn, CNNs, Computer Vision, PyTorch); GenAI (LLMs, NLP, Transformers, RAG, LangChain, LangGraph, Hugging Face, ChromaDB, Sentence Transformers, Gemini API); Flask, HTML/CSS, Unity, Blender, Git/GitHub, and Miniconda.",
    },
    {
      keywords: ["education", "college", "degree", "sgpa", "cgpa", "marks", "percentage", "hsc", "ssc", "10th", "12th", "school", "wadia", "meswcoe", "sppu", "graduate", "graduation"],
      answer:
        "I'm pursuing a B.E. in Computer Engineering at Modern Education Society's Wadia College of Engineering, Pune (2023–2027, expected June 2027). SGPAs: First Year 7.81, Second Year 8.20, Third Year 8.79. Earlier: HSC 73.00% (Rotary English Medium School, Khed, Ratnagiri, 2022–2023) and SSC 95.20% (N.M. Joshi Vidyabhavan, Goregaon, Raigad, 2020–2021).",
    },
    {
      keywords: ["cert", "certificate", "certification", "certifications", "course", "courses", "udemy", "bootcamp", "achievement"],
      answer:
        "Verified certifications: Machine Learning A–Z (Udemy, 2026), Unity Essentials (Unity), and Unity Junior Programmer (Unity). Additional courses studied: PyTorch Bootcamp (PyTorch Workflow section completed) and AI Engineer Course/Bootcamp (in progress / studied).",
    },
    {
      keywords: ["goal", "goals", "future", "gate", "iit", "masters", "mtech", "postgrad", "ambition", "career"],
      answer:
        "I aim to pursue postgraduate studies in AI or Data Science at a reputed institute—preferably an IIT—and I'm preparing for the GATE Data Science & Artificial Intelligence (DA) paper. Long-term, I want to build useful AI-powered products and eventually launch a tech startup.",
    },
    {
      keywords: ["hobby", "hobbies", "interest", "interests", "free time", "gaming", "travel", "food", "politics", "current affairs"],
      answer:
        "Outside academics and coding, I enjoy gaming, travelling, trying different cuisines, following Indian and global politics/current affairs, and keeping up with new developments in AI and technology.",
    },
    {
      keywords: ["contact", "email", "phone", "call", "reach", "hire", "location", "pune", "linkedin", "github"],
      answer:
        "You can reach me at rajbichukale2607@gmail.com or +91 9146035531. I'm based in Pune, Maharashtra, India. You can also connect via the LinkedIn and GitHub buttons in the Contact section.",
    },
  ],
};
