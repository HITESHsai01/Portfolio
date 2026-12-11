export interface ContactLink {
  label: string;
  href: string;
  value: string;
  isPlaceholder: boolean;
}

export interface Profile {
  name: string;
  roleLine: string;
  headline: string;
  avatarUrl: string;
  institution: string;
  degree: string;
  educationPeriod: string;
  cgpa: string;
  graduationYear: string;
  location: string;
  phone: string;
  careerTargets: string[];
  aboutParagraphs: string[];
  contacts: {
    github: ContactLink;
    linkedin: ContactLink;
    email: ContactLink;
    resume: ContactLink;
  };
}

export interface ArchitectureStep {
  stage: string;
  component: string;
  detail: string;
}

export interface DeepDiveSection {
  title: string;
  content: string;
}

export interface ChallengeSolution {
  challenge: string;
  solution: string;
}

export interface Project {
  slug: string;
  title: string;
  category: string;
  shortDescription: string;
  problemStatement: string;
  objective: string;
  architectureSummary: string;
  architectureSteps: ArchitectureStep[];
  techStack: string[];
  contribution: string;
  implementationDetails: DeepDiveSection[];
  challengesAndSolutions: ChallengeSolution[];
  resultsAndLimitations: {
    results: string[];
    limitations: string[];
  };
  githubUrl?: string;
  githubIsPlaceholder?: boolean;
  liveDemoUrl?: string;
}

export interface ExperienceItem {
  company: string;
  role: string;
  duration: string;
  location: string;
  summary: string;
  highlights: string[];
  technologies: string[];
}

export interface SkillCategory {
  category: string;
  skills: string[];
}

export interface CertificationItem {
  name: string;
  issuer: string;
  type: "Certification" | "Achievement";
  date?: string;
  credentialId?: string;
  verificationUrl?: string;
  note?: string;
}

export const profile: Profile = {
  name: "Hitesh Sai B",
  roleLine: "AI/ML Engineer | Applied AI | LLM Systems",
  headline:
    "Building practical AI systems through machine learning, intelligent automation, and LLM-powered applications.",
  avatarUrl: "/images/hitesh-sai.jpg",
  institution: "VIT Bhopal University",
  degree: "B.Tech in Computer Science and Engineering (AI/ML)",
  educationPeriod: "Aug 2023 – May 2027",
  cgpa: "8.37/10.0",
  graduationYear: "2027",
  location: "India",
  phone: "+91 74182 04802",
  careerTargets: [
    "AI/ML Engineer",
    "Applied AI Engineer",
    "Generative AI Engineer",
    "AI Systems Engineer",
    "LLM Engineer",
  ],
  aboutParagraphs: [
    "I am a B.Tech Computer Science and Engineering student at VIT Bhopal, expecting to graduate in 2027. My work focuses on machine learning, deep learning, natural language processing, reinforcement learning, generative AI, retrieval-augmented generation (RAG), and AI systems engineering.",
    "I approach engineering by building end-to-end prototypes that pair model behavior with deterministic validation, clean data pipelines, and measurable evaluation rather than relying on black-box wrappers.",
  ],
  contacts: {
    github: {
      label: "GitHub",
      href: "https://github.com/HITESHsai01",
      value: "github.com/HITESHsai01",
      isPlaceholder: false,
    },
    linkedin: {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/hiteshsaib101",
      value: "linkedin.com/in/hiteshsaib101",
      isPlaceholder: false,
    },
    email: {
      label: "Email",
      href: "mailto:hiteshsai123789@gmail.com",
      value: "hiteshsai123789@gmail.com",
      isPlaceholder: false,
    },
    resume: {
      label: "Resume",
      href: "/resume",
      value: "View / Print Resume",
      isPlaceholder: true,
    },
  },
};

export const projects: Project[] = [
  {
    slug: "policy-aware-sql-auditor",
    title: "Policy-Aware SQL Auditor",
    category: "AI Systems & Security Tooling",
    shortDescription:
      "A security-focused SQL auditing system combining SQLGlot AST parsing, deterministic policy guardrails, LLM-assisted review, and read-only SQLite execution.",
    problemStatement:
      "LLM-generated and user-submitted SQL queries can introduce destructive operations, unauthorized table access, or malformed syntax if executed directly against a database without structural inspection.",
    objective:
      "Build a pre-execution auditing pipeline that parses SQL into an Abstract Syntax Tree (AST), enforces deterministic security policies, provides optional LLM-assisted explanations, and safely tests approved queries against a read-only SQLite sandbox.",
    architectureSummary:
      "Incoming SQL queries pass through a SQLGlot parser to construct an AST, which is traversed by a rule-based policy engine before any execution. Flagged or audited queries can be reviewed via Gemini or Ollama and optionally run in a read-only SQLite connection, with results surfaced in a Streamlit dashboard.",
    architectureSteps: [
      {
        stage: "01",
        component: "SQLGlot AST Parser",
        detail: "Tokenizes and parses raw SQL into a dialect-aware Abstract Syntax Tree.",
      },
      {
        stage: "02",
        component: "Policy Engine",
        detail: "Traverses AST nodes to enforce allowlists, statement types, and structural rules.",
      },
      {
        stage: "03",
        component: "LLM Review (Gemini / Ollama)",
        detail: "Generates natural-language risk explanations and remediation suggestions.",
      },
      {
        stage: "04",
        component: "Read-Only SQLite Sandbox",
        detail: "Executes compliant SELECT queries using URI mode=ro to block mutations.",
      },
      {
        stage: "05",
        component: "Streamlit Dashboard",
        detail: "Displays AST diagnostics, policy verdicts, and query execution output.",
      },
    ],
    techStack: [
      "Python",
      "SQLGlot",
      "SQL AST Parsing",
      "Gemini / Ollama",
      "SQLite (Read-Only)",
      "Streamlit",
      "Automated Tests",
    ],
    contribution:
      "Designed and implemented the end-to-end auditing pipeline, including the SQLGlot AST traversal rules, policy validation logic, Gemini/Ollama integration, read-only SQLite execution wrapper, Streamlit interface, and automated test and benchmark suite.",
    implementationDetails: [
      {
        title: "How SQL Parsing & AST Analysis Work",
        content:
          "Raw SQL strings are parsed with SQLGlot into a structured Abstract Syntax Tree. Unlike regex or keyword matching—which can be bypassed with comments, aliases, or nested subqueries—AST traversal inspects exact syntactic nodes (such as SELECT, DROP, UNION, JOIN, or table identifiers) regardless of formatting.",
      },
      {
        title: "Policy Validation Engine",
        content:
          "The policy validator walks the parsed AST to check statement types, restricted clauses, and table/column constraints against explicit rules. Queries violating policy constraints are rejected deterministically before reaching the database layer.",
      },
      {
        title: "Where LLM Assistance Is Used",
        content:
          "Gemini and local Ollama models are used as a secondary analysis layer to explain why a query triggered a policy rule and suggest safer rewrites. Access control decisions remain deterministic in the AST policy engine rather than relying on the LLM.",
      },
      {
        title: "Read-Only Execution & Dashboard",
        content:
          "Queries that pass policy checks can be executed against SQLite opened in read-only URI mode (?mode=ro) as a defense-in-depth safeguard. The Streamlit dashboard surfaces the parsed structure, policy status, LLM explanation, and query output.",
      },
      {
        title: "Testing Methodology",
        content:
          "Automated tests and benchmarks verify parser behavior, policy enforcement across benign and unsafe query patterns, and latency/behavior across different query structures.",
      },
    ],
    challengesAndSolutions: [
      {
        challenge:
          "Keyword-based filters produce false positives on column names or miss obfuscated nested queries.",
        solution:
          "Replaced string matching with SQLGlot AST node inspection so nested CTEs, subqueries, and aliases are evaluated structurally.",
      },
      {
        challenge:
          "LLM responses are non-deterministic and cannot be trusted as the sole security gate.",
        solution:
          "Kept enforcement strictly deterministic in Python policy rules and scoped LLM usage to human-readable explanations and review assistance.",
      },
    ],
    resultsAndLimitations: {
      results: [
        "Built a working pre-execution SQL inspection pipeline with AST-level policy checks, optional Gemini/Ollama analysis, read-only SQLite execution, and a Streamlit UI.",
        "Included automated tests and benchmarks in the repository to validate rule behavior.",
      ],
      limitations: [
        "Does not guarantee complete SQL injection prevention or production-grade database security.",
        "Policy coverage depends on defined AST rules and SQLGlot dialect parsing support; runtime DB authorization and parameterized queries remain essential in production.",
      ],
    },
    githubUrl: "https://github.com/HITESHsai01/policy-aware-sql-auditor",
    githubIsPlaceholder: false,
  },
  {
    slug: "smartpark",
    title: "SmartPark",
    category: "Full-Stack Systems & Geospatial Routing",
    shortDescription:
      "A role-based parking management application built with Next.js, PostgreSQL, Prisma, Leaflet, and OSRM for tracking slot states and navigating drivers.",
    problemStatement:
      "Managing shared parking facilities requires coordinating multiple user types while keeping slot availability states consistent and helping drivers navigate to available spots.",
    objective:
      "Develop a full-stack parking management system supporting role-based workflows, structured slot state transitions, interactive map visualization, and route guidance.",
    architectureSummary:
      "A Next.js application backed by PostgreSQL and Prisma ORM manages users across four roles and tracks parking slots across three states. Leaflet renders facility locations and slot availability, while OSRM computes driving routes.",
    architectureSteps: [
      {
        stage: "01",
        component: "Next.js App & API",
        detail: "Handles UI views and role-scoped server/API operations.",
      },
      {
        stage: "02",
        component: "Prisma + PostgreSQL",
        detail: "Models users, roles, parking lots, and slot state transitions.",
      },
      {
        stage: "03",
        component: "Leaflet Map Layer",
        detail: "Displays parking locations and real-time slot state indicators.",
      },
      {
        stage: "04",
        component: "OSRM Routing",
        detail: "Provides turn-by-turn route geometry from driver location to parking.",
      },
      {
        stage: "05",
        component: "Railway Hosting",
        detail: "Configured for PostgreSQL and application deployment.",
      },
    ],
    techStack: [
      "Next.js",
      "PostgreSQL",
      "Prisma",
      "Leaflet",
      "OSRM",
      "Railway",
    ],
    contribution:
      "Implemented the relational database schema with Prisma, role-based access workflows, parking slot state management, and Leaflet/OSRM map and routing integration.",
    implementationDetails: [
      {
        title: "Database Design & Parking State Model",
        content:
          "Designed PostgreSQL tables via Prisma to model users, parking facilities, and individual slots. Each slot maintains an explicit state enum—FREE, RESERVED, or OCCUPIED—to prevent ambiguous availability.",
      },
      {
        title: "Role-Based Access Control",
        content:
          "Structured permissions around four distinct roles: DRIVER (discover and reserve slots), GUARD (verify entry/exit and update occupancy), OWNER (manage facility inventory), and ADMIN (system-wide oversight).",
      },
      {
        title: "Map & Routing Integration",
        content:
          "Integrated React-Leaflet for interactive map rendering and facility markers, dynamically importing heavy mapping libraries with server-side rendering disabled to optimize initial page load, paired with OSRM (Open Source Routing Machine) to calculate routes from a driver's position to a selected parking facility.",
      },
    ],
    challengesAndSolutions: [
      {
        challenge:
          "Preventing conflicting slot updates when drivers reserve slots while guards update physical occupancy.",
        solution:
          "Enforced explicit state transitions (FREE, RESERVED, OCCUPIED) at the database/API layer with role-scoped update permissions.",
      },
      {
        challenge:
          "Coordinating geospatial coordinates between the database schema, Leaflet markers, and OSRM routing endpoints.",
        solution:
          "Standardized coordinate storage and built a clean client-side map wrapper to fetch and render OSRM route polylines.",
      },
    ],
    resultsAndLimitations: {
      results: [
        "Implemented core multi-role workflows (DRIVER, ADMIN, GUARD, OWNER) and state tracking (FREE, RESERVED, OCCUPIED) with map and OSRM routing support.",
      ],
      limitations: [
        "Intended as a software engineering project; does not include physical IoT sensor hardware integration or verified production adoption metrics.",
        "OSRM routing relies on external/public routing service availability unless self-hosted.",
      ],
    },
    githubUrl: "https://github.com/HITESHsai01/smart-park",
    githubIsPlaceholder: false,
  },
  {
    slug: "snakeai",
    title: "SnakeAI",
    category: "Reinforcement Learning",
    shortDescription:
      "A reinforcement learning agent trained with Double Dueling DQN and LiDAR-inspired directional sensing to navigate the Snake environment.",
    problemStatement:
      "Standard grid-based Snake environments require agents to avoid self-collision and walls while planning paths toward food over increasingly constrained board states.",
    objective:
      "Train a deep reinforcement learning agent using Double Dueling Deep Q-Networks (DQN) and compact directional state sensing to learn collision avoidance and food-seeking policies.",
    architectureSummary:
      "The agent observes its surroundings through LiDAR-inspired directional rays and food-direction features, selects discrete movement actions via a Dueling Q-network, and updates weights using Double DQN target decoupling and experience replay.",
    architectureSteps: [
      {
        stage: "01",
        component: "Snake Environment",
        detail: "Simulates grid dynamics, food spawning, collisions, and step rewards.",
      },
      {
        stage: "02",
        component: "LiDAR-Inspired Sensing",
        detail: "Casts directional rays to encode obstacle distances and food alignment.",
      },
      {
        stage: "03",
        component: "Dueling Network",
        detail: "Separates state-value V(s) and action-advantage A(s, a) streams.",
      },
      {
        stage: "04",
        component: "Double DQN Update",
        detail: "Decouples action selection and evaluation to reduce Q-value overestimation.",
      },
    ],
    techStack: [
      "Python",
      "PyTorch",
      "Reinforcement Learning",
      "Double Dueling DQN",
      "LiDAR-Inspired Sensing",
    ],
    contribution:
      "Built the Snake simulation environment, engineered the eight-direction LiDAR-inspired raycasting state representation and reward shaping, and implemented the Double Dueling DQN training loop in PyTorch.",
    implementationDetails: [
      {
        title: "Agent, Environment & Action Space",
        content:
          "The agent interacts with a custom Python grid environment at discrete timesteps. The action space consists of relative or cardinal movement directions that steer the snake without allowing immediate 180-degree reversal.",
      },
      {
        title: "LiDAR-Inspired State Representation",
        content:
          "Instead of feeding raw pixel frames—which increases sample complexity—the agent uses an eight-direction LiDAR-inspired raycasting system with normalized distance inputs to walls and body segments alongside relative food coordinates.",
      },
      {
        title: "Reward Design",
        content:
          "Reward shaping provides positive reward on food collection, negative penalty on wall or self-collision, and small step-level signals to discourage aimless looping.",
      },
      {
        title: "Double Dueling DQN Architecture",
        content:
          "The Dueling architecture splits the network head into a scalar state-value stream V(s) and an advantage stream A(s, a), improving learning when action choices have similar values. Double DQN uses the online network to select the next greedy action and the target network to evaluate it, mitigating maximization bias.",
      },
      {
        title: "Training Methodology",
        content:
          "Trained across episodic rollouts using an epsilon-greedy exploration schedule, experience replay buffer sampling, and periodic target network synchronization.",
      },
    ],
    challengesAndSolutions: [
      {
        challenge:
          "Q-learning agents can overestimate action values and get trapped in repetitive loops.",
        solution:
          "Combined Double DQN target evaluation with Dueling value-advantage decomposition and step/timeout penalties.",
      },
      {
        challenge:
          "High-dimensional raw grid inputs slow down convergence for a lightweight RL setup.",
        solution:
          "Used compact LiDAR-inspired directional sensing vectors to capture local hazard geometry efficiently.",
      },
    ],
    resultsAndLimitations: {
      results: [
        "Reached a best score of 32, averaging about 12 over a 50-game training window, using a Double Dueling DQN agent in PyTorch.",
        "Made agent behavior and training progress observable by rendering LiDAR rays in-game and plotting live score curves.",
      ],
      limitations: [
        "Local directional sensing does not encode full global board topology, which can limit long-horizon space-filling strategies when the snake grows very long.",
      ],
    },
    githubUrl: "https://github.com/HITESHsai01",
    githubIsPlaceholder: true,
  },
  {
    slug: "knee-osteoarthritis-classification",
    title: "Knee Osteoarthritis Classification",
    category: "Computer Vision & Explainable AI",
    shortDescription:
      "A deep learning image classification pipeline using Xception and Grad-CAM to grade knee osteoarthritis severity from X-ray images with visual explanations.",
    problemStatement:
      "Automated grading of knee osteoarthritis from radiographs requires models that not only classify severity grades but also highlight the anatomical regions driving predictions.",
    objective:
      "Fine-tune an Xception convolutional neural network for knee osteoarthritis image classification and integrate Grad-CAM to visualize spatial attention over joint spaces.",
    architectureSummary:
      "Preprocessed knee X-ray images are passed into an Xception backbone with a classification head. During inference, Grad-CAM extracts gradients from the final convolutional layer to produce class-discriminative heatmaps.",
    architectureSteps: [
      {
        stage: "01",
        component: "Image Preprocessing",
        detail: "Resizing, normalization, and augmentation of knee radiograph inputs.",
      },
      {
        stage: "02",
        component: "Xception Backbone",
        detail: "Depthwise separable convolutions extract multi-scale radiographic features.",
      },
      {
        stage: "03",
        component: "Classification Head",
        detail: "Outputs predicted osteoarthritis severity grade probabilities.",
      },
      {
        stage: "04",
        component: "Grad-CAM Overlay",
        detail: "Generates spatial heatmaps highlighting influential joint regions.",
      },
    ],
    techStack: [
      "Python",
      "Deep Learning",
      "Xception",
      "Grad-CAM",
      "Streamlit",
      "Image Classification",
    ],
    contribution:
      "Implemented the preprocessing pipeline, Xception-based five-class classification workflow (KL 0–4), class-imbalance and regularization controls, Grad-CAM heatmap visualization, and Streamlit screening interface.",
    implementationDetails: [
      {
        title: "Dataset & Preprocessing",
        content:
          "Radiograph images across five Kellgren-Lawrence severity grades (KL 0–4) are standardized via resizing, pixel intensity normalization, and training-time data augmentation. Class imbalance and overfitting were addressed using class weights, dropout, and early stopping.",
      },
      {
        title: "Model Architecture & Training",
        content:
          "Fine-tuned an Xception convolutional neural network—which uses depthwise separable convolutions to learn spatial and cross-channel features efficiently—for five-class knee osteoarthritis grading.",
      },
      {
        title: "Grad-CAM Explainability & Streamlit UI",
        content:
          "Gradient-weighted Class Activation Mapping (Grad-CAM) highlights the X-ray regions influencing each prediction. A Streamlit application delivers upload-to-result screening in one interface, displaying predicted severity, confidence, and the Grad-CAM heatmap.",
      },
      {
        title: "Evaluation Metrics",
        content:
          "Achieved 67.10% balanced accuracy on a 1,656-image test set across five-class knee osteoarthritis grading (KL 0–4).",
      },
    ],
    challengesAndSolutions: [
      {
        challenge:
          "Medical imaging models can latch onto scan borders or text markers instead of joint pathology.",
        solution:
          "Applied Grad-CAM overlays to visually audit model attention maps and verify focus on the knee joint region.",
      },
    ],
    resultsAndLimitations: {
      results: [
        "Achieved 67.10% balanced accuracy on a 1,656-image test set in five-class knee osteoarthritis grading (KL 0–4).",
        "Delivered upload-to-result screening in a Streamlit interface showing predicted severity, confidence, and Grad-CAM heatmaps.",
      ],
      limitations: [
        "Strictly an academic/research deep learning project—not clinically validated and not intended for medical diagnosis.",
        "Five-class KL grading remains challenging due to subtle radiographic boundaries between adjacent severity grades.",
      ],
    },
    githubUrl: "https://github.com/HITESHsai01/knee-oa-analysis",
    githubIsPlaceholder: false,
  },
  {
    slug: "sentinelops-ai",
    title: "SentinelOps-AI",
    category: "AI Systems & DevOps Tooling",
    shortDescription:
      "An AI-powered DevOps remediation platform with a FastAPI control plane, SSRF-hardened HTTP health probing, and a React monitoring dashboard.",
    problemStatement:
      "Automated DevOps monitoring and remediation platforms that probe user-configured target URLs risk Server-Side Request Forgery (SSRF) if outbound requests are not validated, and simulated health checks fail to reflect real runtime latency.",
    objective:
      "Build a FastAPI control plane and React dashboard that configure target applications, execute real HTTP health probes with latency tracking, enforce SSRF protections, and validate behavior via an automated test suite.",
    architectureSummary:
      "A React dashboard communicates with a FastAPI REST control plane that validates target endpoints through DNS resolution and IP range checks before running live HTTP health probes and operational workflows.",
    architectureSteps: [
      {
        stage: "01",
        component: "React Dashboard",
        detail: "Configures target applications and displays real-time HTTP probe status and latency.",
      },
      {
        stage: "02",
        component: "FastAPI Control Plane",
        detail: "Exposes REST API endpoints to manage targets, monitor health, and trigger workflows.",
      },
      {
        stage: "03",
        component: "SSRF Validation Layer",
        detail: "Resolves DNS and blocks private, loopback, and cloud-metadata IP ranges.",
      },
      {
        stage: "04",
        component: "Live HTTP Prober",
        detail: "Executes real HTTP health probes and records response latency.",
      },
      {
        stage: "05",
        component: "Validation Test Suite",
        detail: "Covers API endpoints, SSRF security checks, target config, and health probes (19 passing tests).",
      },
    ],
    techStack: [
      "Python",
      "FastAPI",
      "React",
      "REST API",
      "SSRF Protection",
      "Automated Tests",
    ],
    contribution:
      "Role: AI/ML Developer. Developed the FastAPI control plane REST API, implemented SSRF protection with DNS resolution and IP validation, integrated the React dashboard with real HTTP health and latency probing, and built the automated validation suite.",
    implementationDetails: [
      {
        title: "FastAPI Control Plane",
        content:
          "Built a FastAPI-based control plane to configure target applications, monitor runtime health, and trigger operational workflows through structured REST API endpoints.",
      },
      {
        title: "SSRF Protection & Target Validation",
        content:
          "Strengthened application security by implementing SSRF protection that performs DNS resolution and validates resolved addresses against private, loopback, and cloud-metadata IP ranges before issuing outbound probes.",
      },
      {
        title: "React Dashboard & Live HTTP Probing",
        content:
          "Integrated the React frontend with the FastAPI backend, replacing simulated target-health checks with real HTTP probes and response-latency monitoring.",
      },
      {
        title: "Automated Validation Suite",
        content:
          "Built an automated validation suite covering API endpoints, SSRF security checks, target configuration, and health-probe scenarios, with 19 reported passing tests.",
      },
    ],
    challengesAndSolutions: [
      {
        challenge:
          "Allowing user-configured target URLs for health probing introduces SSRF exposure to internal or cloud-metadata endpoints.",
        solution:
          "Added DNS resolution and IP validation in the control plane to reject private, loopback, and cloud-metadata IP addresses prior to probing.",
      },
      {
        challenge:
          "Simulated health checks do not surface actual endpoint availability or latency regressions.",
        solution:
          "Replaced mock checks with live HTTP probes in FastAPI and wired response-latency metrics directly into the React dashboard.",
      },
    ],
    resultsAndLimitations: {
      results: [
        "Replaced simulated health checks with live HTTP probing and response-latency monitoring across the React + FastAPI stack.",
        "Verified API endpoints, security checks, target configuration, and health-probe scenarios with 19 reported passing tests.",
      ],
      limitations: [
        "Application-layer DNS/IP validation should be paired with network-level egress controls in production environments to mitigate DNS rebinding.",
      ],
    },
    githubUrl: "https://github.com/HITESHsai01",
    githubIsPlaceholder: true,
  },
];

export const experiences: ExperienceItem[] = [
  {
    company: "PPKG & Co. Chartered Accountants",
    role: "AI Automation Developer Intern",
    duration: "May 2026 – Jul 2026",
    location: "Hyderabad, India",
    summary:
      "Built and deployed an Expense Automation & OCR Pipeline using Python, Telegram Bot, Google Gemini Vision API, Google Drive & Sheets, and OAuth 2.0.",
    highlights: [
      "Automated manual expense entry that took an estimated 3–5 hours daily by building and deploying a Telegram bot for multi-company workflows.",
      "Converted scanned bank statements and receipts into structured financial data by integrating Google's Gemini Vision API into an OCR pipeline.",
      "Centralized financial records and reporting by integrating Google Drive and Sheets for automated data storage and retrieval.",
      "Protected financial workflows with OAuth 2.0 authentication and encryption-based safeguards; deployed and maintained the application on a Windows Server.",
    ],
    technologies: [
      "Python",
      "Telegram Bot",
      "Gemini Vision API",
      "Google Drive & Sheets",
      "OAuth 2.0",
    ],
  },
];

export const skillCategories: SkillCategory[] = [
  {
    category: "Programming",
    skills: ["Python", "JavaScript", "Java (Beginner)", "C++ (Beginner)"],
  },
  {
    category: "AI / ML",
    skills: [
      "PyTorch",
      "Machine Learning",
      "Deep Learning (CNNs)",
      "NLP",
      "Reinforcement Learning",
      "Neural Networks",
      "Generative AI",
      "LLM Applications",
      "Local LLMs",
      "RAG",
    ],
  },
  {
    category: "Data & Databases",
    skills: ["SQL", "PostgreSQL", "MongoDB", "Pandas", "Data Processing", "ETL Fundamentals"],
  },
  {
    category: "Development & Tools",
    skills: [
      "React",
      "Next.js",
      "Streamlit",
      "FastAPI",
      "Node.js",
      "Prisma",
      "Drizzle ORM",
      "Git",
      "GitHub",
      "Claude Code",
    ],
  },
];

export const certifications: CertificationItem[] = [
  {
    name: "Applied Machine Learning in Python",
    issuer: "University of Michigan (Coursera)",
    type: "Certification",
    date: "Issued Dec 2025",
    credentialId: "4XAER8ANVHRU",
    verificationUrl:
      "https://www.coursera.org/account/accomplishments/certificate/88PP9RLMEXE9",
  },
  {
    name: "Claude Code in Action",
    issuer: "Anthropic",
    type: "Certification",
    date: "Issued Mar 2026",
    credentialId: "6hyv5mjy2tk4",
  },
  {
    name: "Introduction to Generative AI",
    issuer: "Google Cloud",
    type: "Certification",
    date: "Issued Aug 2023",
  },
  {
    name: "SIH 2025 Internal Finalist",
    issuer: "Smart India Hackathon (VIT Bhopal)",
    type: "Achievement",
    note: "Advanced among leading teams with a four-member team on a Government of Kerala problem statement during a 48-hour sprint.",
  },
];
