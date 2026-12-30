import { Icons } from "@/components/icons";

export const data = {
  name: "Chandler Casey",
  initials: "CC",
  url: "https://chandlercasey.pages.dev",
  location: "College Station-Bryan Area, Texas",
  locationLink: "",
  description:
    "Software engineer who builds and runs AI in production: LLM agents, MCP tools and a self-hosted speech model.",
  summary:
    "I build and run software that people use every day. At TranscriptFetch, my own product, I designed a transcript API and MCP server that handle about 20,000 requests a week, and AI agents that watch the live service. At Kent Moore Cabinets I ship internal tools in C#/.NET to about 700 factory workers. Before that I built an AI-assisted website editor and one-click deploys for South Western Enterprises.",
  avatarUrl: "/avatar.png",
  skills: [
    "Python",
    "TypeScript",
    "React",
    "Next.js",
    "Node.js",
    "FastAPI",
    "C# / .NET",
    "Go",
    "PostgreSQL",
    "SQL Server",
    "Redis",
    "MongoDB",
    "LLM agents",
    "MCP",
    "RAG",
    "LangChain",
    "Evals",
    "PyTorch",
    "Amazon Web Services",
    "Docker",
    "Linux",
    "CI/CD",
    "Java",
    "Spring Boot",
  ],
  contact: {
    email: "chandlercasey13@gmail.com",
    social: [
      {
        name: "GitHub",
        url: "https://github.com/chandlercasey13",
        icon: Icons.github,
        navbar: true,
      },
      {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/chandler-casey1",
        icon: Icons.linkedin,
        navbar: true,
      },
      {
        name: "Email",
        url: "mailto:chandlercasey13@gmail.com?subject=Let's%20Connect&body=Hi%20Chandler%2C%0A%0AI%20wanted%20to%20reach%20out%20about...",
        icon: Icons.email,
        navbar: false,
      },
      {
        name: "Leetcode",
        url: "https://leetcode.com/u/Chandlercasey13/",
        icon: Icons.leetcode,
        navbar: false,
      },
      {
        name: "Instagram",
        url: "https://www.instagram.com/chandercasey/",
        icon: Icons.instagram,
        navbar: true,
      },
    ],
  },

  education: [
    {
      company: "Western Governors University",
      href: "#",
      badges: [],
      location: "Remote",
      title: "Bachelor of Science, Computer Science",
      logoUrl: "/wgu.svg",
      start: "Aug 2024",
      end: "May 2026",
      description:
        "Coursework includes data structures and algorithms, operating systems, computer architecture, backend programming, advanced Java, AI/ML, and information security.",
    },
  ],
  work: [
    {
      company: "TranscriptFetch",
      href: "#",
      badges: [],
      location: "College Station, TX",
      title: "Founder / Software Engineer",
      logoUrl: "",
      start: "Jun 2026",
      end: "Present",
      description:
        "I designed and run a transcript REST API and MCP server (TypeScript/Next.js, Python/FastAPI, PostgreSQL) that handle about 20,000 requests a week, a third of them from AI assistants. I built six AI agents that watch the live service for errors, support messages and billing issues, fine-tuned a self-hosted Whisper model that cut invented text from 89 to 1 of 97 test clips, and cut release checks from about 10 minutes to 1.5.",
    },
    {
      company: "Kent Moore Cabinets",
      href: "#",
      badges: [],
      location: "Bryan, TX",
      title: "Full Stack Engineer",
      logoUrl: "",
      start: "Jun 2026",
      end: "Present",
      description:
        "I ship internal tools in C#/.NET 8 to about 700 factory workers, including a live tracking cache that cut database server computation by 90%. I also created the shared packages for the company's web apps: a design system, a drop-in AI assistant panel and single sign-on.",
    },
    {
      company: "South Western Enterprises",
      href: "#",
      badges: [],
      location: "Remote",
      title: "Full Stack Engineer, Contract",
      logoUrl: "",
      start: "Dec 2025",
      end: "May 2026",
      description:
        "I built an AI-assisted website editor with Claude Code, React and Node.js that cut client design rounds from 7 days to 4, and a one-click deploy that took server deploys from over 2 hours to under 15 minutes. I gathered requirements directly with clients and took their sites from build through launch and support.",
    },
    {
      company: "Fufild",
      href: "#",
      badges: [],
      location: "Remote",
      title: "Full Stack Engineering Co-op",
      logoUrl: "/fufild.svg",
      start: "Jan 2025",
      end: "Jun 2025",
      description:
        "I built a Go data pipeline for an internal sales analytics tool that cut manual data entry by over 70%, and developed REST APIs with TypeScript and Node.js across multiple services, with role-based access controls.",
    },
  ],
  certifications: [
    {
      company: "AWS Certified Developer - Associate",
      href: "#",
      badges: [],
      location: "Remote",
      title: "Amazon Web Services",
      logoUrl: "/aws.svg",
      start: "",
      end: "",
      description:
        "Validates proficiency in developing, deploying, and debugging cloud-based applications on AWS.",
    },
    {
      company: "AWS Certified Solutions Architect - Associate",
      href: "#",
      badges: [],
      location: "Remote",
      title: "Amazon Web Services",
      logoUrl: "/aws.svg",
      start: "Oct 2025",
      end: "",
      description:
        "Validates skills in designing secure, resilient, and cost-optimized architectures on AWS.",
    },
    {
      company: "Linux Essentials",
      href: "#",
      badges: [],
      location: "Remote",
      title: "Linux Professional Institute (LPI)",
      logoUrl: "",
      start: "Jul 2025",
      end: "",
      description:
        "Demonstrates foundational knowledge of Linux, cloud computing, and open-source tools.",
    },
    {
      company: "Java Backend Developer (Spring Boot)",
      href: "#",
      badges: [],
      location: "Remote",
      title: "Hyperskill",
      logoUrl: "",
      start: "Sep 2025",
      end: "",
      description:
        "Validates proficiency in Java and Spring Boot for backend development.",
    },
    {
      company: "AWS Certified Cloud Practitioner",
      href: "#",
      badges: [],
      location: "Remote",
      title: "Amazon Web Services",
      logoUrl: "/aws.svg",
      start: "Jan 2025",
      end: "",
      description:
        "Demonstrates foundational knowledge of cloud concepts, AWS services, security, billing, and support.",
    },
  ],
  projects: [
    {
      title: "TranscriptFetch",
      href: "https://transcriptfetch.com",
      dates: "2026",
      active: true,
      description:
        "One transcript API for YouTube, TikTok and Instagram, from one video to whole channels. A public REST API and MCP server with sign-in, billing and a dashboard.",
      technologies: ["TypeScript", "Next.js", "Python", "FastAPI", "PostgreSQL", "MCP"],
      links: [
        {
          type: "Website",
          href: "https://transcriptfetch.com",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "",
      video: "",
    },
    {
      title: "Audio Transcription Service",
      href: "https://github.com/chandlercasey13/Audio-Transcribe-Server",
      dates: "2025",
      active: true,
      description:
        "Audio uploads to S3, jobs queue in SQS, and a Python worker runs Whisper in Docker on ECS Fargate. Results go to PostgreSQL on RDS, and GitHub Actions deploys it.",
      technologies: ["C# / .NET", "Python", "Whisper", "ECS Fargate", "SQS", "AWS RDS"],
      links: [
        {
          type: "Code",
          href: "https://github.com/chandlercasey13/Audio-Transcribe-Server",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "",
      video: "",
    },
    {
      title: "EasyBank",
      href: "https://github.com/chandlercasey13/EasyBank",
      dates: "2026",
      active: true,
      description:
        "A demo banking app with card management and loan services. Built with Spring Boot and Spring Security for secure sign-in and access control.",
      technologies: ["Java", "Spring Boot", "Spring Security", "ECS Fargate", "AWS RDS"],
      links: [
        {
          type: "Code",
          href: "https://github.com/chandlercasey13/EasyBank",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "",
      video: "",
    },
    {
      title: "Condensed",
      href: "https://chromewebstore.google.com/detail/condensed/bgkmnbolcblkeblallpkpofpfenciika",
      dates: "2025",
      active: true,
      description:
        "An AI-powered Chrome extension that writes short summaries of articles, blogs and documents right in the browser.",
      technologies: ["TypeScript", "React", "Redis", "AWS"],
      links: [
        {
          type: "Website",
          href: "https://chromewebstore.google.com/detail/condensed/bgkmnbolcblkeblallpkpofpfenciika",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "",
      video: "",
    },
    {
      title: "Pump.Fun GraphQL API",
      href: "https://github.com/chandlercasey13/pumpfungraduatecoins",
      dates: "2024",
      active: true,
      description:
        "A GraphQL API with live analytics for newly launched coins, fed over WebSockets.",
      technologies: ["Golang", "TypeScript", "GraphQL", "WebSockets"],
      links: [
        {
          type: "Code",
          href: "https://github.com/chandlercasey13/pumpfungraduatecoins",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "",
      video: "",
    },
  ],
} as const;
