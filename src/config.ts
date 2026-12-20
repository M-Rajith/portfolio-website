export const config = {
    developer: {
        name: "Rajith",
        fullName: "Rajith Madana",
        title: "Software Engineer | Backend, Full-Stack & AI",
        description: "Software engineer focused on reliable backend services, full-stack applications, and applied AI. Open-source contributor with merged pull requests in testing, privacy, and observability."
    },
    social: {
        github: "M-Rajith",
        email: "rajithmadana@gmail.com",
        location: "Andhra Pradesh, India"
    },
    about: {
        title: "About Me",
        description: "I'm Madana Sai Siva Rajith, a Computer Science undergraduate at Dhanalakshmi Srinivasan University. I build Python and Java backend services, React and TypeScript applications, and AI agents. My merged open-source work in DevTrack and Hushh Research spans regression testing, privacy-safe logging, and cache observability. I care about clean APIs, secure code, automated tests, and building software that solves real problems."
    },
    experiences: [
        {
            position: "Open Source Contributor",
            company: "DevTrack",
            period: "Dec 2026",
            location: "Remote",
            description: "Authored merged PR #4815, adding a regression test that detects keyboard-shortcuts modal clipping when its portal is removed. The maintainer approved the test and closed issue #2334.",
            responsibilities: [
                "Added focused regression coverage for portal rendering and dashboard stacking contexts",
                "Verified the 10-test ShortcutsModal suite and ran TypeScript, lint, and repository-wide tests"
            ],
            technologies: ["React", "TypeScript", "Vitest", "Testing Library", "GitHub"]
        },
        {
            position: "Open Source Contributor — Consent Protocol & UI",
            company: "hushh-labs/hushh-research",
            period: "2026",
            location: "Remote",
            description: "Contributed merged Python and frontend pull requests covering privacy-safe log redaction, metadata-only cache instrumentation, and UI component regression tests.",
            responsibilities: [
                "Added metadata-only cache outcome instrumentation and regression tests (PR #1615)",
                "Applied sensitive identifier redaction to four location-service logging paths (PR #2145)",
                "Added UI contract coverage for accessibility, data attributes, and component behavior"
            ],
            technologies: ["Python", "Pytest", "React", "TypeScript", "Privacy", "Observability", "Git"]
        },
        {
            position: "Software Engineering Job Simulation",
            company: "JPMorgan Chase & Co. (via Forage)",
            period: "Feb - Mar 2026",
            location: "Remote",
            description: "Completed a job simulation building and testing backend services in the style of JPMorgan's engineering workflows.",
            responsibilities: [
                "Built and tested Spring Boot REST API controllers",
                "Integrated Kafka for event streaming",
                "Configured an H2 relational database for transaction data"
            ],
            technologies: ["Java", "Spring Boot", "Kafka", "H2", "REST APIs"]
        },
        {
            position: "AI & Backend Developer",
            company: "Personal Projects",
            period: "2026",
            location: "Andhra Pradesh, India",
            description: "Designed and built AI-driven systems including an event-driven expense-approval agent, a fraud-detection pipeline, and an AI-assisted finance controller for reconciliation, forecasting, and tax-matching.",
            responsibilities: [
                "Built the Ambient Expense Approval Agent using Google ADK 2.0 and Gemini LLM with decision-routing and human-in-the-loop control, exposed via FastAPI",
                "Built a hybrid Credit Card Fraud Detection pipeline combining LSTM sequence modeling with Isolation Forest anomaly detection",
                "Worked on an AI Finance Controller (FastAPI + React) with Plaid ingestion and deterministic reconciliation/forecasting/tax-matching logic, backed by 100+ passing tests on synthetic/sandbox data"
            ],
            technologies: ["Python", "Google ADK 2.0", "Gemini LLM", "FastAPI", "TensorFlow", "Keras", "Scikit-learn", "React"]
        },
        {
            position: "Java Developer",
            company: "Academic Project \u2014 ECMS",
            period: "2025",
            location: "Trichy, India",
            description: "Built the Exam Control Management System (ECMS), a Java web application handling exam workflows end-to-end.",
            responsibilities: [
                "Designed and developed exam workflow management features",
                "Built the application as part of an ERP Software Design Event",
                "Worked across the full stack of the Java web application"
            ],
            technologies: ["Java", "SQL", "Web Development"]
        },
        {
            position: "B.Tech, Computer Science and Engineering",
            company: "Dhanalakshmi Srinivasan University",
            period: "2023 - 2027",
            location: "Trichy, India",
            description: "Undergraduate degree in Computer Science and Engineering, currently maintaining a CGPA of 8.5/10.",
            responsibilities: [
                "Coursework spanning data structures, algorithms, and software engineering",
                "Completed the Google 5-Day AI Agents Intensive Vibe Coding Course (2026)",
                "Completed hands-on training in Code to Web Application Development"
            ],
            technologies: ["Java", "Python", "C", "Data Structures", "Algorithms"]
        }
    ],
    projects: [
        {
            id: 6,
            title: "Pehla Kadam — Job Feed",
            category: "Backend & Frontend",
            technologies: "Python, FastAPI, Pytest, HTTPX, JavaScript, Vercel",
            image: "",
            description: "BEEP engineering hiring project: job search and filtering across 325 fictional listings, deduplication, validated REST API responses, and a mobile-first frontend. Repository reports 32 passing tests.",
            link: "https://github.com/M-Rajith/beep-job-feed-backend",
            demo: "https://beep-job-feed-backend-xi.vercel.app/"
        },
        {
            id: 7,
            title: "PeopleOS — Workforce Dashboard",
            category: "Full-Stack",
            technologies: "Java 17, Spring Boot, React, MySQL, JPA, H2",
            image: "/images/peopleos.png",
            description: "Employee directory, leave approvals, workforce analytics, payroll, and search with server-side pagination, backed by a Spring Boot modular API and MySQL.",
            link: "https://github.com/M-Rajith/Employee-Management-Dashboard",
            demo: "https://frontend-aycvg6if8-rajith5.vercel.app/"
        },
        {
            id: 8,
            title: "Digital Heroes",
            category: "Full-Stack",
            technologies: "TypeScript, Next.js, NestJS, Prisma, PostgreSQL, Jest",
            image: "",
            description: "A subscription-based golf performance and charity platform with role-based access, a modular REST API, transactional monthly draw logic, and automated unit tests.",
            link: "https://github.com/M-Rajith/digital-heroes"
        },
        {
            id: 1,
            title: "Ambient Expense Approval Agent",
            category: "AI Agents",
            technologies: "Python, Google ADK 2.0, Gemini LLM, FastAPI",
            image: "/images/expense-agent.png",
            description: "An event-driven AI agent that automatically routes expense approvals: auto-approves small amounts and escalates larger ones to a Gemini-powered risk analysis with a human-in-the-loop control path.",
            link: "https://github.com/M-Rajith/ambient-expense-agent"
        },
        {
            id: 2,
            title: "AI Finance Controller",
            category: "AI / FinTech",
            technologies: "FastAPI, React, Plaid, PostgreSQL, Docker",
            image: "/images/finance-controller.png",
            description: "An AI-assisted finance controller for reconciliation, forecasting, and tax-matching, with Plaid account ingestion and deterministic logic verified by 100+ passing tests on synthetic and sandbox data.",
            link: "https://github.com/M-Rajith/ai-finance-controller-v2"
        },
        {
            id: 3,
            title: "Credit Card Fraud Detection",
            category: "AI / ML",
            technologies: "Python, TensorFlow, Keras, LSTM, Scikit-learn",
            image: "/images/fraud-detection.png",
            description: "A hybrid BiLSTM and Isolation Forest fraud-detection pipeline evaluated on the Sparkov transaction dataset; the repository documents ROC-AUC, recall and F1 results.",
            link: "https://github.com/M-Rajith/credit-fraud-detection"
        },
        {
            id: 4,
            title: "Consent Protocol",
            category: "Open Source",
            technologies: "Python, REST APIs, A2A Systems",
            image: "/images/consent-protocol.png",
            description: "Open-source contributions in Python privacy-safe logging, cache observability, and frontend component regression tests, with merged upstream pull requests.",
            link: "https://github.com/hushh-labs/hushh-research/pulls?q=is%3Apr+author%3AM-Rajith+is%3Amerged"
        },
        {
            id: 5,
            title: "Exam Control Management System",
            category: "Web App",
            technologies: "Java, SQL",
            image: "/images/ecms.png",
            description: "A Java web application built to manage exam workflows end-to-end, developed as part of an ERP Software Design Event.",
            link: "https://github.com/M-Rajith/ecms"
        }
    ],
    contact: {
        email: "rajithmadana@gmail.com",
        github: "https://github.com/M-Rajith",
        linkedin: "https://www.linkedin.com/in/rajith-madana-a432b1339/"
    },
    skills: {
        develop: {
            title: "AI & AGENTS",
            description: "Building agentic AI systems & ML pipelines",
            details: "Building AI agents and machine learning pipelines using Python, Google ADK 2.0, and Gemini LLM. Working with decision-routing logic, human-in-the-loop control, and hybrid models like LSTM + Isolation Forest for fraud detection.",
            tools: ["Python", "Google ADK 2.0", "Gemini LLM", "TensorFlow", "Keras", "Scikit-learn", "Pandas", "AI Agents", "Human-in-the-loop"]
        },
        design: {
            title: "SOFTWARE ENGINEERING",
            description: "Reliable APIs & full-stack applications",
            details: "I build backend APIs and web applications with Java, Python, TypeScript and React, backed by relational databases. I test edge cases, review changes, and collaborate via GitHub.",
            tools: ["Java", "Spring Boot", "FastAPI", "TypeScript", "React", "PostgreSQL", "REST APIs", "Kafka", "Git", "Pytest", "Vitest", "CI"]
        }
    }
};

