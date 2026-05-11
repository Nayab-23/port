export type NavigationItem = {
  label: string;
  href: `#${string}`;
};

export type SocialLink = {
  platform: "github" | "linkedin" | "email" | "huggingface";
  label: string;
  href: string;
};

export type ResourceItem = {
  title: string;
  description: string;
  status: string;
  link: string;
};

export type ExperienceItem = {
  role: string;
  company: string;
  location: string;
  dates: string;
  technologies: string[];
  achievements: string[];
  certificateHref?: string;
};

export type ProjectCategory = "software" | "hardware";

export type ProjectAction = {
  label: string;
  href: string;
};

export type ProjectItem = {
  slug: string;
  name: string;
  category: ProjectCategory;
  tag: string;
  summary: string;
  description: string;
  stack: string[];
  highlights: string[];
  actions: ProjectAction[];
};

export type CourseworkItem = {
  label: string;
};

export type EducationItem = {
  years: string;
  school: string;
  location: string;
  description: string;
};

export type SkillGroup = {
  title: string;
  items: string[];
};

type PortfolioData = {
  brand: string;
  navigation: NavigationItem[];
  socialLinks: SocialLink[];
  hero: {
    name: string;
    eyebrow: string;
    headline: string;
    description: string;
    ctaLabel: string;
    ctaHref: `#${string}`;
    resumeLabel: string;
    resumeHref: `#${string}`;
    facts: string[];
    image: {
      src: string;
      alt: string;
    };
  };
  resume: {
    title: string;
    description: string;
    experience: ExperienceItem[];
    education: EducationItem[];
    skillGroups: SkillGroup[];
  };
  projects: {
    title: string;
    description: string;
    items: ProjectItem[];
  };
  contact: {
    title: string;
    description: string;
    currentlySeeking: string;
    openTo: string;
    interests: string[];
    email: string;
    phone: string;
    location: string;
    formTitle: string;
    note: string;
  };
  footer: {
    text: string;
  };
};

export const portfolioData: PortfolioData = {
  brand: "Nayab Hossain",
  navigation: [
    { label: "About", href: "#home" },
    { label: "Resume", href: "#resume" },
    { label: "Projects", href: "#projects" },
    { label: "Contact", href: "#contact" },
  ],
  socialLinks: [
    {
      platform: "linkedin",
      label: "LinkedIn",
      href: "http://www.linkedin.com/in/nayab-hossain-3a0557297",
    },
    {
      platform: "github",
      label: "GitHub",
      href: "https://github.com/Nayab-23",
    },
    {
      platform: "huggingface",
      label: "Hugging Face",
      href: "https://huggingface.co/Nayab23",
    },
    {
      platform: "email",
      label: "Email",
      href: "mailto:nayabibnhossain@gmail.com",
    },
  ],
  hero: {
    name: "Nayab Hossain",
    eyebrow: "Developer · AI Builder · Computer Engineering Student",
    headline: "Exploring software, machine learning, and embedded systems through practical builds.",
    description:
      "Welcome to my portfolio. I like finding ways to bring AI into everyday workflows so people can think more and repeat less, whether that means building MCP tools, RAG systems, or Raspberry Pi-based experiments.",
    ctaLabel: "View Projects",
    ctaHref: "#projects",
    resumeLabel: "Resume Snapshot",
    resumeHref: "#resume",
    facts: [
      "San Jose, CA",
      "Computer Engineering at San Jose State University",
      "AI / ML · Developer Tools · Raspberry Pi",
    ],
    image: {
      src: "/nayab-hero.jpg",
      alt: "Nayab Hossain portrait",
    },
  },
  resume: {
    title: "Resume",
    description:
      "Education, internship work, and the technical areas I keep returning to.",
    experience: [
      {
        role: "Software Developer Intern",
        company: "Penta Global Limited",
        location: "Dhaka, Bangladesh",
        dates: "June 18, 2024 - August 10, 2024",
        technologies: [
          "Python",
          "Git",
          "Docker",
          "SQL",
          "Pandera",
          "Unsloth",
          "LLaMA 3",
          "Mistral",
        ],
        achievements: [
          "Containerized LLaMA 3 and Mistral models with Docker and Python for reproducible deployments.",
          "Validated data pipelines with Pandera to enforce schemas and catch anomalies before training.",
          "Accelerated fine-tuning workflows with Unsloth while contributing features, bug fixes, and code improvements across multiple projects.",
        ],
        certificateHref: "/penta-internship-certificate.pdf",
      },
    ],
    education: [
      {
        years: "2025 - Present",
        school: "San Jose State University",
        location: "San Jose, CA",
        description:
          "Studying Computer Engineering with a foundation in programming, software development, and database management.",
      },
      {
        years: "2009 - 2025",
        school: "Scholastica Uttara",
        location: "Dhaka, Bangladesh",
        description:
          "Built a broad academic foundation that strengthened critical thinking, problem-solving, and preparation for technology-focused higher studies.",
      },
    ],
    skillGroups: [
      {
        title: "Skills & Expertise",
        items: [
          "Software Engineering",
          "Model Deployment",
          "Linux Commands",
          "Fine-Tuning Large Language Models",
          "MLOps",
          "DevOps (Docker & Kubernetes)",
        ],
      },
      {
        title: "Programming & Tooling",
        items: ["Python", "Java", "Git", "Docker", "SQL"],
      },
    ],
  },
  projects: {
    title: "Projects",
    description:
      "The project wall is condensed into a filtered explorer so software and hardware work can be scanned quickly without a long vertical stack.",
    items: [
      {
        slug: "sentiment-analysis-mcp",
        name: "Sentiment Analysis Tool with MCP",
        category: "software",
        tag: "AI Tooling",
        summary:
          "A Python MCP server that exposes sentiment analysis as a reusable tool for agents, IDEs, and lightweight web clients.",
        description:
          "I built a sentiment analysis workflow around Model Context Protocol so the same capability could be discovered and called consistently across multiple clients.",
        stack: ["Python", "MCP", "Gradio", "JSON Schemas"],
        highlights: [
          "Exposed an `analyze_sentiment` tool that accepts text and returns normalized positive, neutral, or negative labels with a confidence score.",
          "Tested the server from both an MCP client and a lightweight web UI to keep the integration reusable across environments.",
          "Added schema design, input validation, error handling, and usage documentation for CLI, agent, and browser-based flows.",
        ],
        actions: [
          {
            label: "Legacy Write-Up",
            href: "https://nayabibnhossain.wixsite.com/site/copy-of-fine-tune",
          },
        ],
      },
      {
        slug: "enterprise-rag",
        name: "Enterprise Document Intelligence System with RAG",
        category: "software",
        tag: "Enterprise AI",
        summary:
          "A production-grade retrieval system for fast, grounded answers across large enterprise document collections.",
        description:
          "This project combined ingestion, retrieval, model tuning, and dashboarding into a document intelligence platform designed for scale.",
        stack: [
          "FastAPI",
          "Milvus",
          "Redis",
          "FAISS",
          "LLaMA 3",
          "LangChain",
          "React",
          "AWS",
        ],
        highlights: [
          "Processed PDFs, Word files, and scanned images with PyMuPDF, pdfminer.six, Tesseract OCR, and Unstructured.io.",
          "Implemented hybrid retrieval using vector search and BM25-style ranking for fast, context-aware search.",
          "Built secure APIs, containerized services, and monitoring pipelines with Docker, Kubernetes, Prometheus, Grafana, GitHub Actions, and Jenkins.",
        ],
        actions: [
          {
            label: "Legacy Write-Up",
            href: "https://nayabibnhossain.wixsite.com/site/copy-of-sentiment-analysis",
          },
        ],
      },
      {
        slug: "square-leap",
        name: "Square Leap",
        category: "software",
        tag: "Game Development",
        summary:
          "A mobile game developed in Buildbox and published on the Google Play Store.",
        description:
          "Square Leap represents my earlier game-development work and shows how I approached shipping a complete playable product instead of stopping at a prototype.",
        stack: ["Buildbox", "Mobile Game Design", "Publishing"],
        highlights: [
          "Led development of the game in Buildbox.",
          "Shipped the game to the Google Play Store.",
          "Used the project to learn the full loop from concept to publishable release.",
        ],
        actions: [
          {
            label: "Legacy Write-Up",
            href: "https://nayabibnhossain.wixsite.com/site/square-leap",
          },
        ],
      },
      {
        slug: "llama3-fine-tuning",
        name: "Fine-Tune LLaMA 3",
        category: "software",
        tag: "Model Training",
        summary:
          "A fine-tuning project focused on improving code generation with a personalized dataset built from notes and textbook excerpts.",
        description:
          "I used custom study materials to push LLaMA toward more relevant code generation for my own learning and experimentation workflow.",
        stack: ["LLaMA 3", "Python", "JSON", "Dataset Preparation"],
        highlights: [
          "Collected and preprocessed personal notes and textbook excerpts into training-ready JSON data.",
          "Fine-tuned LLaMA on personalized material to explore higher relevance for targeted coding tasks.",
          "Benchmarked the fine-tuned model against the original model and other code-generation baselines.",
        ],
        actions: [
          {
            label: "Legacy Write-Up",
            href: "https://nayabibnhossain.wixsite.com/site/fine-tune",
          },
        ],
      },
      {
        slug: "transformer-pipeline",
        name: "Transformer with pipeline()",
        category: "software",
        tag: "NLP Fundamentals",
        summary:
          "A ground-up exploration of how Hugging Face pipelines work under the hood for sequence classification.",
        description:
          "Instead of relying only on a high-level helper, I walked through the full inference path to understand tokenization, logits, softmax, and label mapping.",
        stack: ["Python", "Transformers", "AutoTokenizer", "PyTorch"],
        highlights: [
          "Loaded a pretrained model and tokenizer with `AutoModelForSequenceClassification` and `AutoTokenizer`.",
          "Handled text preprocessing, padding, truncation, and inference manually before post-processing logits into probabilities.",
          "Mapped the final prediction to a readable label and confidence score to understand each stage behind `pipeline()`.",
        ],
        actions: [
          {
            label: "Legacy Write-Up",
            href: "https://nayabibnhossain.wixsite.com/site/copy-of-square-leap",
          },
        ],
      },
      {
        slug: "opencv-camera",
        name: "OpenCV Camera",
        category: "hardware",
        tag: "Embedded Vision",
        summary:
          "An AI-assisted camera system running on Raspberry Pi Zero for real-time object recognition and tracking.",
        description:
          "This project pushed computer vision onto lightweight hardware by combining a Raspberry Pi camera module with TensorFlow and YOLO-based detection.",
        stack: ["Raspberry Pi Zero", "OpenCV", "TensorFlow", "YOLO"],
        highlights: [
          "Detected, classified, and tracked multiple objects in real time with bounding boxes and labels.",
          "Designed the system to stay lightweight enough for autonomous use on constrained hardware.",
          "Targeted use cases such as home security, monitoring, and industrial automation workflows.",
        ],
        actions: [
          {
            label: "Legacy Write-Up",
            href: "https://nayabibnhossain.wixsite.com/site/object-detection-camera",
          },
        ],
      },
    ],
  },
  contact: {
    title: "Contact",
    description:
      "Best way to reach me is email, but you can also call if something is time-sensitive.",
    currentlySeeking: "Software engineering, AI/ML, and embedded systems opportunities",
    openTo:
      "Open to internships, collaborations, and product work involving AI tooling, model deployment, and hardware-assisted systems.",
    interests: [
      "MCP tools",
      "RAG systems",
      "LLM fine-tuning",
      "Raspberry Pi builds",
    ],
    email: "nayabibnhossain@gmail.com",
    phone: "+1 408 449 8129",
    location: "San Jose, CA",
    formTitle: "Send a message",
    note:
      "This form opens your default email client with the subject and message prefilled.",
  },
  footer: {
    text: "© 2026 Nayab Hossain. Rebuilt from my original portfolio in Next.js.",
  },
};
