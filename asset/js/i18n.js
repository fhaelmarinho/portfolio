(() => {
  const STORAGE_KEY = "portfolio_lang";

  const US_TRANSLATIONS = {
    // Common navigation, header, footer & shared labels
    "common.brandAria": "Rafael Marinho — Home page",
    "common.navAria": "Main navigation",
    "common.navHome": "Home",
    "common.navAbout": "About",
    "common.navResume": "Resume",
    "common.resumeHref": "asset/resume-rafael-marinho.pdf",
    "common.resumeDownload": "Resume-Rafael-Marinho.pdf",
    "common.iconsAria": "Direct links and profiles",
    "common.emailTitle": "Email: fhaelmarinho@gmail.com",
    "common.emailAria": "Send email to fhaelmarinho@gmail.com",
    "common.linkedinTitle": "LinkedIn — Rafael Marinho",
    "common.linkedinAria": "LinkedIn profile",
    "common.githubTitle": "GitHub — Rafael Marinho",
    "common.githubAria": "GitHub profile",
    "common.lattesTitle": "Lattes CV",
    "common.lattesAria": "Lattes CV",
    "common.langAria": "Language switcher",
    "common.footerCopy": "&copy; 2026 Rafael Marinho. Developer, Information Architect &amp; UX.",
    "common.footerResume": "Resume (PDF)",
    "common.footerLattes": "Lattes CV",
    "common.caseBack": "Back to projects",
    "common.nextKicker": "Next steps",
    "common.nextTitle": "Want to know more about this project?",
    "common.nextAllProjects": "View all projects",
    "common.nextSendEmail": "Send email",

    // Home (index.html)
    "home.title": "Rafael Marinho — Developer, Information Architect & UX",
    "home.metaDesc": "Rafael Marinho Portfolio — Developer, Information Architect and UX.",
    "home.eyebrow": "Developer, Information Architect &amp; UX",
    "home.heroTitle": "Structuring information and interfaces <span>with clarity, method, and code.</span>",
    "home.heroSubtitle": "Hi, I'm <strong>Rafael Marinho</strong>. I connect information architecture, user experience, and full-stack development to turn complex systems into intuitive, accessible, and scalable digital products.",
    "home.heroExplore": "Explore projects",
    "home.heroAbout": "About my work",
    "home.discKicker": "Disciplines",
    "home.discTitle": "How I unite strategy, UX, and engineering",
    "home.discMeta": "From information structure to production delivery",
    "home.disc1Title": "Information Architecture",
    "home.disc1Desc": "Content structuring, taxonomies, navigation flows, card sorting, and mental modeling to reduce friction and make products clear.",
    "home.disc2Title": "User Experience (UX)",
    "home.disc2Desc": "User research, wireframes, interactive prototyping, and consistent design systems focused on usability, visual clarity, and accessibility.",
    "home.disc3Title": "Full-Stack Development",
    "home.disc3Desc": "Building websites, landing pages, and complete web applications with Python, Django, and Flask, uniting robust back-ends, APIs, and data modeling with semantic, responsive, high-performance interfaces.",
    "home.projKicker": "Selected Work",
    "home.projTitle": "Case studies and projects",
    "home.proj1Alt": "Preview of Information Architecture and Analytical Dashboard project",
    "home.proj1Tag1": "Information Architecture",
    "home.proj1Tag2": "Prototyping",
    "home.proj1Tag3": "UX Design",
    "home.proj1Title": "Institutional Portal &amp; Internet Banking",
    "home.proj1Desc": "Mapping, restructuring the navigation tree, and redesigning the operational dashboard, reducing critical search steps and standardizing key indicators.",
    "home.proj1Foot": "Institutional Portal • Internet Banking",
    "home.projCtaCase": "View case study",
    "home.projCtaProject": "View project",
    "home.proj2Alt": "Preview of systems development and web integration project",
    "home.proj2Tag1": "Web Development",
    "home.proj2Tag2": "Requirements Analysis",
    "home.proj2Tag3": "Product Management",
    "home.proj2Title": "Systems Development &amp; Integration",
    "home.proj2Desc": "End-to-end journey mapping and multi-channel digital ecosystem architecture focused on conversion, CRM integration, and cognitive clarity.",
    "home.proj2Foot": "Web • Mobile • Product",
    "home.proj3Alt": "Preview of Healthcare ERP UX strategy and architecture",
    "home.proj3Tag1": "UX Strategy",
    "home.proj3Tag2": "Information Architecture",
    "home.proj3Tag3": "Requirements Analysis",
    "home.proj3Title": "Clinic &amp; Hospital Management ERP",
    "home.proj3Desc": "Structuring the information architecture and user experience of a complete ERP for clinics, offices, and hospitals, integrating EHR, scheduling, call center, reception, billing, denials management, and finance.",
    "home.proj3Foot": "Healthcare Management ERP",
    "home.proj4Alt": "Public Travel and Per Diem Spending Analysis",
    "home.proj4Tag1": "Data Analysis",
    "home.proj4Tag2": "ETL",
    "home.proj4Tag3": "Open Data",
    "home.proj4Title": "Public Travel Expense Analysis",
    "home.proj4Desc": "Exploration, cleaning, and visualization of open datasets from Brazil's Transparency Portal (Gov.br) on Federal Government flight and lodging expenses, using Python and Jupyter Notebook to identify spending patterns and concentration.",
    "home.proj4Foot": "Python • Jupyter • Data",
    "home.contactKicker": "Contact",
    "home.contactTitle": "Let's talk about your next product?",
    "home.contactDesc": "Available for information architecture, UX/UI, website and landing page creation, and software development projects. Reach out by email or connect on LinkedIn.",

    // About (about.html)
    "about.title": "About — Rafael Marinho",
    "about.metaDesc": "About Rafael Marinho — Developer, Information Architect and UX.",
    "about.kicker": "About me",
    "about.lead": "Developer, Information Architect, and UX specialist focused on transforming complex problems into clear, useful, well-built digital systems.",
    "about.text1": "My work sits at the intersection of research, content structuring, and interface engineering. I believe a great product starts with the logical organization of information and comes to life through clean, semantic, and responsive code.",
    "about.text2": "Across digital projects, I participate from context discovery, flow definition, and prototyping through creating websites, landing pages, and interfaces in HTML5, CSS3, and scalable design systems, ensuring consistency between what is designed and what ships to production.",
    "about.dlResume": "Download Resume (PDF)",
    "about.portraitAria": "Profile illustration of Rafael Marinho",
    "about.portraitAlt": "Minimalist illustration representing Rafael Marinho",
    "about.portraitRole": "Developer • IA • UX",
    "about.portraitLoc": "Brazil",
    "about.compKicker": "Skills",
    "about.compTitle": "Areas of expertise",
    "about.compMeta": "Multidisciplinary foundation",
    "about.iaAlt": "Schematic illustration of Information Architecture and dashboard hierarchy",
    "about.iaIndex": "IA /",
    "about.iaTitle": "Information Architecture",
    "about.iaLi1": "Content taxonomies and ontologies",
    "about.iaLi2": "Sitemaps and navigation flows",
    "about.iaLi3": "Card sorting and tree testing",
    "about.iaLi4": "Conceptual systems modeling",
    "about.uxAlt": "Schematic illustration of UX and multi-step interactive journey",
    "about.uxTitle": "UX &amp; Interface Design",
    "about.uxLi1": "Discovery and user interviews",
    "about.uxLi2": "Wireframes and interactive prototyping",
    "about.uxLi3": "Usability testing and heuristics",
    "about.uxLi4": "Design Systems and style guides",
    "about.devAlt": "Schematic illustration of components, tokens, and Full-Stack development",
    "about.devTitle": "Full-Stack Development",
    "about.devLi1": "Semantic and accessible HTML5 (WCAG)",
    "about.devLi2": "Modern CSS3, FlexGrid, and variables",
    "about.devLi3": "Websites, landing pages, and web systems (PHP & Python)",
    "about.devLi4": "Integration and UI performance",
    "about.expKicker": "Career",
    "about.expTitle": "Professional experience",
    "about.exp1Period": "Mar 2026 – Jun 2026",
    "about.exp1Role": "Business Systems Analyst / Project Manager",
    "about.exp1Desc": "Hybrid – Curitiba, PR, Brazil",
    "about.exp2Period": "Nov 2018 – Feb 2026",
    "about.exp2Role": "Managing Partner &amp; Systems Analyst",
    "about.exp2Desc": "Curitiba, PR, Brazil",
    "about.exp3Period": "Nov 2022 – Jul 2023",
    "about.exp3Role": "Product Owner (Strategic Role)",
    "about.exp3Desc": "Remote – Oeiras, Portugal (concurrent freelance role)",
    "about.exp4Period": "Dec 2016 – Aug 2017",
    "about.exp4Role": "Requirements Analyst",
    "about.exp4Desc": "Salvador, BA, Brazil",
    "about.exp5Period": "Apr 2014 – May 2016",
    "about.exp5Role": "UX Lead (Product &amp; Strategy)",
    "about.exp5Desc": "Salvador, BA, Brazil",
    "about.exp6Period": "Nov 2008 – Feb 2012",
    "about.exp6Role": "Mid-Level Information Architect",
    "about.exp6Desc": "Salvador, BA, Brazil",
    "about.eduKicker": "Education",
    "about.eduTitle": "Academic background",
    "about.edu1Period": "In progress",
    "about.edu1Role": "MBA in Software Engineering",
    "about.edu1Org": "UTFPR — Federal University of Technology – Paraná",
    "about.edu2Role": "Postgraduate Certificate in Full-Stack Development",
    "about.edu3Role": "Associate Degree in Internet Systems",
    "about.edu4Role": "Master's in Information Science",
    "about.edu4Org": "UFBA — Federal University of Bahia",
    "about.edu5Role": "Bachelor's in Library and Information Science",

    // Project 01 (project-01.html)
    "p1.title": "Caixa Econômica Federal Case Study — Rafael Marinho",
    "p1.metaDesc": "Case study: Caixa Econômica Federal — Information Architecture, Site Map, Internet Banking (IBC) Prototyping, and UX by Rafael Marinho.",
    "p1.tag1": "Information Architecture",
    "p1.tag2": "Prototyping",
    "p1.tag3": "UX Design",
    "p1.heroTitle": "Caixa Econômica Federal <span>— Institutional Portal &amp; Internet Banking (IBC)</span>",
    "p1.heroSub": "Complete mapping of the Caixa Portal, structural definition via site map, taxonomy, traceability matrices, and navigable prototyping validated with Executive Management for the critical Internet Banking Caixa (IBC) area.",
    "p1.meta1L": "Client",
    "p1.meta2L": "Role",
    "p1.meta2V": "Information Architecture &amp; UX",
    "p1.meta3L": "Scope",
    "p1.meta3V": "Caixa Portal &amp; IBC",
    "p1.meta4L": "Focus",
    "p1.meta4V": "Ease of use and findability",
    "p1.coverAlt": "Overview of the Caixa Institutional Portal and Internet Banking case study",
    "p1.s1Kicker": "01 / Diagnosis &amp; Structure",
    "p1.s1Title": "Caixa Portal Mapping and Site Map",
    "p1.s1Meta": "Systemic product view",
    "p1.s1Intro": "To organize a large-scale digital ecosystem with high capillarity of public and banking services, the project began with a complete mapping of existing pages, uncovering dependencies, redundant paths, and simplification opportunities.",
    "p1.c1Idx": "MAPPING /",
    "p1.c1Title": "Full audit of the Caixa Portal",
    "p1.c1Desc": "Detailed inventory of content, products, and services distributed across the portal, identifying navigation bottlenecks and critical access points to core functionalities needed by customers and citizens.",
    "p1.c2Idx": "SITE MAP /",
    "p1.c2Title": "Hierarchy and links across Caixa products",
    "p1.c2Desc": "Creation of the structural site map clearly presenting section hierarchy and navigation links between Caixa product pages, consolidating a single baseline for product and engineering teams.",
    "p1.s2Kicker": "02 / Interface &amp; Executive Validation",
    "p1.s2Title": "Wireframes and prototypes for Internet Banking Caixa (IBC)",
    "p1.s2Meta": "Critical transactional area",
    "p1.s2Intro": "On the Internet Banking Caixa (IBC) front, focus centered on sensitive flows and essential self-service operations, ensuring predictability, clear decision-making, and direct alignment with institutional guidelines.",
    "p1.c3Title": "Structural Wireframes",
    "p1.c3Desc": "Screen layout and modular organization of information to reduce visual noise, highlight priority actions, and bring consistency across portal and IBC interfaces.",
    "p1.c4Title": "Navigable Prototypes",
    "p1.c4Desc": "Construction of interactive prototypes simulating real flows inside the critical Internet Banking Caixa area, enabling transition and path testing prior to implementation.",
    "p1.c5Title": "Executive Management Validation",
    "p1.c5Desc": "Presentation and validation of prototypes directly with Caixa Executive Management, accelerating business decisions and mitigating risks on high-impact deliveries.",
    "p1.s3Kicker": "03 / Governance &amp; Experience",
    "p1.s3Title": "Traceability, taxonomy, and user journey",
    "p1.s3Meta": "Ease of use and findability",
    "p1.c6Idx": "TRACEABILITY /",
    "p1.c6Title": "Traceability Matrices",
    "p1.c6Li1": "Linking business requirements directly to screens",
    "p1.c6Li2": "Impact mapping across products and flows",
    "p1.c6Li3": "Auditable documentation for multidisciplinary teams",
    "p1.c7Idx": "TAXONOMY /",
    "p1.c7Title": "Organization and Labeling",
    "p1.c7Li1": "Logical classification of Caixa products and services",
    "p1.c7Li2": "User-centered naming standardization",
    "p1.c7Li3": "Reduced ambiguity in menus and search",
    "p1.c8Idx": "JOURNEY /",
    "p1.c8Title": "Usability and Findability",
    "p1.c8Li1": "End-to-end user journey mapping",
    "p1.c8Li2": "Prioritizing ease of use in critical tasks",
    "p1.c8Li3": "Direct paths to boost findability",
    "p1.nextDesc": "Explore other portfolio projects or get in touch to discuss information architecture, UX, and digital product engineering.",

    // Project 02 (project-02.html)
    "p2.title": "Barros & Oliveira Case Study — Rafael Marinho",
    "p2.metaDesc": "Case study: Barros & Oliveira Consultores Associados — Development, Requirements Analysis, Product Management, HubSpot CRM, and Analytics.",
    "p2.tag1": "Web Development",
    "p2.tag2": "Requirements Analysis",
    "p2.tag3": "Product Management",
    "p2.heroSub": "Strategic project spanning development, requirements analysis, and product management for a consultancy specialized in European citizenship processes (primarily Italian and Portuguese) and immigration advisory.",
    "p2.meta1L": "Client",
    "p2.meta2L": "Industry",
    "p2.meta2V": "European Citizenship &amp; Immigration",
    "p2.meta3L": "Role",
    "p2.meta3V": "Dev, Requirements &amp; Product",
    "p2.meta4L": "Ecosystem",
    "p2.meta4V": "Site, Blog, Store, CRM &amp; Analytics",
    "p2.coverAlt": "Screens from the Barros & Oliveira project: institutional site, blog, and online store",
    "p2.s1Kicker": "01 / Product &amp; Digital Platform",
    "p2.s1Title": "Institutional website, blog, and online store",
    "p2.s1Meta": "Complete digital presence",
    "p2.s1Intro": "To serve clients at different stages of Italian citizenship, Portuguese citizenship, and immigration processes, the ecosystem was planned and built uniting institutional positioning, content publishing, and a direct online sales channel.",
    "p2.c1Title": "Institutional Website",
    "p2.c1Desc": "Clear structuring of European citizenship and immigration advisory services, with a page architecture focused on trust, legal authority, and qualified lead generation.",
    "p2.c2Title": "Editorial Blog",
    "p2.c2Desc": "Development of a blog for articles, document guidelines, and immigration law updates, strengthening organic acquisition and audience education.",
    "p2.c3Title": "Online Store",
    "p2.c3Desc": "Implementation of e-commerce for selling consultations, initial case assessments, and digital services with a structured flow from cart to onboarding.",
    "p2.s2Kicker": "02 / Requirements, CRM &amp; Operations",
    "p2.s2Title": "HubSpot CRM, sales funnel, and infrastructure",
    "p2.s2Meta": "End-to-end management",
    "p2.s2Intro": "Beyond building the web platforms, I led requirements analysis and project management to align technology and commercial operations, connecting lead capture directly to the consultancy's service pipeline.",
    "p2.c4Idx": "REQUIREMENTS /",
    "p2.c4Title": "Requirements Analysis &amp; Management",
    "p2.c4Desc": "Business needs discovery, scope definition, delivery prioritization, and technical coordination across product, content, and operations.",
    "p2.c5Title": "HubSpot CRM Integration",
    "p2.c5Desc": "Full integration and configuration of HubSpot CRM including sales funnel design, qualification properties, and deal stage tracking.",
    "p2.c6Title": "Forms and Email Server",
    "p2.c6Desc": "Configuration of lead capture forms integrated with CRM and email server setup to ensure reliable communication and deliverability.",
    "p2.s3Kicker": "03 / Measurement &amp; Growth",
    "p2.s3Title": "Analytics, indexing, and media tracking",
    "p2.s3Meta": "Data-driven decisions",
    "p2.c7Title": "Analytics, Search Console &amp; AdSense",
    "p2.c7Li1": "Google Analytics integration for traffic and conversion metrics",
    "p2.c7Li2": "Google Search Console setup for indexing and technical SEO",
    "p2.c7Li3": "Google AdSense integration to monetize editorial content",
    "p2.c8Title": "Meta Pixel Tracking",
    "p2.c8Li1": "Installation and validation of Meta Pixel funnel events",
    "p2.c8Li2": "Conversion tracking on forms and the online store",
    "p2.c8Li3": "Measurement foundation for campaign and audience optimization",
    "p2.screensAlt": "Screens of Barros & Oliveira Consultores Associados: institutional site, blog, and online store",
    "p2.nextDesc": "Explore other portfolio projects or get in touch to discuss development, requirements analysis, product management, and UX.",

    // Project 03 (project-03.html)
    "p3.title": "Azuremed Case Study — Rafael Marinho",
    "p3.metaDesc": "Case study: Azuremed — Medical ERP used by 50+ clinics and hospitals. UX Strategy, Requirements Analysis, Axure RP Pro prototyping, and agile methods by Rafael Marinho.",
    "p3.tag1": "UX Strategy",
    "p3.tag2": "Information Architecture",
    "p3.tag3": "Requirements Analysis",
    "p3.heroTitle": "Azuremed <span>— Enterprise Healthcare Management ERP</span>",
    "p3.heroSub": "Led the end-to-end creation of a medical ERP used by over 50 clinics and hospitals, ensuring usability, accessibility, and process efficiency at enterprise scale.",
    "p3.meta1L": "Product",
    "p3.meta1V": "Azuremed (Medical ERP)",
    "p3.meta2L": "Scale",
    "p3.meta2V": "50+ clinics and hospitals",
    "p3.meta3L": "Role",
    "p3.meta3V": "Strategy, UX &amp; Requirements",
    "p3.meta4L": "Methods &amp; Tooling",
    "p3.meta4V": "Scrum, Kanban • Axure RP Pro",
    "p3.coverAlt": "Screens and architecture of the Azuremed healthcare management ERP",
    "p3.s1Kicker": "01 / Impact &amp; Results",
    "p3.s1Title": "Operational efficiency and early validation",
    "p3.s1Intro": "I conducted discovery workshops with physicians, receptionists, and administrators, translating operational insights into prioritized User Stories for Scrum squads and establishing upfront prototype validation before coding.",
    "p3.c1Idx": "50+ UNITS /",
    "p3.c1Title": "Scale across clinics and hospitals",
    "p3.c1Desc": "Complete medical ERP adopted by over 50 clinics and hospitals, structured to guarantee usability, accessibility, and standardization of critical healthcare workflows at enterprise scale.",
    "p3.c2Idx": "+60% EFFICIENCY /",
    "p3.c2Title": "Scheduling journey from 5 to 2 steps",
    "p3.c2Desc": "Complete redesign of the scheduling workflow, shortening the user journey from 5 to 2 steps and delivering a 60% increase in operational efficiency.",
    "p3.c3Idx": "-25% DEV TIME /",
    "p3.c3Title": "Prototypes in Axure RP Pro",
    "p3.c3Desc": "Built functional prototypes in Axure RP Pro with stakeholder screen validation beforehand, cutting development time by 25% and mitigating scope errors.",
    "p3.s2Kicker": "02 / Process &amp; Methodology",
    "p3.s2Title": "Activities, strategy, and agility",
    "p3.c4Idx": "DISCOVERY /",
    "p3.c4Title": "Interviews &amp; Requirements Analysis",
    "p3.c4Desc": "Interviews and workshops with physicians, call center staff, attendants, and administrators to map real routines and address diverse user profiles.",
    "p3.c5Idx": "PROTOTYPING /",
    "p3.c5Title": "Wireframes &amp; Functional Prototypes",
    "p3.c5Desc": "Creation of structural wireframes and interactive navigable prototypes in Axure RP Pro, establishing a formal stakeholder screen-validation ritual before coding.",
    "p3.c6Idx": "PRODUCT &amp; AGILE /",
    "p3.c6Title": "Product Strategy, Scrum &amp; Kanban",
    "p3.c6Desc": "Product strategy definition, translation of insights into prioritized User Stories, and adoption of Scrum and Kanban agile frameworks for continuous squad delivery.",
    "p3.s3Kicker": "03 / ERP Architecture",
    "p3.s3Title": "Modules covered in the system",
    "p3.c7Idx": "SERVICE /",
    "p3.c7Title": "Engagement &amp; Scheduling",
    "p3.c7Li1": "Call Center",
    "p3.c7Li2": "Front Desk / Reception",
    "p3.c7Li3": "Schedule Management",
    "p3.c8Idx": "CLINICAL /",
    "p3.c8Title": "Patient Care",
    "p3.c8Li1": "Electronic Health Record (EHR)",
    "p3.c8Li2": "Digital Prescriptions",
    "p3.c9Idx": "MANAGEMENT /",
    "p3.c9Title": "Finance &amp; Operations",
    "p3.c9Li1": "Medical Billing",
    "p3.c9Li2": "Claims &amp; Denials Management",
    "p3.c9Li3": "Finance",
    "p3.c9Li4": "Health Plans &amp; Insurance",
    "p3.screensAlt": "Azuremed ERP screens",
    "p3.nextDesc": "Explore other portfolio projects or get in touch to discuss product strategy, UX, information architecture, and development.",

    // Project 04 (project-04.html)
    "p4.title": "Public Travel Expense Analysis — Rafael Marinho",
    "p4.metaDesc": "Case study: Exploratory Data Analysis of Federal Government public servant travel spending (Brazil Transparency Portal) with Python, Pandas, Matplotlib, Seaborn, and Jupyter Notebook.",
    "p4.tag1": "Data Analysis",
    "p4.tag2": "ETL",
    "p4.tag3": "Open Data",
    "p4.heroTitle": "Public Servant Travel Spending <span>— Transparency Portal</span>",
    "p4.heroSub": "Exploratory Data Analysis (EDA) of travel expenses for Brazilian federal civil servants sourced from the Federal Government Transparency Portal, uncovering insights on travel patterns, highest-spending agencies, top destinations, and temporal trends.",
    "p4.ctaNotebook": "View Notebook on GitHub",
    "p4.ctaMethod": "Explore methodology",
    "p4.meta1L": "Source",
    "p4.meta1V": "Transparency Portal (Gov.br)",
    "p4.meta2L": "Period",
    "p4.meta2V": "2024 (Consolidated) • CSV",
    "p4.meta3L": "Stack",
    "p4.meta3V": "Python, Pandas &amp; Matplotlib",
    "p4.meta4L": "Environment",
    "p4.meta4V": "Jupyter Notebook (EDA)",
    "p4.coverAlt": "Visualization of Federal Government public travel and per diem expense analysis",
    "p4.s1Kicker": "01 / Project Description",
    "p4.s1Title": "Exploratory Data Analysis (EDA)",
    "p4.s1Meta": "Public spending insights",
    "p4.s1Intro": "This project consolidates an exploratory analysis of open datasets on official Federal Government travel. The main goal is to turn raw per diem and ticket records into clear analytical views of budget distribution, agency demand, and patterns over time.",
    "p4.c1Idx": "AGENCIES /",
    "p4.c1Title": "Spending concentration by agency",
    "p4.c1Desc": "Identification of superior and requesting agencies with the largest volume of funds committed to per diems and airfare, revealing where expenses concentrate.",
    "p4.c2Idx": "DESTINATIONS &amp; REASONS /",
    "p4.c2Title": "Travel patterns and routes",
    "p4.c2Desc": "Survey of the most frequent destinations and classification of trip purposes, such as official missions, inspections, and training programs.",
    "p4.c3Idx": "TIMELINE /",
    "p4.c3Title": "Variations throughout 2024",
    "p4.c3Desc": "Observation of monthly trends and seasonality during the consolidated period, supporting the analysis of demand peaks and historical behavior.",
    "p4.s2Kicker": "02 / Data Sources",
    "p4.s2Title": "Origin, period, and key fields",
    "p4.s2Meta": "Federal Government Open Data",
    "p4.s2Intro": "Raw data was extracted directly from the Transparency Portal in CSV format, covering the consolidated year of 2024 and structured around key columns for financial and organizational cross-analysis.",
    "p4.c4Idx": "ORIGIN &amp; SCOPE /",
    "p4.c4Title": "Official CSV dataset",
    "p4.c4Li1": "Raw data extracted from the Transparency Portal (CSV format)",
    "p4.c4Li2": "Analyzed period: prior consolidated year (2024)",
    "p4.c4Li3": "Standardization of encoding, numeric types, and dates for analysis",
    "p4.c5Idx": "KEY ATTRIBUTES /",
    "p4.c5Title": "Mapped relevant fields",
    "p4.c5Li1": "Superior agency name (e.g., Ministry of Economy)",
    "p4.c5Li2": "Requesting agency name",
    "p4.c5Li3": "Per diem amount, ticket amount, and total value",
    "p4.c5Li4": "Trip purpose (e.g., Official mission, Training)",
    "p4.s3Kicker": "03 / Methods &amp; Tools",
    "p4.s3Title": "Technical pipeline in Python and Jupyter",
    "p4.s3Meta": "Wrangling, cleaning, and visualization",
    "p4.c6Idx": "ENVIRONMENT &amp; LANGUAGE /",
    "p4.c6Title": "Python &amp; Jupyter Notebook",
    "p4.c6Li1": "Iterative, documented development in Jupyter Notebook",
    "p4.c6Li2": "Reproducible Python scripts for dataset ingestion and inspection",
    "p4.c6Li3": "Full version-controlled analytical notebook on GitHub",
    "p4.c7Idx": "LIBRARIES /",
    "p4.c7Title": "Pandas, Matplotlib &amp; Seaborn",
    "p4.c7Li1": "pandas for data manipulation, transformation, and tabulation",
    "p4.c7Li2": "matplotlib and seaborn for comparative charts",
    "p4.c7Li3": "Visualizations designed for clear reading of distributions and rankings",
    "p4.c8Idx": "PROCESSING /",
    "p4.c8Title": "Cleaning, filters &amp; aggregations",
    "p4.c8Li1": "Data cleaning handling missing values and duplicates",
    "p4.c8Li2": "Analytical filtering by time period and agency",
    "p4.c8Li3": "Statistical aggregations using sums, averages, and counts",
    "p4.nextKicker": "Repository &amp; Code",
    "p4.nextTitle": "Access the full Jupyter Notebook",
    "p4.nextDesc": "Review every step of data cleaning, transformation, aggregations, and charts directly in the notebook published on GitHub, or explore other case studies in the portfolio.",
    "p4.nextOpenNotebook": "Open Notebook on GitHub",
    "p4.nextContactDesc": "Explore other portfolio projects or get in touch to discuss product strategy, UX, information architecture, and development.",

    // Links page (links.html)
    "links.title": "Links — Rafael Marinho",
    "links.metaDesc": "Official links for Rafael Marinho — Portfolio, Books on Amazon, GitHub, LinkedIn, Lattes CV, and Email.",
    "links.profileAria": "Rafael Marinho profile",
    "links.role": "Developer • Information Architect • UX",
    "links.bio": "Connecting information architecture, user experience, data analysis, and full-stack engineering.",
    "links.navAria": "Primary links",
    "links.portfolioTitle": "Portfolio &amp; Case Studies",
    "links.portfolioSub": "Projects, UX, systems, and professional career",
    "links.amazonTitle": "My Books on Amazon",
    "links.amazonSub": "Publications and titles available on Amazon",
    "links.githubSub": "Repositories, Python, web, and data analysis",
    "links.linkedinSub": "Work experience, network, and articles",
    "links.lattesTitle": "Lattes CV",
    "links.lattesSub": "Academic background and scientific output (CNPq)",
    "links.emailTitle": "Send Email",
    "links.footerAbout": "About me"
  };

  const originalHtml = new Map();
  const originalAttrs = new Map();
  let initialized = false;

  const normalizeLang = (value) => {
    if (!value) return "pt";
    const lower = String(value).toLowerCase();
    return lower === "us" || lower === "en" || lower.startsWith("en-") || lower.startsWith("en_")
      ? "us"
      : "pt";
  };

  const getBrowserLang = () => {
    const preferred =
      (Array.isArray(navigator.languages) && navigator.languages[0]) ||
      navigator.language ||
      "";
    return normalizeLang(preferred);
  };

  const getInitialState = () => {
    const params = new URLSearchParams(window.location.search);
    const paramLang = params.get("lang");
    if (paramLang) {
      return { lang: normalizeLang(paramLang), persist: true };
    }
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) return { lang: normalizeLang(saved), persist: false };
    } catch (_) {
      // Ignore storage access errors
    }
    return { lang: getBrowserLang(), persist: false };
  };

  const ATTR_MAPPINGS = [
    ["data-i18n-alt", "alt"],
    ["data-i18n-title", "title"],
    ["data-i18n-aria-label", "aria-label"],
    ["data-i18n-content", "content"],
    ["data-i18n-href", "href"],
    ["data-i18n-download", "download"]
  ];

  const captureOriginals = () => {
    if (initialized) return;
    initialized = true;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      originalHtml.set(el, el.innerHTML);
    });

    ATTR_MAPPINGS.forEach(([dataAttr, targetAttr]) => {
      document.querySelectorAll(`[${dataAttr}]`).forEach((el) => {
        if (!originalAttrs.has(el)) {
          originalAttrs.set(el, {});
        }
        originalAttrs.get(el)[targetAttr] = el.getAttribute(targetAttr) || "";
      });
    });
  };

  const applyLanguage = (rawLang, { persist = true } = {}) => {
    captureOriginals();
    const lang = normalizeLang(rawLang);
    const isUs = lang === "us";

    document.documentElement.lang = isUs ? "en-US" : "pt-BR";

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (isUs && Object.prototype.hasOwnProperty.call(US_TRANSLATIONS, key)) {
        if (el.tagName === "TITLE") {
          document.title = US_TRANSLATIONS[key];
        } else {
          el.innerHTML = US_TRANSLATIONS[key];
        }
      } else if (originalHtml.has(el)) {
        if (el.tagName === "TITLE") {
          document.title = originalHtml.get(el);
        } else {
          el.innerHTML = originalHtml.get(el);
        }
      }
    });

    ATTR_MAPPINGS.forEach(([dataAttr, targetAttr]) => {
      document.querySelectorAll(`[${dataAttr}]`).forEach((el) => {
        const key = el.getAttribute(dataAttr);
        if (isUs && Object.prototype.hasOwnProperty.call(US_TRANSLATIONS, key)) {
          el.setAttribute(targetAttr, US_TRANSLATIONS[key]);
        } else if (originalAttrs.has(el) && targetAttr in originalAttrs.get(el)) {
          el.setAttribute(targetAttr, originalAttrs.get(el)[targetAttr]);
        }
      });
    });

    document.querySelectorAll("[data-lang]").forEach((link) => {
      const targetLang = normalizeLang(link.getAttribute("data-lang"));
      const active = targetLang === lang;
      link.classList.toggle("is-active", active);
      if (active) {
        link.setAttribute("aria-current", "true");
      } else {
        link.removeAttribute("aria-current");
      }
    });

    if (persist) {
      try {
        localStorage.setItem(STORAGE_KEY, lang);
      } catch (_) {
        // Ignore storage access errors
      }
    }
  };

  const init = () => {
    captureOriginals();

    document.querySelectorAll("[data-lang]").forEach((link) => {
      link.addEventListener("click", (event) => {
        event.preventDefault();
        const targetLang = normalizeLang(link.getAttribute("data-lang"));
        applyLanguage(targetLang, { persist: true });

        const url = new URL(window.location.href);
        if (url.searchParams.has("lang")) {
          url.searchParams.set("lang", targetLang);
          window.history.replaceState({}, "", url.toString());
        }
      });
    });

    const initial = getInitialState();
    applyLanguage(initial.lang, { persist: initial.persist });
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
