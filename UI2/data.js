// UI2 Portfolio Data — strictly synced with Raj's verified resume & .txt files.
// LinkedIn & GitHub URLs stay hidden behind clean labels in the UI.

window.UI2_DATA = {
  profile: {
    monogram: "RB",
    greeting: "Hello, I'm Raj",
    headline: "AI / ML Engineer",
    subRole: "GenAI & Data Analytics · B.E. Computer Engineering @ SPPU",
    bio: "Final-year Computer Engineering student in Pune (2023–2027) focused on Artificial Intelligence, Machine Learning, and Data Analytics. I build practical RAG, Computer Vision, and LLM-powered applications using Python, PyTorch, and ChromaDB.",
    location: "Pune, Maharashtra, India",
    email: "rajbichukale2607@gmail.com",
    enquiryEndpoint: "", // Optional: paste a Formspree / Web3Forms URL to receive submissions silently
    phone: "+91 9146035531",
    showPhone: true,
    showSchoolScores: true,
    linkedinUrl: "https://www.linkedin.com/in/raj-bichukale-5306532b9/",
    githubUrl: "https://github.com/BichukaleRaj",
    portraitPath: "assets/raj-blazer-cutout.jpg",
  },

  stats: [
    { value: "8.79", label: "Third Year SGPA" },
    { value: "6 Mo", label: "Industry Internship" },
    { value: "3", label: "Featured Projects" },
    { value: "3", label: "Certifications" },
  ],

  focusAreas: [
    {
      icon: "sparkles",
      title: "GenAI & RAG",
      desc: "Building LLM-powered apps with embeddings, semantic search, ChromaDB, LangChain, LangGraph, Hugging Face, and the Google Gemini API.",
      tags: ["LLMs", "RAG", "ChromaDB", "LangChain"],
      featured: false,
    },
    {
      icon: "cpu",
      title: "ML & Computer Vision",
      desc: "Developing PyTorch training/inference pipelines, CNN image classifiers, Scikit-learn models, data preprocessing, and exploratory data analysis.",
      tags: ["PyTorch", "CNNs", "Scikit-learn", "EDA"],
      featured: true,
    },
    {
      icon: "cube",
      title: "Data Analytics & Web",
      desc: "Exploring datasets, building preprocessing pipelines, and creating visual insights with Pandas, NumPy, Matplotlib, Seaborn, and SQL, plus clean web interfaces using Flask, HTML, CSS, and JS.",
      tags: ["Pandas", "SQL", "Flask", "JS"],
      featured: false,
    },
  ],

  projects: [
    {
      id: "campusai",
      num: "01",
      repoUrl: "", // Paste GitHub repo URL here when ready
      title: "CampusAI — Final Year Project",
      subtitle: "AI/ML & Cloud-Based College Learning, Coding & Project Platform · SPPU",
      status: "Final Year Project",
      category: "genai",
      featured: true,
      highlighted: true,
      image: "assets/project-campusai.jpg",
      theme: "olive",
      cardEyebrow: "★ FINAL YEAR PROJECT · TEAM 17",
      cardLines: ["One Unified", "Campus AI Ecosystem"],
      shortPitch:
        "A modular-monolith academic platform uniting courses, quizzes, coding practice, semantic project/mentor matching, and peer testing under one ecosystem.",
      cardMetrics: ["51 DB Tables", "93.3% Sim. Acc.", "0.9646 NDCG@5"],
      summary:
        "Final-Year B.E. Computer Engineering project (AY 2026–2027, SPPU — Team 17, Guide: Dr. (Mrs.) N. F. Shaikh). CampusAI connects academic learning, coding practice, AI/ML project & mentor matching, and student-led peer testing inside a single platform instead of fragmented tools.",
      architecture: [
        "Next.js 14 + TS",
        "FastAPI + JWT RBAC",
        "PostgreSQL + pgvector",
        "SBERT AI Engines",
        "Redis / Docker",
      ],
      highlights: [
        "Implemented Core: Role-based auth (JWT/bcrypt), faculty course/module/resource authoring, quiz publishing & auto-grading, and a 51-table PostgreSQL + pgvector schema across 10 domains (33 backend tests documented).",
        "Standalone Project Similarity Prototype (all-MiniLM-L6-v2): 93.3% accuracy and 0.923 F1-score on 40 projects / 30 held-out synthetic pairs.",
        "Standalone Mentor Matching Prototype: 0.9646 NDCG@5 with zero capacity or inactive-faculty violations (30 synthetic queries × 20 mentors).",
        "Standalone Team Matching Prototype: Hybrid semantic + skill ranking using constrained K-Means and the Hungarian Algorithm (150 students × 50 projects).",
        "Planned Integration: Live API wiring for AI engines, isolated Docker coding sandbox workers, syllabus-grounded RAG hint assistant, and peer testing workflow.",
      ],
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
      note: "Built by Team 17 (Siddhi Gundecha, Raj Bichukale, Hrishikesh Rathod, Aditya Patil). AI/ML benchmarks reflect standalone offline prototypes evaluated on synthetic datasets; live backend AI/RAG wiring and Docker code workers are planned next.",
    },
    {
      id: "roamio",
      num: "02",
      repoUrl: "", // Paste GitHub repo URL here when ready
      title: "Roamio – AI Travel Planner",
      subtitle: "RAG · ChromaDB · Gemini API",
      status: "Built",
      category: "genai",
      featured: true,
      highlighted: false,
      image: "assets/project-roamio.jpg",
      theme: "dark",
      cardEyebrow: "ROAMIO",
      cardLines: ["Multi-Day AI", "Itineraries"],
      summary:
        "An AI-powered travel planner that generates multi-day itineraries using a destination knowledge base, ChromaDB semantic search, and Google Gemini API.",
      architecture: [
        "Destination KB",
        "Embeddings",
        "ChromaDB Search",
        "Gemini API",
        "Route Optimizer",
      ],
      highlights: [
        "Stores destination info in a ChromaDB vector database and retrieves attractions via Sentence Transformers semantic search.",
        "Integrates the Google Gemini API for context-aware multi-day itinerary generation.",
        "Implements route optimization to order attractions daily based on travel time, trip duration, and start/return locations.",
      ],
      tech: [
        "Python",
        "ChromaDB",
        "Sentence Transformers",
        "Google Gemini API",
        "RAG",
        "Semantic Search",
        "Route Optimization",
      ],
      note: "Focused on generalizing the planner across cities with better travel-time-aware attraction sequencing.",
    },
    {
      id: "quality-detector",
      num: "03",
      repoUrl: "", // Paste GitHub repo URL here when ready
      title: "Fruit & Vegetable Quality Detector",
      subtitle: "PyTorch · CNN · Computer Vision",
      status: "In Progress",
      category: "cv",
      featured: true,
      highlighted: false,
      image: "assets/project-detector.jpg",
      theme: "light",
      cardEyebrow: "PYTORCH CNN",
      cardLines: ["Produce Quality", "Classifier"],
      summary:
        "A CNN-based image classification system being developed to assess fruit and vegetable quality from images using PyTorch.",
      architecture: [
        "Image Input",
        "Preprocessing",
        "Augmentation",
        "PyTorch CNN",
        "Prediction",
      ],
      highlights: [
        "Applies image preprocessing and data augmentation to improve model generalization.",
        "Builds a PyTorch training and inference pipeline to generate predictions and evaluate performance.",
      ],
      tech: ["Python", "PyTorch", "CNN", "Computer Vision"],
      note: "Currently in progress; final evaluation metrics and dataset details will be added upon completion.",
    },
  ],

  // Tabbed cards matching the reference's horizontal dark card strip (100% real data, zero fake testimonials)
  highlightsTabs: {
    experience: [
      {
        badge: "FV",
        title: "AR/VR Intern",
        sub: "FirebirdVR · 6-Month Internship",
        pill: "EXPERIENCE",
        text: "Worked on interactive AR/VR applications using Unity and Blender, assisting with scene development, asset integration, testing, and debugging.",
      },
      {
        badge: "TA",
        title: "Academic Technical Assistant",
        sub: "Dept. of Computer Engineering · SPPU",
        pill: "ACADEMIC ROLE",
        text: "Assisted the Head of Department with academic and technical tasks and supported departmental activities and coordination.",
      },
      {
        badge: "CS",
        title: "Publicity Team Head",
        sub: "CSI Student Chapter · SPPU",
        pill: "LEADERSHIP",
        text: "Led publicity and promotional responsibilities for Computer Society of India student chapter activities and events.",
      },
    ],
    education: [
      {
        badge: "BE",
        title: "B.E., Computer Engineering",
        sub: "MES Wadia College of Engineering, Pune · 2023–2027",
        pill: "FINAL YEAR",
        text: "Expected graduation June 2027. Consistent upward SGPA progression: First Year 7.81 → Second Year 8.20 → Third Year 8.79.",
      },
      {
        badge: "HS",
        title: "Higher Secondary (HSC)",
        sub: "Rotary English Medium School, Khed, Ratnagiri",
        pill: "2022–2023",
        text: "Scored 73.00% in Higher Secondary Certificate examinations.",
      },
      {
        badge: "SS",
        title: "Secondary School (SSC)",
        sub: "N.M. Joshi Vidyabhavan, Goregaon, Raigad",
        pill: "2020–2021",
        text: "Scored 95.20% in Secondary School Certificate examinations.",
      },
    ],
    certifications: [
      {
        badge: "ML",
        title: "Machine Learning A–Z",
        sub: "Udemy · 2026",
        pill: "CERTIFIED",
        text: "Hands-on machine learning foundations covering regression, classification, clustering, and practical model workflows.",
      },
      {
        badge: "UE",
        title: "Unity Essentials",
        sub: "Unity",
        pill: "CERTIFIED",
        text: "Core real-time 3D scene workflows, editor fundamentals, and interactive experience basics in Unity.",
      },
      {
        badge: "UJ",
        title: "Unity Junior Programmer",
        sub: "Unity",
        pill: "CERTIFIED",
        text: "Interactive application programming, scripting logic, and debugging in Unity.",
      },
    ],
    beyond: [
      {
        badge: "GT",
        title: "GATE DA & IIT Goal",
        sub: "Postgraduate Direction",
        pill: "GOAL",
        text: "Preparing for the GATE Data Science & Artificial Intelligence (DA) paper to pursue postgraduate studies at a reputed institute, preferably an IIT.",
      },
      {
        badge: "ST",
        title: "AI Product Ambition",
        sub: "Long-Term Vision",
        pill: "VISION",
        text: "Focused on building reliable RAG systems, AI agents, and useful AI-powered products—eventually launching a technology-driven startup.",
      },
      {
        badge: "IN",
        title: "Beyond Code",
        sub: "Interests & Hobbies",
        pill: "LIFE",
        text: "Gaming, travelling to new places, trying different cuisines, following Indian and global current affairs, and tracking emerging AI tech.",
      },
    ],
  },

  skillGroups: [
    {
      group: "Programming",
      items: [{ name: "Python" }, { name: "C++" }, { name: "SQL" }, { name: "JavaScript" }],
    },
    {
      group: "Core CS",
      items: [{ name: "DSA" }, { name: "OOP" }, { name: "DBMS" }],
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
      group: "Frameworks & AR/VR",
      items: [
        { name: "Flask" },
        { name: "HTML" },
        { name: "CSS" },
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

  courses: [
    "PyTorch Bootcamp — completed the PyTorch Workflow section",
    "AI Engineer Course / Bootcamp — in progress / studied",
  ],

  assistantKnowledge: [
    {
      keywords: ["hi", "hello", "hey", "namaste", "greetings"],
      answer:
        "Hello! I'm Raj's portfolio assistant. You can ask me anything about his profile—CampusAI (Final Year Project), Roamio, Fruit & Vegetable Quality Detector, FirebirdVR internship, CSI leadership, skills, SGPA, certifications, career goals, hobbies, or contact details.",
    },
    {
      keywords: ["thanks", "thank you", "thx", "awesome", "cool", "nice"],
      answer:
        "You're welcome! Feel free to ask more about Raj's projects or reach out via the Contact section on this page.",
    },
    {
      keywords: ["who", "about", "raj", "intro", "yourself", "profile", "name", "bio", "summary"],
      answer:
        "I'm Raj Sanjay Bichukale, a final-year B.E. Computer Engineering student at SPPU (MES Wadia College of Engineering, Pune, 2023–2027). I focus on AI, Machine Learning, Data Analytics, and Generative AI (RAG, LLMs, embeddings).",
    },
    {
      keywords: ["campusai stats", "campusai benchmarks", "benchmark", "benchmarks", "metric", "metrics", "accuracy", "f1", "ndcg", "stats", "result", "results", "tables", "database", "schema", "pgvector", "team 17", "guide", "shaikh"],
      answer:
        "CampusAI highlights (from the Final-Year PPT): 51 registered PostgreSQL + pgvector tables across 10 domains (33 backend tests documented). Standalone offline AI prototypes on synthetic datasets achieved 93.3% accuracy & 0.923 F1-score on project similarity (all-MiniLM-L6-v2), and 0.9646 NDCG@5 with zero capacity/inactive-faculty violations on mentor matching. Team 17: Siddhi Gundecha, Raj Bichukale, Hrishikesh Rathod, Aditya Patil · Guide: Dr. (Mrs.) N. F. Shaikh.",
    },
    {
      keywords: ["campus", "campusai", "final year", "capstone", "mentor", "matching", "fastapi", "nextjs", "docker", "redis"],
      answer:
        "CampusAI is my Final-Year B.E. Computer Engineering project (SPPU, AY 2026–2027, Team 17). It unifies academic learning (courses, notes, auto-graded quizzes), coding practice, AI/ML project & mentor matching, and peer testing using Next.js 14, FastAPI, PostgreSQL + pgvector (51 tables), Redis, and Docker. Core auth/courses/quizzes are implemented; offline AI/ML prototypes are built; live AI/RAG and Docker sandbox integration are planned next.",
    },
    {
      keywords: ["roamio", "travel", "planner", "itinerary", "trip", "route", "gemini", "chromadb"],
      answer:
        "Roamio (Built) is my AI Travel Planner using Python, ChromaDB, Sentence Transformers, Google Gemini API, semantic search, and route optimization to build multi-day itineraries based on travel time, trip duration, and start/return locations.",
    },
    {
      keywords: ["fruit", "vegetable", "quality", "detector", "cnn", "image", "vision", "computer vision", "pytorch"],
      answer:
        "Fruit & Vegetable Quality Detector (In Progress) is a Python/PyTorch CNN image classification project using image preprocessing and data augmentation to assess produce quality and evaluate classification performance.",
    },
    {
      keywords: ["project", "projects", "built", "work"],
      answer:
        "My projects: (1) CampusAI — Final-Year Project [Highlighted], (2) Roamio – AI Travel Planner [Built], and (3) Fruit & Vegetable Quality Detector [In Progress]. Click any project card to inspect its architecture flow and tech stack!",
    },
    {
      keywords: ["experience", "intern", "internship", "firebird", "firebirdvr", "job", "company", "ar", "vr"],
      answer:
        "I completed a 6-month AR/VR Internship at FirebirdVR, working on interactive AR/VR applications using Unity and Blender—assisting with scene development, asset integration, testing, and debugging.",
    },
    {
      keywords: ["csi", "leader", "leadership", "publicity", "club", "chapter", "assistant", "hod", "department", "academic"],
      answer:
        "I worked as an Academic Technical Assistant in the Department of Computer Engineering (SPPU), assisting the Head of Department with academic/technical tasks and departmental activities. I also served as Publicity Team Head of the Computer Society of India (CSI) Student Chapter (SPPU).",
    },
    {
      keywords: ["skill", "skills", "tech", "stack", "python", "cpp", "c++", "sql", "langchain", "langgraph", "hugging", "unity", "blender", "flask", "pandas", "numpy", "scikit", "dsa"],
      answer:
        "My stack includes Python, C++, SQL, JS; Core CS (DSA, OOP, DBMS); Data Analytics (Pandas, NumPy, Matplotlib, Seaborn, Preprocessing, EDA); ML/DL (Scikit-learn, Regression, Classification, Clustering, Random Forest, CNNs, Computer Vision, PyTorch); GenAI (LLMs, NLP, Transformers, Embeddings, RAG, LangChain, LangGraph, Hugging Face, AI Agents, Gemini API, Sentence Transformers); Flask, HTML/CSS, Unity, Blender, Git/GitHub, VS Code, Miniconda, and ChromaDB.",
    },
    {
      keywords: ["sgpa", "marks", "score", "grade", "cgpa", "percentage", "hsc", "ssc", "10th", "12th"],
      answer:
        "Academic scores — B.E. Computer Engineering (SPPU, 2023–2027): First Year SGPA 7.81, Second Year SGPA 8.20, Third Year SGPA 8.79 (consistent upward trend!). Earlier: HSC 73.00% (2022–2023) and SSC 95.20% (2020–2021).",
    },
    {
      keywords: ["education", "college", "degree", "wadia", "meswcoe", "sppu", "school", "graduate", "graduation", "university"],
      answer:
        "B.E. Computer Engineering at SPPU (MES Wadia College of Engineering, Pune, 2023–2027, expected June 2027). SGPAs: FY 7.81 → SY 8.20 → TY 8.79. Earlier: HSC 73.00% (Rotary English Medium School, Khed, Ratnagiri, 2022–2023) and SSC 95.20% (N.M. Joshi Vidyabhavan, Goregaon, Raigad, 2020–2021).",
    },
    {
      keywords: ["cert", "certificate", "certification", "certifications", "udemy", "bootcamp", "course", "courses"],
      answer:
        "Certifications: Machine Learning A–Z (Udemy, 2026), Unity Essentials (Unity), and Unity Junior Programmer (Unity). Additional courses studied: PyTorch Bootcamp (Workflow section completed) and AI Engineer Course / Bootcamp.",
    },
    {
      keywords: ["goal", "goals", "gate", "iit", "career", "future", "startup", "ambition", "masters", "mtech"],
      answer:
        "I'm preparing for the GATE Data Science & Artificial Intelligence (DA) paper to pursue postgraduate studies in AI or Data Science at a reputed institute—preferably an IIT. Long-term, I aim to build useful AI-powered products and launch a tech startup.",
    },
    {
      keywords: ["hobby", "hobbies", "interest", "interests", "gaming", "travel", "food", "politics", "current affairs", "free time"],
      answer:
        "Outside code, I enjoy gaming, travelling, exploring different cuisines, following Indian and global politics/current affairs, and keeping up with new AI developments.",
    },
    {
      keywords: ["contact", "email", "phone", "call", "reach", "hire", "linkedin", "github", "pune", "location"],
      answer:
        "Reach me at rajbichukale2607@gmail.com or +91 9146035531 (Pune, Maharashtra, India), or click the LinkedIn and GitHub buttons in the Contact section.",
    },
  ],
};
