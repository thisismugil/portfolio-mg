/**
 * Centralized Portfolio Data Configuration
 * Single source of truth for Mugilan GC — Portfolio V7 Edition.
 * All entries are verified against Profile.pdf, Mugilan_GC.pdf, and github.com/thisismugil.
 */

export const PORTFOLIO_DATA = {
  brand: {
    name: "MUGILAN GC",
    monogram: "MG.",
    edition: "PORTFOLIO — V7 EDITION",
    heroTag: "PERSONAL PORTFOLIO / V7 — 2026",
    headlineLine1: "ENGINEERING",
    headlineLine2: "INTELLIGENCE.",
    subtitle: "AI Engineer · Full Stack Developer · Technology Risk Analyst",
    brandStatement: "Building intelligent, scalable, and trustworthy digital systems.",
    intro:
      "I build intelligent digital systems at the intersection of artificial intelligence, software engineering, and technology governance. My work focuses on agentic AI, scalable full-stack applications, retrieval-augmented generation, and trustworthy technology.",
    location: "Coimbatore, Tamil Nadu, India",
    footerTag: "DESIGNED WITH INTENT. ENGINEERED WITH PURPOSE.",
    copyright: "© 2026 MUGILAN GC. ALL RIGHTS RESERVED.",
  },

  status: {
    label: "PROFESSIONAL STATUS",
    company: "Currently at EY",
    role: "Technology Risk Analyst",
    location: "Coimbatore, India",
  },

  contact: {
    email: "mugil1206@gmail.com",
    resumeUrl: "assets/resume/Mugilan_GC.pdf",
    resumeFilename: "Mugilan_GC.pdf",
    linkedin: "https://www.linkedin.com/in/mugilangc12",
    github: "https://github.com/thisismugil",
    leetcode: "https://leetcode.com/u/thisismugil",
  },

  assets: {
    heroAbstract: {
      src: "assets/images/hero-abstract.svg",
      alt: "Abstract geometric architectural lattice representing intelligent system design",
    },
    researchEditorial: {
      src: "assets/images/editorial-research.svg",
      alt: "Editorial architectural composition for research and credentials",
    },
  },

  domains: [
    {
      index: "01",
      title: "Artificial Intelligence",
      summary:
        "Generative AI, Agentic AI, RAG, LLM integrations, semantic search, embeddings, and intelligent automation.",
      image: "assets/images/domain-ai.svg",
      alt: "Decorative neural graph illustration representing Artificial Intelligence",
      filterKey: "Artificial Intelligence",
    },
    {
      index: "02",
      title: "Software Engineering",
      summary:
        "Full-stack development, scalable backend services, REST APIs, modern frontend applications, and database architecture.",
      image: "assets/images/domain-software.svg",
      alt: "Decorative layered architecture illustration representing Software Engineering",
      filterKey: "Full Stack",
    },
    {
      index: "03",
      title: "Technology Risk & Governance",
      summary:
        "IT governance, FAIT, ITGC, ITAC, technology risk assessment, AI governance, and trustworthy AI systems.",
      image: "assets/images/domain-governance.svg",
      alt: "Decorative geometric shield illustration representing Technology Risk and Governance",
      filterKey: "Research",
    },
  ],

  expertise: [
    {
      code: "EXP.01",
      title: "AI Engineering",
      icon: "lucide:cpu",
      highlight: true,
      description:
        "Generative AI, LangChain, LangGraph, LLM integrations, prompt engineering, and agentic systems.",
      tags: ["GenAI", "LangChain", "LangGraph", "Agentic AI"],
    },
    {
      code: "EXP.02",
      title: "RAG & Knowledge Systems",
      icon: "lucide:sparkles",
      highlight: true,
      description:
        "Retrieval-augmented generation, vector databases, embeddings, semantic search, and contextual retrieval.",
      tags: ["RAG", "Embeddings", "Semantic Search", "pgvector"],
    },
    {
      code: "EXP.03",
      title: "Backend Engineering",
      icon: "lucide:server",
      highlight: false,
      description:
        "Python, FastAPI, Django, Flask, REST APIs, JWT, and backend architecture.",
      tags: ["Python", "FastAPI", "Django", "REST APIs"],
    },
    {
      code: "EXP.04",
      title: "Frontend Engineering",
      icon: "lucide:layout-grid",
      highlight: false,
      description:
        "React, Next.js, JavaScript, HTML, CSS, and Tailwind CSS.",
      tags: ["React", "Next.js", "JavaScript", "Tailwind CSS"],
    },
    {
      code: "EXP.05",
      title: "Database Engineering",
      icon: "lucide:database",
      highlight: false,
      description: "MongoDB, PostgreSQL, MySQL, and ChromaDB.",
      tags: ["MongoDB", "PostgreSQL", "MySQL", "ChromaDB"],
    },
    {
      code: "EXP.06",
      title: "Technology Risk",
      icon: "lucide:shield-check",
      highlight: true,
      description:
        "FAIT, ITGC, ITAC, IT control evaluation, and technology risk assessments.",
      tags: ["FAIT", "ITGC", "ITAC", "IT Controls"],
    },
    {
      code: "EXP.07",
      title: "AI Governance",
      icon: "lucide:scale",
      highlight: true,
      description:
        "Responsible AI, trustworthy AI, AI risk management, and governance principles.",
      tags: ["Responsible AI", "AI Risk", "Governance", "Assurance"],
    },
    {
      code: "EXP.08",
      title: "Development Tools",
      icon: "lucide:terminal",
      highlight: false,
      description:
        "Git, GitHub, Postman, Ollama, Cursor, GitHub Copilot, and related development tools.",
      tags: ["Git", "Postman", "Ollama", "Copilot"],
    },
  ],

  showcaseSlides: [
    {
      index: "01",
      tag: "SIGNATURE ARCHITECTURE // RAG",
      title: "EnterpriseGPT Knowledge Pipeline",
      summary:
        "End-to-end retrieval pipeline transforming internal company documents, CRM SOPs, cloud architecture manuals, and incident runbooks into grounded answers.",
      flow: [
        "Knowledge Ingestion",
        "Document Processing",
        "Embeddings",
        "Vector Retrieval",
        "LLM Inference",
        "Response Generation",
      ],
      stack: ["FastAPI", "Next.js", "Llama 3", "LangChain", "ChromaDB", "PostgreSQL", "QLoRA"],
    },
    {
      index: "02",
      tag: "AGENTIC ORCHESTRATION // LANGGRAPH",
      title: "AI-Powered Automated Scrum Master",
      summary:
        "Multi-step agentic workflow automating user story creation, sprint planning, task assignment, and daily stand-up synthesis for agile engineering teams.",
      flow: [
        "Backlog Intake",
        "LangGraph State Routing",
        "Story & Task Generation",
        "Sprint Allocation",
        "Stand-up Synthesis",
      ],
      stack: ["FastAPI", "Next.js", "Gemini AI", "MongoDB", "LangGraph", "LangChain"],
    },
    {
      index: "03",
      tag: "AI GOVERNANCE // OPEN SOURCE",
      title: "RagGovern Release Assessment",
      summary:
        "Local CLI evaluation and governance checker (`ragguard`) connecting RAG security findings and quality regressions to dated release evidence.",
      flow: [
        "Source Review",
        "Dataset Replay",
        "Control Checks",
        "Risk Mapping",
        "Evidence Export",
      ],
      stack: ["Python 3.11+", "Pydantic", "Typer", "YAML Schemas", "CI Evidence"],
    },
    {
      index: "04",
      tag: "PRODUCT ENGINEERING // STARTZYAI",
      title: "StartzyAI Innovation Frontend",
      summary:
        "Frontend interface engineered during the SNS Innovation Hub internship to guide founders through Design Thinking validation, market analysis, and competitor insights.",
      flow: [
        "Concept Input",
        "Market & Competitor Signals",
        "Design Thinking Canvas",
        "Value Proposition Output",
      ],
      stack: ["Next.js", "FastAPI", "Gemini AI", "MongoDB"],
    },
  ],

  projects: [
    {
      id: "enterprisegpt",
      number: "01",
      featured: true,
      explorerCategories: ["Artificial Intelligence", "Full Stack", "Open Source"],
      title: "EnterpriseGPT",
      subtitle: "AI Knowledge Assistant",
      category: "Enterprise AI / Retrieval-Augmented Generation",
      status: "Completed · Companion v1 repos public",
      poster: "assets/images/poster-enterprisegpt.svg",
      posterAlt: "Abstract architectural diagram representing EnterpriseGPT RAG retrieval pipeline",
      summary:
        "An enterprise AI knowledge assistant designed to retrieve relevant information from internal documents, CRM SOPs, cloud architecture manuals, and incident runbooks. Provides context-aware troubleshooting and operational knowledge assistance.",
      stack: ["FastAPI", "Next.js", "Llama 3", "LangChain", "ChromaDB", "PostgreSQL", "RAG", "QLoRA"],
      architectureFlow: [
        { step: "01", label: "Knowledge Ingestion", detail: "Internal SOPs, cloud manuals, and incident runbooks" },
        { step: "02", label: "Document Processing", detail: "Cleaning, segmentation, and metadata normalization" },
        { step: "03", label: "Embeddings", detail: "Dense vector representation for semantic indexing" },
        { step: "04", label: "Vector Retrieval", detail: "Similarity search across ChromaDB / PostgreSQL stores" },
        { step: "05", label: "LLM Inference", detail: "Llama 3 & QLoRA fine-tuned reasoning context" },
        { step: "06", label: "Response Generation", detail: "Context-aware, grounded operational troubleshooting" },
      ],
      caseStudy: {
        problem:
          "Engineering and operations teams often lose critical response time searching across scattered CRM SOPs, cloud architecture manuals, and incident runbooks during troubleshooting.",
        solution:
          "Built a Retrieval-Augmented Generation assistant pairing a FastAPI retrieval service with a Next.js interface, vector indexing, and QLoRA fine-tuning to deliver grounded operational answers.",
        implementation:
          "Structured separate ingestion, chunking, vector storage (ChromaDB & PostgreSQL), and BFF/Next.js API forwarding. Public companion v1 repositories (`enterpriseGPT-rag` and `enterpriseGPT-Frontend`) implement a Next.js 14 App Router BFF pattern over a Python RAG microservice.",
        choices:
          "FastAPI enables async low-latency inference orchestration; ChromaDB and PostgreSQL support vector and relational metadata retrieval; Llama 3 with QLoRA adapts domain tone and reasoning without prohibitive compute overhead.",
        outcome:
          "Delivered unified semantic search and context-aware troubleshooting across enterprise documentation domains.",
      },
      links: [
        { label: "RAG Microservice (v1)", url: "https://github.com/thisismugil/enterpriseGPT-rag" },
        { label: "Frontend BFF (v1)", url: "https://github.com/thisismugil/enterpriseGPT-Frontend" },
      ],
    },
    {
      id: "automated-scrum-master",
      number: "02",
      featured: true,
      explorerCategories: ["Artificial Intelligence", "Full Stack", "Research"],
      title: "AI-Powered Automated Scrum Master",
      subtitle: "Agile Project Management",
      category: "Agentic AI / Agile Automation",
      status: "Journal Published",
      poster: "assets/images/poster-scrum.svg",
      posterAlt: "Abstract agentic graph diagram representing Automated Scrum Master workflows",
      summary:
        "An intelligent project management application leveraging AI to automate user story creation, sprint planning, task assignment, and daily stand-up workflows.",
      stack: ["FastAPI", "Next.js", "Gemini AI", "MongoDB", "LangGraph", "LangChain"],
      publicationNote:
        "Associated Journal Publication: AI-Powered Automated Scrum Master with Agile Project Management.",
      architectureFlow: [
        { step: "01", label: "Requirements Input", detail: "Product goals and epic definitions" },
        { step: "02", label: "LangGraph Agents", detail: "Stateful orchestration via LangChain & Gemini AI" },
        { step: "03", label: "Story & Sprint Synthesis", detail: "Automated user stories and sprint backlog creation" },
        { step: "04", label: "Workflow Persistence", detail: "Task assignments and stand-up tracking in MongoDB" },
      ],
      caseStudy: {
        problem:
          "Agile teams spend significant coordination overhead drafting user stories, balancing sprint workloads, and synthesizing daily stand-up updates manually.",
        solution:
          "Engineered an agentic project management web platform using LangGraph, LangChain, and Gemini AI to automate core Scrum rituals while preserving human oversight.",
        implementation:
          "Built a Next.js client backed by FastAPI endpoints and MongoDB persistence, orchestrating multi-step LLM reasoning graphs for story breakdown, assignment suggestions, and stand-up summaries.",
        choices:
          "LangGraph provides deterministic state transitions across planning stages; MongoDB fits evolving sprint and user story documents; Gemini AI powers structured natural-language generation.",
        outcome:
          "Published as a journal paper titled 'AI-Powered Automated Scrum Master with Agile Project Management'.",
      },
      links: [],
    },
    {
      id: "startzyai",
      number: "03",
      featured: true,
      explorerCategories: ["Artificial Intelligence", "Full Stack"],
      title: "StartzyAI",
      subtitle: "Startup Innovation Platform",
      category: "AI Product Development / Frontend Engineering",
      status: "Production · Live",
      poster: "assets/images/poster-startzy.svg",
      posterAlt: "Abstract geometric prism representing StartzyAI Design Thinking workflow",
      summary:
        "An AI-powered startup innovation platform that helps entrepreneurs analyze market trends, competitors, and user requirements while refining startup ideas through the Design Thinking framework.",
      stack: ["Next.js", "FastAPI", "Gemini AI", "MongoDB"],
      roleNote:
        "Mugilan GC's contribution: Frontend development during the Software Engineering Internship at SNS Innovation Hub (Oct 2024 – July 2025).",
      architectureFlow: [
        { step: "01", label: "Founder Input", detail: "Initial venture concept and target problem statement" },
        { step: "02", label: "Next.js Frontend", detail: "Structured Design Thinking interface and guided flows" },
        { step: "03", label: "FastAPI & Gemini AI", detail: "Market, competitor, and user requirement analysis" },
        { step: "04", label: "Value Proposition", detail: "Refined startup blueprint persisted in MongoDB" },
      ],
      caseStudy: {
        problem:
          "Early-stage founders often struggle to structure raw ideas into validated value propositions grounded in market, competitor, and user insights.",
        solution:
          "StartzyAI guides entrepreneurs through an AI-assisted Design Thinking workflow covering market trends, competitive positioning, and user need analysis.",
        implementation:
          "Contributed to the Next.js frontend experience during the SNS Innovation Hub internship, integrating with FastAPI backend services, Gemini AI workflows, and MongoDB storage.",
        choices:
          "Next.js supports responsive, modular multi-step product flows while FastAPI and Gemini AI handle structured analytical prompts.",
        outcome:
          "Live platform supporting founders within the startup innovation ecosystem (startzyai.com verified live).",
      },
      links: [
        { label: "Live Platform", url: "https://startzyai.com" },
      ],
    },
    {
      id: "raggovern",
      number: "04",
      featured: false,
      explorerCategories: ["Artificial Intelligence", "Research", "Open Source"],
      title: "RagGovern",
      subtitle: "RAG Assessment & Governance CLI",
      category: "AI Governance / Open Source",
      status: "Open Source · Python",
      summary:
        "Local assessment and release checks (`ragguard`) for retrieval-augmented generation systems. Replays labeled datasets, links security findings to business risks, and exports evidence-backed remediation reports.",
      stack: ["Python", "Pydantic", "Typer", "Rich", "PyYAML"],
      caseStudy: {
        problem:
          "Teams shipping RAG applications lack lightweight, offline release gates that connect technical retrieval/security flaws (such as disabled tenant isolation) directly to governance evidence.",
        solution:
          "Developed a standalone Python CLI (`ragguard`) requiring no hosted service or telemetry, running source reviews, dataset replays, and control checks against dated evidence.",
        implementation:
          "Built with strict typed Python 3.11+, Pydantic schemas (`assessment-v1.json`, `governance-v1.json`), Typer CLI commands (`init`, `assess`, `report`), and dual HTML/JSON reporting for executives and engineers.",
        choices:
          "Zero-telemetry local execution ensures confidential codebases and internal evaluation datasets never leave the developer or CI environment.",
        outcome:
          "Produces reproducible JSON runs and dual executive/engineering HTML audit reports ready for CI release pipelines.",
      },
      links: [
        { label: "GitHub Repository", url: "https://github.com/thisismugil/RagGovern" },
      ],
    },
    {
      id: "capstone-rag",
      number: "05",
      featured: false,
      explorerCategories: ["Artificial Intelligence", "Full Stack", "Research", "Open Source"],
      title: "Research Paper Answer Bot",
      subtitle: "Capstone RAG Platform",
      category: "Artificial Intelligence / Research",
      status: "Open Source · Capstone",
      summary:
        "A production-quality RAG chatbot over GenAI and LLM research papers with multi-strategy chunking, dual embeddings (NVIDIA NIM & BAAI/bge-m3), and hybrid retrieval.",
      stack: ["FastAPI", "PostgreSQL", "pgvector", "React", "NVIDIA NIM"],
      caseStudy: {
        problem:
          "Dense academic LLM papers contain multi-page equations, tables, and dense terminology that naive fixed-size chunking fails to retrieve accurately.",
        solution:
          "Engineered a full-stack RAG web application over GenAI research papers using PostgreSQL/pgvector on Neon, NVIDIA NIM embeddings (`nvidia/nv-embedqa-e5-v5`), local comparison embeddings (`BAAI/bge-m3`), and Alembic migrations.",
        implementation:
          "Separated async FastAPI backend, SQL migrations, React/Vite frontend, and documented architecture and test matrices in repository docs.",
        choices:
          "pgvector inside PostgreSQL keeps relational paper metadata and vector similarity queries transactional without an extra vector store.",
        outcome:
          "Full-stack reproducible RAG system with documented architecture deep dive and test plan.",
      },
      links: [
        { label: "GitHub Repository", url: "https://github.com/thisismugil/Capstone" },
      ],
    },
    {
      id: "edu-tech",
      number: "06",
      featured: false,
      explorerCategories: ["Artificial Intelligence", "Full Stack", "Open Source"],
      title: "Edu-Tech AI Platform",
      subtitle: "AI-Powered Learning Platform",
      category: "Full Stack / Artificial Intelligence",
      status: "Open Source · TypeScript",
      summary:
        "A full-stack EdTech platform with AI-powered course syllabus and lesson generation, role-based JWT authentication, and student-educator Q&A chat.",
      stack: ["Next.js", "TypeScript", "MongoDB", "Llama 3.3", "JWT"],
      caseStudy: {
        problem:
          "Educators spend excessive manual effort structuring course syllabi and lesson content while managing enrollments and student Q&A across disconnected tools.",
        solution:
          "Built a unified Next.js + MongoDB learning platform integrating NVIDIA API (`meta/llama-3.3-70b-instruct`) to generate course syllabi and lesson content.",
        implementation:
          "Implemented Student, Educator, and Admin portals secured with JWT in HTTP-only cookies alongside course progress tracking and Q&A chat.",
        choices:
          "Next.js App Router with TypeScript provides end-to-end type safety across UI components and API routes.",
        outcome:
          "Verified open-source learning platform repository with documented setup and architecture.",
      },
      links: [
        { label: "GitHub Repository", url: "https://github.com/thisismugil/Edu-Tech" },
      ],
    },
    {
      id: "cric-mcp",
      number: "07",
      featured: false,
      explorerCategories: ["Artificial Intelligence", "Open Source"],
      title: "cric-mcp",
      subtitle: "Model Context Protocol Server",
      category: "Agentic Protocol / Backend Engineering",
      status: "Open Source · Python",
      summary:
        "An MCP server for daily cricket updates built with Python, FastAPI, the official MCP Python SDK, APScheduler with Redis distributed locking, and Neon PostgreSQL.",
      stack: ["Python", "FastAPI", "MCP SDK", "PostgreSQL", "Redis"],
      caseStudy: {
        problem:
          "LLM clients need reliable, structured real-time sports context exposed through standard Model Context Protocol transports without duplicate background sync jobs.",
        solution:
          "Implemented an MCP server supporting SSE transport and Claude Remote MCP Connector compatibility, backed by async SQLAlchemy and Redis distributed locks.",
        implementation:
          "Organized with domain-driven separation, Alembic database migrations, health/metrics endpoints, and automated test suite.",
        choices:
          "APScheduler paired with Redis locking prevents race conditions during periodic sync across workers.",
        outcome:
          "Public, render-ready MCP server demonstrating protocol-compliant AI tool integration.",
      },
      links: [
        { label: "GitHub Repository", url: "https://github.com/thisismugil/cric-mcp" },
      ],
    },
    {
      id: "course-buz",
      number: "08",
      featured: false,
      explorerCategories: ["Full Stack", "Open Source"],
      title: "Course Buz",
      subtitle: "Course Management Platform",
      category: "Full Stack / Web Engineering",
      status: "Open Source · 1 Star",
      summary:
        "A full-stack course platform built with a Django REST Framework backend (Django 5.1.4, PyMongo) and a React 19 frontend styled with Tailwind CSS and Material UI.",
      stack: ["Django", "DRF", "React", "Tailwind CSS", "MongoDB"],
      caseStudy: {
        problem:
          "Managing multi-role course administration and student workflows requires clear separation between administrative APIs and responsive client views.",
        solution:
          "Built separate `admins` and `users` Django apps alongside a React 19 SPA using Formik, Yup validation, Axios, and React Router.",
        implementation:
          "Configured Django REST Framework with CORS headers and PyMongo integration paired with a Tailwind + MUI frontend.",
        choices:
          "Django REST Framework provides rapid, structured API routing while React + Tailwind enables clean modular UI screens.",
        outcome:
          "Public full-stack repository showcasing Python/Django + React architecture.",
      },
      links: [
        { label: "GitHub Repository", url: "https://github.com/thisismugil/course-buz" },
      ],
    },
    {
      id: "agentic-ai",
      number: "09",
      featured: false,
      explorerCategories: ["Artificial Intelligence", "Open Source"],
      title: "Agentic-AI",
      subtitle: "Multi-Agent Financial Team",
      category: "Agentic AI / Open Source",
      status: "Open Source · 1 Star",
      summary:
        "A multi-agent AI system coordinating a Web Search Agent (DuckDuckGo) and a Financial Analyst Agent (YFinance) using Phidata and Groq Llama 3.2.",
      stack: ["Python", "Phidata", "Groq", "Llama 3.2", "YFinance", "DuckDuckGo"],
      caseStudy: {
        problem:
          "Single-prompt LLMs lack live market fundamentals and verifiable external web citations when summarizing equity research.",
        solution:
          "Composed a two-agent team in `financial_agent.py` where specialized agents query YFinance market data and DuckDuckGo web sources with mandatory citation instructions.",
        implementation:
          "Built with `phidata`, `groq`, `yfinance`, and `duckduckgo-search` in Python.",
        choices:
          "Specialized tool-bound agents separate live numerical lookup from web news retrieval while enforcing source attribution.",
        outcome:
          "Lightweight, inspectable reference implementation of multi-agent tool orchestration.",
      },
      links: [
        { label: "GitHub Repository", url: "https://github.com/thisismugil/Agentic-AI" },
      ],
    },
    {
      id: "security-simulation-suite",
      number: "10",
      featured: false,
      explorerCategories: ["Full Stack", "Research", "Open Source"],
      title: "Scraping & Anti-Scraping Simulation",
      subtitle: "Security Study Suite",
      category: "Security Engineering / Full Stack",
      status: "Open Source · Two-Repo Suite",
      summary:
        "A paired educational security suite (`user-directory-app` and `scraper-dashboard-app`) demonstrating automated asynchronous data harvesting against public APIs and how security controls mitigate exposure.",
      stack: ["Next.js 15", "TypeScript", "FastAPI", "MongoDB", "HTTPX", "Recharts"],
      caseStudy: {
        problem:
          "Understanding data-exposure risks in public API directories requires observing automated scraping mechanics alongside target system architecture.",
        solution:
          "Built both a simulated LinkedIn-style target directory (`user-directory-app`) and an async crawler analytics dashboard (`scraper-dashboard-app`) to study exposure and defense controls.",
        implementation:
          "FastAPI + Motor async MongoDB backends paired with Next.js 15 App Router, Recharts telemetry, and Framer Motion UI.",
        choices:
          "Separating target and attacker services mirrors real-world network boundaries for controlled security evaluation.",
        outcome:
          "Documented two-repository engineering study on API exposure and anti-scraping defense.",
      },
      links: [
        { label: "Target Directory Repo", url: "https://github.com/thisismugil/user-directory-app" },
        { label: "Scraper Dashboard Repo", url: "https://github.com/thisismugil/scraper-dashboard-app" },
      ],
    },
    {
      id: "ihub-hackathon",
      number: "11",
      featured: false,
      explorerCategories: ["Artificial Intelligence", "Research", "Open Source"],
      title: "iHub Hackathon Pipelines",
      subtitle: "Document & Transcript Extraction",
      category: "Research / Prototyping",
      status: "Open Source · Jupyter Notebook",
      summary:
        "Prototyping notebooks (`pdf_converter.ipynb` and `youtube_transcripter.ipynb`) created for rapid document and media-to-text ingestion workflows.",
      stack: ["Python", "Jupyter Notebook", "PDF Extraction", "Transcripts"],
      caseStudy: {
        problem:
          "Early-stage AI knowledge workflows require fast experimentation on unstructured PDFs and video transcripts before production API packaging.",
        solution:
          "Authored focused Jupyter notebooks to validate PDF conversion and YouTube transcript extraction pipelines.",
        implementation:
          "Python notebook prototypes preserved in the public `ihub_hackathon` repository.",
        choices:
          "Notebooks enabled rapid iterative inspection of extracted text quality during hackathon constraints.",
        outcome:
          "Reusable extraction groundwork informing later RAG ingestion workflows.",
      },
      links: [
        { label: "GitHub Repository", url: "https://github.com/thisismugil/ihub_hackathon" },
      ],
    },
  ],

  experience: [
    {
      index: "01",
      organization: "EY",
      role: "Technology Risk Analyst",
      linkedinNote: "Listed as Analyst 1 on LinkedIn",
      period: "July 2026 – Present",
      location: "Coimbatore, India",
      current: true,
      highlights: [
        "Working across technology risk, Financial Audit IT (FAIT), IT General Controls (ITGC), and IT Application Controls (ITAC).",
        "Assessed technology and IT risks across business processes and applications.",
        "Supported IT control evaluation, ITGC/ITAC testing, compliance documentation, audit readiness, and technology governance activities.",
      ],
    },
    {
      index: "02",
      organization: "Skyroot Solutions",
      role: "Freelance Software Associate",
      period: "August 2025 – June 2026",
      location: "Remote",
      current: false,
      highlights: [
        "Developed Python backend services using FastAPI and frontend applications using React and Next.js.",
        "Contributed to full-stack web solutions in a remote engineering environment.",
      ],
    },
    {
      index: "03",
      organization: "Independent Development",
      role: "Self-Employed",
      linkedinNote: "Listed separately on LinkedIn (Aug 2025 – Present)",
      period: "August 2025 – Present",
      location: "Coimbatore, Tamil Nadu, India",
      current: true,
      highlights: [
        "Independent AI engineering, full-stack prototyping, and open-source development across RAG governance, MCP servers, and learning platforms.",
      ],
    },
    {
      index: "04",
      organization: "SNS Innovation Hub",
      role: "Software Engineering Intern",
      linkedinNote: "Junior Developer Intern on Resume",
      period: "October 2024 – July 2025",
      location: "Coimbatore, India",
      current: false,
      highlights: [
        "Developed and maintained full-stack applications using Python, Django, FastAPI, React, Next.js, MongoDB, and Node.js.",
        "Contributed to frontend development for StartzyAI.",
        "Gained practical exposure to Generative AI and the full software development lifecycle from requirements to deployment.",
      ],
    },
  ],

  // Extensible array: append future articles, open-source releases, research projects, or certifications here.
  credentials: [
    {
      index: "01",
      type: "JOURNAL PUBLICATION",
      title: "AI-Powered Automated Scrum Master with Agile Project Management",
      meta: "Published Research · Agentic Agile Automation",
      detail:
        "Research publication exploring LLM-driven user story generation, sprint planning, task allocation, and automated daily stand-up workflows.",
      status: "Published",
    },
    {
      index: "02",
      type: "CERTIFICATION",
      title: "Salesforce Certified Agentforce Specialist",
      meta: "Salesforce · Verified on Resume & LinkedIn",
      detail:
        "Certification validating expertise in configuring, grounding, and governing autonomous AI agents within enterprise workflows.",
      status: "Certified",
    },
    {
      index: "03",
      type: "CERTIFICATION",
      title: "AI Governance",
      meta: "LinkedIn Certifications",
      detail:
        "Formal credential focused on responsible AI principles, AI risk management, accountability, and trustworthy system governance.",
      status: "Certified",
    },
    {
      index: "04",
      type: "EDUCATION",
      title: "B.Tech in Artificial Intelligence and Machine Learning",
      meta: "SNS College of Technology, Coimbatore · 2022–2026",
      detail:
        "Graduated with a CGPA of 8.3, specializing in machine learning, generative AI, retrieval systems, and full-stack software engineering.",
      status: "CGPA 8.3",
    },
    {
      index: "05",
      type: "LANGUAGE ACHIEVEMENT",
      title: "Eight Levels of Hindi Proficiency Examinations",
      meta: "Completed 8 Levels · Verified on Resume",
      detail:
        "Completed all eight progressive levels of formal Hindi language proficiency examinations.",
      status: "8 Levels",
    },
  ],

  milestones: [
    {
      index: "01",
      badge: "EY",
      icon: "lucide:shield-check",
      title: "Technology Risk Analyst at EY",
      period: "July 2026 – Present",
      context: "Coimbatore, India · FAIT, ITGC, ITAC & Technology Governance",
      summary:
        "Operating at the intersection of technology risk, IT control evaluation, audit readiness, and governance across enterprise business processes and applications.",
    },
    {
      index: "02",
      badge: "B.TECH",
      icon: "lucide:graduation-cap",
      title: "B.Tech in Artificial Intelligence and Machine Learning",
      period: "2022 – 2026",
      context: "SNS College of Technology, Coimbatore · CGPA: 8.3",
      summary:
        "Completed undergraduate engineering in AI & ML while building production-oriented RAG systems, multi-agent pipelines, and full-stack web applications.",
    },
    {
      index: "03",
      badge: "SFDC",
      icon: "lucide:award",
      title: "Salesforce Certified Agentforce Specialist",
      period: "Certification",
      context: "Enterprise AI Agents & Orchestration",
      summary:
        "Earned the Salesforce Agentforce Specialist credential alongside formal AI Governance training to bridge autonomous AI capabilities with enterprise controls.",
    },
    {
      index: "04",
      badge: "PAPER",
      icon: "lucide:book-open",
      title: "Published research on AI-powered Agile Project Management",
      period: "Journal Publication",
      context: "AI-Powered Automated Scrum Master with Agile Project Management",
      summary:
        "Published research applying Gemini AI, LangGraph, and LangChain to automate user story authoring, sprint planning, task assignment, and stand-up workflows.",
    },
    {
      index: "05",
      badge: "iHUB",
      icon: "lucide:code-2",
      title: "Software engineering internship at SNS Innovation Hub",
      period: "October 2024 – July 2025",
      context: "Coimbatore, India · Full Stack & Generative AI",
      summary:
        "Built and maintained full-stack applications with Python, Django, FastAPI, React, Next.js, and MongoDB, including frontend engineering contributions to StartzyAI.",
    },
  ],

  githubFallback: {
    profile: {
      login: "thisismugil",
      name: "Mugilan",
      bio: "Software Developer",
      location: "coimbatore",
      public_repos: 19,
      followers: 9,
      following: 7,
      html_url: "https://github.com/thisismugil",
    },
    repos: [
      {
        name: "RagGovern",
        description:
          "Assess retrieval-augmented generation systems locally, test quality and governance controls, and export evidence-backed remediation plans for CI.",
        language: "Python",
        stargazers_count: 0,
        forks_count: 0,
        fork: false,
        html_url: "https://github.com/thisismugil/RagGovern",
        updated_at: "2026-11-30T06:00:51Z",
      },
      {
        name: "Capstone",
        description:
          "Research Paper Answer Bot — RAG chatbot over GenAI/LLM papers using FastAPI, PostgreSQL/pgvector, React, and NVIDIA NIM.",
        language: "Python",
        stargazers_count: 0,
        forks_count: 1,
        fork: false,
        html_url: "https://github.com/thisismugil/Capstone",
        updated_at: "2026-07-26T07:57:13Z",
      },
      {
        name: "enterpriseGPT-rag",
        description:
          "RAG microservice over policies, compliance standards, and rules using FastAPI, Neon pgvector, and NVIDIA NIM.",
        language: "Python",
        stargazers_count: 0,
        forks_count: 0,
        fork: false,
        html_url: "https://github.com/thisismugil/enterpriseGPT-rag",
        updated_at: "2026-07-02T17:18:21Z",
      },
      {
        name: "enterpriseGPT-Frontend",
        description:
          "Next.js 14 App Router chat UI with BFF API route connecting to the EnterpriseGPT RAG microservice.",
        language: "TypeScript",
        stargazers_count: 0,
        forks_count: 0,
        fork: false,
        html_url: "https://github.com/thisismugil/enterpriseGPT-Frontend",
        updated_at: "2026-07-02T17:17:34Z",
      },
      {
        name: "cric-mcp",
        description:
          "Model Context Protocol (MCP) server for daily cricket updates built with Python, FastAPI, Redis, and PostgreSQL.",
        language: "Python",
        stargazers_count: 0,
        forks_count: 0,
        fork: false,
        html_url: "https://github.com/thisismugil/cric-mcp",
        updated_at: "2026-06-23T18:29:10Z",
      },
      {
        name: "Edu-Tech",
        description:
          "A full-stack EdTech platform with AI-powered course generation, built with Next.js, MongoDB, and Google Gemini / NVIDIA Llama 3.3.",
        language: "TypeScript",
        stargazers_count: 0,
        forks_count: 0,
        fork: false,
        html_url: "https://github.com/thisismugil/Edu-Tech",
        updated_at: "2026-04-01T09:12:55Z",
      },
      {
        name: "course-buz",
        description: "Full-stack course platform with Django REST Framework and React + Tailwind CSS.",
        language: "JavaScript",
        stargazers_count: 1,
        forks_count: 0,
        fork: false,
        html_url: "https://github.com/thisismugil/course-buz",
        updated_at: "2026-01-12T08:11:20Z",
      },
      {
        name: "Agentic-AI",
        description: "Multi-agent financial and web search workflow using Phidata and Groq.",
        language: "Python",
        stargazers_count: 1,
        forks_count: 0,
        fork: false,
        html_url: "https://github.com/thisismugil/Agentic-AI",
        updated_at: "2025-10-03T09:28:20Z",
      },
      {
        name: "scraper-dashboard-app",
        description:
          "Educational security study simulating automated API harvesting with Next.js 15, FastAPI, and MongoDB.",
        language: "TypeScript",
        stargazers_count: 0,
        forks_count: 0,
        fork: false,
        html_url: "https://github.com/thisismugil/scraper-dashboard-app",
        updated_at: "2026-06-21T16:19:13Z",
      },
      {
        name: "user-directory-app",
        description:
          "Simulated target professional directory built with Next.js 15, FastAPI, and MongoDB for anti-scraping research.",
        language: "TypeScript",
        stargazers_count: 0,
        forks_count: 0,
        fork: false,
        html_url: "https://github.com/thisismugil/user-directory-app",
        updated_at: "2026-06-17T17:03:21Z",
      },
      {
        name: "TecBee",
        description:
          "A small Python utility collection for automating LinkedIn posts and extracting LinkedIn URNs.",
        language: "Python",
        stargazers_count: 0,
        forks_count: 0,
        fork: false,
        html_url: "https://github.com/thisismugil/TecBee",
        updated_at: "2026-01-12T08:09:25Z",
      },
      {
        name: "ihub_hackathon",
        description: "Hackathon notebooks for PDF conversion and YouTube transcript extraction.",
        language: "Jupyter Notebook",
        stargazers_count: 0,
        forks_count: 0,
        fork: false,
        html_url: "https://github.com/thisismugil/ihub_hackathon",
        updated_at: "2024-09-24T12:06:26Z",
      },
    ],
  },
};
