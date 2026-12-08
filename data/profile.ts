export const siteConfig = {
  baseUrl: "https://ashrumochan.com",
  authorHandle: "ashrumochan",
};

export const profile = {
  personal: {
    name: "Ashrumochan Badajena",
    email: "mickykhd07@gmail.com",
    location: "Khordha, Odisha, India",
    roles: [
      "Full Stack Developer",
      "React JS Developer",
      "Frontend Engineer",
      "AI-Native Developer",
    ],
    tagline:
      "Full Stack Developer building scalable React systems with AI-augmented workflows.",
  },
  about:
    "I am a Full Stack developer focused on building scalable, performant, and user-centric web applications. With strong expertise in React, Next.js, TypeScript, Redux Toolkit, and Node.js, I build end-to-end solutions spanning modern frontend architectures and robust backend systems with Express.js, MongoDB, and MySQL. I work AI-natively — using Claude Code, OpenAI Codex, OpenCode, ChatGPT, Muse, and Cursor with MCP servers, agent skills, and structured prompting to ship faster and review rigorously. A Linux obsessive, I live in the terminal — Neovim, tmux, and shell-scripted workflows on Fedora/Ubuntu keep my dev loop fast and distraction-free. Passionate about clean code, UI performance, open source, and continuous learning.",
  aiWorkflow: [
    {
      name: "Claude Code",
      detail: "Agentic coding, refactors, code review, and docs via structured prompts.",
    },
    {
      name: "OpenAI Codex",
      detail: "Feature scaffolding, test generation, and rapid prototyping in-repo.",
    },
    {
      name: "OpenCode",
      detail: "Agent-orchestrated edits, skills, and repeatable AI dev workflows.",
    },
    {
      name: "ChatGPT",
      detail: "Architecture brainstorming, debugging, and API design partner.",
    },
    {
      name: "Muse",
      detail: "Inline completions and boilerplate acceleration in the editor.",
    },
    {
      name: "Cursor",
      detail: "AI-first IDE for codebase-aware edits and multi-file changes.",
    },
    {
      name: "MCP Servers",
      detail: "Model Context Protocol tooling to ground agents in real project context.",
    },
    {
      name: "Prompt Engineering",
      detail: "Reusable prompts, skills, and guardrails for reliable AI output.",
    },
    {
      name: "Gemini CLI",
      detail: "Terminal agent for quick scaffolds, migrations, and repo-wide edits.",
    },
    {
      name: "Agent Skills & Hooks",
      detail: "Reusable agent skills and hooks for consistent, repeatable workflows.",
    },
    {
      name: "AI Code Review",
      detail: "Pre-merge validation with Greptile / BugBot plus strict human review.",
    },
  ],
  skills: {
    frontend: [
      "ReactJS",
      "Next JS",
      "TypeScript",
      "JavaScript",
      "Redux Toolkit",
      "Redux.js",
      "React Router (v6+)",
      "Material UI",
      "HTML5",
      "CSS3",
    ],
    backend: ["Java", "Spring Boot", "Spring", "Node.js", "Express.js", "MongoDB", "Mongoose", "MySQL"],
    aiTools: [
      "Claude Code",
      "OpenAI Codex",
      "OpenCode",
      "Cursor",
      "Muse",
      "ChatGPT",
      "Gemini CLI",
      "MCP Servers",
      "Agent Skills & Hooks",
      "Prompt Engineering",
      "AI Code Review",
    ],
    tools: [
      "Linux",
      "Bash",
      "Git",
      "GitHub Actions",
      "Docker",
      "VS Code",
      "Postman",
      "Microsoft SharePoint",
    ],
  },
  experience: [
    {
      company: "Soffront Software Pvt Ltd., Kolkata, India",
      role: "Full Stack Developer",
      duration: "May 2024 - Sep 28, 2026",
      highlights: [
        "Designed and enhanced UI using React JS and Material UI.",
        "Built and maintained backend services and REST APIs with Java and Spring Boot.",
        "Designed and optimized relational schemas and queries in MySQL.",
        "Integrated Moneris payment provider.",
        "Improved UX and performance across core modules.",
        "Managed complex state with Redux.",
        "Shipped faster with AI-native workflow: Claude Code + Codex for scaffolding, refactors, and rigorous self-review.",
        "Used OpenCode agents and MCP-grounded context for repeatable multi-file changes and regression checks.",
      ],
      url: "https://soffront.com/",
    },
    {
      company: "2ND Venture LLC",
      role: "Software Developer",
      duration: "Feb 2020 - Feb 2024",
      url: "https://www.2ndventurellc.com/",
      highlights: [
        "Developed scalable React applications using TypeScript.",
        "Implemented Redux Toolkit for structured state management.",
        "Architected routing using React Router v6.",
        "Built reusable and modular UI components.",
        "Adopted AI pair-programming (ChatGPT, Copilot, Cursor) for debugging, test coverage, and documentation.",
      ],
    },
  ],
  projects: [
    {
      name: "The Movie Database",
      description:
        "Movie browsing application using TMDB API integration. Refactored AI-natively with Claude Code review loops and Copilot-assisted component cleanup.",
      tech: ["React", "API Integration", "Muse", "Claude Code"],
      liveUrl: "https://moviedatabase-aa258.web.app/",
    },
    {
      name: "Quiz App",
      description:
        "Dynamic quiz platform with interactive question rendering. Hardened with Codex-assisted state-logic refactors and ChatGPT-driven edge-case coverage.",
      tech: ["React", "State Management", "OpenAI Codex", "ChatGPT"],
      liveUrl: "https://quizecloneapp.web.app/",
    },
    {
      name: "Country Code Application",
      description:
        "Country lookup and dialing code search application. Optimized with Cursor codebase-aware edits and Claude-assisted API error handling.",
      tech: ["React", "API Integration", "Cursor", "Claude Code"],
      liveUrl: "https://rest-countries-kbbq.vercel.app/",
    },
    {
      name: "Notes Application",
      description:
        "Full-stack MERN notes management platform. Shipped with an OpenCode agent workflow — Codex scaffolding, MCP-grounded context, and Claude review before merge.",
      tech: ["MongoDB", "Express", "React", "Node.js", "OpenCode", "Codex"],
      liveUrl: "https://notes-app-lemon-rho.vercel.app/",
    },
    {
      name: "Payment Gateway UI",
      description:
        "Production-quality payment flow with mock gateway, live card preview, transaction history, and Zustand state management. Built AI-natively with Codex + Claude review loops.",
      tech: ["Next.js", "TypeScript", "Zustand", "Claude Code", "Codex"],
      liveUrl: "https://fe-payment-mock.vercel.app/",
    },
  ],
  education: [
    {
      institution: "Sophitorium Engineering College",
      degree: "B.Tech in Electrical Engineering",
      cgpa: "7.9",
    },
    {
      institution: "Gandhi Institute of Technology and Management, Bhubaneswar",
      degree: "MBA (Marketing & HR)",
      cgpa: "7.6",
    },
  ],
  certifications: [
    "JavaScript Tutorial and Projects – Udemy (John Smilga)",
    "React Tutorial and Projects – Udemy (John Smilga)",
    "NodeJS Tutorial and Projects – Udemy (John Smilga)",
  ],
  languages: [
    { language: "English", fluency: "Fluent" },
    { language: "Hindi", fluency: "Fluent" },
    { language: "Odia", fluency: "Native" },
  ],
  profiles: {
    github: { username: "mickykhd", url: "https://github.com/mickykhd" },
    linkedin: {
      url: "https://www.linkedin.com/in/ashrumochan-badajena-5a8185255/",
    },
  },
};

export type Profile = typeof profile;
