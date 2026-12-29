// Source of truth: Sammy's PDF CV (Dec 2026). Keep the two in sync.
type Job = {
    company: string
    role: string
    duration: string
    responsibilities: string[]
    imageUrl?: string // under /public/img/job; omitted = generic icon
}

const experienceData: Job[] = [
    {
        company: "Earthstorm Media",
        role: "Full Stack Developer",
        duration: "Apr 2026 - Dec 2026",
        responsibilities: [
            "Built and launched a custom Shopify theme for client Focalpoint in 6 weeks, creating reusable Liquid sections and components that moved them off a legacy website onto a platform their team runs without developer help.",
            "Extended Alaska, the in-house CMS behind 20+ client sites, with a configurable multi-level mega menu builder so editors can create complex navigation without code changes.",
            "Built a media portal in Alaska integrated with the YouTube API, now used by Romans International to publish and manage video content directly from the CMS.",
            "Lead a team of two developers, setting priorities, defining technical standards and reviewing all code before release.",
        ],
        imageUrl: "/esm.jpeg",
    },
    {
        company: "Webbed Global",
        role: "Founder & CTO",
        duration: "2026 - Present",
        responsibilities: [
            "Run a product studio that designs, builds and launches my own software; own the technical direction, architecture, security standards and delivery of every product.",
            "Loranj (promotions engine for UK agencies and brands): built the platform behind on-pack and online promotions, including unique codes, prize draws and instant wins, delivered on branded microsites or headless through a public API, TypeScript SDK and signed webhooks.",
            "Designed idempotent, race-safe redemption and entry processing that handles retries and duplicate submissions without double-counting under concurrent load, plus provably fair draws backed by a committed random seed and an append-only audit trail, with UK-hosted encrypted personal data.",
            "Borderless (AI-powered UK immigration guidance app): built a generative AI assistant on Amazon Bedrock with a RAG pipeline grounded in curated sources, protected by Bedrock Guardrails and layered defences against prompt injection and the OWASP Top 10 for LLM Applications.",
        ],
        imageUrl: "/wg.png",
    },
    {
        company: "Cinolla Software Ltd (Beetleweb)",
        role: "Senior Full Stack Developer",
        duration: "Jan 2025 - Jan 2026",
        responsibilities: [
            "Architected and built the Cinolla Instructor App, taking it from Figma prototypes to a production-ready, mobile-responsive React application.",
            "Built secure authentication with AWS Cognito and cloud service integrations for the Instructor App, protecting user data as the platform scaled.",
            "Modernised the Cinolla Core platform, used by over 200 clients, by rebuilding its core component libraries, making the codebase easier to maintain and speeding up feature releases.",
            "Traced recurring integration defects in Cinolla Core to their root cause and introduced shared GraphQL API standards with strict input validation, cutting integration defects by 30%.",
            "Defined UI/UX brand guidelines in Figma and built them into a reusable component library, giving every Cinolla product a consistent look and feel.",
        ],
        imageUrl: "/cinolla.svg",
    },
    {
        company: "Quantum Marketing Europe Ltd",
        role: "Full Stack Developer",
        duration: "Dec 2022 - Dec 2024",
        responsibilities: [
            "Built a campaign reporting dashboard that brought each client's campaign stats into one summary view, so client services could update clients quickly without waiting on developers for data.",
            "Maintained 99.9% availability on high-traffic client applications by introducing test-driven development and continuous monitoring.",
            "Owned Docker deployments and CI/CD pipelines, adding automated security and build checks that cut deployment errors and shortened release times.",
            "Built internal workflow automation tools that replaced manual data entry across departments.",
            "Acted as technical contact for client stakeholders, explaining technical options and risks in plain language so they could make informed decisions.",
        ],
        imageUrl: "/quantum.jpg",
    },
    {
        company: "Casting Africa",
        role: "Co-Founder & Founding Engineer",
        duration: "Jul 2021 - Nov 2022",
        responsibilities: [
            "Co-founded and led a distributed team of three developers, scaling a talent marketplace from MVP to thousands of users across five countries with role-based access control and encrypted storage for sensitive personal data.",
        ],
        imageUrl: "/ca.png",
    },
    {
        company: "National Communications Authority (NCA)",
        role: "National Service Personnel",
        duration: "Sep 2019 - Aug 2020",
        responsibilities: [
            "Developed a web application to geographically map communication towers across Ghana, improving national infrastructure tracking.",
            "Designed and implemented a secure licensing database to manage and track authorisations issued by the NCA.",
            "Contributed technical insights during regulatory and licensing meetings, bridging the gap between policy and technical implementation.",
        ],
        imageUrl: "/nca.png",
    },
]

const skillGroups = [
    { name: "Languages", skills: "TypeScript, JavaScript, PHP, SQL" },
    {
        name: "Front end",
        skills: "React, Next.js, React Native, Expo, Tamagui, HTML5, CSS, Tailwind CSS, shadcn/ui, accessible design (WCAG), design systems, Figma, Shopify (Liquid)",
    },
    {
        name: "Back end",
        skills: "Node.js, Laravel, REST APIs, GraphQL, contract-first API design, OAuth 2.0, JWT, role-based access control",
    },
    {
        name: "Distributed systems",
        skills: "Event-driven architecture, webhooks, idempotency, retries and error handling, async processing",
    },
    {
        name: "Databases",
        skills: "PostgreSQL, MongoDB, relational data modelling, query optimisation",
    },
    {
        name: "Cloud & DevOps",
        skills: "AWS, Azure, Docker, Kubernetes, CI/CD with GitHub Actions, monitoring and observability",
    },
    {
        name: "Testing & quality",
        skills: "Test-driven development, Jest, Cypress, Playwright, code review, automated security checks",
    },
    {
        name: "AI engineering",
        skills: "Amazon Bedrock, Bedrock Guardrails, RAG, SageMaker, AI agents, Model Context Protocol (MCP), OWASP Top 10 for LLM Applications, AI-assisted development (Copilot, Cursor, Claude)",
    },
]

const certifications = [
    "AWS Certified AI Practitioner (AIF-C01), Amazon Web Services, 2026",
    "AWS Technical Essentials, Amazon Web Services, 2026",
]

const educationData = [
    {
        institution: "Bournemouth University",
        degree: "Master of Cybersecurity and Human Factors (With Merit)",
        duration: "2021 - 2023",
        image: "/bu.png",
    },
    {
        institution: "Lancaster University Ghana",
        degree: "Bachelor of Science in Computer Science (First-Class Honours)",
        duration: "2015 - 2019",
        image: "/lug.jpg",
    },
    {
        institution: "Tema Secondary School",
        degree: "WASSCE: General Science",
        duration: "2012 - 2015",
        image: "/tss.webp",
    },
]

export { experienceData, educationData, skillGroups, certifications }
