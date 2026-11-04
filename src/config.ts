export const config = {
    developer: {
        name: "Rajith",
        fullName: "Rajith Madana",
        title: "AI & Full-Stack Engineer",
        description: "AI & Full-Stack Engineer building agentic systems, backend services, and modern web applications. Passionate about AI agents, machine learning, and human-in-the-loop automation."
    },
    social: {
        github: "M-Rajith",
        email: "rajithmadana@gmail.com",
        location: "Andhra Pradesh, India"
    },
    about: {
        title: "About Me",
        description: "I'm Madana Sai Siva Rajith, a Computer Science undergrad at Dhanalakshmi Srinivasan University, Trichy, building toward a career in AI and full-stack engineering. I work on agentic AI systems using Google ADK and Gemini, backend services with Spring Boot, FastAPI, and Node.js, and machine learning pipelines for problems like fraud detection. I contributed to the hushh-labs/hushh-research consent-protocol backend, and I enjoy building systems that combine automation with human-in-the-loop control. Currently exploring event-driven AI agents, financial-data pipelines, and multilingual voice agent interfaces."
    },
    experiences: [
        {
            position: "Open Source Contributor \u2014 Consent Protocol",
            company: "hushh-labs/hushh-research",
            period: "Apr 2026 (45 days)",
            location: "Remote",
            description: "Contributing to the consent-protocol Python backend, working across open pull requests and collaborating with the core team on consent-based APIs and Agent-to-Agent (A2A) systems.",
            responsibilities: [
                "Building and reviewing pull requests targeting the consent-protocol backend",
                "Working with Agent-to-Agent (A2A) systems and consent-based APIs",
                "Contributed to the Hushh Tech website codebase (SEO metadata, canonical configuration)",
                "Preparing to build multilingual (English/Arabic) support for the voice agent service"
            ],
            technologies: ["Python", "REST APIs", "A2A Systems", "Git", "GitHub"]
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
            link: "https://github.com/M-Rajith/ai-finance-controller"
        },
        {
            id: 3,
            title: "Credit Card Fraud Detection",
            category: "AI / ML",
            technologies: "Python, TensorFlow, Keras, LSTM, Scikit-learn",
            image: "/images/fraud-detection.png",
            description: "A hybrid fraud-detection pipeline combining LSTM sequence modeling with Isolation Forest anomaly detection to flag suspicious transactions.",
            link: ""
        },
        {
            id: 4,
            title: "Consent Protocol",
            category: "Open Source",
            technologies: "Python, REST APIs, A2A Systems",
            image: "/images/consent-protocol.png",
            description: "A 45-day open-source contribution (starting April 2026) to the consent-protocol Python backend in hushh-labs/hushh-research, working with Agent-to-Agent (A2A) systems and consent-based APIs.",
            link: "https://github.com/hushh-labs/hushh-research"
        },
        {
            id: 5,
            title: "Exam Control Management System",
            category: "Web App",
            technologies: "Java, SQL",
            image: "/images/ecms.png",
            description: "A Java web application built to manage exam workflows end-to-end, developed as part of an ERP Software Design Event.",
            link: ""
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
            title: "FULL-STACK",
            description: "Backend services & modern web applications",
            details: "Building backend services and full-stack applications using Java, Spring Boot, FastAPI, and Node.js. Working with REST APIs, Kafka, and databases including MongoDB, SQL, and H2.",
            tools: ["Java", "Spring Boot", "FastAPI", "Node.js", "REST APIs", "Kafka", "JPA", "MongoDB", "SQL", "React", "Git"]
        }
    }
};

