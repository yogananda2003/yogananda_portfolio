/* ════════════════════════════════════════════════════════════════════════
   ░░░ NEON.PORTFOLIO — YOUR CONTENT ░░░

   This is the file you edit to make this portfolio yours.
   Everything else (the 3D world, the UI, the music) reads from here.
   ════════════════════════════════════════════════════════════════════════ */

export const CONTENT = {
  name: "YOUR NAME",
  tagline: "AI Agents Intern · Builder · Curious Mind",

  about: {
    title: "ABOUT",
    tag: "SECTOR // ABOUT_ME",
    accent: "#00f0ff",
    intro: [
      "I'm an AI Agents intern at Mindsprint, working in the CAIO office under the Enterprise Architecture group.",
      "I build agentic AI systems that solve real-world business problems — from document processing to insights generation. I love turning fuzzy ideas into shipped software."
    ],
    timeline: [
      { date: "2026 · NOW", title: "Mindsprint · CAIO Office", desc: "AI Agents intern in the Enterprise Architecture group, shipping production agentic systems." },
      { date: "2025", title: "Campus to Corporate", desc: "Joined Mindsprint's flagship onboarding program. Bridged academic learning with enterprise reality." },
      { date: "2024", title: "Agentic AI Deep Dive", desc: "Self-taught LangGraph, RAG architectures, and multi-agent orchestration patterns." },
      { date: "2023", title: "Python & Foundations", desc: "Built fluency in Python, data structures, and the broader ML ecosystem." }
    ],
    skills: [
      { name: "Python", v: 92 },
      { name: "Agentic AI / LangGraph", v: 88 },
      { name: "AWS Bedrock", v: 82 },
      { name: "System Design", v: 75 },
      { name: "RAG / Vector DBs", v: 85 },
      { name: "TypeScript / React", v: 70 }
    ]
  },

  projects: [
    {
      id: "chatbot", title: "AI CHATBOT · BEDROCK", color: "#00f0ff",
      tag: "PROJECT // 001 · CONVERSATIONAL_AI",
      desc: "An enterprise-grade conversational AI built on AWS Bedrock. Supports multi-turn context, tool use, and grounded responses over internal knowledge bases.",
      stack: ["AWS Bedrock", "Claude", "Python", "FastAPI", "Pinecone", "Streamlit"],
      features: [
        "Multi-turn context retention across long sessions",
        "Function calling for live data lookups",
        "Citation-aware responses from internal docs",
        "Production deployment with rate limiting & auth"
      ]
    },
    {
      id: "ppt", title: "PPT & INSIGHTS GEN", color: "#b537f2",
      tag: "PROJECT // 002 · GENERATIVE_OUTPUT",
      desc: "Turns raw business data into polished slide decks and executive insights automatically. Upload a CSV or paste a brief; get a presentation back.",
      stack: ["Python", "python-pptx", "Pandas", "Claude API", "Plotly"],
      features: [
        "Data-aware slide layouts and chart generation",
        "Executive summary written by LLM with sources",
        "Custom brand templates supported",
        "Used internally by leadership for weekly reviews"
      ]
    },
    {
      id: "gitai", title: "GIT-AI", color: "#39ff8e",
      tag: "PROJECT // 003 · DEV_TOOLING",
      desc: "An AI co-pilot for the Git workflow — generates commit messages, summarizes PRs, reviews diffs, and explains legacy code on demand.",
      stack: ["TypeScript", "Node.js", "Anthropic API", "Git CLI", "OpenAI"],
      features: [
        "Smart commit messages from staged diffs",
        "PR summaries pasted directly into review",
        "Inline code explanations for legacy files",
        "Local-first, no source ever leaves the machine without consent"
      ]
    },
    {
      id: "ctrm", title: "CTRM DOC PROCESSOR", color: "#ffae00",
      tag: "PROJECT // 004 · DOCUMENT_AI",
      desc: "Commodity trading & risk management document processor — extracts structured data from contracts, confirmations, and trade tickets with high accuracy.",
      stack: ["Python", "Claude", "PyMuPDF", "Pydantic", "LangGraph"],
      features: [
        "Multi-format ingestion (PDF, scanned, email)",
        "Schema-validated structured extraction",
        "Human-in-the-loop review for edge cases",
        "Cut manual processing time by ~80%"
      ]
    },
    {
      id: "agentic", title: "AGENTIC AI SYSTEMS", color: "#ff2a8a",
      tag: "PROJECT // 005 · MULTI_AGENT",
      desc: "Multi-agent workflows that plan, decide, and execute long-running tasks across enterprise tools. Built with LangGraph, deployed on AWS.",
      stack: ["LangGraph", "Python", "Claude", "Redis", "AWS Lambda", "DynamoDB"],
      features: [
        "Planner-executor-critic agent topology",
        "Durable execution with checkpointing",
        "Tool calling across 12+ enterprise APIs",
        "Observable via custom traces dashboard"
      ]
    }
  ],

  experience: {
    title: "EXPERIENCE & LEARNING",
    tag: "SECTOR // ACHIEVEMENTS",
    accent: "#ffae00",
    blocks: [
      {
        heading: "INTERNSHIP",
        items: [
          { name: "Mindsprint — AI Agents Intern", desc: "CAIO Office · Enterprise Architecture Group. Building production agentic AI systems for real business problems." }
        ]
      },
      {
        heading: "PROGRAMS",
        items: [
          { name: "Campus to Corporate", desc: "Mindsprint's flagship transition program — enterprise engineering, business communication, and project execution." }
        ]
      },
      {
        heading: "LEARNING JOURNEY",
        items: [
          { name: "Python — Foundations to Advanced", desc: "Data structures, async, packaging, the whole pythonic stack." },
          { name: "Agentic AI Courses", desc: "Deep dives on LangGraph, multi-agent orchestration, and RAG patterns." },
          { name: "AWS Bedrock & Foundation Models", desc: "Hands-on with Claude, embedding models, and deployment on AWS." }
        ]
      },
      {
        heading: "CERTIFICATIONS & MILESTONES",
        items: [
          { name: "First Production AI Agent Shipped", desc: "End-to-end ownership: design → build → deploy → monitor." },
          { name: "Built 5+ Internal Tools", desc: "Each in active use by Mindsprint teams." }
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
      { name: "EMAIL",     handle: "you@example.com",            url: "mailto:you@example.com" },
      { name: "LINKEDIN",  handle: "linkedin.com/in/yourhandle", url: "https://linkedin.com" },
      { name: "GITHUB",    handle: "github.com/yourhandle",      url: "https://github.com" },
      { name: "WEBSITE",   handle: "yourdomain.dev",             url: "#" }
    ]
  }
};
