const STORAGE_KEY = "rc-lang";
const SUPPORTED_LANGS = ["en", "fr"];
const DEFAULT_LANG = "en";

const translations = {
  en: {
    common: {
      cta: { bookDemo: "Book a demo", bookCall: "Book a call", bookVideoDemo: "Book a video demo" },
      video: { watch: "Watch on a dedicated page" },
      salesCta: { eyebrow: "Talk to sales", title: "A project in mind? Let's talk for 30 minutes.", desc: "Pick a time that suits you. You get a confirmation and a short preparation page, and we come prepared.", topic: "Book a call on this topic", general: "Book a sales call" },
      nav: {
        home: "Home",
        whatWeDo: "What We Do",
        ourWork: "Our Work",
        about: "About",
        bookCall: "Book a call"
      },
      footer: {
        tagline: "Innovation at your fingertips",
        news: "News",
        blog: "Insights",
        tools: "Tools",
        store: "Store",
        careers: "Careers",
        contact: "Contact Us",
        companyHeading: "Company",
        trustHeading: "Trust & Security",
        security: "Security",
        privacyProtection: "Privacy Protection",
        gdpr: "GDPR",
        support: "Support",
        legalHeading: "Legal",
        legalNotice: "Legal Notice",
        privacyPolicy: "Privacy Policy",
        cookiePolicy: "Cookie Policy",
        termsUse: "Terms of Use",
        termsConditions: "Terms & Conditions",
        rights: "All Rights Reserved"
      },
      aria: {
        brandHome: "ROBUST CODE home",
        toggleMenu: "Toggle menu",
        resetSelection: "Reset selection",
        instagram: "Instagram",
        x: "X",
        linkedin: "LinkedIn",
        changeLanguage: "Change language"
      }
    },
    units: {
      rcData: {
        title: "RC•DATA",
        desc: "Data Engineering, Architecture, and Business Intelligence Pipelines."
      },
      rcXp: {
        title: "RC•XP",
        desc: "Seamless and Immersive Omnichannel Experiences.",
        badge: "In Partnership with Rahlab"
      },
      rcCore: {
        title: "RC•CORE",
        desc: "Software Engineering, Applications, CRM/ERP, AI Automation Workflows, AI Agents, Cybersecurity, and Global/Local Payment APIs."
      },
      rcStudio: {
        title: "RC•STUDIO",
        desc: "Brand Storytelling and Creative Digital Content Engineering.",
        badge: "In Partnership with Rahlab"
      }
    },
    home: {
      hero: {
        eyebrow: "ROBUST CODE S.a.r.l",
        title: "Innovation at your fingertips",
        ctaBook: "Book a call",
        ctaPrimary: "Explore What We Do",
        ctaSecondary: "View Our Work"
      },
      ecosystem: {
        eyebrow: "Digital Ecosystem Map",
        title: "Engineering capabilities mapped as one connected system",
        core: "ROBUST CORE",
        legend: {
          applications: "Applications",
          payments: "Integrations & Payments",
          infrastructure: "Infrastructure & Data"
        }
      },
      cards: {
        customWeb: { label: "Custom Web", desc: "Responsive web platforms engineered for speed and reliability." },
        mobile: { label: "Mobile iOS/Android", desc: "Native and cross-platform apps for iOS and Android." },
        crm: { label: "Custom CRM", desc: "Tailored CRM systems for sales and customer lifecycle management." },
        erp: { label: "Enterprise ERP", desc: "End-to-end ERP for multi-entity operations and reporting." },
        payments: { label: "Stripe / PayPal / Flexpaie", desc: "Global and DRC-local payment rails unified into one checkout layer." },
        apiGateway: { label: "API Gateway", desc: "Unified routing, authentication, and rate-limiting across every service." },
        cyber: { label: "Cybersecurity", desc: "Hardening, monitoring, and incident response for critical systems." },
        dataEng: { label: "Data Engineering", desc: "Pipelines and warehousing that keep data reliable at scale." },
        analytics: { label: "Analytics", desc: "Business intelligence dashboards built on governed data." }
      },
      detail: {
        category: "Digital Ecosystem",
        title: "Robust Core",
        desc: "Hover or select any capability to see how it connects to the Robust Core."
      },
      whatWeDo: {
        eyebrow: "What We Do",
        title: "Four focused business units for end-to-end transformation"
      },
      partners: {
        eyebrow: "Technology Partners",
        title: "We choose technology based on the business requirement, not the other way around."
      },
      clients: {
        eyebrow: "Trusted By",
        titlePart1: "Awesome ",
        titleHighlight1: "clients",
        titlePart2: " and ",
        titleHighlight2: "brands",
        titlePart3: " we've worked with"
      }
    },
    whatWeDo: {
      eyebrow: "Business Units",
      title: "What We Do",
      subtitle: "Digital Transformation and Engineering executed by four specialist units.",
      exploreCta: "Explore the Unit"
    },
    ourWork: {
      eyebrow: "Delivery Portfolio",
      title: "Our Work",
      subtitle: "Delivery portfolio across product, platform, and partnerships.",
      exploreCta: "Explore Case Study",
      tabs: {
        all: "All Work",
        core: "Robust Code Core",
        rahlab: "Rahlab",
        partnerships: "Partnerships"
      },
      cards: {
        erp: { title: "ERP Command Suite", meta: "Robust Code Core • Platform", desc: "Enterprise ERP orchestration for multi-entity operations and reporting." },
        crm: { title: "Custom CRM Engine", meta: "Partnership with Rahlab • Product", desc: "Lead lifecycle automation and sales intelligence for distributed teams." },
        experience: { title: "Experience Narratives", meta: "Partnership with Rahlab • Experience", desc: "Immersive omnichannel storytelling crafted with Rahlab." },
        content: { title: "Digital Content Studio", meta: "Partnership with Rahlab • Content", desc: "Technical media production for digital-first campaigns and products." },
        fintech: { title: "Fintech Integrations", meta: "Partnerships • Payments", desc: "Stripe, PayPal, and Flexpaie payment rails for local and global payments." },
        alliance: { title: "Cross-Org Platform Alliance", meta: "Partnerships • Platform", desc: "API-level collaboration between engineering, content, and distribution partners." }
      }
    },
    about: {
      eyebrow: "About",
      title: "Engineering-first transformation for high-stakes operations",
      subtitle: "ROBUST CODE S.a.r.l designs and scales software systems across product engineering, data, cybersecurity, and payment infrastructure.",
      mission: { title: "Mission", desc: "Build resilient digital platforms that accelerate growth while preserving security, compliance, and speed." },
      approach: { title: "Approach", desc: "Specification-driven engineering with measurable delivery, transparent governance, and modular architecture." },
      presence: { title: "Presence", desc: "Operations and delivery across local and international markets, including DRC payment ecosystems." },
      motto: { title: "Motto", desc: "Innovation at your fingertips." },
      vision: {
        eyebrow: "The Founder's Dream",
        name: "Jean-Luc Luzemba",
        headline: "Digitalising Africa",
        text: "Validated in Europe for global scale. Engineered to transform the African continent with world-class native architecture.",
        card1: "Global Validation",
        card2: "African Infrastructure"
      }
    },
    news: {
      eyebrow: "News",
      title: "Latest updates from ROBUST CODE",
      subtitle: "Platform releases, strategic partnerships, and delivery milestones will be published here."
    },
    blog: {
      eyebrow: "Blog",
      title: "Engineering notes and transformation insights",
      subtitle: "This page has moved. Read our articles on business, AI, automation and Belgian digitalization on Insights."
    },
    careers: {
      eyebrow: "Careers",
      title: "Build with engineers who care about resilience",
      subtitle: "We are hiring across software, data, product, and cybersecurity disciplines.",
      contact: "Contact: careers@robust-code.com"
    },
    contact: {
      eyebrow: "Contact Us",
      title: "Let us engineer your next transformation chapter",
      groups: {
        call: "Book a call",
        operations: "Operations",
        trust: "Trust & DPO",
        socials: "Socials"
      },
      rows: {
        call: "30-minute discovery call · pick a time",
        general: "General Inquiries",
        careers: "Careers",
        security: "Security",
        privacy: "Data Protection Officer",
        support: "Support",
        instagram: "Instagram",
        x: "X",
        linkedin: "LinkedIn"
      }
    },
    videoReports: {
      formEyebrow: "Request yours",
      formTitle: "Tell us about your reports",
      formIntro: "Answer a few questions and we will come back to you with a clear proposal.",
      fName: "Full name",
      fCompany: "Company",
      fEmail: "Work e-mail",
      fRole: "Role (optional)",
      fAudience: "Who reads your reports?",
      aChoose: "Choose…",
      aManagement: "Management",
      aBoard: "Board / investors",
      aClients: "Clients",
      aPartners: "Partners",
      aTeam: "Internal team",
      aOther: "Other",
      fFrequency: "How often do you report?",
      qWeekly: "Weekly",
      qMonthly: "Monthly",
      qQuarterly: "Quarterly",
      qOther: "Other",
      fLanguage: "Narration language",
      lEn: "English",
      lFr: "French",
      lNl: "Dutch",
      lOther: "Other",
      fMessage: "Anything we should know? (optional)",
      fConsent: "I agree that Robust Code uses these details to answer my request.",
      fPrivacy: "Privacy policy",
      fSubmit: "Send my request",
      mSending: "Sending…",
      mOk: "Thank you, your request is in. We will get back to you shortly.",
      mError: "Something went wrong. Please e-mail us at contact@robust-code.com.",
      mInvalid: "Please check the highlighted fields.",
      homeEyebrow: "New service",
      homeTitle: "Automated Video Reports",
      homeDesc: "Your monthly report as a three-minute film: narrated in your own voice, animated in your brand, built only from facts.",
      homeCta: "Discover the service",
      homeCta2: "Request yours",
      eyebrow: "New service · RC•CORE · AI Automation",
      title: "Automated Video Reports",
      subtitle: "Your monthly report as a three-minute film. Narrated in your own voice, animated in your brand, built only from facts.",
      ctaPrimary: "Request yours",
      videoNote: "This video was made with the same pipeline. Narration: AI-generated voice, cloned with recorded consent.",
      problemEyebrow: "The problem",
      problemTitle: "Great work disappears into slides",
      problemBody: "Monthly reports are long, written for the author, and rarely read to the end. Managers, partners and clients want three answers: where are we, can we trust it, and what happens next. A short narrated film answers them in minutes, on any phone.",
      howEyebrow: "How it works",
      howTitle: "Set up once. Ready every month.",
      step1Num: "01",
      step1Title: "Connect your data",
      step1Desc: "We connect to the sources that already hold the truth: project tools, tests and deployments, CRM or business figures.",
      step2Num: "02",
      step2Title: "Your voice, with consent",
      step2Desc: "We clone the voice of your spokesperson with their recorded consent, or design a voice for you. It runs locally and is always labelled as AI.",
      step3Num: "03",
      step3Title: "Your brand, once",
      step3Desc: "Colours, fonts, logo and tone are designed into the animation once, so every report looks like you.",
      step4Num: "04",
      step4Title: "Every month, it's ready",
      step4Desc: "A new film is generated from the latest evidence. You review the script, approve it, and share it.",
      getEyebrow: "What you get",
      getTitle: "A report people watch to the end",
      get1: "A monthly narrated video report built only from verifiable evidence: lifecycle stage, proof, next milestone.",
      get2: "Formats for every channel: 16:9 for meetings and LinkedIn, 1:1, 4:5 and 9:16 for social feeds and Reels.",
      get3: "Burned-in captions, so it works with the sound off.",
      get4: "A human-approved script every time. Nothing is published without your review.",
      get5: "Transparent AI: synthetic narration is always disclosed on screen.",
      planetTitle: "Good for business. Good for the planet.",
      planetBody: "Fewer printed reports means less paper waste. Take yours, reduce paper pollution, and do your part for our planet.",
      faqEyebrow: "Questions",
      faq1q: "Is it really our spokesperson's voice?",
      faq1a: "Yes, if they want it to be. We only clone a voice with the recorded consent of the person it belongs to. If you prefer, we design a voice instead.",
      faq2q: "Where is our data processed?",
      faq2a: "Voice generation runs locally on our machines, not on a public voice platform. Data access is agreed with you during setup, in line with GDPR.",
      faq3q: "How much does it cost?",
      faq3a: "Pricing depends on your data sources, languages and how often you report. Tell us what you need and we will send you a clear quote.",
      ctaTitle: "Change the way you present your work",
      ctaBody: "Robust Code introduces automated video reports. Request yours today.",
      ctaPrimary2: "Request yours",
      ctaArticle: "Read how we built it",
      promoEyebrow: "New service",
      promoTitle: "Automated Video Reports",
      promoDesc: "Your monthly report as a three-minute film, narrated in your voice and built from facts.",
      studioLinkTitle: "Your reports, as films",
      studioLinkDesc: "Our storytelling, brand and voice work also powers a ready-made service: automated video reports, built from your data every month.",
      studioLinkCta: "See the service",
      promoCta: "Discover the service"
    },
    robustSchool: {
      eyebrow: "A ROBUST CODE product · Education",
      title: "Robust School",
      lead: "School management software for private schools in West and Central Africa: pupils and parents, school fees and receipts, attendance, grades and report cards, and messages to parents by WhatsApp and SMS.",
      publisher: "Robust School is developed and operated by ROBUST CODE SARL (Kinshasa, DR Congo), with an office in Brussels, Belgium.",
      cta: "Open Robust School",
      f1Title: "Fees and receipts",
      f1Desc: "Instalments, payments, numbered receipts and arrears follow-up for every pupil.",
      f2Title: "Attendance",
      f2Desc: "Roll call by class, with parents informed of absences the same day.",
      f3Title: "Grades and report cards",
      f3Desc: "Marks, averages and printable report cards, shared with parents by a secure link.",
      f4Title: "Founder dashboard",
      f4Desc: "Collections, attendance and results across all the schools of a group.",
      msgEyebrow: "Official channel",
      msgTitle: "Messages to parents",
      msgDesc: "Schools that use Robust School inform parents through the official “Robust School” WhatsApp account: absence alerts, fee reminders, payment receipts and school announcements. Every message names the school that sends it. Parents can reply STOP at any time to stop receiving messages.",
      msgNumber: "Official Robust School number (Benin):",
      msgFormat: "On WhatsApp, this number may appear in its former 8-digit format: +229 67 31 24 82. It is the same number.",
      msgContact: "A question about a pupil? Contact the pupil's school directly. A question about the service itself: contact@robust-code.com.",
      linkEyebrow: "Product · For schools",
      linkTitle: "Robust School",
      linkDesc: "School management for private schools in Africa: fees and receipts, attendance, report cards, and WhatsApp messages to parents.",
      linkCta: "Discover Robust School"
    },
    remSalon: {
      eyebrow: "Robust Enterprise Management · Salon Edition",
      audience: "For hair salons, barbers, beauty and tattoo studios in Brussels.",
      title: "Your salon, online and under control.",
      subtitle: "A website in your salon's image where clients book themselves, and one place to run your agenda, till, team, pay and stock. We build it, we run it.",
      ctaPrimary: "Get my free demo",
      ctaSecondary: "See what's included",
      heroNote: "Built with your salon's own services and photos, before we even meet.",
      demoEyebrow: "See it working",
      demoTitle: "A full salon, from booking to payroll.",
      demoBody: "This demo uses Salon Démo, a fictional salon we built to show the system. Every name, price and figure in it is an example.",
      demoNote: "Video narrated in French. Narration: AI-generated voice, cloned with consent.",
      shotSite: "The salon's own website, with its prices.",
      shotDashboard: "Dashboard: revenue, services, commissions and estimated result.",
      shotAgenda: "Agenda: one column per stylist, online and phone bookings together.",
      shotPayroll: "Payroll: commission, fixed pay and tips, calculated from the till.",
      problemEyebrow: "The problem",
      problemTitle: "You cut, you style, and at night you do the admin.",
      p1Title: "Bookings come from everywhere",
      p1Desc: "Instagram, WhatsApp, the phone. One missed message is one lost client.",
      p2Title: "The till never adds up",
      p2Desc: "Cash, card, free-price services. At month end you rebuild it all.",
      p3Title: "Pay is done by hand",
      p3Desc: "Commissions, absences, expenses. Hours you don't spend with clients.",
      costEyebrow: "What it costs you",
      costTitle: "Do the maths.",
      cost1: "How many bookings do you miss outside opening hours?",
      cost2: "How many hours a week go into the till, pay and messages?",
      cost3: "How much commission do you pay on clients you already have?",
      costNote: "We don't promise numbers. We measure them with you, before and after.",
      valueTitle: "Your own house, not a page on someone else's platform.",
      valueBody: "Clients book on your site, in your colours, and you run everything from one screen.",
      solutionEyebrow: "The solution",
      solutionTitle: "One system, two sides.",
      solClientsTitle: "For your clients",
      solClientsDesc: "A site that looks like your salon, in French, Dutch and English, with online booking.",
      solSalonTitle: "For your salon",
      solSalonDesc: "Agenda, till, team, pay, expenses, stock and dashboard, in the Robust Enterprise Management back-office.",
      solKeep: "Keep the marketplaces if you like: they bring discovery, your site keeps your regulars.",
      modulesEyebrow: "What's inside",
      modulesTitle: "Seven modules, one system.",
      m1Title: "Salon Website",
      m1Desc: "Your colours, your photos, an animated opening video.",
      m2Title: "Online Booking",
      m2Desc: "Service, stylist, time. Durations respected, double booking impossible.",
      m3Title: "Agenda & Team",
      m3Desc: "Everyone's schedule, absences and days off.",
      m4Title: "Till & Clients",
      m4Desc: "Check out after each service; client files and history.",
      m5Title: "Pay & Expenses",
      m5Desc: "Pay and commissions per period; expenses tracked.",
      m6Title: "Stock & Services",
      m6Desc: "Your products and services, with prices and durations.",
      m7Title: "Dashboard",
      m7Desc: "The day, the week and the money, on one screen.",
      methodEyebrow: "How we work",
      methodTitle: "Demo first. Then you decide.",
      s1Title: "You see",
      s1Desc: "We build a demo with your real services before we meet.",
      s2Title: "You decide",
      s2Desc: "We walk through it together, on your phone.",
      s3Title: "We launch",
      s3Desc: "Your data, your domain, training, and a video pack for Instagram.",
      s4Title: "We run it",
      s4Desc: "Hosting, security, backups and everyday changes.",
      pricingEyebrow: "Investment",
      pricingTitle: "One build. One small monthly fee.",
      buildLabel: "Build",
      buildPrice: "€4,490",
      buildUnit: "excl. VAT, once",
      build1: "Website, online booking and the full back-office",
      build2: "Your services, prices, hours and team loaded",
      build3: "Domain connected, owner and team accounts",
      build4: "One hour of training",
      build5: "Launch video pack for Instagram",
      buildPay: "Paid in two parts: at signature and at go-live.",
      runLabel: "Maintenance",
      runPrice: "€99",
      runUnit: "excl. VAT / month",
      run1: "Hosting, security and backups",
      run2: "Business-day support",
      run3: "Everyday changes: prices, hours, team, photos",
      run4: "12-month commitment",
      addons: "Add-ons on quote: AI analyst (+€50/month), online deposits, client subscriptions, monthly video report.",
      faqEyebrow: "Questions",
      faq1q: "I already use Planity, Treatwell or Fresha. Do I have to stop?",
      faq1a: "No. Many salons keep a marketplace for discovery. Your site serves your regulars, in your brand.",
      faq2q: "I'm not good with computers.",
      faq2a: "Training is included, and we make everyday changes for you.",
      faq3q: "Who owns my data and my domain?",
      faq3a: "You do. At the end of the contract we hand your data over.",
      faq4q: "Where is the data hosted?",
      faq4a: "The database is hosted in the European Union (Frankfurt), with access by account and role.",
      faq5q: "How fast can I be online?",
      faq5a: "We aim for a few days after we receive your photos, logo and team list.",
      faq6q: "What if I want online payment or an app later?",
      faq6a: "Those are add-ons, on quote.",
      ctaTitle: "Get your salon's demo.",
      ctaBody: "Send us your salon's name and booking page. We build the demo with your real services, then show it to you.",
      ctaButton: "Get my free demo",
      fName: "Your name",
      fSalon: "Salon name",
      fEmail: "E-mail",
      fPhone: "Phone or WhatsApp",
      fContactHint: "E-mail or phone: one is enough.",
      fLink: "Your booking page or Instagram (optional)",
      fLinkHint: "Planity, Treatwell, Fresha link or @instagram. We use it to build your demo.",
      fTeam: "How many people work in the salon?",
      tChoose: "Choose…",
      t1: "Just me",
      t2: "2 to 3",
      t4: "4 to 6",
      t7: "7 or more",
      fChannel: "How do clients book today?",
      cMessages: "Instagram or WhatsApp messages",
      cPhone: "By phone",
      cPlatform: "A booking platform (Planity, Treatwell, Fresha…)",
      cWebsite: "Our own website",
      cOther: "Other",
      fPay: "How do you calculate pay? (optional)",
      pHand: "By hand or in a spreadsheet",
      pSoftware: "With software",
      pAccountant: "Our accountant does it",
      pOther: "Other",
      fMessage: "Anything we should know? (optional)",
      fConsent: "I agree that Robust Code uses these details to prepare my demo and contact me.",
      fPrivacy: "Privacy policy",
      mSending: "Sending…",
      mOk: "Thank you. We are preparing your salon's demo and will get back to you within two business days.",
      mError: "Something went wrong. Please e-mail us at contact@robust-code.com.",
      mInvalid: "Please check the highlighted fields.",
      linkEyebrow: "New offer · For salons",
      linkTitle: "Robust Enterprise Management, Salon Edition",
      linkDesc: "A website in your salon's image with online booking, and one back-office for agenda, till, team and pay. Built and run by us: €4,490 excl. VAT once, then €99 excl. VAT a month.",
      linkCta: "Discover the offer",
      linkCta2: "Get a free demo",
      linkBadge: "Free demo with your salon"
    },
    subpages: {
      unit1: "Unit 1",
      unit2: "Unit 2",
      unit3: "Unit 3",
      unit4: "Unit 4",
      rcData: {
        etl: { title: "ETL Pipelines", desc: "Reliable extraction and transformation across operational and analytical systems." },
        warehouse: { title: "Data Warehousing", desc: "Optimized warehouse design for high-volume reporting and decision intelligence." }
      },
      rcXp: {
        journeys: { title: "Omnichannel Journeys", desc: "Connected web and mobile experiences with coherent identity and interaction flow." },
        immersive: { title: "Immersive UX", desc: "High-fidelity experience systems built for conversion, retention, and delight." }
      },
      rcCore: {
        platforms: { title: "Custom Platforms", desc: "Web and mobile systems engineered for scale, speed, and operational reliability." },
        payments: { title: "Payments", desc: "Stripe, PayPal, and Flexpaie integrations for secure local and global transactions." },
        rem: {
          eyebrow: "Flagship Product",
          title: "REM",
          fullName: "Robust Enterprise Management",
          desc: "Our commercialized enterprise platform: unified operations, finance, and reporting for growing organizations."
        },
        rcm: {
          eyebrow: "Internal R&D",
          title: "RCM",
          fullName: "Robust Customer Management",
          desc: "Our internal engine for customer intelligence and relationship data, built to power everything we ship next."
        },
        remShowcase: {
          eyebrow: "Flagship Product",
          title: "REM: Robust Enterprise Management",
          desc: "Our commercialized enterprise platform: unified operations, finance, and reporting for growing organizations.",
          ctaVisit: "Visit the Platform",
          trial: "Try it free for 30 days"
        },
        momentumShowcase: {
          eyebrow: "New · Mobile & Web App",
          title: "Momentum OS",
          desc: "The next generation of goal execution. Targets, KPIs, milestones, wins and rewards in one transparent loop, with AI that proposes and you decide. On iPhone, Android and the web.",
          ctaVisit: "Open Momentum OS",
          trial: "Start free",
          appStoreBadge: "../assets/images/badges/app-store-en.svg",
          playBadge: "../assets/images/badges/google-play-en.png",
          appStoreAlt: "Download on the App Store",
          playAlt: "Get it on Google Play"
        },
        videoReportsShowcase: {
          eyebrow: "New service · AI Automation",
          title: "Automated Video Reports",
          desc: "Your monthly report as a three-minute film: connected to your data, narrated in your own voice (with consent), animated in your brand. Set up once, ready every month, in every format from meetings to Reels.",
          ctaVisit: "Discover the service",
          trial: "Ready every month"
        },
        automationShowcase: {
          eyebrow: "Free Tool",
          title: "AI Automation Starter Kit",
          desc: "A free interactive audit that studies how your business works and identifies one process AI can automate for you, then walks you from prototype to measurable results.",
          ctaVisit: "Start Free Audit",
          trial: "100% free, no card required"
        }
      },
      rcStudio: {
        storytelling: { title: "Digital Storytelling", desc: "Narrative systems translating technical value into audience-ready language." },
        identity: { title: "Identity Engineering", desc: "Visual and content identity aligned to strategic product and market positioning." },
        clipShowcase: {
          eyebrow: "New product · AI Clipping",
          title: "Robust Clip",
          desc: "Your long videos as ready-to-post shorts. Our AI editors find the strong moments, frame the speaker and caption every word, in any language. You approve every clip before it goes out.",
          cta: "Visit Robust Clip",
          badge: "3 free clips",
          videoEyebrow: "Presentation",
          videoTitle: "Robust Clip in under two minutes",
          videoNote: "Narration: AI-generated voice, cloned with consent."
        }
      }
    },
    legal: {
      security: {
        eyebrow: "Trust & Security",
        title: "Security",
        updated: "Last updated: August 2026",
        intro: "We build and operate every system with security as a first-class engineering requirement, not an afterthought.",
        s1: { heading: "Infrastructure & Hosting", body: "Production systems run on hardened cloud infrastructure with network segmentation, encrypted storage, and continuous monitoring across every environment we operate." },
        s2: { heading: "Application Security", body: "Every release passes through code review, dependency scanning, and access-control checks before it reaches production, keeping vulnerabilities out of the delivery pipeline." },
        s3: { heading: "Incident Response", body: "We maintain a documented incident response process so that any anomaly is triaged, contained, and communicated to affected clients without delay." },
        s4: { heading: "Responsible Disclosure", body: "If you believe you've found a security issue in one of our systems, contact us at security@robust-code.com and we will investigate promptly." }
      },
      privacyProtection: {
        eyebrow: "Trust & Security",
        title: "Privacy Protection",
        updated: "Last updated: August 2026",
        intro: "Protecting personal data is a design constraint we build against, not a policy we bolt on afterward.",
        s1: { heading: "Data Minimization", body: "We collect only the data required to deliver a service or fulfil a contractual obligation, and avoid retaining information beyond its useful purpose." },
        s2: { heading: "Access Controls", body: "Personal data is restricted to the team members who need it to do their work, governed by role-based access and logged for accountability." },
        s3: { heading: "Data Retention", body: "Retention periods are defined per data category and enforced through automated lifecycle rules rather than manual review." },
        s4: { heading: "Your Rights", body: "You may request access to, correction of, or deletion of your personal data at any time by writing to privacy@robust-code.com." }
      },
      gdpr: {
        eyebrow: "Trust & Security",
        title: "GDPR",
        updated: "Last updated: August 2026",
        intro: "ROBUST CODE S.A.R.L operates from Brussels, Belgium, and applies the principles of the EU General Data Protection Regulation across our engagements, regardless of where a client is based.",
        s1: { heading: "Legal Basis for Processing", body: "We process personal data under one of four bases: contractual necessity, legitimate interest, legal obligation, or explicit consent, and document which applies to each processing activity." },
        s2: { heading: "Data Subject Rights", body: "Under the GDPR you have the right to access, rectify, erase, restrict, or port your data, and to object to certain processing activities." },
        s3: { heading: "International Transfers", body: "Where data is transferred outside the European Economic Area, we rely on standard contractual clauses or equivalent safeguards recognized by the European Commission." },
        s4: { heading: "Data Protection Contact", body: "Questions about our GDPR practices can be directed to privacy@robust-code.com." }
      },
      support: {
        eyebrow: "Trust & Security",
        title: "Support",
        updated: "Last updated: August 2026",
        intro: "Every engagement includes a direct line to the engineers who built your system, not a ticket queue.",
        s1: { heading: "Contact Channels", body: "Reach our support team by email at support@robust-code.com, or through the escalation contact provided in your service agreement." },
        s2: { heading: "Response Times", body: "Standard requests are acknowledged within one business day; production-impacting issues are triaged immediately under our incident response process." },
        s3: { heading: "Escalation", body: "If a request needs to move faster than the standard channel allows, your account contact can escalate it directly to the engineering lead on your project." },
        s4: { heading: "Status & Incidents", body: "For active incidents affecting a live system, we communicate directly with affected clients as the situation develops rather than relying on a public status page alone." }
      },
      notice: {
        eyebrow: "Legal",
        title: "Legal Notice",
        updated: "Last updated: August 2026",
        intro: "This notice identifies the entity responsible for this website and the services described on it, in accordance with applicable transparency requirements.",
        s1: { heading: "Publisher", body: "This website is published by ROBUST CODE S.A.R.L." },
        s2: { heading: "Registered Office", body: "Registered office: Kinshasa, Democratic Republic of the Congo." },
        s3: { heading: "Company Identification", body: "RCCM: CD/KNG/RCCM/24-B-03978 · ID Nat.: 01-J6100-N69522B." },
        s4: { heading: "Intellectual Property", body: "All content on this website, including text, graphics, and code, is the property of ROBUST CODE S.A.R.L unless otherwise credited, and may not be reproduced without written permission." },
        metaLabel1: "Company",
        metaLabel3: "Registered office",
        metaLabel4: "RCCM",
        metaLabel5: "ID Nat."
      },
      privacyPolicy: {
        eyebrow: "Legal",
        title: "Privacy Policy",
        updated: "Last updated: October 2026",
        intro: "This policy explains what personal data ROBUST CODE S.A.R.L collects, why we collect it, and how you can control it.",
        s1: { heading: "Information We Collect", body: "We collect information you provide directly, such as your name and email when you contact us, along with limited technical data like browser type and pages visited." },
        s2: { heading: "How We Use Information", body: "Information is used to respond to inquiries, deliver contracted services, and improve the reliability of our website and products." },
        s3: { heading: "Sharing & Disclosure", body: "We do not sell personal data. We share it only with service providers who support our operations, under contractual confidentiality obligations, or when required by law." },
        s4: { heading: "Data Retention", body: "We retain personal data only as long as necessary for the purpose it was collected for, or as required by applicable law." },
        s5: { heading: "Your Rights", body: "Depending on your jurisdiction, you may have the right to access, correct, delete, or export your data. Contact privacy@robust-code.com to exercise these rights." },
        s6: { heading: "YouTube API Services", p1: "ROBUST CODE uses YouTube API Services only to upload and schedule videos on its own YouTube channel (Robust Code SARL), through an internal tool operated by our team. The tool does not access, collect, store or share data from any other YouTube user or channel.", p2: "Data used: the authorization granted by our own channel account (stored only on our company computer), and the titles, descriptions, tags and publication dates of our own videos. Read access is limited to confirming the status of our own uploads.", p3: "By using YouTube features connected to our services, you agree to be bound by the YouTube Terms of Service. Google's handling of data is described in the Google Privacy Policy.", p4: "Revoking access and deletion: access can be revoked at any time from the Google security settings page. When access is revoked, or on request to privacy@robust-code.com, we delete the stored authorization tokens within 7 days. We keep no other data obtained through YouTube API Services." }
      },
      cookiePolicy: {
        eyebrow: "Legal",
        title: "Cookie Policy",
        updated: "Last updated: August 2026",
        intro: "This site uses a limited set of cookies to remember your preferences and understand how the site is used.",
        s1: { heading: "What Are Cookies", body: "Cookies are small text files stored on your device that let a website recognize your browser across visits." },
        s2: { heading: "How We Use Cookies", body: "We use strictly necessary cookies to keep the site functional (such as remembering your language choice) and, where enabled, analytics cookies to understand aggregate usage patterns." },
        s3: { heading: "Managing Preferences", body: "You can control or delete cookies through your browser settings at any time; disabling non-essential cookies will not affect core site functionality." },
        s4: { heading: "Third-Party Cookies", body: "Some embedded content, such as social media links, may set their own cookies governed by that third party's own policy." }
      },
      termsUse: {
        eyebrow: "Legal",
        title: "Terms of Use",
        updated: "Last updated: August 2026",
        intro: "These terms govern your use of this website. By browsing this site, you agree to the terms below.",
        s1: { heading: "Acceptance of Terms", body: "Accessing this website constitutes acceptance of these Terms of Use. If you do not agree, please discontinue use of the site." },
        s2: { heading: "Permitted Use", body: "You may access and browse this website for lawful, informational purposes only. Automated scraping or misuse of site infrastructure is prohibited." },
        s3: { heading: "Intellectual Property", body: "All trademarks, logos, and content on this site remain the property of ROBUST CODE S.A.R.L or its licensors and may not be used without prior written consent." },
        s4: { heading: "Disclaimer", body: "Content on this site is provided for general information and does not constitute a binding offer or professional advice." },
        s5: { heading: "Changes to These Terms", body: "We may update these terms from time to time; continued use of the site after changes constitutes acceptance of the revised terms." }
      },
      termsConditions: {
        eyebrow: "Legal",
        title: "Terms & Conditions",
        updated: "Last updated: August 2026",
        intro: "These general terms and conditions govern engagements between ROBUST CODE S.A.R.L and its clients, alongside any specific contract signed for a given project.",
        s1: { heading: "Scope of Services", body: "Services are defined per engagement in a statement of work or service agreement, which takes precedence over these general terms for matters it explicitly covers." },
        s2: { heading: "Engagement & Contracts", body: "A project begins once both parties have signed the relevant agreement and any required deposit has been received." },
        s3: { heading: "Fees & Payment", body: "Fees, currency, and payment schedule are set out in the applicable agreement; overdue invoices may result in a pause of active work." },
        s4: { heading: "Liability", body: "ROBUST CODE S.A.R.L's liability under any engagement is limited to the fees paid for the specific service giving rise to the claim, except where limitation is excluded by law." },
        s5: { heading: "Governing Law & Jurisdiction", body: "These terms are governed by the laws applicable at ROBUST CODE S.A.R.L's registered office, and any dispute will be submitted to the competent courts of that jurisdiction." }
      }
    }
  },
  fr: {
    common: {
      cta: { bookDemo: "Réserver une démo", bookCall: "Réserver un appel", bookVideoDemo: "Réserver une démo en visio" },
      video: { watch: "Voir sur la page vidéo" },
      salesCta: { eyebrow: "Parler à un commercial", title: "Un projet en tête ? Parlons-en 30 minutes.", desc: "Choisissez le moment qui vous convient. Vous recevez une confirmation et une courte page de préparation, et nous arrivons préparés.", topic: "Réserver un appel sur ce sujet", general: "Réserver un appel commercial" },
      nav: {
        home: "Accueil",
        whatWeDo: "Ce Que Nous Faisons",
        ourWork: "Nos Réalisations",
        about: "À Propos",
        bookCall: "Réserver un appel"
      },
      footer: {
        tagline: "L'innovation à portée de main",
        news: "Actualités",
        blog: "Analyses",
        tools: "Outils",
        store: "Boutique",
        careers: "Carrières",
        contact: "Contactez-nous",
        companyHeading: "Entreprise",
        trustHeading: "Confiance et Sécurité",
        security: "Sécurité",
        privacyProtection: "Protection de la vie privée",
        gdpr: "RGPD",
        support: "Support",
        legalHeading: "Juridique",
        legalNotice: "Mentions légales",
        privacyPolicy: "Politique de confidentialité",
        cookiePolicy: "Politique de cookies",
        termsUse: "Conditions d'utilisation",
        termsConditions: "Conditions générales",
        rights: "Tous droits réservés"
      },
      aria: {
        brandHome: "Accueil ROBUST CODE",
        toggleMenu: "Afficher/masquer le menu",
        resetSelection: "Réinitialiser la sélection",
        instagram: "Instagram",
        x: "X",
        linkedin: "LinkedIn",
        changeLanguage: "Changer de langue"
      }
    },
    units: {
      rcData: {
        title: "RC•DATA",
        desc: "Ingénierie des données, architecture et pipelines de business intelligence."
      },
      rcXp: {
        title: "RC•XP",
        desc: "Expériences omnicanales fluides et immersives.",
        badge: "En partenariat avec Rahlab"
      },
      rcCore: {
        title: "RC•CORE",
        desc: "Ingénierie logicielle, applications, CRM/ERP, workflows d'automatisation IA, agents IA, cybersécurité et API de paiement locales et internationales."
      },
      rcStudio: {
        title: "RC•STUDIO",
        desc: "Storytelling de marque et ingénierie de contenu numérique créatif.",
        badge: "En partenariat avec Rahlab"
      }
    },
    home: {
      hero: {
        eyebrow: "ROBUST CODE S.a.r.l",
        title: "L'innovation à portée de main",
        ctaBook: "Réserver un appel",
        ctaPrimary: "Découvrir nos activités",
        ctaSecondary: "Voir nos réalisations"
      },
      ecosystem: {
        eyebrow: "Cartographie de l'écosystème numérique",
        title: "Des capacités d'ingénierie cartographiées comme un système connecté",
        core: "ROBUST CORE",
        legend: {
          applications: "Applications",
          payments: "Intégrations et paiements",
          infrastructure: "Infrastructure et données"
        }
      },
      cards: {
        customWeb: { label: "Web sur mesure", desc: "Plateformes web responsives conçues pour la rapidité et la fiabilité." },
        mobile: { label: "Mobile iOS/Android", desc: "Applications natives et multiplateformes pour iOS et Android." },
        crm: { label: "CRM sur mesure", desc: "Systèmes CRM sur mesure pour la gestion des ventes et du cycle de vie client." },
        erp: { label: "ERP d'entreprise", desc: "ERP de bout en bout pour les opérations et le reporting multi-entités." },
        payments: { label: "Stripe / PayPal / Flexpaie", desc: "Rails de paiement internationaux et locaux (RDC) unifiés en une seule couche de paiement." },
        apiGateway: { label: "Passerelle API", desc: "Routage unifié, authentification et limitation de débit pour tous les services." },
        cyber: { label: "Cybersécurité", desc: "Durcissement, supervision et réponse aux incidents pour les systèmes critiques." },
        dataEng: { label: "Ingénierie des données", desc: "Pipelines et entrepôts de données garantissant la fiabilité des données à grande échelle." },
        analytics: { label: "Analytique", desc: "Tableaux de bord de business intelligence construits sur des données maîtrisées." }
      },
      detail: {
        category: "Écosystème numérique",
        title: "Robust Core",
        desc: "Survolez ou sélectionnez une capacité pour voir comment elle se connecte au Robust Core."
      },
      whatWeDo: {
        eyebrow: "Ce que nous faisons",
        title: "Quatre unités spécialisées pour une transformation de bout en bout"
      },
      partners: {
        eyebrow: "Partenaires technologiques",
        title: "Nous choisissons la technologie en fonction du besoin métier, jamais l'inverse."
      },
      clients: {
        eyebrow: "Ils nous font confiance",
        titlePart1: "Des ",
        titleHighlight1: "clients",
        titlePart2: " et des ",
        titleHighlight2: "marques",
        titlePart3: " exceptionnels avec qui nous avons collaboré"
      }
    },
    whatWeDo: {
      eyebrow: "Unités d'affaires",
      title: "Ce Que Nous Faisons",
      subtitle: "Transformation numérique et ingénierie assurées par quatre unités spécialisées.",
      exploreCta: "Découvrir l'unité"
    },
    ourWork: {
      eyebrow: "Portefeuille de réalisations",
      title: "Nos Réalisations",
      subtitle: "Un portefeuille de réalisations entre produit, plateforme et partenariats.",
      exploreCta: "Voir l'étude de cas",
      tabs: {
        all: "Tous les projets",
        core: "Robust Code Core",
        rahlab: "Rahlab",
        partnerships: "Partenariats"
      },
      cards: {
        erp: { title: "Suite de pilotage ERP", meta: "Robust Code Core • Plateforme", desc: "Orchestration ERP d'entreprise pour les opérations et le reporting multi-entités." },
        crm: { title: "Moteur CRM sur mesure", meta: "Partenariat avec Rahlab • Produit", desc: "Automatisation du cycle de vie des prospects et intelligence commerciale pour équipes distribuées." },
        experience: { title: "Récits d'expérience", meta: "Partenariat avec Rahlab • Expérience", desc: "Storytelling omnicanal immersif conçu avec Rahlab." },
        content: { title: "Studio de contenu numérique", meta: "Partenariat avec Rahlab • Contenu", desc: "Production média technique pour des campagnes et produits digital-first." },
        fintech: { title: "Intégrations fintech", meta: "Partenariats • Paiements", desc: "Rails de paiement Stripe, PayPal et Flexpaie pour les paiements locaux et internationaux." },
        alliance: { title: "Alliance de plateformes inter-organisations", meta: "Partenariats • Plateforme", desc: "Collaboration au niveau API entre partenaires d'ingénierie, de contenu et de distribution." }
      }
    },
    about: {
      eyebrow: "À Propos",
      title: "Une transformation guidée par l'ingénierie pour des opérations à forts enjeux",
      subtitle: "ROBUST CODE S.a.r.l conçoit et fait évoluer des systèmes logiciels en ingénierie produit, données, cybersécurité et infrastructure de paiement.",
      mission: { title: "Mission", desc: "Construire des plateformes numériques résilientes qui accélèrent la croissance tout en préservant sécurité, conformité et rapidité." },
      approach: { title: "Approche", desc: "Une ingénierie pilotée par les spécifications, avec une livraison mesurable, une gouvernance transparente et une architecture modulaire." },
      presence: { title: "Présence", desc: "Opérations et livraison sur les marchés locaux et internationaux, y compris les écosystèmes de paiement en RDC." },
      motto: { title: "Devise", desc: "L'innovation à portée de main." },
      vision: {
        eyebrow: "Le Rêve du Fondateur",
        name: "Jean-Luc Luzemba",
        headline: "Digitaliser l'Afrique",
        text: "Validée en Europe pour une échelle mondiale. Conçue pour transformer le continent africain avec une architecture native de classe mondiale.",
        card1: "Validation Mondiale",
        card2: "Infrastructure Africaine"
      }
    },
    news: {
      eyebrow: "Actualités",
      title: "Dernières actualités de ROBUST CODE",
      subtitle: "Les sorties de plateforme, partenariats stratégiques et jalons de livraison seront publiés ici."
    },
    blog: {
      eyebrow: "Blog",
      title: "Notes d'ingénierie et perspectives de transformation",
      subtitle: "Cette page a été déplacée. Retrouvez nos articles sur le business, l'IA, l'automatisation et la digitalisation belge sur Analyses."
    },
    careers: {
      eyebrow: "Carrières",
      title: "Construisez avec des ingénieurs attachés à la résilience",
      subtitle: "Nous recrutons dans les domaines du logiciel, des données, du produit et de la cybersécurité.",
      contact: "Contact : careers@robust-code.com"
    },
    contact: {
      eyebrow: "Contactez-nous",
      title: "Laissez-nous concevoir votre prochain chapitre de transformation",
      groups: {
        call: "Réserver un appel",
        operations: "Opérations",
        trust: "Confiance et DPO",
        socials: "Réseaux sociaux"
      },
      rows: {
        call: "Appel découverte de 30 min · choisissez un créneau",
        general: "Demandes générales",
        careers: "Carrières",
        security: "Sécurité",
        privacy: "Délégué à la protection des données",
        support: "Support",
        instagram: "Instagram",
        x: "X",
        linkedin: "LinkedIn"
      }
    },
    videoReports: {
      formEyebrow: "Demandez le vôtre",
      formTitle: "Parlez-nous de vos rapports",
      formIntro: "Répondez à quelques questions et nous revenons vers vous avec une proposition claire.",
      fName: "Nom complet",
      fCompany: "Entreprise",
      fEmail: "E-mail professionnel",
      fRole: "Fonction (facultatif)",
      fAudience: "Qui lit vos rapports ?",
      aChoose: "Choisir…",
      aManagement: "Direction",
      aBoard: "Conseil / investisseurs",
      aClients: "Clients",
      aPartners: "Partenaires",
      aTeam: "Équipe interne",
      aOther: "Autre",
      fFrequency: "À quelle fréquence faites-vous un rapport ?",
      qWeekly: "Chaque semaine",
      qMonthly: "Chaque mois",
      qQuarterly: "Chaque trimestre",
      qOther: "Autre",
      fLanguage: "Langue de la narration",
      lEn: "Anglais",
      lFr: "Français",
      lNl: "Néerlandais",
      lOther: "Autre",
      fMessage: "Quelque chose à nous dire ? (facultatif)",
      fConsent: "J'accepte que Robust Code utilise ces informations pour répondre à ma demande.",
      fPrivacy: "Politique de confidentialité",
      fSubmit: "Envoyer ma demande",
      mSending: "Envoi…",
      mOk: "Merci, votre demande est bien reçue. Nous revenons vers vous rapidement.",
      mError: "Une erreur est survenue. Écrivez-nous à contact@robust-code.com.",
      mInvalid: "Merci de vérifier les champs signalés.",
      homeEyebrow: "Nouveau service",
      homeTitle: "Rapports vidéo automatisés",
      homeDesc: "Votre rapport mensuel en film de trois minutes : narré avec votre propre voix, animé à vos couleurs, construit uniquement à partir de faits.",
      homeCta: "Découvrir le service",
      homeCta2: "Demandez le vôtre",
      eyebrow: "Nouveau service · RC•CORE · Automatisation IA",
      title: "Rapports vidéo automatisés",
      subtitle: "Votre rapport mensuel en film de trois minutes. Narré avec votre propre voix, animé à vos couleurs, construit uniquement à partir de faits.",
      ctaPrimary: "Demandez le vôtre",
      videoNote: "Cette vidéo a été réalisée avec le même pipeline. Narration : voix générée par IA, clonée avec consentement enregistré.",
      problemEyebrow: "Le problème",
      problemTitle: "Le bon travail disparaît dans les slides",
      problemBody: "Les rapports mensuels sont longs, écrits pour leur auteur, et rarement lus jusqu'au bout. Responsables, partenaires et clients attendent trois réponses : où en est-on, peut-on s'y fier, et quelle est la suite. Un court film narré y répond en quelques minutes, sur n'importe quel téléphone.",
      howEyebrow: "Comment ça marche",
      howTitle: "Configuré une fois. Prêt chaque mois.",
      step1Num: "01",
      step1Title: "Connecter vos données",
      step1Desc: "Nous nous connectons aux sources qui détiennent déjà la vérité : outils de projet, tests et déploiements, CRM ou chiffres d'activité.",
      step2Num: "02",
      step2Title: "Votre voix, avec consentement",
      step2Desc: "Nous clonons la voix de votre porte-parole avec son consentement enregistré, ou nous concevons une voix pour vous. Elle tourne en local et est toujours signalée comme IA.",
      step3Num: "03",
      step3Title: "Votre marque, une fois",
      step3Desc: "Couleurs, typographies, logo et ton sont intégrés une fois pour toutes dans l'animation, pour que chaque rapport vous ressemble.",
      step4Num: "04",
      step4Title: "Chaque mois, il est prêt",
      step4Desc: "Un nouveau film est généré à partir des dernières preuves. Vous relisez le script, vous l'approuvez, et vous le partagez.",
      getEyebrow: "Ce que vous obtenez",
      getTitle: "Un rapport que l'on regarde jusqu'au bout",
      get1: "Un rapport vidéo narré chaque mois, construit uniquement à partir de preuves vérifiables : étape du cycle de vie, preuves, prochain jalon.",
      get2: "Des formats pour chaque canal : 16:9 pour les réunions et LinkedIn, 1:1, 4:5 et 9:16 pour les fils sociaux et les Reels.",
      get3: "Des sous-titres incrustés, pour un visionnage sans le son.",
      get4: "Un script validé par un humain à chaque fois. Rien n'est publié sans votre relecture.",
      get5: "Une IA transparente : la narration synthétique est toujours signalée à l'écran.",
      planetTitle: "Bon pour les affaires. Bon pour la planète.",
      planetBody: "Moins de rapports imprimés, c'est moins de déchets papier. Prenez le vôtre, réduisez la pollution liée au papier, et faites votre part pour notre planète.",
      faqEyebrow: "Questions",
      faq1q: "Est-ce vraiment la voix de notre porte-parole ?",
      faq1a: "Oui, s'il le souhaite. Nous ne clonons une voix qu'avec le consentement enregistré de la personne à qui elle appartient. Sinon, nous concevons une voix pour vous.",
      faq2q: "Où nos données sont-elles traitées ?",
      faq2a: "La génération vocale tourne en local sur nos machines, pas sur une plateforme vocale publique. L'accès aux données est défini avec vous lors de la mise en place, dans le respect du RGPD.",
      faq3q: "Combien ça coûte ?",
      faq3a: "Le prix dépend de vos sources de données, des langues et de la fréquence de vos rapports. Dites-nous ce dont vous avez besoin et nous vous enverrons un devis clair.",
      ctaTitle: "Changez la façon de présenter votre travail",
      ctaBody: "Robust Code lance les rapports vidéo automatisés. Demandez le vôtre dès aujourd'hui.",
      ctaPrimary2: "Demandez le vôtre",
      ctaArticle: "Découvrir comment nous l'avons construit",
      promoEyebrow: "Nouveau service",
      promoTitle: "Rapports vidéo automatisés",
      promoDesc: "Votre rapport mensuel en film de trois minutes, narré avec votre voix et construit à partir de faits.",
      studioLinkTitle: "Vos rapports, en films",
      studioLinkDesc: "Notre travail de storytelling, d'identité et de voix alimente aussi un service clé en main : des rapports vidéo automatisés, construits chaque mois à partir de vos données.",
      studioLinkCta: "Voir le service",
      promoCta: "Découvrir le service"
    },
    robustSchool: {
      eyebrow: "Un produit ROBUST CODE · Éducation",
      title: "Robust School",
      lead: "Logiciel de gestion scolaire pour les écoles privées d'Afrique de l'Ouest et centrale : élèves et parents, frais de scolarité et reçus, présences, notes et bulletins, et messages aux parents par WhatsApp et SMS.",
      publisher: "Robust School est développé et exploité par ROBUST CODE SARL (Kinshasa, RD Congo), avec un bureau à Bruxelles (Belgique).",
      cta: "Ouvrir Robust School",
      f1Title: "Frais et reçus",
      f1Desc: "Tranches, paiements, reçus numérotés et suivi des impayés pour chaque élève.",
      f2Title: "Présences",
      f2Desc: "Appel par classe, et parents informés des absences le jour même.",
      f3Title: "Notes et bulletins",
      f3Desc: "Notes, moyennes et bulletins imprimables, partagés aux parents par un lien sécurisé.",
      f4Title: "Tableau de bord du fondateur",
      f4Desc: "Encaissements, présences et résultats de toutes les écoles d'un groupe.",
      msgEyebrow: "Canal officiel",
      msgTitle: "Messages aux parents",
      msgDesc: "Les écoles qui utilisent Robust School informent les parents par le compte WhatsApp officiel « Robust School » : alertes d'absence, rappels d'échéance, reçus de paiement et communiqués. Chaque message indique l'école qui l'envoie. Les parents peuvent répondre STOP à tout moment pour ne plus recevoir de messages.",
      msgNumber: "Numéro officiel Robust School (Bénin) :",
      msgFormat: "Sur WhatsApp, ce numéro peut s'afficher dans l'ancien format à 8 chiffres : +229 67 31 24 82. C'est le même numéro.",
      msgContact: "Une question sur un élève ? Contactez directement son école. Une question sur le service lui-même : contact@robust-code.com.",
      linkEyebrow: "Produit · Pour les écoles",
      linkTitle: "Robust School",
      linkDesc: "La gestion scolaire des écoles privées en Afrique : frais et reçus, présences, bulletins, et messages WhatsApp aux parents.",
      linkCta: "Découvrir Robust School"
    },
    remSalon: {
      eyebrow: "Robust Enterprise Management · Édition salon",
      audience: "Pour les salons de coiffure, barbiers, instituts et studios de tatouage à Bruxelles.",
      title: "Votre salon, en ligne et sous contrôle.",
      subtitle: "Un site à l'image de votre salon où vos clients réservent eux-mêmes, et un seul espace pour gérer l'agenda, la caisse, l'équipe, les salaires et le stock. Nous le construisons, nous le faisons tourner.",
      ctaPrimary: "Recevoir ma démo gratuite",
      ctaSecondary: "Voir ce qui est inclus",
      heroNote: "Démo réalisée avec les prestations et les photos de votre salon, avant tout rendez-vous.",
      demoEyebrow: "Voyez-le fonctionner",
      demoTitle: "Un salon complet, de la réservation aux salaires.",
      demoBody: "Cette démo utilise Salon Démo, un salon fictif que nous avons créé pour montrer le système. Tous les noms, prix et chiffres sont des exemples.",
      demoNote: "Vidéo commentée en français. Narration : voix générée par IA, clonée avec consentement.",
      shotSite: "Le site du salon, avec ses prix.",
      shotDashboard: "Tableau de bord : chiffre d'affaires, prestations, commissions et résultat estimé.",
      shotAgenda: "Agenda : une colonne par coiffeur, réservations en ligne et par téléphone réunies.",
      shotPayroll: "Salaires : commission, fixe et pourboires, calculés depuis la caisse.",
      problemEyebrow: "Le problème",
      problemTitle: "Vous coupez, vous coiffez, et le soir vous faites l'administration.",
      p1Title: "Les réservations arrivent de partout",
      p1Desc: "Instagram, WhatsApp, téléphone. Un message oublié, c'est un client perdu.",
      p2Title: "La caisse ne colle jamais",
      p2Desc: "Espèces, carte, prestations à prix libre. En fin de mois, il faut tout reconstituer.",
      p3Title: "Les salaires se calculent à la main",
      p3Desc: "Commissions, absences, dépenses. Des heures que vous ne passez pas avec vos clients.",
      costEyebrow: "Ce que ça vous coûte",
      costTitle: "Faites le compte.",
      cost1: "Combien de réservations ratez-vous en dehors des heures d'ouverture ?",
      cost2: "Combien d'heures par semaine passez-vous sur la caisse, les salaires et les messages ?",
      cost3: "Combien payez-vous de commission sur des clients que vous avez déjà ?",
      costNote: "Nous ne promettons pas de chiffre. Nous mesurons avec vous, avant et après.",
      valueTitle: "Votre maison à vous, pas une page sur une plateforme.",
      valueBody: "Vos clients réservent sur votre site, à vos couleurs, et vous pilotez tout depuis un seul écran.",
      solutionEyebrow: "La solution",
      solutionTitle: "Un seul système, deux côtés.",
      solClientsTitle: "Pour vos clients",
      solClientsDesc: "Un site qui ressemble à votre salon, en français, néerlandais et anglais, avec la réservation en ligne.",
      solSalonTitle: "Pour votre salon",
      solSalonDesc: "Agenda, caisse, équipe, salaires, dépenses, stock et tableau de bord, dans l'espace de gestion Robust Enterprise Management.",
      solKeep: "Vous gardez les plateformes si vous le souhaitez : elles servent de vitrine, votre site garde vos habitués.",
      modulesEyebrow: "Ce qui est inclus",
      modulesTitle: "Sept modules, un seul système.",
      m1Title: "Site du salon",
      m1Desc: "À vos couleurs, avec vos photos et une vidéo d'ouverture animée.",
      m2Title: "Réservation en ligne",
      m2Desc: "Prestation, coiffeur, horaire. La durée est respectée, la double réservation est impossible.",
      m3Title: "Agenda & Équipe",
      m3Desc: "Le planning de chacun, les absences, les congés.",
      m4Title: "Caisse & Clients",
      m4Desc: "Encaissement en fin de prestation, fiches et historique clients.",
      m5Title: "Salaires & Dépenses",
      m5Desc: "Salaires et commissions calculés par période, dépenses suivies.",
      m6Title: "Stock & Prestations",
      m6Desc: "Vos produits et vos prestations, avec prix et durées.",
      m7Title: "Tableau de bord",
      m7Desc: "La journée, la semaine et l'argent, sur un seul écran.",
      methodEyebrow: "Notre méthode",
      methodTitle: "La démo d'abord. Ensuite, vous décidez.",
      s1Title: "Vous voyez",
      s1Desc: "Nous construisons une démo avec vos vraies prestations, avant notre rencontre.",
      s2Title: "Vous décidez",
      s2Desc: "Nous la parcourons ensemble, sur votre téléphone.",
      s3Title: "Nous lançons",
      s3Desc: "Vos données, votre domaine, une formation et un pack vidéo pour Instagram.",
      s4Title: "Nous faisons tourner",
      s4Desc: "Hébergement, sécurité, sauvegardes et modifications courantes.",
      pricingEyebrow: "Investissement",
      pricingTitle: "Une création. Un petit forfait mensuel.",
      buildLabel: "Création",
      buildPrice: "4 490 €",
      buildUnit: "HTVA, une seule fois",
      build1: "Site, réservation en ligne et espace de gestion complet",
      build2: "Reprise de vos prestations, prix, horaires et équipe",
      build3: "Nom de domaine connecté, comptes propriétaire et équipe",
      build4: "Une heure de formation",
      build5: "Pack vidéo de lancement pour Instagram",
      buildPay: "Paiement en deux fois : à la signature et à la mise en ligne.",
      runLabel: "Maintenance",
      runPrice: "99 €",
      runUnit: "HTVA / mois",
      run1: "Hébergement, sécurité et sauvegardes",
      run2: "Support les jours ouvrables",
      run3: "Modifications courantes : prix, horaires, équipe, photos",
      run4: "Engagement 12 mois",
      addons: "Options sur devis : assistant d'analyse IA (+50 €/mois), acompte en ligne, abonnements clients, rapport vidéo mensuel.",
      faqEyebrow: "Questions",
      faq1q: "J'utilise déjà Planity, Treatwell ou Fresha. Je dois arrêter ?",
      faq1a: "Non. Beaucoup de salons gardent une plateforme pour se faire découvrir. Votre site sert vos habitués, à votre image.",
      faq2q: "Je ne suis pas à l'aise avec l'informatique.",
      faq2a: "Une formation est incluse et les modifications courantes sont faites par nous.",
      faq3q: "À qui appartiennent mes données et mon nom de domaine ?",
      faq3a: "À vous. En fin de contrat, nous vous remettons vos données.",
      faq4q: "Où sont hébergées les données ?",
      faq4a: "La base de données est hébergée dans l'Union européenne (Francfort), avec un accès par compte et par rôle.",
      faq5q: "Combien de temps pour être en ligne ?",
      faq5a: "Nous visons quelques jours après réception de vos photos, de votre logo et de la liste de votre équipe.",
      faq6q: "Et si je veux plus tard le paiement en ligne ou une application ?",
      faq6a: "Ce sont des options, sur devis.",
      ctaTitle: "Recevez la démo de votre salon.",
      ctaBody: "Envoyez-nous le nom de votre salon et votre page de réservation. Nous construisons la démo avec vos vraies prestations, puis nous vous la montrons.",
      ctaButton: "Recevoir ma démo gratuite",
      fName: "Votre nom",
      fSalon: "Nom du salon",
      fEmail: "E-mail",
      fPhone: "Téléphone ou WhatsApp",
      fContactHint: "E-mail ou téléphone : un des deux suffit.",
      fLink: "Votre page de réservation ou Instagram (optionnel)",
      fLinkHint: "Lien Planity, Treatwell, Fresha ou @instagram. Il nous sert à construire votre démo.",
      fTeam: "Combien de personnes travaillent au salon ?",
      tChoose: "Choisir…",
      t1: "Moi seul·e",
      t2: "2 à 3",
      t4: "4 à 6",
      t7: "7 ou plus",
      fChannel: "Comment vos clients réservent-ils aujourd'hui ?",
      cMessages: "Par messages Instagram ou WhatsApp",
      cPhone: "Par téléphone",
      cPlatform: "Via une plateforme (Planity, Treatwell, Fresha…)",
      cWebsite: "Sur notre propre site",
      cOther: "Autre",
      fPay: "Comment calculez-vous les salaires ? (optionnel)",
      pHand: "À la main ou dans un tableur",
      pSoftware: "Avec un logiciel",
      pAccountant: "Notre comptable s'en charge",
      pOther: "Autre",
      fMessage: "Quelque chose à nous dire ? (optionnel)",
      fConsent: "J'accepte que Robust Code utilise ces informations pour préparer ma démo et me recontacter.",
      fPrivacy: "Politique de confidentialité",
      mSending: "Envoi…",
      mOk: "Merci. Nous préparons la démo de votre salon et revenons vers vous sous deux jours ouvrables.",
      mError: "Une erreur est survenue. Écrivez-nous à contact@robust-code.com.",
      mInvalid: "Merci de vérifier les champs en rouge.",
      linkEyebrow: "Nouvelle offre · Pour les salons",
      linkTitle: "Robust Enterprise Management, édition salon",
      linkDesc: "Un site à l'image de votre salon avec réservation en ligne, et un seul espace de gestion pour l'agenda, la caisse, l'équipe et les salaires. Construit et géré par nous : 4 490 € HTVA une fois, puis 99 € HTVA par mois.",
      linkCta: "Découvrir l'offre",
      linkCta2: "Recevoir une démo gratuite",
      linkBadge: "Démo gratuite avec votre salon"
    },
    subpages: {
      unit1: "Unité 1",
      unit2: "Unité 2",
      unit3: "Unité 3",
      unit4: "Unité 4",
      rcData: {
        etl: { title: "Pipelines ETL", desc: "Extraction et transformation fiables à travers les systèmes opérationnels et analytiques." },
        warehouse: { title: "Entreposage de données", desc: "Conception d'entrepôts optimisée pour le reporting à grand volume et l'aide à la décision." }
      },
      rcXp: {
        journeys: { title: "Parcours omnicanaux", desc: "Expériences web et mobiles connectées avec une identité et un parcours d'interaction cohérents." },
        immersive: { title: "UX immersive", desc: "Systèmes d'expérience haute-fidélité conçus pour la conversion, la rétention et la satisfaction." }
      },
      rcCore: {
        platforms: { title: "Plateformes sur mesure", desc: "Systèmes web et mobiles conçus pour la montée en charge, la rapidité et la fiabilité opérationnelle." },
        payments: { title: "Paiements", desc: "Intégrations Stripe, PayPal et Flexpaie pour des transactions locales et internationales sécurisées." },
        rem: {
          eyebrow: "Produit phare",
          title: "REM",
          fullName: "Robust Enterprise Management",
          desc: "Notre plateforme d'entreprise commercialisée : opérations, finance et reporting unifiés pour les organisations en croissance."
        },
        rcm: {
          eyebrow: "R&D interne",
          title: "RCM",
          fullName: "Robust Customer Management",
          desc: "Notre moteur interne d'intelligence client et de données relationnelles, conçu pour alimenter tout ce que nous développerons ensuite."
        },
        remShowcase: {
          eyebrow: "Produit phare",
          title: "REM: Robust Enterprise Management",
          desc: "Notre plateforme d'entreprise commercialisée : opérations, finance et reporting unifiés pour les organisations en croissance.",
          ctaVisit: "Visiter la plateforme",
          trial: "Essayez-le gratuitement pendant 30 jours"
        },
        momentumShowcase: {
          eyebrow: "Nouveau · App mobile et web",
          title: "Momentum OS",
          desc: "La nouvelle génération de l'exécution des objectifs. Objectifs, KPI, jalons, victoires et récompenses dans une boucle transparente, avec une IA qui propose et vous qui décidez. Sur iPhone, Android et le web.",
          ctaVisit: "Ouvrir Momentum OS",
          trial: "Commencer gratuitement",
          appStoreBadge: "../assets/images/badges/app-store-fr.svg",
          playBadge: "../assets/images/badges/google-play-fr.png",
          appStoreAlt: "Télécharger dans l'App Store",
          playAlt: "Disponible sur Google Play"
        },
        videoReportsShowcase: {
          eyebrow: "Nouveau service · Automatisation IA",
          title: "Rapports vidéo automatisés",
          desc: "Votre rapport mensuel en film de trois minutes : connecté à vos données, narré avec votre propre voix (avec consentement), animé à vos couleurs. Configuré une fois, prêt chaque mois, dans tous les formats, de la réunion aux Reels.",
          ctaVisit: "Découvrir le service",
          trial: "Prêt chaque mois"
        },
        automationShowcase: {
          eyebrow: "Outil gratuit",
          title: "AI Automation Starter Kit",
          desc: "Un audit interactif gratuit qui étudie le fonctionnement de votre entreprise et identifie un processus que l'IA peut automatiser pour vous, puis vous guide du prototype jusqu'à des résultats mesurables.",
          ctaVisit: "Démarrer l'audit gratuit",
          trial: "100% gratuit, sans carte bancaire"
        }
      },
      rcStudio: {
        storytelling: { title: "Storytelling numérique", desc: "Des dispositifs narratifs qui traduisent la valeur technique en un langage adapté au public." },
        identity: { title: "Ingénierie d'identité", desc: "Une identité visuelle et éditoriale alignée sur le positionnement stratégique produit et marché." },
        clipShowcase: {
          eyebrow: "Nouveau produit · Clipping IA",
          title: "Robust Clip",
          desc: "Vos vidéos longues en shorts prêts à publier. Nos monteurs IA repèrent les moments forts, cadrent la personne qui parle et sous-titrent chaque mot, dans toutes les langues. Vous validez chaque clip avant sa publication.",
          cta: "Découvrir Robust Clip",
          badge: "3 clips offerts",
          videoEyebrow: "Présentation",
          videoTitle: "Robust Clip en moins de deux minutes",
          videoNote: "Narration : voix générée par IA, clonée avec consentement (vidéo en anglais)."
        }
      }
    },
    legal: {
      security: {
        eyebrow: "Confiance et Sécurité",
        title: "Sécurité",
        updated: "Dernière mise à jour : août 2026",
        intro: "Nous construisons et exploitons chaque système en faisant de la sécurité une exigence d'ingénierie de premier plan, et non une réflexion après coup.",
        s1: { heading: "Infrastructure et hébergement", body: "Les systèmes de production s'exécutent sur une infrastructure cloud durcie, avec segmentation réseau, stockage chiffré et supervision continue sur chaque environnement que nous exploitons." },
        s2: { heading: "Sécurité applicative", body: "Chaque mise en production passe par une revue de code, une analyse des dépendances et des contrôles d'accès avant d'atteindre la production, afin d'écarter les vulnérabilités du pipeline de livraison." },
        s3: { heading: "Réponse aux incidents", body: "Nous maintenons un processus documenté de réponse aux incidents afin que toute anomalie soit triée, contenue et communiquée sans délai aux clients concernés." },
        s4: { heading: "Divulgation responsable", body: "Si vous pensez avoir découvert une faille de sécurité sur l'un de nos systèmes, contactez-nous à security@robust-code.com et nous l'examinerons rapidement." }
      },
      privacyProtection: {
        eyebrow: "Confiance et Sécurité",
        title: "Protection de la vie privée",
        updated: "Dernière mise à jour : août 2026",
        intro: "Protéger les données personnelles est une contrainte de conception que nous intégrons dès la construction, et non une politique ajoutée après coup.",
        s1: { heading: "Minimisation des données", body: "Nous ne collectons que les données nécessaires à la fourniture d'un service ou à l'exécution d'une obligation contractuelle, et évitons de conserver des informations au-delà de leur utilité." },
        s2: { heading: "Contrôles d'accès", body: "Les données personnelles sont réservées aux membres de l'équipe qui en ont besoin pour leur travail, selon un accès basé sur les rôles et journalisé pour assurer la responsabilité." },
        s3: { heading: "Conservation des données", body: "Les durées de conservation sont définies par catégorie de données et appliquées via des règles de cycle de vie automatisées plutôt qu'une revue manuelle." },
        s4: { heading: "Vos droits", body: "Vous pouvez demander l'accès, la correction ou la suppression de vos données personnelles à tout moment en écrivant à privacy@robust-code.com." }
      },
      gdpr: {
        eyebrow: "Confiance et Sécurité",
        title: "RGPD",
        updated: "Dernière mise à jour : août 2026",
        intro: "ROBUST CODE S.A.R.L opère depuis Bruxelles, en Belgique, et applique les principes du Règlement général sur la protection des données de l'UE à l'ensemble de nos missions, quel que soit le lieu où se trouve un client.",
        s1: { heading: "Base légale du traitement", body: "Nous traitons les données personnelles sur l'une de quatre bases : nécessité contractuelle, intérêt légitime, obligation légale ou consentement explicite, et documentons celle qui s'applique à chaque activité de traitement." },
        s2: { heading: "Droits des personnes concernées", body: "En vertu du RGPD, vous disposez du droit d'accéder à vos données, de les rectifier, de les effacer, d'en restreindre le traitement, de les porter, et de vous opposer à certains traitements." },
        s3: { heading: "Transferts internationaux", body: "Lorsque des données sont transférées hors de l'Espace économique européen, nous nous appuyons sur des clauses contractuelles types ou des garanties équivalentes reconnues par la Commission européenne." },
        s4: { heading: "Contact protection des données", body: "Pour toute question sur nos pratiques RGPD, contactez privacy@robust-code.com." }
      },
      support: {
        eyebrow: "Confiance et Sécurité",
        title: "Support",
        updated: "Dernière mise à jour : août 2026",
        intro: "Chaque mission inclut une ligne directe avec les ingénieurs qui ont conçu votre système, et non une file d'attente de tickets.",
        s1: { heading: "Canaux de contact", body: "Contactez notre équipe support par e-mail à support@robust-code.com, ou via le contact d'escalade indiqué dans votre contrat de service." },
        s2: { heading: "Délais de réponse", body: "Les demandes standards sont accusées réception sous un jour ouvré ; les incidents affectant la production sont triés immédiatement selon notre processus de réponse aux incidents." },
        s3: { heading: "Escalade", body: "Si une demande doit avancer plus vite que le canal standard ne le permet, votre contact peut l'escalader directement au responsable technique de votre projet." },
        s4: { heading: "Statut et incidents", body: "Pour les incidents actifs affectant un système en production, nous communiquons directement avec les clients concernés à mesure que la situation évolue, plutôt que de nous reposer uniquement sur une page de statut publique." }
      },
      notice: {
        eyebrow: "Juridique",
        title: "Mentions légales",
        updated: "Dernière mise à jour : août 2026",
        intro: "Cette page identifie l'entité responsable de ce site et des services qu'il décrit, conformément aux exigences de transparence applicables.",
        s1: { heading: "Éditeur", body: "Ce site est édité par ROBUST CODE S.A.R.L." },
        s2: { heading: "Siège social", body: "Siège social : Kinshasa, République démocratique du Congo." },
        s3: { heading: "Identification de l'entreprise", body: "RCCM : CD/KNG/RCCM/24-B-03978 · ID Nat. : 01-J6100-N69522B." },
        s4: { heading: "Propriété intellectuelle", body: "L'ensemble du contenu de ce site, textes, visuels et code compris, est la propriété de ROBUST CODE S.A.R.L sauf mention contraire, et ne peut être reproduit sans autorisation écrite." },
        metaLabel1: "Entreprise",
        metaLabel3: "Siège social",
        metaLabel4: "RCCM",
        metaLabel5: "ID Nat."
      },
      privacyPolicy: {
        eyebrow: "Juridique",
        title: "Politique de confidentialité",
        updated: "Dernière mise à jour : octobre 2026",
        intro: "Cette politique explique quelles données personnelles ROBUST CODE S.A.R.L collecte, pourquoi nous les collectons, et comment vous pouvez les maîtriser.",
        s1: { heading: "Informations que nous collectons", body: "Nous collectons les informations que vous nous fournissez directement, comme votre nom et votre e-mail lors d'un contact, ainsi que des données techniques limitées comme le type de navigateur et les pages visitées." },
        s2: { heading: "Utilisation des informations", body: "Les informations sont utilisées pour répondre aux demandes, fournir les services contractés et améliorer la fiabilité de notre site et de nos produits." },
        s3: { heading: "Partage et divulgation", body: "Nous ne vendons pas de données personnelles. Nous ne les partageons qu'avec des prestataires qui soutiennent nos opérations, sous obligation contractuelle de confidentialité, ou lorsque la loi l'exige." },
        s4: { heading: "Conservation des données", body: "Nous conservons les données personnelles uniquement le temps nécessaire à la finalité pour laquelle elles ont été collectées, ou selon les exigences légales applicables." },
        s5: { heading: "Vos droits", body: "Selon votre juridiction, vous pouvez disposer d'un droit d'accès, de rectification, de suppression ou d'export de vos données. Contactez privacy@robust-code.com pour exercer ces droits." },
        s6: { heading: "Services API YouTube", p1: "ROBUST CODE utilise les services API YouTube uniquement pour importer et programmer des vidéos sur sa propre chaîne YouTube (Robust Code SARL), via un outil interne utilisé par notre équipe. L'outil n'accède à aucune donnée d'un autre utilisateur ou d'une autre chaîne YouTube, et n'en collecte, n'en conserve ni n'en partage aucune.", p2: "Données utilisées : l'autorisation accordée par le compte de notre propre chaîne (conservée uniquement sur l'ordinateur de l'entreprise), ainsi que les titres, descriptions, mots-clés et dates de publication de nos propres vidéos. La lecture se limite à vérifier le statut de nos propres envois.", p3: "En utilisant des fonctionnalités YouTube liées à nos services, vous acceptez les Conditions d'utilisation de YouTube. Le traitement des données par Google est décrit dans les Règles de confidentialité de Google.", p4: "Révocation et suppression : l'accès peut être révoqué à tout moment depuis les paramètres de sécurité Google. En cas de révocation, ou sur demande à privacy@robust-code.com, nous supprimons les jetons d'autorisation conservés sous 7 jours. Nous ne conservons aucune autre donnée obtenue via les services API YouTube." }
      },
      cookiePolicy: {
        eyebrow: "Juridique",
        title: "Politique de cookies",
        updated: "Dernière mise à jour : août 2026",
        intro: "Ce site utilise un nombre limité de cookies pour mémoriser vos préférences et comprendre l'usage du site.",
        s1: { heading: "Qu'est-ce qu'un cookie", body: "Les cookies sont de petits fichiers texte stockés sur votre appareil qui permettent à un site de reconnaître votre navigateur d'une visite à l'autre." },
        s2: { heading: "Notre usage des cookies", body: "Nous utilisons des cookies strictement nécessaires au fonctionnement du site (comme la mémorisation de votre choix de langue) et, lorsqu'ils sont activés, des cookies analytiques pour comprendre les tendances d'usage agrégées." },
        s3: { heading: "Gérer vos préférences", body: "Vous pouvez contrôler ou supprimer les cookies via les paramètres de votre navigateur à tout moment ; désactiver les cookies non essentiels n'affecte pas les fonctionnalités principales du site." },
        s4: { heading: "Cookies tiers", body: "Certains contenus intégrés, comme les liens vers les réseaux sociaux, peuvent déposer leurs propres cookies, régis par la politique de ce tiers." }
      },
      termsUse: {
        eyebrow: "Juridique",
        title: "Conditions d'utilisation",
        updated: "Dernière mise à jour : août 2026",
        intro: "Ces conditions régissent votre utilisation de ce site. En le consultant, vous acceptez les conditions ci-dessous.",
        s1: { heading: "Acceptation des conditions", body: "L'accès à ce site vaut acceptation des présentes Conditions d'utilisation. Si vous n'êtes pas d'accord, veuillez cesser d'utiliser le site." },
        s2: { heading: "Usage autorisé", body: "Vous pouvez consulter ce site à des fins licites et informatives uniquement. Le scraping automatisé ou tout usage abusif de l'infrastructure du site est interdit." },
        s3: { heading: "Propriété intellectuelle", body: "L'ensemble des marques, logos et contenus de ce site restent la propriété de ROBUST CODE S.A.R.L ou de ses concédants, et ne peuvent être utilisés sans accord écrit préalable." },
        s4: { heading: "Avertissement", body: "Le contenu de ce site est fourni à titre d'information générale et ne constitue ni une offre contractuelle ni un conseil professionnel." },
        s5: { heading: "Modifications des présentes conditions", body: "Nous pouvons modifier ces conditions ponctuellement ; la poursuite de l'utilisation du site après modification vaut acceptation des conditions révisées." }
      },
      termsConditions: {
        eyebrow: "Juridique",
        title: "Conditions générales",
        updated: "Dernière mise à jour : août 2026",
        intro: "Ces conditions générales régissent les missions entre ROBUST CODE S.A.R.L et ses clients, aux côtés de tout contrat spécifique signé pour un projet donné.",
        s1: { heading: "Périmètre des services", body: "Les services sont définis par mission dans un cahier des charges ou un contrat de service, qui prévaut sur les présentes conditions générales pour les points qu'il couvre explicitement." },
        s2: { heading: "Engagement et contrats", body: "Un projet démarre une fois que les deux parties ont signé l'accord correspondant et que tout acompte requis a été reçu." },
        s3: { heading: "Honoraires et paiement", body: "Les honoraires, la devise et l'échéancier de paiement sont fixés dans l'accord applicable ; les factures impayées peuvent entraîner une suspension des travaux en cours." },
        s4: { heading: "Responsabilité", body: "La responsabilité de ROBUST CODE S.A.R.L dans le cadre d'une mission est limitée aux honoraires versés pour le service spécifique à l'origine de la réclamation, sauf lorsque la loi exclut une telle limitation." },
        s5: { heading: "Droit applicable et juridiction", body: "Ces conditions sont régies par le droit applicable au siège social de ROBUST CODE S.A.R.L, et tout litige sera soumis aux tribunaux compétents de cette juridiction." }
      }
    }
  }
};

function getNested(obj, path) {
  return path.split(".").reduce((acc, key) => (acc && acc[key] !== undefined ? acc[key] : undefined), obj);
}

function detectLang() {
  const params = new URLSearchParams(window.location.search);
  const fromUrl = params.get("lang");
  if (fromUrl && SUPPORTED_LANGS.includes(fromUrl)) return fromUrl;

  if (window.location.pathname === "/fr" || window.location.pathname.startsWith("/fr/")) {
    return "fr";
  }

  const stored = window.localStorage.getItem(STORAGE_KEY);
  if (stored && SUPPORTED_LANGS.includes(stored)) return stored;

  const browserLang = (navigator.language || "").slice(0, 2).toLowerCase();
  if (SUPPORTED_LANGS.includes(browserLang)) return browserLang;

  return DEFAULT_LANG;
}

function applyTranslations(lang) {
  const dict = translations[lang] || translations[DEFAULT_LANG];

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const value = getNested(dict, el.getAttribute("data-i18n"));
    if (typeof value === "string") {
      el.textContent = value;
    }
  });

  document.querySelectorAll("[data-i18n-attr]").forEach((el) => {
    el.getAttribute("data-i18n-attr").split(",").forEach((pair) => {
      const [attr, key] = pair.split(":").map((part) => part.trim());
      const value = getNested(dict, key);
      if (attr && typeof value === "string") {
        el.setAttribute(attr, value);
      }
    });
  });

  document.documentElement.setAttribute("lang", lang);

  document.querySelectorAll("[data-lang-toggle]").forEach((btn) => {
    const isActive = btn.getAttribute("data-lang-toggle") === lang;
    btn.classList.toggle("is-active", isActive);
    btn.setAttribute("aria-pressed", String(isActive));
  });
}

function setLang(lang) {
  if (!SUPPORTED_LANGS.includes(lang)) return;
  window.localStorage.setItem(STORAGE_KEY, lang);

  const url = new URL(window.location.href);
  url.searchParams.delete("lang");
  const route = getLanguageRoute(url.pathname, lang);
  if (route !== url.pathname) {
    url.pathname = route;
    window.location.assign(url);
    return;
  }

  applyTranslations(lang);
}

function getLanguageRoute(pathname, lang) {
  if (lang === "fr") {
    if (pathname === "/insights" || pathname.startsWith("/insights/")) {
      return `/fr${pathname}`;
    }
    if (pathname === "/store" || pathname.startsWith("/store/")) {
      return `/fr${pathname}`;
    }
    if (pathname.startsWith("/videos/")) {
      return `/fr${pathname}`;
    }
  } else {
    if (pathname === "/fr" || pathname === "/fr/") {
      return "/";
    }
    if (pathname.startsWith("/fr/insights") || pathname.startsWith("/fr/store") || pathname.startsWith("/fr/videos/")) {
      return pathname.slice(3);
    }
  }
  return pathname;
}

function initLanguageSwitcher() {
  document.querySelectorAll("[data-lang-toggle]").forEach((btn) => {
    btn.addEventListener("click", () => setLang(btn.getAttribute("data-lang-toggle")));
  });
}

document.addEventListener("DOMContentLoaded", () => {
  const lang = detectLang();
  window.localStorage.setItem(STORAGE_KEY, lang);

  const route = getLanguageRoute(window.location.pathname, lang);
  if (route !== window.location.pathname) {
    const url = new URL(window.location.href);
    url.pathname = route;
    url.searchParams.delete("lang");
    window.location.replace(url);
    return;
  }

  applyTranslations(lang);
  initLanguageSwitcher();
});
