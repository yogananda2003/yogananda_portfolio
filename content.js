/* ════════════════════════════════════════════════════════════════════════
   ░░░ NEON.PORTFOLIO — YOUR CONTENT ░░░

   This is the file you edit to make this portfolio yours.
   Everything else (the 3D world, the UI, the music) reads from here.
   ════════════════════════════════════════════════════════════════════════ */

export const CONTENT = {
  name: "YOGANANDA",
  tagline: "Curious Mind",

  about: {
    title: "ABOUT",
    tag: "SECTOR // ABOUT_ME",
    accent: "#00f0ff",
    intro: [
      "AI Engineer and Software Developer passionate about building intelligent systems that solve real-world problems through technology.",
      "Currently interning in the Enterprise Architect Group, CAIO Office at Mindsprint — contributing to AI-driven solutions and intelligent automation systems. My work revolves around designing AI agents, exploring how intelligent systems can automate workflows, improve decision-making, and create measurable business impact.",
      "What excites me most is the opportunity to turn ideas into working solutions — whether automating repetitive workflows, designing intelligent assistants, or building systems that simplify complex tasks. The most valuable technology is technology that creates real impact."
    ],
    interests: [
      "AI Agents & Autonomous Systems",
      "Generative AI & LLMs",
      "Backend Development & APIs",
      "Workflow Automation",
      "Machine Learning",
      "Computer Vision",
      "Cloud AI Solutions"
    ],
    sections: [
      { id: 'profile', label: 'PROFILE' },
      { id: 'skills',  label: 'SKILLS'  },
      { id: 'certs',   label: 'CERTIFICATIONS' }
    ],
    skills: [
      { name: "Python", v: 92 },
      { name: "Agentic AI / LangGraph", v: 88 },
      { name: "Generative AI / LLMs", v: 85 },
      { name: "RAG / Vector DBs", v: 82 },
      { name: "AWS Bedrock", v: 80 },
      { name: "Machine Learning", v: 75 },
      { name: "Backend APIs / Flask", v: 72 },
      { name: "Computer Vision", v: 68 }
    ],
    certifications: [
      {
        issuer: "Oracle",
        title: "Oracle Cloud Infrastructure 2025 Certified Generative AI Professional",
        focus: "Generative AI · LLMs · Prompt Engineering · AI Workflows · Cloud AI Systems",
        desc: "Validated understanding of Generative AI concepts, enterprise AI use cases, prompt engineering, and implementation of AI-powered systems using cloud technologies."
      },
      {
        issuer: "Udemy",
        title: "The Complete AI Guide: Learn ChatGPT, Generative AI & More",
        focus: "Generative AI · ChatGPT · AI Applications · Prompting Techniques",
        desc: "Practical understanding of modern Generative AI ecosystems, conversational AI tools, and real-world applications of LLM-powered systems."
      },
      {
        issuer: "Udemy",
        title: "Amazon Bedrock: The Complete Guide to AWS Generative AI",
        focus: "Amazon Bedrock · Foundation Models · Claude Integration · Cloud AI",
        desc: "Hands-on building of Generative AI applications using AWS Bedrock, foundation model integration, and enterprise-scale cloud AI services."
      }
    ]
  },

  /* ── PROJECTS — ordered by complexity / impressiveness (highest first) ── */
  projects: [
    {
      id: "jarvis",
      title: "J.A.R.V.I.S",
      color: "#00f0ff",
      tag: "PROJECT // 01 · OFFLINE_AI_AGENT",
      rank: "01 / 07",
      category: "Offline AI Agent · Voice Assistant · Desktop Automation",
      status: "Built · Open Source",
      tagline: "Just A Rather Very Intelligent System — a fully offline, voice-controlled AI desktop assistant.",
      overview: "A privacy-first, Iron Man-inspired desktop assistant that runs entirely on a local machine — no cloud APIs, no subscriptions, no internet dependency. Combines local LLM inference, voice AI, persistent memory, and desktop automation into a unified intelligence platform with a custom HUD interface.",
      features: [
        "Natural language command processing — 'Open Chrome', 'Show system status', 'What files are in this folder?'",
        "Fully offline LLM inference via Ollama (Llama 3.2, Mistral)",
        "Voice pipeline — wake-word activation, Whisper STT, pyttsx3 TTS",
        "Desktop automation — launch apps, open URLs, type text, execute shortcuts",
        "System monitoring — CPU, RAM, disk, process inspection and termination",
        "Long-term SQLite memory — user preferences, facts, conversation history",
        "Iron Man-inspired HUD — arc reactor UI with state colors (Blue / Green / Gold)"
      ],
      stack: ["Python", "FastAPI", "Ollama", "Llama 3.2", "Whisper", "pyautogui", "SQLite", "psutil"],
      highlights: [
        "100% offline — no cloud APIs, no internet required",
        "Voice-controlled with wake-word activation",
        "Persistent memory across sessions",
        "Modular agent architecture — orchestrator, planner, supervisor, tools",
        "Iron Man-inspired interactive HUD"
      ],
      pitch: "Engineered a fully offline AI assistant combining local LLM inference, voice interaction, persistent memory, and desktop automation — demonstrating agentic AI + systems engineering in a single product.",
      github: "https://github.com/yogananda2003/jarvis.git",
      demo: null
    },
    {
      id: "news-agent",
      title: "AI NEWS AGENT",
      color: "#ff8800",
      tag: "PROJECT // 02 · LLM_AGENT",
      rank: "02 / 07",
      category: "LLM Agent · Workflow Automation · Conversational AI",
      status: "Deployed",
      tagline: "WhatsApp-delivered AI news assistant — turns information overload into a 3-minute personalized briefing.",
      overview: "A role-aware AI news agent that aggregates stories from 30+ sources, deduplicates redundant coverage, ranks importance with an LLM, generates profession-specific summaries, and delivers a concise daily briefing directly to WhatsApp. Built for busy professionals who can't afford an hour of morning news.",
      features: [
        "Multi-source aggregation from 30+ RSS feeds and NewsAPI",
        "Deduplication engine using Jaccard similarity to remove duplicate headlines",
        "AI-based story ranking via Grok-3 — Breaking / Major / Moderate / Quick Hits",
        "Profession-specific summaries explaining why each story matters to the user",
        "WhatsApp delivery via Twilio with automatic message splitting",
        "Conversational onboarding — state-machine flow collects profession, topics, timezone",
        "Interactive commands — instant briefing, pause/resume, story detail, settings update",
        "Multi-user architecture with per-user profiles and scheduled delivery"
      ],
      stack: ["Python", "Flask", "Grok-3 (xAI)", "Twilio WhatsApp API", "SQLite", "Gunicorn", "Render"],
      highlights: [
        "30+ news sources aggregated and deduplicated",
        "AI-ranked with profession-specific relevance commentary",
        "WhatsApp delivery (where users already are)",
        "Conversational onboarding entirely in chat",
        "Production-deployed on cloud (Render)"
      ],
      pitch: "Built and deployed a production AI agent that ingests, deduplicates, and ranks news from 30+ sources, then delivers profession-specific summaries to users on WhatsApp.",
      github: "https://github.com/yogananda2003/NEWS-agent.git",
      demo: null
    },
    {
      id: "photo-sorter",
      title: "AI PHOTO SORTER",
      color: "#39ff8e",
      tag: "PROJECT // 03 · COMPUTER_VISION",
      rank: "03 / 07",
      category: "Computer Vision · Full-stack · Workflow Automation",
      status: "Built",
      tagline: "Face-recognition platform that automatically sorts thousands of event photos and emails each guest only the ones they're in.",
      overview: "An AI-powered platform built for event photographers. Guests self-register via QR code (uploading a reference selfie), the photographer bulk-uploads all event photos, and the system uses facial recognition to match images to guests and email each person only their photos. Replaces hours of manual sorting.",
      features: [
        "QR-based event registration — photographer generates per-event QR; guests scan and submit selfie",
        "AI face recognition pipeline — detects faces, generates encodings, matches event photos to guests",
        "Bulk image processing with background processing and progress tracking",
        "Automatic photo sorting — each guest grouped only with photos they appear in",
        "Personalized email delivery — automated dispatch of matched photos per guest",
        "Photographer admin dashboard — create events, view registrations, monitor processing"
      ],
      stack: ["Python", "Flask", "face_recognition", "OpenCV", "QR Code Gen", "Email Automation"],
      highlights: [
        "Real-world business problem with clear ROI for event photographers",
        "End-to-end pipeline: registration → upload → CV matching → delivery",
        "QR-based onboarding (no app required for guests)",
        "Multi-face detection per frame mapped to all relevant guests",
        "Bulk processing with progress feedback UI"
      ],
      pitch: "Built an AI photo-sorting platform that uses face recognition to match thousands of event photos to individual guests and auto-delivers personalized galleries via email.",
      github: null,
      demo: null
    },
    {
      id: "heart-ml",
      title: "HEART DISEASE ML",
      color: "#ff2a8a",
      tag: "PROJECT // 04 · MACHINE_LEARNING",
      rank: "04 / 07",
      category: "Machine Learning · Healthcare Analytics",
      status: "Built",
      tagline: "Supervised ML system that predicts heart disease risk from patient clinical parameters.",
      overview: "A machine learning healthcare prediction system that estimates the likelihood of heart disease from patient medical data. Multiple supervised algorithms were trained and benchmarked to identify the most accurate predictor, with the project serving as an exploration of how ML supports early diagnosis and preventive care.",
      features: [
        "Predictive classification of heart disease risk from clinical inputs",
        "Features: age, blood pressure, cholesterol, heart rate, chest pain type, ECG results",
        "Preprocessing pipeline — missing value handling, normalization, label encoding",
        "Multi-model benchmarking — Logistic Regression, Decision Tree, Random Forest, SVM, KNN",
        "Model evaluation with accuracy, precision, recall, F1, confusion matrix",
        "Prediction interface for entering patient parameters and getting risk output"
      ],
      stack: ["Python", "scikit-learn", "Pandas", "NumPy", "Matplotlib", "Seaborn", "Jupyter"],
      highlights: [
        "End-to-end ML pipeline from raw data to predictions",
        "5 algorithms benchmarked and compared",
        "Clinical feature analysis and interpretability",
        "Real-world healthcare use case",
        "Standard ML evaluation methodology"
      ],
      pitch: "Built and benchmarked five supervised ML algorithms to predict heart disease risk from patient clinical data, with full preprocessing and evaluation pipeline.",
      github: null,
      demo: null
    },
    {
      id: "epsilora",
      title: "EPSILORA",
      color: "#b537f2",
      tag: "PROJECT // 05 · FRONTEND_ENGINEERING",
      rank: "05 / 07",
      category: "Frontend Engineering · Brand Web Design",
      status: "Live",
      tagline: "Futuristic brand website for a digital engineering and AI systems studio.",
      overview: "A modern, high-performance business website representing a digital engineering and AI systems brand. Communicates technical capabilities through a futuristic, cyber-inspired interface — combining strong brand storytelling with clear service architecture and a structured lead-generation workflow.",
      features: [
        "Futuristic brand experience — system-inspired UI components, technical typography",
        "Service showcase — Advanced Web Infrastructure, AI Solutions, Workflow Automation, Custom Engineering",
        "Performance-focused messaging with data-driven copy",
        "Lead-generation workflow designed as a 'transmission protocol' aligned with brand",
        "Fully responsive across desktop, tablet, and mobile"
      ],
      stack: ["Next.js", "TypeScript", "HTML/CSS", "JavaScript", "GitHub Pages"],
      highlights: [
        "Modern Next.js + TypeScript stack",
        "Distinctive futuristic visual identity",
        "Service-oriented content structure",
        "Lead-gen workflow tied into brand concept",
        "Deployed live on GitHub Pages"
      ],
      pitch: "Designed and shipped a Next.js + TypeScript brand website with a distinct futuristic visual identity for an AI engineering studio.",
      github: null,
      demo: "https://yogananda2003.github.io/epsilora-web/"
    },
    {
      id: "divine-planet",
      title: "DIVINE PLANET",
      color: "#ffae00",
      tag: "PROJECT // 06 · CLIENT_WORK",
      rank: "06 / 07",
      category: "Frontend · Wellness Platform · Client Work",
      status: "Live (Commercial)",
      tagline: "Spirituality, astrology, and wellness platform bringing traditional services into a modern web experience.",
      overview: "A spirituality and wellness web platform offering astrology consultations, devotional products, gemstones, and holistic guidance. The project bridges traditional spiritual practices with a clean, modern digital experience — making services discoverable and accessible online.",
      features: [
        "Services platform for astrology consultations, horoscope guidance, and birth-chart services",
        "Service discovery experience with clear categorization and intuitive browsing",
        "Devotional & wellness product showcase — gemstones, bracelets, devotional items",
        "Content-driven engagement with informative spiritual content for retention",
        "Fully responsive across desktop, tablet, and mobile"
      ],
      stack: ["HTML", "CSS", "JavaScript"],
      highlights: [
        "Live commercial deployment (real paying client)",
        "Spiritual + wellness + commerce in one platform",
        "Designed for accessibility across all age groups",
        "Responsive across all devices",
        "Service discovery + content engagement"
      ],
      pitch: "Designed and built a live commercial spirituality and wellness platform unifying astrology services, devotional products, and content into a single user-friendly experience.",
      github: null,
      demo: "https://thedivineplanet.com/"
    },
    {
      id: "bedrock-chatbot",
      title: "AWS BEDROCK BOT",
      color: "#4a8af0",
      tag: "PROJECT // 07 · CLOUD_GENAI",
      rank: "07 / 07",
      category: "Cloud / GenAI Integration",
      status: "Built",
      tagline: "Cloud-based conversational chatbot built on Amazon Bedrock with the Claude foundation model.",
      overview: "A conversational AI chatbot built on Amazon Bedrock, integrated with the Claude foundation model. Explores how enterprise-grade LLMs can be deployed through managed cloud infrastructure — without self-hosting models, managing GPUs, or building deployment pipelines.",
      features: [
        "Conversational interface powered by Claude via Amazon Bedrock",
        "Secure managed model access — no custom GPU infrastructure",
        "API-based communication — prompt submission and real-time response handling",
        "Demonstrates cloud-native GenAI integration patterns"
      ],
      stack: ["Python", "Amazon Bedrock", "Claude", "Boto3 (AWS SDK)"],
      highlights: [
        "Built on AWS Bedrock (enterprise managed AI)",
        "Connected to Claude foundation model",
        "Real-time conversational responses",
        "Hands-on AWS ecosystem exposure (Bedrock, IAM, Boto3)",
        "Scalable managed AI architecture"
      ],
      pitch: "Built a chatbot on AWS Bedrock using the Claude foundation model, demonstrating managed-cloud LLM integration without self-hosting infrastructure.",
      github: null,
      demo: null
    }
  ],

  experience: {
    title: "EXPERIENCE",
    tag: "SECTOR // EXPERIENCE",
    accent: "#ffae00",
    blocks: [
      {
        heading: "INTERNSHIP",
        items: [
          { name: "Mindsprint", desc: "Intern — Enterprise Architect Group, CAIO Office · 6 Months" },
          { name: "Overview", desc: "Working on enterprise-focused AI initiatives with a focus on AI agents, intelligent automation, and applied Generative AI systems. Contributing to practical AI-driven solutions aimed at improving workflows, document intelligence, and operational efficiency." }
        ]
      },
      {
        heading: "KEY RESPONSIBILITIES",
        items: [
          { name: "AI Agent Development", desc: "Building and experimenting with AI agents for intelligent task execution and automation." },
          { name: "Generative AI Applications", desc: "Working on Generative AI applications using modern LLM ecosystems and enterprise AI workflows." },
          { name: "Intelligent Automation", desc: "Developing solutions for intelligent automation and workflow optimization." },
          { name: "Backend Systems", desc: "Contributing to backend systems, debugging, testing, and implementation of scalable technology solutions." },
          { name: "Enterprise Collaboration", desc: "Collaborating with teams to understand requirements and build practical AI-driven approaches for enterprise use cases." }
        ]
      },
      {
        heading: "TECHNOLOGIES",
        items: [
          { name: "Languages & Frameworks", desc: "Python · FastAPI · Flask · REST APIs · Backend Development" },
          { name: "AI & Agents", desc: "AI Agents · Generative AI · LLM Applications · LangGraph · Prompt Engineering" },
          { name: "Domains", desc: "Workflow Automation · Document Intelligence · Agentic Systems · Enterprise AI" }
        ]
      },
      {
        heading: "LEARNING PATH",
        items: [
          { name: "Python — Foundations to Production", desc: "Data structures, async, packaging, and the full pythonic stack." },
          { name: "Agentic AI & Orchestration", desc: "Deep dives on LangGraph, multi-agent orchestration, RAG architectures, and vector DBs." },
          { name: "AWS Bedrock & Cloud AI", desc: "Hands-on with Claude, foundation models, embedding pipelines, and enterprise cloud AI deployment." }
        ]
      }
    ]
  },

  social: {
    title: "CONTACT & SOCIAL",
    tag: "SECTOR // CONNECT",
    accent: "#ff2a8a",
    blurb: "Let's build something. Open to interesting problems, conversations, and collaborations.",
    links: [
      { name: "LINKEDIN", handle: "linkedin.com/in/yogananda-b-355008270", url: "https://www.linkedin.com/in/yogananda-b-355008270", coinColor: "#0099ff" },
      { name: "GITHUB",   handle: "github.com/yogananda2003",              url: "https://github.com/yogananda2003",                  coinColor: "#dddddd" },
      { name: "EMAIL",    handle: "byogananda6346@gmail.com",              url: "mailto:byogananda6346@gmail.com",                   coinColor: "#ff2a8a" }
    ]
  }
};
