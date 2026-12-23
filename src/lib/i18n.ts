export type Language = "en" | "ar";

export interface ServiceItem {
  id: string;
  title: string;
  shortDesc: string;
  details: string;
  useCases: string[];
  tools: string[];
}

export interface SolutionItem {
  id: string;
  title: string;
  summary: string;
  problemLabel: string;
  problem: string;
  solutionLabel: string;
  solution: string;
  flowSteps: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  status: string;
  description: string;
  architectureSummary: string;
  tags: string[];
  highlights: string[];
  disclaimer: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface WhyItem {
  title: string;
  description: string;
}

export interface TranslationContent {
  meta: {
    title: string;
    description: string;
  };
  brand: {
    name: string;
    tagline: string;
    positioning: string;
    location: string;
  };
  nav: {
    home: string;
    services: string;
    solutions: string;
    projects: string;
    about: string;
    contact: string;
    cta: string;
    switchLang: string;
    menuOpen: string;
    menuClose: string;
  };
  hero: {
    label: string;
    headlinePrefix: string;
    headlineHighlight: string;
    headlineSuffix: string;
    supportingText: string;
    primaryCta: string;
    secondaryCta: string;
    trustStatement: string;
    diagram: {
      badge: string;
      status: string;
      nodes: {
        messages: { title: string; subtitle: string; detail: string };
        ai: { title: string; subtitle: string; detail: string };
        workflows: { title: string; subtitle: string; detail: string };
        database: { title: string; subtitle: string; detail: string };
        apps: { title: string; subtitle: string; detail: string };
      };
      hint: string;
    };
  };
  services: {
    eyebrow: string;
    heading: string;
    description: string;
    learnMore: string;
    showLess: string;
    discussCta: string;
    useCasesLabel: string;
    items: ServiceItem[];
  };
  solutions: {
    eyebrow: string;
    heading: string;
    description: string;
    items: SolutionItem[];
  };
  projects: {
    eyebrow: string;
    heading: string;
    description: string;
    viewProject: string;
    closeModal: string;
    architectureLabel: string;
    capabilitiesLabel: string;
    stackLabel: string;
    requestSimilar: string;
    items: ProjectItem[];
  };
  process: {
    eyebrow: string;
    heading: string;
    description: string;
    steps: ProcessStep[];
  };
  whyWasl: {
    eyebrow: string;
    heading: string;
    description: string;
    coreMessage: string;
    items: WhyItem[];
  };
  contact: {
    eyebrow: string;
    heading: string;
    supportingText: string;
    directTitle: string;
    emailLabel: string;
    instagramLabel: string;
    locationLabel: string;
    locationValue: string;
    form: {
      fullName: string;
      fullNamePlaceholder: string;
      businessName: string;
      businessNamePlaceholder: string;
      email: string;
      emailPlaceholder: string;
      service: string;
      servicePlaceholder: string;
      serviceOptions: string[];
      message: string;
      messagePlaceholder: string;
      submit: string;
      submitting: string;
      validation: {
        fullNameRequired: string;
        emailInvalid: string;
        serviceRequired: string;
        messageShort: string;
      };
      successTitle: string;
      successMessage: string;
      unconfiguredTitle: string;
      unconfiguredMessage: string;
      openEmailApp: string;
      copyMessage: string;
      copied: string;
      errorTitle: string;
      errorMessage: string;
      sendAnother: string;
    };
  };
  footer: {
    description: string;
    tagline: string;
    navigationTitle: string;
    servicesTitle: string;
    connectTitle: string;
    copyright: string;
  };
}

export const translations: Record<Language, TranslationContent> = {
  en: {
    meta: {
      title: "Wasl Agency | Connect Your Business to the Future",
      description:
        "Wasl Agency builds intelligent AI automation systems, smart assistants, and seamless integrations for growing businesses in Egypt and beyond.",
    },
    brand: {
      name: "Wasl Agency",
      tagline: "Connect Your Business to the Future.",
      positioning: "AI Automation & Business Solutions Agency",
      location: "Based in Egypt",
    },
    nav: {
      home: "Home",
      services: "Services",
      solutions: "Solutions",
      projects: "Projects",
      about: "About",
      contact: "Contact",
      cta: "Let's Talk",
      switchLang: "العربية",
      menuOpen: "Open navigation menu",
      menuClose: "Close navigation menu",
    },
    hero: {
      label: "AI AUTOMATION AGENCY",
      headlinePrefix: "Your Business Deserves a ",
      headlineHighlight: "Smarter",
      headlineSuffix: " Way to Work.",
      supportingText:
        "We build intelligent automation systems, AI-powered assistants, and seamless integrations that help businesses save time and work smarter.",
      primaryCta: "Let's Talk",
      secondaryCta: "Explore Our Work",
      trustStatement: "Built for businesses ready to work smarter.",
      diagram: {
        badge: "Connected Architecture",
        status: "System Orchestration",
        nodes: {
          messages: {
            title: "Customer Messages",
            subtitle: "WhatsApp · Web · Email",
            detail: "Captures inquiries across channels in real time.",
          },
          ai: {
            title: "AI Assistant",
            subtitle: "Intent & Knowledge RAG",
            detail: "Understands requests, queries your catalog, and drafts accurate replies.",
          },
          workflows: {
            title: "Automated Workflows",
            subtitle: "n8n · Routing Rules",
            detail: "Executes approvals, follow-ups, and multi-step business logic.",
          },
          database: {
            title: "Business Database",
            subtitle: "Catalog · Leads · Bookings",
            detail: "Keeps products, pricing, and customer records structured and synced.",
          },
          apps: {
            title: "Connected Applications",
            subtitle: "CRM · Gmail · Telegram",
            detail: "Triggers instant team alerts and updates the tools you already use.",
          },
        },
        hint: "Select any node to inspect how systems connect",
      },
    },
    services: {
      eyebrow: "What We Do",
      heading: "Less Manual Work. More Possibilities.",
      description:
        "We connect the tools you already use and build intelligent systems around your business.",
      learnMore: "Learn more",
      showLess: "Show less",
      discussCta: "Discuss this service",
      useCasesLabel: "Typical Applications",
      items: [
        {
          id: "ai-automation",
          title: "AI Automation",
          shortDesc:
            "Build intelligent workflows that automate repetitive business operations using n8n and AI.",
          details:
            "We replace manual copy-pasting and scattered spreadsheets with reliable workflows that classify requests, extract data, and trigger actions automatically.",
          useCases: [
            "Automated document and inquiry classification",
            "Scheduled reporting and operational summaries",
            "AI-assisted data enrichment and routing",
          ],
          tools: ["n8n", "LLMs", "Webhooks", "REST APIs"],
        },
        {
          id: "ai-chatbots",
          title: "AI Chatbots & Assistants",
          shortDesc:
            "Create smart assistants that answer customer questions, understand requests, and provide automated support.",
          details:
            "Grounded directly in your structured product catalogs, pricing rules, and FAQs—so responses stay accurate, helpful, and consistent.",
          useCases: [
            "Catalog and pricing inquiry assistants",
            "Multilingual Arabic & English customer support",
            "Structured order or quote intake via chat",
          ],
          tools: ["RAG", "Knowledge Bases", "Telegram", "Web Chat"],
        },
        {
          id: "process-automation",
          title: "Business Process Automation",
          shortDesc:
            "Automate lead management, bookings, notifications, customer follow-ups, and daily operations.",
          details:
            "Turn slow manual handoffs into structured pipelines where every lead, booking, and team notification happens in the right order.",
          useCases: [
            "Instant lead capture and CRM organization",
            "Reservation validation and automated reminders",
            "Internal team alerts via Email or Telegram",
          ],
          tools: ["FastAPI", "Supabase", "SQLite", "Gmail"],
        },
        {
          id: "api-integrations",
          title: "API Integrations",
          shortDesc:
            "Connect your favorite applications, databases, and services into one seamless ecosystem.",
          details:
            "Bridge disconnected tools with clean, maintainable API middleware so data flows cleanly without manual exports or duplicated entries.",
          useCases: [
            "Two-way sync between forms, databases, and sheets",
            "Custom FastAPI webhooks and connectors",
            "Unified notification pipelines across platforms",
          ],
          tools: ["REST APIs", "FastAPI", "Webhooks", "PostgreSQL"],
        },
      ],
    },
    solutions: {
      eyebrow: "Featured Solutions",
      heading: "Solutions That Make Business Easier.",
      description:
        "Focused systems designed around everyday bottlenecks that slow growing businesses down.",
      items: [
        {
          id: "smart-support",
          title: "Smart Customer Support",
          summary:
            "AI assistants that answer customer questions automatically using your business information.",
          problemLabel: "The Problem",
          problem:
            "Teams spend hours repeating the same product specs, pricing details, and availability answers across chats—while customers wait for replies outside business hours.",
          solutionLabel: "How Wasl Solves It",
          solution:
            "We connect an AI assistant to your verified business knowledge and catalog so customers get clear, accurate answers anytime, with complex requests routed to your team.",
          flowSteps: ["Customer Question", "Catalog / FAQ Lookup", "Accurate Reply"],
        },
        {
          id: "lead-management",
          title: "Automated Lead Management",
          summary:
            "Capture leads, organize customer information, and send instant notifications.",
          problemLabel: "The Problem",
          problem:
            "Inquiries arrive from forms, messages, and emails with no central tracking—making follow-ups inconsistent and easy to miss.",
          solutionLabel: "How Wasl Solves It",
          solution:
            "Every incoming inquiry is automatically validated, saved to a structured database, tagged by service interest, and pushed instantly to your team.",
          flowSteps: ["Lead Captured", "Structured Storage", "Instant Team Alert"],
        },
        {
          id: "smart-booking",
          title: "Smart Booking Systems",
          summary:
            "Automate reservations, confirmations, and reminders.",
          problemLabel: "The Problem",
          problem:
            "Back-and-forth scheduling messages, manual calendar checks, and forgotten reminders drain staff time and frustrate clients.",
          solutionLabel: "How Wasl Solves It",
          solution:
            "An automated booking workflow validates availability, logs confirmed reservations, sends branded confirmations, and schedules timely reminders.",
          flowSteps: ["Booking Request", "Slot Validation", "Confirmation & Reminder"],
        },
      ],
    },
    projects: {
      eyebrow: "Featured Projects",
      heading: "Built to Solve Real Problems.",
      description:
        "Working demonstrations and prototypes showcasing how Wasl designs practical automation and AI systems.",
      viewProject: "View Project",
      closeModal: "Close details",
      architectureLabel: "System Architecture",
      capabilitiesLabel: "Core Capabilities & Stack",
      stackLabel: "Technologies",
      requestSimilar: "Build a Similar System",
      items: [
        {
          id: "paint-pricing-ai",
          title: "Paint Pricing AI Assistant",
          category: "AI Chatbot / RAG",
          status: "Prototype / Demo",
          description:
            "An intelligent paint catalog assistant that answers product and pricing questions using a structured product database.",
          architectureSummary:
            "Combines natural language and voice understanding with structured database retrieval so users can ask about paint types, coverage, and quantities and receive calculated pricing grounded in catalog data.",
          tags: [
            "Text & Voice Understanding",
            "AI Product Search",
            "Catalog Integration",
            "Conversation Memory",
            "Automated Calculations",
          ],
          highlights: [
            "Text and voice message understanding",
            "AI-powered product search across structured SKUs",
            "Live product catalog and pricing database integration",
            "Multi-turn conversation memory for follow-up questions",
            "Automated quantity and cost calculations",
          ],
          disclaimer:
            "Demonstration prototype built to showcase RAG-backed product pricing and conversational automation.",
        },
        {
          id: "lead-management-system",
          title: "Lead Management System",
          category: "Business Automation",
          status: "Demo",
          description:
            "A system that organizes incoming leads and automates notifications and lead management.",
          architectureSummary:
            "Receives incoming lead submissions via API endpoints, normalizes and stores records in SQLite through FastAPI, and orchestrates instant team notifications and follow-up tasks with n8n.",
          tags: ["n8n", "FastAPI", "SQLite", "APIs"],
          highlights: [
            "Automated webhook and form lead ingestion",
            "FastAPI backend validation and structured routing",
            "Persistent SQLite lead registry and status tracking",
            "Instant internal notifications via connected APIs",
          ],
          disclaimer:
            "Functional demonstration system illustrating end-to-end automated lead capture and notification workflows.",
        },
        {
          id: "automated-booking-system",
          title: "Automated Booking System",
          category: "Workflow Automation",
          status: "Demo",
          description:
            "A booking workflow that manages reservations, validates information, and sends automated notifications.",
          architectureSummary:
            "Validates customer reservation requests against stored schedule rules in Supabase, records confirmed bookings, delivers confirmation emails through Gmail, and dispatches live alerts to staff via Telegram.",
          tags: ["n8n", "Supabase", "Gmail", "Telegram"],
          highlights: [
            "Automated reservation intake and field validation",
            "Supabase database persistence and conflict checks",
            "Automated confirmation emails sent via Gmail",
            "Instant staff notifications delivered via Telegram",
          ],
          disclaimer:
            "Functional demonstration workflow showcasing multi-service booking orchestration without manual coordination.",
        },
      ],
    },
    process: {
      eyebrow: "How We Work",
      heading: "From Idea to Intelligent Automation.",
      description:
        "A clear, collaborative engineering process built around your daily operations.",
      steps: [
        {
          number: "01",
          title: "Discover",
          description: "Understand your business and identify repetitive tasks.",
        },
        {
          number: "02",
          title: "Design",
          description: "Plan the automation system around your needs.",
        },
        {
          number: "03",
          title: "Build",
          description: "Develop, integrate, and test your solution.",
        },
        {
          number: "04",
          title: "Launch & Improve",
          description: "Deploy the system and refine it as your business grows.",
        },
      ],
    },
    whyWasl: {
      eyebrow: "Why Wasl?",
      heading: "Technology Should Make Life Easier.",
      description:
        "We focus on clarity, reliability, and practical systems—never bloated complexity.",
      coreMessage: "Wasl connects your business to smarter systems.",
      items: [
        {
          title: "Solutions tailored to your business",
          description:
            "Every workflow and assistant is shaped around how your team actually operates—not forced into a rigid template.",
        },
        {
          title: "Smart AI-powered systems",
          description:
            "Thoughtful use of AI where it genuinely removes friction, understands customers, and structures messy inputs.",
        },
        {
          title: "Seamless integrations",
          description:
            "Connect your existing messaging channels, databases, email, and internal tools into one unified flow.",
        },
        {
          title: "Clear communication",
          description:
            "Direct collaboration in plain language, transparent milestones, and clean documentation you can understand.",
        },
        {
          title: "Practical solutions focused on real problems",
          description:
            "We build systems that solve concrete operational bottlenecks—so your team can focus on serving customers and growing.",
        },
      ],
    },
    contact: {
      eyebrow: "Start a Conversation",
      heading: "Ready to Connect Your Business to Something Better?",
      supportingText:
        "Tell us what slows your business down. Let's build a smarter way to work.",
      directTitle: "Direct Contact",
      emailLabel: "Email",
      instagramLabel: "Instagram",
      locationLabel: "Region",
      locationValue: "Egypt · Serving Businesses Everywhere",
      form: {
        fullName: "Full Name",
        fullNamePlaceholder: "e.g. Karim Hassan",
        businessName: "Business Name",
        businessNamePlaceholder: "e.g. Nile Trade Co.",
        email: "Email Address",
        emailPlaceholder: "you@company.com",
        service: "Service Needed",
        servicePlaceholder: "Select a service",
        serviceOptions: [
          "Wasl AI",
          "AI Automation",
          "AI Chatbots & Assistants",
          "Business Process Automation",
          "API Integrations",
          "Custom Solution / Not Sure Yet",
        ],
        message: "Tell Us About Your Project",
        messagePlaceholder:
          "Describe the repetitive tasks, tools you use, or customer workflows you want to improve...",
        submit: "Send Message",
        submitting: "Validating & Sending...",
        validation: {
          fullNameRequired: "Please enter your full name.",
          emailInvalid: "Please enter a valid email address.",
          serviceRequired: "Please select the service you need.",
          messageShort: "Please share a few details about your project (at least 15 characters).",
        },
        successTitle: "Message Sent Successfully",
        successMessage:
          "Thank you for reaching out to Wasl Agency. Your inquiry has been delivered and we will respond shortly.",
        unconfiguredTitle: "Email Backend Not Connected Yet",
        unconfiguredMessage:
          "Your form input was validated, but no live email or webhook integration is configured on this server yet. To ensure we never pretend a message was sent, please send directly using your email app or copy your inquiry below.",
        openEmailApp: "Send via Email App",
        copyMessage: "Copy Inquiry Details",
        copied: "Copied!",
        errorTitle: "Could Not Send Message",
        errorMessage:
          "Something went wrong while processing your request. Please try again or email us directly at waslagency.eg@gmail.com.",
        sendAnother: "Start another message",
      },
    },
    footer: {
      description:
        "An AI automation agency based in Egypt helping small and medium-sized businesses automate repetitive work and build smarter systems.",
      tagline: "Connecting Ideas. Automating Possibilities.",
      navigationTitle: "Navigation",
      servicesTitle: "Services",
      connectTitle: "Connect",
      copyright: "Wasl Agency. All rights reserved.",
    },
  },
  ar: {
    meta: {
      title: "وكالة وصل | اربط عملك بالمستقبل",
      description:
        "وكالة وصل تبني أنظمة أتمتة ذكية، ومساعدين مدعومين بالذكاء الاصطناعي، وتكاملات سلسة للشركات الصغيرة والمتوسطة في مصر وخارجها.",
    },
    brand: {
      name: "وكالة وصل",
      tagline: "اربط عملك بالمستقبل.",
      positioning: "وكالة أتمتة بالذكاء الاصطناعي وحلول الأعمال",
      location: "مقرها مصر",
    },
    nav: {
      home: "الرئيسية",
      services: "الخدمات",
      solutions: "الحلول",
      projects: "المشاريع",
      about: "عن وصل",
      contact: "تواصل معنا",
      cta: "لنتحدث",
      switchLang: "EN",
      menuOpen: "فتح قائمة التنقل",
      menuClose: "إغلاق قائمة التنقل",
    },
    hero: {
      label: "وكالة أتمتة بالذكاء الاصطناعي",
      headlinePrefix: "عملك يستحق طريقة ",
      headlineHighlight: "أذكى",
      headlineSuffix: " للعمل.",
      supportingText:
        "نبني أنظمة أتمتة ذكية، ومساعدين مدعومين بالذكاء الاصطناعي، وتكاملات سلسة تساعد الشركات على توفير الوقت والعمل بذكاء أكبر.",
      primaryCta: "لنتحدث",
      secondaryCta: "استكشف أعمالنا",
      trustStatement: "مصمم للشركات المستعدة للعمل بطريقة أذكى.",
      diagram: {
        badge: "بنية أنظمة مترابطة",
        status: "تنسيق الأنظمة",
        nodes: {
          messages: {
            title: "رسائل العملاء",
            subtitle: "واتساب · الويب · البريد",
            detail: "تلتقط استفسارات العملاء من القنوات المختلفة فور وصولها.",
          },
          ai: {
            title: "مساعد الذكاء الاصطناعي",
            subtitle: "فهم الطلبات وقاعدة المعرفة",
            detail: "يفهم الأسئلة، يبحث في الكتالوج، ويصيغ ردوداً دقيقة.",
          },
          workflows: {
            title: "سير العمل المؤتمت",
            subtitle: "n8n · قواعد التوجيه",
            detail: "ينفذ الموافقات والمتابعات ومنطق العمل متعدد الخطوات تلقائياً.",
          },
          database: {
            title: "قاعدة بيانات العمل",
            subtitle: "المنتجات · العملاء · الحجوزات",
            detail: "تحفظ الأسعار والبيانات وسجلات العملاء بشكل منظم ومحدّث.",
          },
          apps: {
            title: "التطبيقات المتصلة",
            subtitle: "CRM · Gmail · تيليجرام",
            detail: "ترسل إشعارات فورية للفريق وتحدّث الأدوات التي تستخدمها يومياً.",
          },
        },
        hint: "اختر أي عقدة لاستعراض كيفية ترابط الأنظمة",
      },
    },
    services: {
      eyebrow: "ماذا نقدم",
      heading: "عمل يدوي أقل. إمكانيات أكبر.",
      description:
        "نربط الأدوات التي تستخدمها بالفعل ونبني أنظمة ذكية مصممة حول طبيعة عملك.",
      learnMore: "اعرف المزيد",
      showLess: "عرض أقل",
      discussCta: "ناقش هذه الخدمة",
      useCasesLabel: "تطبيقات عملية",
      items: [
        {
          id: "ai-automation",
          title: "الأتمتة بالذكاء الاصطناعي",
          shortDesc:
            "بناء مسارات عمل ذكية تؤتمت العمليات المتكررة في شركتك باستخدام n8n والذكاء الاصطناعي.",
          details:
            "نستبدل النسخ اليدوي والملفات المتفرقة بمسارات موثوقة تصنف الطلبات وتستخرج البيانات وتنفذ الإجراءات تلقائياً.",
          useCases: [
            "تصنيف الرسائل والمستندات تلقائياً",
            "تقارير وملخصات تشغيلية مجدولة",
            "توجيه الطلبات وإثراء البيانات بالذكاء الاصطناعي",
          ],
          tools: ["n8n", "LLMs", "Webhooks", "REST APIs"],
        },
        {
          id: "ai-chatbots",
          title: "الشات بوت والمساعدون الأذكياء",
          shortDesc:
            "إنشاء مساعدين أذكياء يجيبون عن أسئلة العملاء ويفهمون الطلبات ويقدمون دعماً آلياً.",
          details:
            "مساعدون مرتبطون مباشرة بكتالوج منتجاتك وقواعد التسعير والأسئلة الشائعة لتقديم إجابات دقيقة ومتسقة.",
          useCases: [
            "مساعدو استعلام عن الكتالوج والأسعار",
            "دعم عملاء باللغتين العربية والإنجليزية",
            "استلام طلبات أو عروض أسعار منظمة عبر المحادثة",
          ],
          tools: ["RAG", "قواعد المعرفة", "تيليجرام", "شات الويب"],
        },
        {
          id: "process-automation",
          title: "أتمتة عمليات الأعمال",
          shortDesc:
            "أتمتة إدارة العملاء المحتملين، الحجوزات، الإشعارات، متابعات العملاء، والعمليات اليومية.",
          details:
            "نحوّل الإجراءات اليدوية البطيئة إلى منظومة متكاملة تضمن متابعة كل عميل وحجز وإشعار في وقته.",
          useCases: [
            "تسجيل وتنظيم العملاء المحتملين فورياً",
            "التحقق من الحجوزات وإرسال التذكيرات تلقائياً",
            "إشعارات داخلية للفريق عبر البريد أو تيليجرام",
          ],
          tools: ["FastAPI", "Supabase", "SQLite", "Gmail"],
        },
        {
          id: "api-integrations",
          title: "تكامل الأنظمة وواجهات API",
          shortDesc:
            "ربط تطبيقاتك وقواعد بياناتك وخدماتك المفضلة في منظومة واحدة متناسقة.",
          details:
            "نوصل الأنظمة المنفصلة عبر واجهات برمجية نظيفة وقابلة للصيانة لتتدفق البيانات دون إدخال مكرر.",
          useCases: [
            "مزامنة بين النماذج وقواعد البيانات والجداول",
            "تطوير واجهات ربط مخصصة باستخدام FastAPI",
            "توحيد قنوات الإشعارات بين المنصات المختلفة",
          ],
          tools: ["REST APIs", "FastAPI", "Webhooks", "PostgreSQL"],
        },
      ],
    },
    solutions: {
      eyebrow: "حلول مختارة",
      heading: "حلول تجعل إدارة عملك أسهل.",
      description:
        "أنظمة عملية مصممة لمعالجة التحديات اليومية التي تبطئ نمو الشركات.",
      items: [
        {
          id: "smart-support",
          title: "دعم العملاء الذكي",
          summary:
            "مساعدون بالذكاء الاصطناعي يجيبون عن أسئلة العملاء تلقائياً بالاعتماد على معلومات عملك.",
          problemLabel: "المشكلة",
          problem:
            "يقضي الفريق ساعات في تكرار نفس تفاصيل المنتجات والأسعار والمواعيد عبر الرسائل، بينما ينتظر العملاء خارج ساعات العمل.",
          solutionLabel: "كيف تحلها وصل",
          solution:
            "نربط مساعداً ذكياً بمعلومات عملك وكتالوجك المعتمد ليحصل العملاء على إجابات واضحة في أي وقت، مع تحويل الحالات الخاصة لفريقك.",
          flowSteps: ["سؤال العميل", "بحث في الكتالوج", "رد فوري دقيق"],
        },
        {
          id: "lead-management",
          title: "إدارة العملاء المحتملين المؤتمتة",
          summary:
            "التقاط بيانات العملاء المحتملين، تنظيمها، وإرسال إشعارات فورية للفريق.",
          problemLabel: "المشكلة",
          problem:
            "تصل الاستفسارات من النماذج والرسائل والبريد دون نظام مركزي، مما يؤدي إلى بطء المتابعة أو ضياع بعض الفرص.",
          solutionLabel: "كيف تحلها وصل",
          solution:
            "يتم التحقق من كل استفسار تلقائياً وحفظه في قاعدة بيانات منظمة وتصنيفه حسب الخدمة مع إشعار فوري للمسؤول.",
          flowSteps: ["استلام الطلب", "تخزين منظم", "إشعار فوري للفريق"],
        },
        {
          id: "smart-booking",
          title: "أنظمة الحجز الذكية",
          summary:
            "أتمتة المواعيد والحجوزات ورسائل التأكيد والتذكير.",
          problemLabel: "المشكلة",
          problem:
            "المراسلات المتكررة لتحديد المواعيد والمراجعة اليدوية ونسيان التذكيرات تستهلك وقت الفريق وتؤثر على تجربة العميل.",
          solutionLabel: "كيف تحلها وصل",
          solution:
            "سير عمل آلي يتحقق من التوافر، يسجل الحجز المؤكد، يرسل رسالة تأكيد منظمة، ويجدول التذكيرات تلقائياً.",
          flowSteps: ["طلب الحجز", "التحقق من الموعد", "تأكيد وتذكير تلقائي"],
        },
      ],
    },
    projects: {
      eyebrow: "مشاريع ونماذج عملية",
      heading: "مصممة لحل مشكلات حقيقية.",
      description:
        "نماذج وتجارب عملية توضح كيف تبني وكالة وصل أنظمة ذكاء اصطناعي وأتمتة قابلة للتطبيق.",
      viewProject: "عرض المشروع",
      closeModal: "إغلاق التفاصيل",
      architectureLabel: "بنية النظام",
      capabilitiesLabel: "القدرات الأساسية",
      stackLabel: "التقنيات المستخدمة",
      requestSimilar: "اطلب نظاماً مشابهاً",
      items: [
        {
          id: "paint-pricing-ai",
          title: "مساعد تسعير الدهانات بالذكاء الاصطناعي",
          category: "شات بوت / RAG",
          status: "نموذج أولي / Demo",
          description:
            "مساعد ذكي لكتالوج الدهانات يجيب عن أسئلة المنتجات والأسعار بالاعتماد على قاعدة بيانات منظمة.",
          architectureSummary:
            "يجمع بين فهم الرسائل النصية والصوتية والبحث الدقيق في قاعدة بيانات المنتجات لحساب الكميات والأسعار بناءً على بيانات الكتالوج الفعلية.",
          tags: [
            "فهم النصوص والصوت",
            "بحث ذكي في المنتجات",
            "تكامل مع الكتالوج",
            "ذاكرة للمحادثة",
            "حسابات آلية",
          ],
          highlights: [
            "فهم الرسائل النصية والصوتية للعملاء",
            "بحث ذكي في المنتجات عبر قاعدة بيانات منظمة",
            "تكامل مباشر مع كتالوج المنتجات وقوائم الأسعار",
            "ذاكرة محادثة لمتابعة الأسئلة المتتالية بسلاسة",
            "حسابات تلقائية للكميات والتكلفة",
          ],
          disclaimer:
            "نموذج أولي تجريبي (Prototype / Demo) يوضح قدرات المساعدات الذكية المعتمدة على قواعد البيانات.",
        },
        {
          id: "lead-management-system",
          title: "نظام إدارة العملاء المحتملين",
          category: "أتمتة الأعمال",
          status: "نموذج عرض / Demo",
          description:
            "نظام ينظم بيانات العملاء المحتملين الواردة ويؤتمت الإشعارات وإدارة المتابعة.",
          architectureSummary:
            "يستقبل بيانات العملاء عبر نقاط اتصال برمجية، يتحقق منها ويحفظها في SQLite عبر FastAPI، ثم يدير الإشعارات الفورية عبر n8n.",
          tags: ["n8n", "FastAPI", "SQLite", "APIs"],
          highlights: [
            "استقبال آلي لبيانات العملاء من النماذج والواجهات",
            "معالجة والتحقق من البيانات عبر FastAPI",
            "حفظ منظم وتتبع للحالة في قاعدة بيانات SQLite",
            "إشعارات فورية للفريق عبر واجهات API متصلة",
          ],
          disclaimer:
            "نظام عرض عملي (Demo) يوضح مسار التقاط العملاء وتنظيمهم وإرسال الإشعارات تلقائياً.",
        },
        {
          id: "automated-booking-system",
          title: "نظام الحجز المؤتمت",
          category: "أتمتة سير العمل",
          status: "نموذج عرض / Demo",
          description:
            "سير عمل للحجوزات يدير المواعيد ويتحقق من صحة البيانات ويرسل إشعارات آلية.",
          architectureSummary:
            "يتحقق من طلبات الحجز مقابل البيانات المخزنة في Supabase، يسجل الحجوزات المؤكدة، يرسل رسائل التأكيد عبر Gmail، وينبّه الفريق فوراً عبر Telegram.",
          tags: ["n8n", "Supabase", "Gmail", "Telegram"],
          highlights: [
            "استقبال طلبات الحجز والتحقق من الحقول تلقائياً",
            "تخزين الحجوزات ومنع التعارض عبر Supabase",
            "إرسال رسائل تأكيد تلقائية عبر Gmail",
            "تنبيهات فورية لفريق العمل عبر Telegram",
          ],
          disclaimer:
            "نموذج عرض عملي (Demo) يوضح أتمتة الحجوزات والتنسيق بين عدة خدمات دون تدخل يدوي.",
        },
      ],
    },
    process: {
      eyebrow: "كيف نعمل",
      heading: "من الفكرة إلى الأتمتة الذكية.",
      description:
        "خطوات عمل واضحة ومنظمة تنطلق من واقع عملياتك اليومية.",
      steps: [
        {
          number: "01",
          title: "الاستكشاف",
          description: "نفهم طبيعة عملك ونحدد المهام المتكررة التي تستهلك الوقت.",
        },
        {
          number: "02",
          title: "التصميم",
          description: "نخطط بنية نظام الأتمتة بما يناسب احتياجاتك وأدواتك.",
        },
        {
          number: "03",
          title: "البناء",
          description: "نطور الحل ونربط الأنظمة ونختبر كل مسار بدقة.",
        },
        {
          number: "04",
          title: "الإطلاق والتطوير",
          description: "نطلق النظام ونحسّنه باستمرار مع نمو أعمالك.",
        },
      ],
    },
    whyWasl: {
      eyebrow: "لماذا وصل؟",
      heading: "التقنية يجب أن تجعل الحياة أسهل.",
      description:
        "نركز على الوضوح والموثوقية والحلول العملية—بعيداً عن التعقيد غير الضروري.",
      coreMessage: "وصل تربط عملك بأنظمة أذكى.",
      items: [
        {
          title: "حلول مصممة خصيصاً لعملك",
          description:
            "كل مسار عمل ومساعد ذكي يُبنى ليناسب طريقة عمل فريقك الفعلية، لا قوالب جامدة.",
        },
        {
          title: "أنظمة ذكية مدعومة بالذكاء الاصطناعي",
          description:
            "توظيف مدروس للذكاء الاصطناعي في المواضع التي تزيل العبء وتفهم العملاء وتنظم البيانات.",
        },
        {
          title: "تكامل سلس بين الأدوات",
          description:
            "ربط قنوات التواصل وقواعد البيانات والبريد والأدوات الداخلية في تدفق واحد مترابط.",
        },
        {
          title: "تواصل واضح وشفاف",
          description:
            "تعاون مباشر بلغة واضحة، ومراحل عمل محددة، وتوثيق سهل الفهم.",
        },
        {
          title: "حلول عملية تركز على مشكلات حقيقية",
          description:
            "نبني أنظمة تعالج عقبات التشغيل اليومية ليتمكن فريقك من التركيز على خدمة العملاء والنمو.",
        },
      ],
    },
    contact: {
      eyebrow: "ابدأ المحادثة",
      heading: "هل أنت مستعد لربط عملك بنظام أفضل؟",
      supportingText:
        "أخبرنا بما يبطئ سير العمل في شركتك، ولنبنِ معاً طريقة أذكى للإنجاز.",
      directTitle: "تواصل مباشر",
      emailLabel: "البريد الإلكتروني",
      instagramLabel: "إنستغرام",
      locationLabel: "النطاق",
      locationValue: "مصر · نخدم الشركات في كل مكان",
      form: {
        fullName: "الاسم الكامل",
        fullNamePlaceholder: "مثال: كريم حسن",
        businessName: "اسم الشركة أو المشروع",
        businessNamePlaceholder: "مثال: شركة النيل للتجارة",
        email: "البريد الإلكتروني",
        emailPlaceholder: "name@company.com",
        service: "الخدمة المطلوبة",
        servicePlaceholder: "اختر الخدمة",
        serviceOptions: [
          "Wasl AI",
          "الأتمتة بالذكاء الاصطناعي",
          "الشات بوت والمساعدون الأذكياء",
          "أتمتة عمليات الأعمال",
          "تكامل الأنظمة وواجهات API",
          "حل مخصص / غير متأكد بعد",
        ],
        message: "أخبرنا عن مشروعك",
        messagePlaceholder:
          "اشرح المهام المتكررة أو الأدوات التي تستخدمها أو تجربة العملاء التي ترغب في تحسينها...",
        submit: "إرسال الرسالة",
        submitting: "جاري التحقق والإرسال...",
        validation: {
          fullNameRequired: "يرجى إدخال الاسم الكامل.",
          emailInvalid: "يرجى إدخال بريد إلكتروني صحيح.",
          serviceRequired: "يرجى اختيار الخدمة المطلوبة.",
          messageShort: "يرجى كتابة نبذة عن مشروعك (15 حرفاً على الأقل).",
        },
        successTitle: "تم إرسال الرسالة بنجاح",
        successMessage:
          "شكراً لتواصلك مع وكالة وصل. تم استلام رسالتك وسنرد عليك في أقرب وقت.",
        unconfiguredTitle: "خدمة البريد غير مفعلة على الخادم بعد",
        unconfiguredMessage:
          "تم التحقق من بيانات النموذج، لكن لم يتم ربط خدمة بريد إلكتروني أو Webhook حية على هذا الخادم بعد. التزاماً بالشفافية، لن ندّعي إرسال الرسالة؛ يمكنك إرسالها مباشرة عبر تطبيق البريد أو نسخ التفاصيل أدناه.",
        openEmailApp: "إرسال عبر تطبيق البريد",
        copyMessage: "نسخ تفاصيل الرسالة",
        copied: "تم النسخ!",
        errorTitle: "تعذر إرسال الرسالة",
        errorMessage:
          "حدث خطأ أثناء معالجة طلبك. يرجى المحاولة مرة أخرى أو مراسلتنا مباشرة على waslagency.eg@gmail.com.",
        sendAnother: "إرسال رسالة أخرى",
      },
    },
    footer: {
      description:
        "وكالة أتمتة بالذكاء الاصطناعي مقرها مصر، تساعد الشركات الصغيرة والمتوسطة على أتمتة المهام المتكررة وبناء أنظمة أذكى.",
      tagline: "نربط الأفكار. نؤتمت الإمكانيات.",
      navigationTitle: "التنقل",
      servicesTitle: "الخدمات",
      connectTitle: "التواصل",
      copyright: "وكالة وصل. جميع الحقوق محفوظة.",
    },
  },
};
