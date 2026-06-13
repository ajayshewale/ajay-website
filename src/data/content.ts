export const profile = {
  name: "Ajay Shewale",
  initials: "AS",
  role: "Software Engineer @ AWS",
  location: "Seattle, WA",
  email: "shewaleajay10@gmail.com",
  linkedin: "https://www.linkedin.com/in/ajay-shewale-a32324113",
  resumeUrl: "/Ajay_Shewale_Resume.pdf",
}

export const nav = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "research", label: "Research" },
  { id: "contact", label: "Contact" },
]

export const hero = {
  eyebrow: "Software Engineer, AWS — Seattle",
  headline: "I build the systems that keep a planet-scale fleet observable.",
  subhead:
    "I design and ship distributed systems, cloud infrastructure, and GenAI-powered tooling at AWS — previously a founding engineer at a Y Combinator-backed startup and a published Explainable AI researcher.",
  stats: [
    {
      value: 7,
      suffix: "M+",
      label: "Hosts running my logging agent across the AWS fleet",
    },
    {
      value: 35,
      suffix: "%",
      label: "Faster query resolution with an AI-native ops assistant",
    },
    {
      value: 45,
      suffix: "%",
      label: "MoM user growth driving a YC-backed travel app",
    },
  ],
}

export const about = {
  paragraphs: [
    "I'm a Software Engineer on the CloudWatch team at AWS, where I build the logging and observability infrastructure that millions of internal hosts depend on — from a systemd-based logging agent streaming 500K+ logs a day, to ingestion pipelines that normalize raw telemetry into the OCSF schema and land it in Apache Iceberg for fast, ETL-free analytics.",
    "Before AWS, I was a founding engineer at Fountain9 (Y Combinator W21), where I helped build an AI-driven demand-forecasting platform end-to-end — React on the frontend, distributed Python/Django services and data pipelines on the backend — and stood up the CI/CD pipeline that cut deployment time by 60%. Earlier, I co-founded Blubyn, a voice-based travel assistant that shipped to a 4.5-star rating on iOS and Android.",
    "I hold a Master's in Software Engineering from RIT, where I worked as a research assistant studying the robustness of Explainable AI techniques like LIME, SHAP, and Integrated Gradients under adversarial attack — work that's since been published. These days, most of my AWS work sits at the intersection of distributed systems and applied GenAI: knowledge bases, MCP servers, and RAG pipelines that help engineers resolve operational issues faster.",
  ],
  facts: [
    { label: "Based in", value: "Seattle, WA" },
    { label: "Currently", value: "Software Engineer, AWS CloudWatch" },
    { label: "Focus", value: "Distributed systems & applied GenAI" },
    { label: "Education", value: "M.S. Software Engineering, RIT" },
    { label: "Started coding", value: "2013, IIIT Vadodara" },
    { label: "Past life", value: "Founding engineer, Fountain9 (YC W21)" },
  ],
}

export type ExperienceItem = {
  company: string
  role: string
  period: string
  location: string
  bullets: string[]
  tags: string[]
}

export const experience: ExperienceItem[] = [
  {
    company: "Amazon Web Services",
    role: "Software Engineer",
    period: "Jul 2023 — Present",
    location: "Seattle, WA",
    bullets: [
      "Built and deployed a systemd-based unified logging agent across 7M+ internal hosts, streaming 500K+ logs/day into CloudWatch and emitting native operational metrics for agent health and delivery monitoring.",
      "Built CloudWatch log-ingestion pipelines and backend processors for field enrichment, value-mapping, and OCSF schema normalization — improving query performance by 30%+.",
      "Contributed to CloudWatch's Apache Iceberg-compatible log storage, landing operational logs in open-table format for downstream analytics without duplicate ETL/export pipelines.",
      "Designed and built an internal AI-native assistant with an LLM knowledge base and MCP server, reducing operational query-resolution time by 35%.",
      "Developed a Go-based automated log-cleanup agent across 1.6M+ hosts, emitting disk-health and fleet metrics via CloudWatch EMF to proactively remediate disk-pressure risks.",
    ],
    tags: ["Go", "Java", "AWS", "CloudWatch", "Apache Iceberg", "MCP", "Bedrock"],
  },
  {
    company: "Rochester Institute of Technology",
    role: "Graduate Research Assistant",
    period: "Aug 2022 — May 2023",
    location: "Rochester, NY",
    bullets: [
      "Researched the correctness, stability, and correlation of state-of-the-art Explainable AI techniques — LIME, SHAP, and Integrated Gradients — under adversarial attack.",
      "Implemented FGSM and PGD adversarial attacks against a ResNet50 model classifying ImageNet traffic-sign images.",
      "Derived and implemented a new metric for evaluating the quality of LIME, SHAP, and Integrated Gradients explanations.",
      "Awarded the Graduate Research Assistant role with scholarship, selected from 200 graduates in the Software Department.",
    ],
    tags: ["Python", "PyTorch", "Explainable AI", "Research"],
  },
  {
    company: "SparkCognition",
    role: "Software Engineer Intern",
    period: "May 2022 — Aug 2022",
    location: "San Francisco Bay Area",
    bullets: [
      "Shipped an end-to-end feature enabling users to update curtailment configurations directly from the UI.",
      "Helped deploy the platform for new enterprise clients.",
      "Contributed to an asset-performance platform with dashboards for key performance indicators and access management.",
    ],
    tags: ["Python", "React", "Dashboards"],
  },
  {
    company: "Fountain9 (Y Combinator W21)",
    role: "Senior Software Engineer — Founding Engineer",
    period: "Feb 2019 — Aug 2021",
    location: "Mumbai, India",
    bullets: [
      "Built and shipped 10+ features end-to-end on an AI-driven demand-forecasting and inventory-planning platform — full-stack across React, distributed Python/Django services, and PostgreSQL/MongoDB data pipelines on AWS.",
      "Designed forecast-evaluation and accuracy-validation pipelines over time-series demand and sales data, supporting acquisition of 12+ enterprise clients and ~70% QoQ revenue growth.",
      "Stood up a documented Jenkins CI/CD pipeline that cut deployment time by 60%, enabling reliable, high-frequency releases across a multi-service architecture.",
    ],
    tags: ["React", "Python", "Django", "PostgreSQL", "MongoDB", "AWS", "Jenkins"],
  },
  {
    company: "Blubyn",
    role: "Co-Founder & CTO",
    period: "Sep 2017 — Jan 2019",
    location: "Mumbai, India",
    bullets: [
      "Co-founded and led engineering for a voice-based travel assistant — Django REST APIs with Dialogflow NLP for multi-turn conversations and a recommendation engine based on user history and travel behavior.",
      "Integrated Skyscanner and Hotels.com for end-to-end in-app trip booking, driving 45% month-over-month user growth.",
      "Shipped Android and iOS apps to a 4.5-star Play Store rating; selected for Y Combinator Startup School and the RISE Conference in Hong Kong.",
    ],
    tags: ["Django", "Dialogflow", "Android", "iOS", "NLP"],
  },
]

export type Project = {
  title: string
  description: string
  tags: string[]
  metric?: string
}

export const projects: Project[] = [
  {
    title: "Fleet-Wide Logging Agent",
    description:
      "A systemd-based unified logging agent deployed across 7M+ internal AWS hosts, streaming 500K+ logs/day into CloudWatch and emitting native operational metrics for agent health and delivery monitoring.",
    tags: ["Go", "systemd", "CloudWatch", "OCSF"],
    metric: "7M+ hosts",
  },
  {
    title: "AI-Native Ops Assistant",
    description:
      "An internal assistant backed by an LLM knowledge base and an MCP server, giving engineers grounded, conversational answers to operational questions and cutting query-resolution time by 35%.",
    tags: ["AWS Bedrock", "Claude", "MCP", "RAG"],
    metric: "35% faster",
  },
  {
    title: "Iceberg Log Lake",
    description:
      "Apache Iceberg-compatible log storage for CloudWatch, landing operational logs in open-table format so downstream teams can query and analyze them directly — no duplicate ETL or export pipelines required.",
    tags: ["Apache Iceberg", "CloudWatch", "Data Lake"],
    metric: "Zero-ETL",
  },
  {
    title: "Demand Forecasting Platform",
    description:
      "End-to-end feature work on an AI-driven demand-forecasting and inventory-planning platform for enterprise retailers — React frontend, Django services, and forecast-accuracy pipelines over large-scale time-series data.",
    tags: ["React", "Django", "PostgreSQL", "AWS"],
    metric: "12+ clients",
  },
]

export const skills: { group: string; items: string[] }[] = [
  {
    group: "Languages",
    items: ["Java", "Python", "Go", "JavaScript", "C++", "C", "Ruby", "HTML/CSS"],
  },
  {
    group: "GenAI & LLM Tooling",
    items: ["AWS Bedrock", "Claude", "MCP", "RAG Pipelines", "Prompt Engineering"],
  },
  {
    group: "Frameworks",
    items: ["React", "Node.js", "Flask", "Django", "Spring Boot", "gRPC"],
  },
  {
    group: "Databases",
    items: ["PostgreSQL", "MongoDB", "Elasticsearch", "Redis", "DynamoDB"],
  },
  {
    group: "Cloud & Observability",
    items: [
      "AWS",
      "GCP",
      "Azure",
      "CloudWatch",
      "OpenTelemetry",
      "OCSF",
      "Apache Iceberg",
      "Grafana",
      "Docker",
      "Terraform",
      "Jenkins",
      "Kafka",
    ],
  },
  {
    group: "Core Concepts",
    items: [
      "Distributed Systems",
      "System Design",
      "Microservices",
      "API Design",
      "Algorithms & Data Structures",
      "OOP",
    ],
  },
]

export type Paper = {
  title: string
  venue: string
  year: string
}

export const research: Paper[] = [
  {
    title: "Investigate the Impact of Baselines on Integrated Gradients for Explainable AI",
    venue: "Independent research publication",
    year: "2023",
  },
  {
    title:
      "SoK: Modeling Explainability in Security Analytics for Interpretability, Trustworthiness, and Usability",
    venue: "18th International Conference on Availability, Reliability and Security (ARES '23)",
    year: "2023",
  },
]

export type Honor = {
  title: string
  org: string
  year: string
}

export const honors: Honor[] = [
  {
    title: "Graduate Research Assistantship & Scholarship",
    org: "Selected from 200 graduates, Software Department — RIT",
    year: "2022",
  },
  {
    title: "Y Combinator Accelerator (W21)",
    org: "Founding team member — Fountain9",
    year: "2021",
  },
  {
    title: "India's Top 20 Tech Startup — YourStory",
    org: "Winner, Ignite Up Startup Challenge — Fountain9",
    year: "2021",
  },
  {
    title: "Y Combinator Startup School & RISE Conference, Hong Kong",
    org: "Selected as Co-Founder — Blubyn",
    year: "2018",
  },
]

export type EducationItem = {
  school: string
  degree: string
  period: string
  location: string
}

export const education: EducationItem[] = [
  {
    school: "Rochester Institute of Technology",
    degree: "Master's in Software Engineering",
    period: "Aug 2021 — May 2023",
    location: "Rochester, NY",
  },
  {
    school: "Indian Institute of Information Technology, Vadodara",
    degree: "B.Tech in Computer Science",
    period: "Aug 2013 — May 2017",
    location: "Vadodara, India",
  },
]
