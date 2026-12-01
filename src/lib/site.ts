import peer2learnImage from "@/assets/peer2learn.png";
import onepadImage from "@/assets/onepad.svg";
import salveMaisonsImage from "@/assets/salve-maisons.png";
import pozseImage from "@/assets/pozse.png";
import vengrydImage from "@/assets/vengryd.jpg";
import korixaPreview from "@/assets/korixa-preview.jpg";
import rkdStudioPreview from "@/assets/rkd-studio-preview.jpg";
import apokPreview from "@/assets/apok-preview.jpg";
import homeloPreview from "@/assets/homelo-preview.png";
import treasureArtchiPreview from "@/assets/treasure-hero-portrait.jpg";

const trimValue = (value?: string) => value?.trim() ?? "";

const siteName = trimValue(import.meta.env.VITE_SITE_NAME) || "IHEDINMA GODWIN OKAFOR";
const siteRole = trimValue(import.meta.env.VITE_SITE_ROLE) || "Full-Stack & Systems Programmer";
const siteDescription =
  trimValue(import.meta.env.VITE_SITE_DESCRIPTION) ||
  "Full-stack developer building polished, dependable web products with strong UX, resilient systems, and clean code.";

export const siteConfig = {
  name: siteName,
  role: siteRole,
  description: siteDescription,
  location: trimValue(import.meta.env.VITE_LOCATION) || "Remote",
  contactEmail: trimValue(import.meta.env.VITE_CONTACT_EMAIL) || "nerofly126@gmail.com",
  whatsappNumber: trimValue(import.meta.env.VITE_WHATSAPP_NUMBER) || "2349048893502",
  githubUrl: trimValue(import.meta.env.VITE_GITHUB_URL) || "https://github.com/nerofly126-oss",
  linkedinUrl: trimValue(import.meta.env.VITE_LINKEDIN_URL) || "https://www.linkedin.com/in/godwin-okafor-725a82248",
  siteUrl: trimValue(import.meta.env.VITE_SITE_URL),
  availability: "Available for freelance builds, product partnerships, and long-term engineering work.",
  hero: {
    eyebrow: siteRole,
    heading: "Shipping thoughtful digital products that feel fast, clear, and reliable.",
    body:
      "I design and build modern web experiences with a focus on performance, maintainability, and details that hold up in production.",
  },
  about: {
    heading: "I enjoy turning complexity into software people can trust.",
    body:
      "My work sits at the intersection of product thinking, frontend polish, and backend reliability. I care about clear interfaces, predictable systems, and delivery that stays maintainable after launch.",
  },
  projects: [
    {
      title: "Nero Bot",
      description:
        "A creative portfolio for visual experiments, useful ideas, and digital work, shaped around an expressive editorial design.",
      tags: ["Portfolio", "React", "TanStack Start"],
      color: "from-primary/10 to-accent/5",
      image: "/nero-bot-project.svg",
      imageFit: "cover",
      imageBg: "bg-[#f7f0e3]",
      repoUrl: "https://github.com/nerofly126-oss/nero-bot-portfolio",
      note: "",
    },
    {
      title: "TessaVault",
      description:
        "A secondary cloud storage platform for keeping important files secure, accessible, and backed up.",
      tags: ["Cloud Storage"],
      color: "from-primary/10 to-accent/5",
      repoUrl: "",
      demoUrl: "https://tessavault.vercel.app/",
      note: "",
    },
    {
      title: "Pozse",
      description:
        "An ecommerce store designed to make browsing and purchasing products simple, fast, and seamless.",
      tags: ["Ecommerce"],
      color: "from-primary/10 to-accent/5",
      image: pozseImage,
      imageFit: "contain",
      imageBg: "bg-[#af0808]",
      repoUrl: "",
      demoUrl: "https://pozse.com/",
      note: "",
    },
    {
      title: "Salve Maison",
      description:
        "A luxury mobile spa and wellness experience, bringing personalized care directly to clients.",
      tags: ["Wellness", "Web Design"],
      color: "from-primary/10 to-accent/5",
      image: salveMaisonsImage,
      imageFit: "cover",
      imageBg: "",
      repoUrl: "",
      demoUrl: "https://salvemaisons.online",
      note: "",
    },
    {
      title: "Vengryd",
      description:
        "A hyperlocal marketplace for your community.",
      tags: ["MVP"],
      color: "from-primary/10 to-primary/5",
      image: vengrydImage,
      imageFit: "cover",
      imageBg: "",
      repoUrl: "",
      demoUrl: "https://vengryd.vercel.app",
      note: "",
    },
    {
      title: "ONEPAD",
      description:
        "All AI models into one platform.",
      tags: ["SaaS"],
      color: "from-accent/10 to-accent/5",
      image: onepadImage,
      imageFit: "contain",
      imageBg: "bg-[#0b0b0d]",
      repoUrl: "",
      demoUrl: "https://onepad.co",
      note: "",
    },
    {
      title: "peer2learn",
      description:
        "A platform for tutors to teach students.",
      tags: ["MVP"],
      color: "from-primary/10 to-accent/5",
      image: peer2learnImage,
      imageFit: "contain",
      imageBg: "bg-white",
      repoUrl: "",
      demoUrl: "https://peer2learn.com",
      note: "",
    },
    {
      title: "Korixa Labs",
      description:
        "An investor-focused platform for investment readiness, diligence, and connecting with the right capital.",
      tags: ["Investment", "Web Design"],
      color: "from-primary/10 to-accent/5",
      image: korixaPreview,
      imageFit: "cover",
      imageBg: "bg-[#122033]",
      repoUrl: "",
      demoUrl: "https://korixa-nine.vercel.app/",
      note: "",
    },
    {
      title: "Homelo",
      description:
        "A real estate experience helping people discover homes that feel right for them.",
      tags: ["Real Estate", "Web Design"],
      color: "from-primary/10 to-accent/5",
      image: homeloPreview,
      imageFit: "contain",
      imageBg: "bg-[#f2eee2]",
      repoUrl: "",
      demoUrl: "https://homelo-seven.vercel.app/",
      note: "",
    },
    {
      title: "RKD Studio",
      description:
        "A visual portfolio website for a fashion and creative studio.",
      tags: ["Fashion", "Portfolio"],
      color: "from-primary/10 to-accent/5",
      image: rkdStudioPreview,
      imageFit: "cover",
      imageBg: "bg-[#6e5545]",
      repoUrl: "",
      demoUrl: "https://rkd-studio.vercel.app/",
      note: "",
    },
    {
      title: "APOK Agricultural Production",
      description:
        "A digital storefront for an agricultural production business focused on quality and care.",
      tags: ["Agriculture", "Ecommerce"],
      color: "from-primary/10 to-accent/5",
      image: apokPreview,
      imageFit: "cover",
      imageBg: "bg-white",
      repoUrl: "",
      demoUrl: "https://www.apokagriculturalproduction.store/",
      note: "",
    },
    {
      title: "Treasure Artchi",
      description:
        "A personal brand website showcasing professional services and work.",
      tags: ["Personal Brand", "Portfolio"],
      color: "from-primary/10 to-accent/5",
      image: treasureArtchiPreview,
      imageFit: "cover",
      imageBg: "bg-[#160d18]",
      repoUrl: "",
      demoUrl: "https://treasureartchi.vercel.app/",
      note: "",
    },
  ],
  sideProjects: [
    {
      title: "nero-lang",
      description:
        "A statically typed configuration language with a lexer, parser, and native x86-64 code generation. Includes schemas, imports, environment and secret references, static checks, semantic diffs, and Kubernetes YAML output.",
      tags: ["C++", "Language Tooling", "Systems"],
      repoUrl: "https://github.com/nerofly126-oss/nero-lang",
    },
    {
      title: "necromancer",
      description:
        "A Brainfuck JIT compiler with a custom x86-64 assembler and optimizer. The optimized Mandelbrot benchmark runs about 30× faster than the interpreter.",
      tags: ["C++", "JIT", "x86-64"],
      repoUrl: "https://github.com/nerofly126-oss/necromancer",
    },
    {
      title: "cpp-http-server",
      description:
        "An HTTP server built from raw sockets and epoll, with keep-alive, a thread pool, and one event loop per core. Local health-endpoint benchmarks reached about 102k requests per second.",
      tags: ["C++", "Networking", "Linux"],
      repoUrl: "https://github.com/nerofly126-oss/cpp-http-server",
    },
    {
      title: "Dynamic Island Android App",
      description:
        "A native Android app that brings a Dynamic Island-style experience to my device.",
      tags: ["Android", "Kotlin", "Mobile"],
      repoUrl: "",
    },
    {
      title: "Cloud Storage Android App",
      description:
        "A native Android app for storing and accessing personal files in the cloud.",
      tags: ["Android", "Mobile", "Cloud Storage"],
      repoUrl: "",
    },
    {
      title: "Hollow Knight Multiplayer Mod",
      description:
        "An open-source C++ game-modding contribution that reduced latency between players connected across different servers.",
      tags: ["C++", "Open Source", "Game Modding"],
      repoUrl: "",
    },
  ],
  experiences: [
    {
      role: "Backend & Frontend Engineer",
      company: "Pozse",
      period: "Jun 2026 — Oct 2026",
      description:
        "Built the landing, sellers, and vetting pages for Pozse’s order-management platform used by 50+ active users as part of a 20-person engineering team. Integrated REST API views and developed the vetting backend, including vetter onboarding, business ID authentication, request validation, admin review endpoints, SLA timers, and a tamper-evident wallet ledger. Documented APIs with Swagger/OpenAPI and secured internal service calls.",
    },
    {
      role: "Full-Stack Developer",
      company: "Edmoss Global / Peer2Learn",
      period: "Sep 2025 — Jun 2026",
      description:
        "Built the landing page for a tutor and course platform, then developed its backend, including the data models and API architecture for end-to-end course delivery.",
    },
    {
      role: "Cloud Engineering Intern",
      company: "Visiorad.ai (Ghana)",
      period: "Sep 2025 — Jun 2026",
      description:
        "Maintained AWS infrastructure running containerized workloads on Amazon EKS. Managed reviewed Terraform changes, deployed applications with Helm, monitored services with Prometheus, supported GitHub Actions CI/CD, and troubleshot live deployment issues with the engineering team.",
    },
    {
      role: "Backend & Frontend Engineer",
      company: "One Pad (Austria, Remote)",
      period: "Apr 2024 — Apr 2025",
      description:
        "Built frontend features for an AI web app serving 1,000+ users, improving perceived load time by 20% on slow networks with loading states and responsive layouts. Also built scalable TypeScript and PostgreSQL backend infrastructure.",
    },
    {
      role: "Full-Stack Developer",
      company: "Vengryd",
      period: "Jan 2026 — Present",
      description:
        "Building a hyperlocal marketplace independently, including its backend APIs, database schema, and frontend.",
    },
  ],
} as const;
