// ============================================================================
// Site copy. Team members, partners and testimonials are NOT here:
// add those from the admin page at /admin.
// ============================================================================

export const brand = {
  name: "ArmUp Studio",
  email: "uparmstudio@gmail.com",
  phone1: "+91 8719838082",
  phone2: "+91 9109068848",
  whatsapp: "https://wa.me/918719838082",
  location: "Remote, available worldwide",
};

// Phrases the hero types out after "We build".
export const heroPhrases = [
  "AI chatbots & voicebots",
  "websites & web apps",
  "custom CRM systems",
  "Android apps",
  "process automation",
];

// The big numbers in the About section.
export const stats = [
  { value: "20+", label: "engineers from different companies and MNCs" },
  { value: "30+", label: "technologies across AI, web, mobile and cloud" },
  { value: "24h", label: "or less to get a reply from us" },
];

export const services = [
  {
    id: "ai-chatbots",
    title: "AI Chatbots & Voicebots",
    description:
      "Custom conversational AI trained on your business — for support, sales, and internal workflows. Text or voice, integrated with your existing tools.",
    tags: ["LLM Integration", "NLP", "24/7 Support"],
  },
  {
    id: "web-apps",
    title: "Websites & Web Applications",
    description:
      "Fast, responsive, production-grade web apps — from marketing sites to complex internal dashboards — built on modern stacks.",
    tags: ["Full-Stack Development", "Deployment", "Responsive Design"],
  },
  {
    id: "crm",
    title: "Custom CRM Systems",
    description:
      "CRMs tailored to how your team actually works — lead tracking, pipelines, automations — instead of paying for features you don't need.",
    tags: ["Automation", "Dashboards", "Integrations"],
  },
  {
    id: "android",
    title: "Android App Development",
    description:
      "Native and cross-platform Android apps connected to your backend and APIs, built for real-world usage and easy maintenance.",
    tags: ["Mobile Apps", "Play Store Ready"],
  },
  {
    id: "automation",
    title: "Process Automation",
    description:
      "We identify repetitive, error-prone manual tasks in your workflow and replace them with reliable automated pipelines.",
    tags: ["Automation Pipelines", "Time Savings", "Error Reduction"],
  },
  {
    id: "ai-solutions",
    title: "Custom AI Solutions",
    description:
      "Document intelligence, recommendation engines, predictive models, and more — applied AI built around a real business problem.",
    tags: ["AI Agents", "Machine Learning", "Natural Language Processing", "AI Strategy"],
  },
];

export const whyUs = [
  {
    title: "Direct Access, No Middlemen",
    description: "You work directly with the engineers building your product — not a rotating cast of account managers.",
  },
  {
    title: "Full-Stack + AI, In-House",
    description: "One team covers frontend, backend, mobile, and applied AI — fewer handoffs, faster delivery.",
  },
  {
    title: "Built to Reduce Manual Work",
    description: "Every solution we design starts with one question: what delay or error can we remove from your workflow?",
  },
  {
    title: "Flexible Team Size",
    description: "With 20+ engineers to draw on, we match the team to the project and add people when the scope grows.",
  },
];

export const founders = [
  {
    id: "founder-1",
    name: "Arun Meena",
    designation: "Co-Founder & Lead Engineer",
    experience: [
      "Software Engineer - AI at Profinch Solutions Pvt. Ltd.",
      "Previously Engineering Trainee at OLA Electric",
    ],
    education: "MCA, NIT Karnataka",
    achievements: [
      "Achieved All India Rank 150 in NIMCET 2023",
      "Delivered data automation systems for battery testing and analysis at the OLA Electric Battery Innovation Center",
    ],
    // Optional: any of github / linkedin / website. Leave out what doesn't apply.
    links: {
      github: "https://github.com/ArunMeena-MCA",
      linkedin: "https://www.linkedin.com/in/arun-meena-nitk/",
      website: "https://my-portfolio-a-one.vercel.app/",
    },
  },
  {
    id: "founder-2",
    name: "Ujjwal Panchal",
    designation: "Co-Founder & AI Lead",
    experience: ["Software Engineer - AI at Profinch Solutions Pvt. Ltd."],
    education: "MCA, NIT Karnataka",
    achievements: [
      "Achieved All India Rank 154 in NIMCET 2023",
      "SSB Recommended for Indian Navy",
      "Worked as a Teaching Assistant for AI/ML courses at KIT",
    ],
    links: {},
  },
];

// The AI part of the toolkit gets its own large card.
export const aiToolkit = {
  name: "AI & ML",
  capabilities: [
    { title: "LLM applications", description: "Chat, search, writing and document features built on large language models." },
    { title: "AI agents", description: "Assistants that plan a task, use your tools and finish the work." },
    { title: "RAG", description: "Answers drawn from your own documents and data, with sources." },
    { title: "MCP", description: "One standard way to connect AI models to your systems." },
  ],
  groups: [
    { name: "Models", items: ["Claude", "OpenAI GPT", "Gemini", "Grok", "Open-source LLMs"] },
    { name: "Frameworks", items: ["LangChain", "LangGraph", "Hugging Face", "PyTorch", "TensorFlow", "Vector databases"] },
  ],
};

export const techStack = [
  {
    name: "Languages",
    accent: "amber",
    items: ["Python", "Java", "JavaScript", "TypeScript", "C++", "C#", "Go", "Kotlin", "PHP", "SQL"],
  },
  {
    name: "Backend",
    accent: "mint",
    items: ["Spring Boot", "Node.js", "Express.js", "Django", "Flask", "FastAPI", "REST APIs", "GraphQL"],
  },
  {
    name: "Frontend & mobile",
    accent: "sky",
    items: ["React.js", "Next.js", "React Native", "Android", "Tailwind CSS", "HTML", "CSS"],
  },
  {
    name: "Data & cloud",
    accent: "pink",
    items: ["PostgreSQL", "MySQL", "MongoDB", "Redis", "Firebase", "AWS", "Docker", "Kubernetes", "CI/CD"],
  },
];

// Short labels that circle in the page background. `accent`: sky, violet, pink, mint or amber.
export const orbits = [
  { name: "Languages", accent: "amber", labels: ["Python", "Java", "Go", "TS"] },
  { name: "Frontend", accent: "sky", labels: ["React", "Next.js", "Tailwind", "Android"] },
  { name: "Backend", accent: "mint", labels: ["Spring Boot", "Node", "Django", "FastAPI"] },
  { name: "AI & ML", accent: "violet", labels: ["LLMs", "Agents", "RAG", "MCP", "Claude"] },
  { name: "Data & cloud", accent: "pink", labels: ["AWS", "Docker", "Redis", "SQL"] },
];

// How an engagement runs, shown on the timeline.
export const processSteps = [
  {
    title: "Reach out",
    description:
      "Send a message about what you want to build or automate. We reply within 24 hours.",
  },
  {
    title: "Discovery call and quote",
    description:
      "A short call to understand your requirements, followed by a quote for the whole project.",
  },
  {
    title: "Build",
    description:
      "You talk directly to the engineers writing the code. We connect it to the databases, APIs and tools you already use.",
  },
  {
    title: "Launch",
    description:
      "We deploy it to production. If the scope grows, we add more of our engineers to keep pace.",
  },
];

// The panel that closes the process section: what we do beyond the first release.
export const partnership = {
  title: "We stay on after launch",
  description:
    "Hand us the whole product, not just the first version. We're open to long-term work with startups, businesses and agencies.",
  cta: "Talk about working together",
  points: [
    { title: "Build", description: "Design and development, from the first idea to a working product." },
    { title: "Deploy", description: "Hosting, domains and releases set up, so going live isn't your problem." },
    { title: "Maintain", description: "Fixes, updates and new features as your users and business grow." },
  ],
};

export const faqs = [
  {
    question: "What kind of projects do you take on?",
    answer:
      "Anything from a single-page marketing website to a full AI-powered platform — chatbots, CRMs, Android apps, and custom automation for businesses of any size.",
  },
  {
    question: "How is pricing structured?",
    answer:
      "It depends on project scope — we quote per-project after understanding your requirements in a short discovery call. Reach out via the contact form to get started.",
  },
  {
    question: "Can you work with our existing systems?",
    answer:
      "Yes — we regularly integrate with existing databases, third-party APIs, and internal tools rather than starting from scratch.",
  },
  {
    question: "Do you look after the product once it's live?",
    answer:
      "Yes. We can handle hosting, fixes, updates and new features after launch. Many products need steady work rather than a one-time build, so we're happy to work with you long term.",
  },
  {
    question: "Do you take on larger projects that need more people?",
    answer:
      "Yes. We are a group of 20+ engineers working across different companies and MNCs, so we can put more people on frontend, backend, mobile or AI work when a project needs it.",
  },
  {
    question: "How fast do you respond to inquiries?",
    answer: "We aim to respond to every inquiry within 24 hours.",
  },
];
