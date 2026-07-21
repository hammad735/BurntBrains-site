/**
 * Portfolio project list — the union of the case studies already hardcoded in
 * components/sections/Portfolio.tsx (which carry video/client-logo media) and the
 * project entries from data/services.js (Salesforce, Power BI, HubSpot).
 *
 * Where the same project exists in both places, the shared fields (description,
 * tech) take the data/services.js version since it's the newer/more detailed copy;
 * media-only fields that data/services.js doesn't have (video, client logo,
 * highlight, summary) are kept from the original portfolio entry.
 *
 * Projects that only exist in data/services.js (Semasio, and the HubSpot projects)
 * have no video asset, so they use `image` (the relevant platform icon from
 * public/Assets/Services) as a static splash instead of a video.
 */

export const projects = [
  // --- Salesforce: matched to existing Portfolio.tsx entries ---
  {
    id: "cona",
    title: "CONA Enterprise Dashboard",
    category: "Salesforce",
    video: "/Assets/Salesforce-Dashboards/CONA.mp4",
    client: { name: "CONA", logo: "/Assets/clients/cona.png" },
    highlight: "Custom Salesforce Dashboard",
    summary: "Consolidated reporting and pipeline visibility built directly on Salesforce Sales Cloud.",
    description:
      "Developed custom Lightning Web Components and automation features tailored to the client's operational requirements, streamlining workflows and improving user productivity.",
    tech: ["Lightning Web Components", "Apex Classes", "Apex Triggers"],
  },
  {
    id: "neonmonki",
    title: "Neonmonki Reporting Suite",
    category: "Salesforce",
    video: "/Assets/Salesforce-Dashboards/Neonmonki.mp4",
    client: { name: "Neonmonki", logo: "/Assets/clients/neonmonki.png" },
    highlight: "Custom Reporting Suite",
    summary: "Tailored Salesforce reports and dashboards for day-to-day operational visibility.",
    description:
      "Designed and implemented a complete end-to-end integration between Salesforce and Shopify, enabling seamless synchronization of customer and order data. Developed custom Lightning Web Components, Apex logic, and Salesforce Flows to automate business processes and enhance operational efficiency.",
    tech: ["Lightning Web Components (LWC)", "Apex Classes & Triggers", "Salesforce Flow", "Shopify Integration", "Zapier"],
  },
  {
    id: "gosaas",
    title: "GoSaaS Sales Cloud Rollout",
    category: "Salesforce",
    video: "/Assets/Salesforce-Dashboards/GoSaaS.mp4",
    highlight: "Sales Cloud Implementation",
    summary: "End-to-end Sales Cloud setup with pipeline stages and dashboards tailored to the sales process.",
    description:
      "Developed a Salesforce-based helpdesk solution supporting more than 50 clients. Automated customer support processes using Email-to-Case, custom Apex development, and workflow automation to improve response times and service quality.",
    tech: ["Email-to-Case", "Apex Classes & Triggers", "Process Builder", "Gmail Integration"],
  },
  {
    id: "matrix",
    title: "Matrix Pipeline Dashboard",
    category: "Salesforce",
    video: "/Assets/Salesforce-Dashboards/Matrix.mp4",
    highlight: "Opportunity Pipeline Dashboard",
    summary: "Opportunity tracking dashboards giving sales leadership a real-time view of the pipeline.",
    description:
      "Developed a dynamic Lightning Web Component that enables two-dimensional mapping for multiple inspection plans. The solution simplified complex data visualization while providing an intuitive user experience.",
    tech: ["Lightning Web Components", "Custom CSS", "Salesforce UI Development"],
  },
  {
    id: "sia",
    title: "SIA Service Cloud Dashboard",
    category: "Salesforce",
    video: "/Assets/Salesforce-Dashboards/SIA.mp4",
    highlight: "Service Cloud Dashboard",
    summary: "Case management and service metrics surfaced through custom Salesforce dashboards.",
    description:
      "Developed a fully customizable, Lightning-ready Salesforce application that synchronizes Salesforce with Oracle Cloud Product Development. The solution automated product data synchronization while providing flexibility for future business requirements.",
    tech: ["Lightning Web Components", "Apex Classes", "Apex Triggers", "Scheduled Apex", "Oracle Cloud Integration"],
  },
  {
    id: "asset-finance",
    title: "Asset Finance Portfolio Tracking",
    category: "Salesforce",
    video: "/Assets/Salesforce-Dashboards/Asset-finance.mp4",
    highlight: "Portfolio Tracking Dashboard",
    summary: "Custom Salesforce objects and dashboards for tracking asset finance portfolios end to end.",
    description:
      "Designed and implemented secure customer and supplier portals for an asset financing organization using Salesforce. The solution simplified financing workflows while providing a seamless digital experience for end users.",
    tech: ["Aura Components", "Visualforce", "Apex Development", "Process Builder", "Workflows"],
  },
  {
    id: "high-velocity-sales",
    title: "High-Velocity Sales Dashboard",
    category: "Salesforce",
    video: "/Assets/Salesforce-Dashboards/High-Velocity-Sales.mp4",
    highlight: "High-Velocity Sales Process",
    summary: "Streamlined Salesforce workflows and dashboards built for fast-moving, high-volume sales teams.",
    description:
      "Implemented Salesforce High Velocity Sales to automate sales engagement processes, manage sales cadences, and improve sales productivity through intelligent tracking and reporting.",
    tech: ["Sales Cadences", "Salesforce Automation", "Reports & Dashboards", "CRM Configuration"],
  },
  {
    id: "classic-to-lightning",
    title: "Classic-to-Lightning Migration",
    category: "Salesforce",
    video: "/Assets/Salesforce-Dashboards/Classic-to-Lightning-Migration.mp4",
    highlight: "Platform Migration",
    summary: "Migrated a legacy Salesforce Classic org to Lightning without disrupting daily operations.",
    description:
      "Successfully migrated legacy Salesforce Classic implementations to Lightning Experience by modernizing JavaScript buttons, Visualforce pages, and legacy functionality into scalable Lightning components.",
    tech: ["Lightning Components", "Lightning Experience", "Visualforce Modernization", "Salesforce Migration"],
  },
  {
    id: "jira-integration",
    title: "Jira-Salesforce Sync",
    category: "Integrations",
    video: "/Assets/Salesforce-Dashboards/Jira.mp4",
    highlight: "Bi-Directional Integration",
    summary: "Real-time sync between Jira and Salesforce keeping engineering and sales workflows aligned.",
    description:
      "Built a bi-directional integration between Salesforce and Jira, allowing seamless synchronization of cases, issues, comments, and attachments. This solution improved collaboration between customer support and development teams while reducing manual effort.",
    tech: ["Salesforce APIs", "Apex Development", "Jira Integration", "REST APIs"],
  },
  {
    id: "sage-intacct",
    title: "Sage Intacct Financial Sync",
    category: "Integrations",
    video: "/Assets/Salesforce-Dashboards/Sage-Intacct-Integration.mp4",
    highlight: "Financial Systems Integration",
    summary: "Automated data flow between Salesforce and Sage Intacct to keep financial records in sync.",
    description:
      "Implemented a secure integration between Salesforce and Sage Intacct to automate financial payout processes and synchronize business data across platforms.",
    tech: ["Apex Development", "Custom Metadata", "Custom Settings", "Workflow Automation", "Sage Intacct Integration"],
  },
  {
    id: "velocity-mortgage",
    title: "Mortgage Origination Integration",
    category: "Integrations",
    video: "/Assets/Salesforce-Dashboards/Velocity-Mortgage-Integration.mp4",
    highlight: "Loan Origination Integration",
    summary: "Connected Salesforce to a mortgage origination system to remove manual data entry between platforms.",
    description:
      "Designed multiple Salesforce integrations for mortgage service providers, enabling secure synchronization of customer and loan information while automating scheduled data transfers.",
    tech: ["Apex Classes", "Batch Apex", "Scheduled Apex", "REST APIs", "Custom Settings"],
  },
  {
    id: "tableau-dashboards",
    title: "Tableau Analytics Dashboards",
    category: "Analytics",
    video: "/Assets/Salesforce-Dashboards/Tableau-dashboards.mp4",
    highlight: "Business Intelligence Dashboards",
    summary: "Interactive Tableau dashboards built on top of Salesforce and operational data.",
    description:
      "Developed interactive Tableau dashboards to monitor sales cadence, lead engagement, and business performance, providing actionable insights through advanced analytics and visual reporting.",
    tech: ["Tableau", "Salesforce CRM Analytics", "Dataflows", "Datasets", "Interactive Dashboards"],
  },

  // --- New from data/services.js: no video asset, splash image used instead ---
  {
    id: "semasio",
    title: "Semasio Business Intelligence Dashboards",
    category: "Analytics",
    image: "/Assets/Services/power.png",
    highlight: "Business Intelligence Dashboard Development",
    summary:
      "Designed and developed comprehensive Power BI dashboards to provide real-time visibility into marketing performance, campaign effectiveness, and key business metrics.",
    description:
      "Designed and developed comprehensive Power BI dashboards to provide real-time visibility into marketing performance, campaign effectiveness, and key business metrics.",
    tech: [
      "Interactive Power BI dashboard design",
      "Data modeling and relationship development",
      "DAX measures and calculated columns",
      "Marketing performance analytics",
      "Campaign reporting dashboards",
      "Automated data refresh configuration",
      "Secure report publishing and sharing",
    ],
  },
  {
    id: "invous-medical",
    title: "Invous Medical",
    category: "HubSpot",
    image: "/Assets/Services/hubspot.png",
    highlight: "Reporting & Quota Management",
    summary:
      "Designed and implemented custom reporting and quota management solutions that provided leadership with real-time visibility into sales performance, helping improve forecasting accuracy and team productivity.",
    description:
      "Designed and implemented custom reporting and quota management solutions that provided leadership with real-time visibility into sales performance, helping improve forecasting accuracy and team productivity.",
    tech: [],
  },
  {
    id: "hello-propell",
    title: "Hello Propell",
    category: "HubSpot",
    image: "/Assets/Services/hubspot.png",
    highlight: "Marketing Campaign Reporting",
    summary:
      "Developed comprehensive reporting dashboards to measure marketing campaign performance, track engagement metrics, and provide actionable insights for data-driven decision-making.",
    description:
      "Developed comprehensive reporting dashboards to measure marketing campaign performance, track engagement metrics, and provide actionable insights for data-driven decision-making.",
    tech: [],
  },
  {
    id: "mpower-solar",
    title: "MPower Solar",
    category: "HubSpot",
    image: "/Assets/Services/hubspot.png",
    highlight: "HubSpot Data Migration & Google Ads Integration",
    summary:
      "Successfully migrated HubSpot data to Google Sheets using Adveronix while implementing Google Ads conversion synchronization to improve campaign tracking, reporting, and marketing attribution.",
    description:
      "Successfully migrated HubSpot data to Google Sheets using Adveronix while implementing Google Ads conversion synchronization to improve campaign tracking, reporting, and marketing attribution.",
    tech: [],
  },
  {
    id: "edelweiss-real-estate-design",
    title: "Edelweiss Real Estate & Design",
    category: "HubSpot",
    image: "/Assets/Services/hubspot.png",
    highlight: "HubSpot CMS Development",
    summary:
      "Developed custom HubSpot CMS pages using HubL while implementing dynamic CRM data filtering to create personalized user experiences and improve content management efficiency.",
    description:
      "Developed custom HubSpot CMS pages using HubL while implementing dynamic CRM data filtering to create personalized user experiences and improve content management efficiency.",
    tech: [],
  },
];
