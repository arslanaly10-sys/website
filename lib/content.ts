export type Service = [title: string, body: string];
export type Offer = [name: string, duration: string, pricing: string, body: string];
export type Step = [title: string, body: string];
export type QA = [question: string, answer: string];

export type Practice = {
  slug: "growth" | "ai-automation" | "software";
  label: string;
  nav: string;
  title: string;
  description: string;
  heading: string;
  lede: string;
  outcomes: string[];
  short: string[];
  services: Service[];
  offers: Offer[];
  steps: Step[];
  tools: string[];
  faq: QA[];
};

export const site = {
  name: "Northvane",
  url: process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000"),
  email: "hello@northvane.com",
  tagline: "Pipeline, automation and software for growing companies.",
};

export const practices: Practice[] = [
  {
    slug: "growth",
    label: "Growth",
    nav: "Growth",
    title: "Growth: lead generation, outbound and appointment setting",
    description:
      "Outbound lead generation, appointment setting, inbound marketing and CRM operations run by a senior growth team.",
    heading: "Qualified meetings with the buyers you actually want",
    lede: "Outbound, inbound and appointment setting run by a senior growth team. We build your lists, write your messaging, run your campaigns and put qualified meetings in your calendar.",
    outcomes: [
      "Defined ideal customer profile and target accounts",
      "Multichannel outbound live within 30 days",
      "Weekly pipeline report you can act on",
    ],
    short: [
      "Outbound lead generation",
      "Appointment setting and SDRs",
      "Inbound, SEO and paid media",
      "CRM and pipeline operations",
    ],
    services: [
      ["Outbound lead generation", "Ideal customer profile work, verified lists, and email plus LinkedIn sequences, with deliverability set up properly from day one."],
      ["Appointment setting", "SDR-as-a-service: we qualify replies and book meetings straight into your sales team's calendar."],
      ["Inbound and SEO", "Technical SEO, content that ranks for buying-intent searches, and landing pages built to convert."],
      ["Paid media", "Google, LinkedIn and Meta campaigns tied to pipeline, not just clicks."],
      ["CRM and pipeline ops", "HubSpot setup, lead scoring, routing and dashboards your team will actually use."],
      ["Business development", "Account-based campaigns, partnerships and sales collateral for strategic deals."],
    ],
    offers: [
      ["Pipeline Sprint", "30 days", "Fixed price", "Ideal customer profile, lists, messaging and first campaigns live, with a results review at day 30."],
      ["Growth Retainer", "Monthly", "Ongoing", "Outbound and inbound run continuously, with weekly reporting and monthly strategy reviews."],
      ["Dedicated SDR team", "Monthly", "Per SDR", "Trained SDRs who work your accounts and book meetings for your closers."],
    ],
    steps: [
      ["Define", "Ideal customer profile, offer and target accounts"],
      ["Build", "Lists, messaging, domains and sequences"],
      ["Launch", "Test angles and channels in small batches"],
      ["Scale", "Double down on what books meetings"],
    ],
    tools: ["HubSpot", "Apollo", "Clay", "Instantly", "LinkedIn Sales Navigator", "Google Ads", "LinkedIn Ads", "Meta Ads", "Semrush"],
    faq: [
      ["How fast will we see meetings?", "Campaigns usually go live within two to three weeks, once domains are warmed and lists are verified. Replies start in the first weeks after launch. We'll set realistic targets with you during the sprint."],
      ["Do you work in our CRM?", "Yes. We work inside your HubSpot or other CRM so every lead and conversation stays yours."],
      ["Can you sell into the GCC?", "Yes. We run English and Arabic outreach, and use WhatsApp and LinkedIn where email underperforms."],
    ],
  },
  {
    slug: "ai-automation",
    label: "AI & Automation",
    nav: "AI & Automation",
    title: "AI & Automation: AI agents, voice, chat and workflow automation",
    description:
      "AI agents, voice and chat assistants, and workflow automation with n8n, Make and Zapier, built inside the tools you already use.",
    heading: "AI agents and automations that take work off your team",
    lede: "We find the repetitive work in sales, support and operations, then replace it with AI agents and automated workflows that run inside the tools you already use.",
    outcomes: [
      "A ranked list of automations by return",
      "Agents built, tested and monitored",
      "Hours back for your team every week",
    ],
    short: [
      "AI agents for sales, support and ops",
      "Voice and chat assistants",
      "Workflow automation",
      "Document and data processing",
    ],
    services: [
      ["AI agents", "Agents that qualify leads, answer customers, update systems and hand off to people when it matters."],
      ["Voice agents", "Inbound receptionists and outbound qualification calls that sound natural and log every call."],
      ["Chat assistants", "Website and WhatsApp assistants trained on your own content, in English and Arabic."],
      ["Workflow automation", "n8n, Make and Zapier workflows connecting your CRM, email, forms, finance and operations tools."],
      ["Document processing", "Invoices, contracts and forms read, checked and entered into your systems automatically."],
      ["Knowledge assistants", "Private assistants that answer staff questions from your documents, policies and data."],
    ],
    offers: [
      ["AI Readiness Audit", "2 weeks", "Fixed price", "We map your workflows, size the time and cost, and deliver a prioritised automation roadmap."],
      ["Automation Build", "3–6 weeks", "Fixed scope", "One high-return workflow or agent, built, tested with your team and launched."],
      ["Run & Improve", "Monthly", "Retainer", "Monitoring, tuning, new automations, and a monthly report on hours saved."],
    ],
    steps: [
      ["Audit", "Map workflows and measure the manual effort"],
      ["Prioritise", "Rank each automation by return and risk"],
      ["Build", "Develop and test with your team"],
      ["Run", "Monitor, measure and improve"],
    ],
    tools: ["OpenAI", "Claude", "n8n", "Make", "Zapier", "Vapi", "Retell", "Twilio", "WhatsApp Business API", "HubSpot", "Airtable"],
    faq: [
      ["Is our data safe with AI tools?", "We use business-grade APIs that don't train on your data, keep access to the minimum needed, and offer EU-hosted options where required."],
      ["What if the AI gets something wrong?", "We design in human review for important steps, log every action, and monitor accuracy after launch."],
      ["Do we need technical staff?", "No. We build, document and run the automations, and train your team to use them."],
    ],
  },
  {
    slug: "software",
    label: "Custom Software",
    nav: "Software",
    title: "Custom Software: product design, web, mobile and agentic AI",
    description:
      "Product discovery, UI/UX design, web and mobile development, agentic AI systems and digital transformation by senior teams.",
    heading: "Custom software, designed and engineered by senior teams",
    lede: "From product discovery to launch and scale, we design and build web platforms, mobile apps and agentic AI systems, with the same accountability we bring to growth and automation.",
    outcomes: [
      "Clear scope and estimate before the build",
      "Releases every two weeks",
      "Code, documentation and infrastructure owned by you",
    ],
    short: [
      "Product discovery and UI/UX",
      "Web, SaaS and mobile apps",
      "Agentic AI and LLM systems",
      "Digital transformation",
    ],
    services: [
      ["Product discovery", "Workshops, user research and a clickable prototype that turns an idea into a scoped, estimated plan."],
      ["UI/UX design", "Product design and design systems that make complex software simple to use."],
      ["Web and SaaS platforms", "Scalable web applications, client portals and SaaS products built on modern stacks."],
      ["Mobile apps", "Cross-platform iOS and Android apps with React Native or Flutter."],
      ["Agentic AI systems", "LLM-powered features, AI agents and retrieval systems built properly into your product."],
      ["Digital transformation", "Modernising legacy systems, moving to the cloud, and digitising manual processes end to end."],
    ],
    offers: [
      ["Discovery Sprint", "2–3 weeks", "Fixed price", "Scope, user flows, a clickable prototype and a build estimate you can take anywhere."],
      ["MVP Build", "8–12 weeks", "Fixed scope", "A production-ready first version, launched and instrumented."],
      ["Dedicated Team", "Monthly", "Team-based", "Product, design and engineering working as part of your company."],
    ],
    steps: [
      ["Discover", "Goals, users and technical scope"],
      ["Design", "UX flows, UI and prototype"],
      ["Build", "Two-week sprints with working demos"],
      ["Launch", "Release, measure and scale"],
    ],
    tools: ["React", "Next.js", "Node.js", "Python", "React Native", "Flutter", "PostgreSQL", "AWS", "Azure", "Vercel", "OpenAI & Claude APIs"],
    faq: [
      ["Do we own the code?", "Yes. All code, designs and infrastructure live in your accounts from day one."],
      ["Can you join our existing team?", "Yes. Dedicated teams can work inside your process, tools and sprint rhythm."],
      ["How do you estimate?", "Every build starts with a discovery sprint, so the estimate is based on a defined scope, not a guess."],
    ],
  },
];

export const getPractice = (slug: Practice["slug"]) => practices.find((p) => p.slug === slug)!;

export const industries = [
  "SaaS & technology",
  "Real estate & proptech",
  "Healthcare & clinics",
  "E-commerce & retail",
  "Financial services",
  "Logistics & supply chain",
  "Professional services",
  "Education",
];

export const homeFaq: QA[] = [
  ["Do we have to use all three practices?", "No. Most clients start with one, usually outbound or an AI audit, and add the others when there's a clear reason."],
  ["How is pricing structured?", "First steps are fixed-scope and fixed-price. Ongoing work is a monthly retainer or a dedicated team. You'll get a written proposal after the audit call."],
  ["What size companies do you work with?", "B2B companies from roughly 10 to 500 people, from funded startups to established firms modernising how they sell and operate."],
  ["Which regions do you cover?", "North America, the UK and Europe, and the GCC, with English and Arabic delivery."],
];
