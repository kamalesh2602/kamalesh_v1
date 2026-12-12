export const projects = [
  {
    title: "Community Connect",
    slug: "community-connect",

    shortDescription:
      "Requirement-driven platform connecting NGOs and volunteers.",

    overview:
      "Community Connect is a MERN-stack platform that connects NGOs with volunteers through a requirement-driven system. NGOs post real-time requirements and volunteers can discover, donate, or directly communicate to help.",

    problem:
      "Many NGO platforms focus on listing organizations rather than highlighting urgent needs. Volunteers often struggle to discover where they can make the biggest impact.",

    solution:
      "A requirement-centric platform where NGOs post needs and volunteers receive updates, donate, communicate, and track contributions through a unified experience.",

    features: [
      "Volunteer, NGO and Admin authentication",
      "Requirement feed",
      "NGO verification system",
      "Follow NGOs",
      "Donation system using Razorpay",
      "Volunteer-NGO chat",
      "Notifications for new requirements",
      "Activity tracking",
    ],

    challenges: [
      "Implementing role-based authentication",
      "Managing NGO verification workflows",
      "Integrating Razorpay payments",
      "Designing requirement-driven architecture",
    ],

    learnings: [
      "JWT authentication",
      "Role-based access control",
      "Payment gateway integration",
      "REST API development",
      "MongoDB schema design",
    ],

    tech: [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "JWT",
      "Razorpay",
    ],

    screenshots: ["/projects/communityconnect/cc1.jpg","/projects/communityconnect/cc2.jpg","/projects/communityconnect/cc3.jpg","/projects/communityconnect/cc4.jpg","/projects/communityconnect/cc5.jpg"],

    image: "/projects/communityconnect/cc1.jpg",

    github: "https://github.com/kamalesh2602/CommunityConnect",
    live: "http://community-connect-pi-ten.vercel.app/",

    featured: true,
  },
  {
  title: "TestForge",
  slug: "testforge",

  shortDescription:
    "AI-powered developer workbench for automated test generation and sandboxed code execution.",

  overview:
    "TestForge is an AI-powered developer workbench that combines static code analysis, AI-generated test cases, and sandboxed code execution. It helps developers generate, edit, and execute test cases across multiple programming languages through an integrated coding environment.",

  problem:
    "Writing comprehensive test cases manually is time-consuming, and developers often need separate tools for code editing, test generation, and execution. Testing code across multiple programming languages also introduces additional complexity.",

  solution:
    "Developed an integrated developer workbench that analyzes source code, generates editable test cases using AI, and executes code in isolated sandbox environments, providing a unified workflow for code testing and validation.",

  features: [
    "Multi-language code editor",
    "AI-powered test case generation",
    "Static code analysis",
    "Editable generated test cases",
    "Sandboxed code execution",
    "Multi-language support (Python, Java, C, C++, JavaScript, Bash, Go, Rust, HTML)",
    "Code formatting",
    "Editor IntelliSense",
    "STDIN support",
    "File upload and download",
    "Keyboard shortcuts",
    "Code persistence",
  ],

  challenges: [
    "Integrating AI-powered test generation",
    "Designing secure sandboxed execution workflows",
    "Supporting multiple programming languages",
    "Integrating frontend and FastAPI backend services",
    "Managing execution results and error handling",
    "Implementing reliable CI/CD workflows",
  ],

  learnings: [
    "React application architecture",
    "FastAPI development",
    "LLM integration",
    "Prompt engineering",
    "Sandboxed code execution",
    "Static code analysis",
    "Multi-language execution environments",
    "Docker integration",
    "CI/CD with GitHub Actions",
  ],

  tech: [
    "React 19",
    "Vite",
    "Tailwind CSS",
    "Monaco Editor",
    "Python",
    "FastAPI",
    "Pydantic",
    "Gemini",
    "OpenRouter",
    "Judge0",
    "Docker",
    "GitHub Actions",
  ],

  screenshots: ["/projects/testforge.png"],

  image: "/projects/testforge.png",

  github: "https://github.com/kamalesh2602/TestForge",
  live: "https://test-forge-ebon.vercel.app/",

  featured: false,
},
  {
    title: "Workforce Management System with RAG",
    slug: "workforce-management-rag",

    shortDescription:
      "Workforce management platform powered by Retrieval-Augmented Generation.",

    overview:
      "A workforce management system featuring intelligent team recommendations, project risk analysis, and an AI-powered project assistant using Retrieval-Augmented Generation.",

    problem:
      "Organizations struggle to allocate resources effectively and identify project risks early using traditional management systems.",

    solution:
      "Combined workforce management with vector search and RAG to recommend team members, analyze project risks, and answer project-related questions.",

    features: [
      "Admin dashboard",
      "Employee portal",
      "Project management",
      "Intelligent team recommendations",
      "Project risk analysis",
      "AI project assistant",
      "FAISS vector search",
      "JWT authentication",
    ],

    challenges: [
      "Integrating Node.js and FastAPI services",
      "Building vector-search workflows",
      "Designing RAG pipelines",
      "Managing multi-service architecture",
    ],

    learnings: [
      "RAG architecture",
      "Vector search",
      "Microservice communication",
      "Recommendation systems",
      "FAISS integration",
    ],

    tech: [
      "React",
      "Node.js",
      "MongoDB",
      "FastAPI",
      "FAISS",
      "SentenceTransformers",
    ],

    screenshots: [],

    image: "",

    github: "https://github.com/kamalesh2602/WorkforceOS",
    live: "",

    featured: false,
  },

  {
    title: "Research Paper Summarizer",
    slug: "research-paper-summarizer",

    shortDescription:
      "RAG-powered system for research paper summarization and analysis.",

    overview:
      "An AI-powered application that summarizes research papers and enables semantic search and contextual question answering using Retrieval-Augmented Generation.",

    problem:
      "Research papers are lengthy and difficult to consume efficiently, making knowledge extraction time-consuming.",

    solution:
      "Built a RAG pipeline that indexes research papers into a vector database and enables summarization and intelligent question answering.",

    features: [
      "PDF ingestion",
      "Research paper summarization",
      "Semantic search",
      "Question answering",
      "Vector embeddings",
      "RAG pipeline",
    ],

    challenges: [
      "Chunking large documents",
      "Managing embedding quality",
      "Vector database integration",
      "Prompt engineering",
    ],

    learnings: [
      "RAG architecture",
      "Vector databases",
      "Embedding models",
      "FastAPI development",
      "LLM integration",
    ],

    tech: [
      "Python",
      "FastAPI",
      "Streamlit",
      "Qdrant",
      "Gemini",
    ],

    screenshots: [],

    image: "",

    github: "https://github.com/kamalesh2602/Research_paper_summarizer-analyzer",
    live: "",

    featured: false,
  },

  {
    title: "WellNest",
    slug: "wellnest",

    shortDescription:
      "Online mental wellness and counselling platform.",

    overview:
      "A platform that enables users to connect with counsellors, schedule appointments, and manage mental wellness services online.",

    problem:
      "Accessing counselling services and scheduling sessions can be inconvenient and fragmented.",

    solution:
      "Provided a centralized platform for counsellor discovery, scheduling, and session management.",

    features: [
      "User authentication",
      "Counsellor profiles",
      "Appointment scheduling",
      "Session management",
    ],

    challenges: [
      "Authentication flows",
      "Appointment management",
      "Frontend-backend integration",
    ],

    learnings: [
      "MERN stack development",
      "REST APIs",
      "Authentication",
      "Database design",
    ],

    tech: [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
    ],

    screenshots: ["/projects/wellnest/w1.jpg","/projects/wellnest/w2.jpg","/projects/wellnest/w3.jpg","/projects/wellnest/w4.jpg"],

    image: "/projects/wellnest/wn.png",

    github: "https://github.com/kamalesh2602/wellnest",
    live: "https://wellnestadl.netlify.app/",

    featured: false,
  },
{
  title: "OSRA – Open-Source Repository Analyzer",
  slug: "osra",

  shortDescription:
    "Machine learning-powered platform for analyzing and clustering open-source GitHub repositories.",

  overview:
    "OSRA (Open-Source Repository Analyzer) is a machine learning-based platform that analyzes GitHub repositories using repository metadata and activity metrics. It applies K-Means clustering to group repositories based on their characteristics, helping users explore patterns and understand similarities across open-source projects.",

  problem:
    "GitHub hosts millions of open-source repositories, making it difficult to analyze repository characteristics, identify patterns, and understand how projects differ based on activity, popularity, growth, and community engagement.",

  solution:
    "Developed a data-driven analysis pipeline that collects GitHub repository metadata, performs data preprocessing and feature engineering, and applies dimensionality reduction and K-Means clustering to identify meaningful repository groups.",

  features: [
    "GitHub repository data collection",
    "Repository metadata analysis",
    "Data cleaning and preprocessing",
    "Feature engineering",
    "Repository activity and popularity analysis",
    "PCA-based dimensionality reduction",
    "K-Means clustering",
    "Clustering performance evaluation",
    "Repository grouping and analysis",
  ],

  challenges: [
    "Collecting and preprocessing repository metadata",
    "Handling missing and inconsistent data",
    "Engineering meaningful repository features",
    "Selecting optimal clustering parameters",
    "Evaluating clustering quality and stability",
    "Integrating the machine learning pipeline with the application",
  ],

  learnings: [
    "Machine learning workflows",
    "Unsupervised learning",
    "K-Means clustering",
    "Principal Component Analysis (PCA)",
    "Feature engineering",
    "Data preprocessing",
    "Clustering evaluation metrics",
    "GitHub API integration",
  ],

  tech: [
    "Python",
    "Scikit-Learn",
    "Pandas",
    "NumPy",
    "PCA",
    "K-Means",
    "GitHub API",
  ],

  screenshots: [],

  image: "/projects/osra.png",

  github: "https://github.com/kamalesh2602/OSRA---Open-Source-Repository-Analyzer",
  live: "https://osra-v1.netlify.app/",

  featured: false,
},

{
  title: "CogniDesk",
  slug: "cognidesk",

  shortDescription:
    "AI-powered workspace for document analysis, semantic search, and Retrieval-Augmented Generation.",

  overview:
    "CogniDesk is an AI workspace that enables users to upload documents, generate embeddings, perform semantic search, and interact with documents through Retrieval-Augmented Generation. The system combines React, FastAPI, Qdrant, and modern AI tooling to create a practical knowledge management platform.",

  problem:
    "Finding relevant information across multiple documents is time-consuming and traditional keyword search often fails to capture semantic meaning.",

  solution:
    "Built a workspace-driven RAG platform that processes documents, generates embeddings, stores vectors in Qdrant, and enables intelligent retrieval and question answering.",

  features: [
    "Workspace management",
    "Document upload",
    "Automatic chunking",
    "Embedding generation",
    "Qdrant vector storage",
    "Semantic search",
    "RAG-powered chat",
    "Dockerized deployment"
  ],

  challenges: [
    "Designing scalable document processing pipelines",
    "Managing vector database integration",
    "Building efficient retrieval workflows",
    "Coordinating React and FastAPI services"
  ],

  learnings: [
    "RAG architecture",
    "Vector databases",
    "Embedding pipelines",
    "FastAPI backend development",
    "Docker deployment"
  ],

  tech: [
    "React",
    "TypeScript",
    "FastAPI",
    "Python",
    "Qdrant",
    "Docker",
    "SentenceTransformers"
  ],

  screenshots: [],
  image: "",

  github: "https://github.com/kamalesh2602/CogniDesk",
  live: "",

  featured: false,
},
{
  title: "LostIt",
  slug: "lostit",

  shortDescription:
    "React Native application for reporting, tracking, and recovering lost and found items.",

  overview:
    "LostIt is a mobile application built using React Native and Expo that helps users report lost items, browse found items, and connect with item owners through a simple and accessible interface.",

  problem:
    "Lost-and-found information is often fragmented across social media, messaging groups, and local communities, making recovery difficult.",

  solution:
    "Created a centralized mobile platform where users can report, discover, and track lost or found items in one place.",

  features: [
    "Lost item reporting",
    "Found item reporting",
    "Item browsing",
    "Search and filtering",
    "Status tracking",
    "Image support",
    "Pull-to-refresh updates",
    "Mobile-first experience"
  ],

  challenges: [
    "Managing mobile state efficiently",
    "Handling image workflows",
    "Designing intuitive mobile UI",
    "Working with Expo and React Native ecosystem"
  ],

  learnings: [
    "React Native development",
    "Expo ecosystem",
    "Mobile navigation",
    "State management",
    "Mobile UI design"
  ],

  tech: [
    "React Native",
    "Expo",
    "Node.js",
    "Express",
    "MongoDB"
  ],

  screenshots: [],
  image: "projects/lostit.png",

  github: "https://github.com/kamalesh2602/LostIt",
  live: "",

  featured: false,
},
];