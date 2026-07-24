/**
 * Content for the /services/* subpages, sourced from Services_section.txt
 * (salesforce, powerBi, hubspot), Mule.txt (mulesoft), salesforce_pardot.txt
 * (pardot), mern.txt (mern), zoho.txt (zoho), and aiml.txt (aiMl).
 *
 * Fields the source doc marked "use existing data" (expertise icons, certification
 * badges, client logos) are intentionally NOT duplicated here — they're flagged with
 * `source: "existing"` and a pointer to the component that already owns that data
 * (e.g. components/sections/Certifications.tsx, components/sections/OurClients.tsx).
 */

export const servicesData = {
  salesforce: {
    eyebrow: "Salesforce",
    tagline:
      "Design, implement, and optimize Salesforce solutions to enhance CRM efficiency and business growth.",
    services: [
      {
        id: "sales-cloud",
        title: "Sales Cloud",
        description:
          "Empower your sales teams with a centralized platform designed to manage leads, track opportunities, automate repetitive tasks, and improve forecasting. We configure and customize Salesforce Sales Cloud to help your business close deals faster and build stronger customer relationships.",
        points: [
          "Lead and contact management",
          "Opportunity and pipeline tracking",
          "Sales process automation",
          "Forecasting and performance reporting",
          "Interactive dashboards and analytics",
          "Workflow and approval automation",
        ],
      },
      {
        id: "service-cloud",
        title: "Service Cloud",
        description:
          "Deliver exceptional customer support through intelligent case management, omnichannel communication, and automated service workflows. Our Service Cloud solutions enable your support teams to resolve issues faster while improving customer satisfaction and operational efficiency.",
        points: [
          "Case and ticket management",
          "Knowledge base implementation",
          "Omnichannel customer support",
          "AI-powered recommendations",
          "Service automation workflows",
          "Customer service dashboards",
        ],
      },
      {
        id: "marketing-cloud",
        title: "Marketing Cloud",
        description:
          "Create personalized customer journeys and automate marketing campaigns across multiple channels. We help businesses leverage Salesforce Marketing Cloud to engage customers with the right message at the right time while measuring campaign performance.",
        points: [
          "Email marketing automation",
          "Customer journey development",
          "Audience segmentation",
          "Personalized campaign experiences",
          "Social media marketing integration",
          "Marketing analytics and reporting",
        ],
      },
    ],
    expertise: { source: "existing", note: "Display the existing expertise icons/list." },
    certifications: { source: "existing", note: "Display existing certification badges (components/sections/Certifications.tsx)." },
    clients: { source: "existing", note: "Display existing logos (components/sections/OurClients.tsx, dir: 'clients')." },
    projects: [
      {
        id: "neon-monki",
        title: "Neon Monki",
        description:
          "Designed and implemented a complete end-to-end integration between Salesforce and Shopify, enabling seamless synchronization of customer and order data. Developed custom Lightning Web Components, Apex logic, and Salesforce Flows to automate business processes and enhance operational efficiency.",
        technologies: [
          "Lightning Web Components (LWC)",
          "Apex Classes & Triggers",
          "Salesforce Flow",
          "Shopify Integration",
          "Zapier",
        ],
      },
      {
        id: "salesforce-integration-app",
        title: "Salesforce Integration App (SIA)",
        description:
          "Developed a fully customizable, Lightning-ready Salesforce application that synchronizes Salesforce with Oracle Cloud Product Development. The solution automated product data synchronization while providing flexibility for future business requirements.",
        technologies: [
          "Lightning Web Components",
          "Apex Classes",
          "Apex Triggers",
          "Scheduled Apex",
          "Oracle Cloud Integration",
        ],
      },
      {
        id: "matrix-component",
        title: "Matrix Component",
        description:
          "Developed a dynamic Lightning Web Component that enables two-dimensional mapping for multiple inspection plans. The solution simplified complex data visualization while providing an intuitive user experience.",
        technologies: ["Lightning Web Components", "Custom CSS", "Salesforce UI Development"],
      },
      {
        id: "salesforce-jira-integration",
        title: "Salesforce – Jira Integration",
        description:
          "Built a bi-directional integration between Salesforce and Jira, allowing seamless synchronization of cases, issues, comments, and attachments. This solution improved collaboration between customer support and development teams while reducing manual effort.",
        technologies: ["Salesforce APIs", "Apex Development", "Jira Integration", "REST APIs"],
      },
      {
        id: "gosaas-helpdesk",
        title: "GoSaaS Helpdesk",
        description:
          "Developed a Salesforce-based helpdesk solution supporting more than 50 clients. Automated customer support processes using Email-to-Case, custom Apex development, and workflow automation to improve response times and service quality.",
        technologies: ["Email-to-Case", "Apex Classes & Triggers", "Process Builder", "Gmail Integration"],
      },
      {
        id: "cona",
        title: "CONA",
        description:
          "Developed custom Lightning Web Components and automation features tailored to the client's operational requirements, streamlining workflows and improving user productivity.",
        technologies: ["Lightning Web Components", "Apex Classes", "Apex Triggers"],
      },
      {
        id: "asset-finance-customer-portal",
        title: "Asset Finance Customer Portal",
        description:
          "Designed and implemented secure customer and supplier portals for an asset financing organization using Salesforce. The solution simplified financing workflows while providing a seamless digital experience for end users.",
        technologies: ["Aura Components", "Visualforce", "Apex Development", "Process Builder", "Workflows"],
      },
      {
        id: "sage-intacct-integration",
        title: "Sage Intacct Integration",
        description:
          "Implemented a secure integration between Salesforce and Sage Intacct to automate financial payout processes and synchronize business data across platforms.",
        technologies: [
          "Apex Development",
          "Custom Metadata",
          "Custom Settings",
          "Workflow Automation",
          "Sage Intacct Integration",
        ],
      },
      {
        id: "salesforce-classic-to-lightning-migration",
        title: "Salesforce Classic to Lightning Migration",
        description:
          "Successfully migrated legacy Salesforce Classic implementations to Lightning Experience by modernizing JavaScript buttons, Visualforce pages, and legacy functionality into scalable Lightning components.",
        technologies: [
          "Lightning Components",
          "Lightning Experience",
          "Visualforce Modernization",
          "Salesforce Migration",
        ],
      },
      {
        id: "tableau-dashboards",
        title: "Tableau Dashboards",
        description:
          "Developed interactive Tableau dashboards to monitor sales cadence, lead engagement, and business performance, providing actionable insights through advanced analytics and visual reporting.",
        technologies: ["Tableau", "Salesforce CRM Analytics", "Dataflows", "Datasets", "Interactive Dashboards"],
      },
      {
        id: "high-velocity-sales",
        title: "High Velocity Sales",
        description:
          "Implemented Salesforce High Velocity Sales to automate sales engagement processes, manage sales cadences, and improve sales productivity through intelligent tracking and reporting.",
        technologies: ["Sales Cadences", "Salesforce Automation", "Reports & Dashboards", "CRM Configuration"],
      },
      {
        id: "velocity-mortgage-integration",
        title: "Velocity Mortgage Integration",
        description:
          "Designed multiple Salesforce integrations for mortgage service providers, enabling secure synchronization of customer and loan information while automating scheduled data transfers.",
        technologies: ["Apex Classes", "Batch Apex", "Scheduled Apex", "REST APIs", "Custom Settings"],
      },
    ],
  },

  powerBi: {
    eyebrow: "Power BI",
    tagline: "Transform raw data into interactive dashboards and actionable insights with Power BI.",
    services: [
      {
        id: "dashboard-development",
        title: "Dashboard Development",
        description:
          "Turn complex data into interactive dashboards that provide real-time visibility into your business performance. We create intuitive reports tailored to your operational and strategic goals.",
        points: [
          "Interactive and user-friendly dashboards",
          "Custom charts and visualizations",
          "Advanced filters and slicers",
          "Automated data refresh",
          "Secure report sharing and collaboration",
          "Executive performance dashboards",
        ],
      },
      {
        id: "data-analytics",
        title: "Data Analytics",
        description:
          "Convert raw data into actionable insights through advanced analytics and intelligent reporting. Our solutions help businesses uncover trends, improve forecasting, and make informed decisions.",
        points: [
          "Data modeling and transformation",
          "DAX measures and calculated columns",
          "Trend and performance analysis",
          "Forecasting and predictive insights",
          "KPI tracking",
          "Interactive analytical reports",
        ],
      },
      {
        id: "financial-analytics",
        title: "Financial Analytics",
        description:
          "Monitor financial performance with customized dashboards that provide complete visibility into revenue, expenses, profitability, and business performance.",
        points: [
          "Profit and loss reporting",
          "Budget vs. actual analysis",
          "Cash flow monitoring",
          "Financial forecasting",
          "Expense analysis",
          "Executive financial dashboards",
        ],
      },
      {
        id: "sales-marketing-analytics",
        title: "Sales & Marketing Analytics",
        description:
          "Measure sales performance and marketing effectiveness with dynamic dashboards that track revenue, customer behavior, and campaign performance.",
        points: [
          "Sales pipeline analysis",
          "Customer segmentation",
          "Campaign performance tracking",
          "Revenue forecasting",
          "Conversion analysis",
          "Sales performance dashboards",
        ],
      },
      {
        id: "operational-analytics",
        title: "Operational Analytics",
        description:
          "Improve operational efficiency by monitoring processes, resources, and supply chain performance through real-time reporting and analytics.",
        points: [
          "Operational performance monitoring",
          "Inventory analytics",
          "Supply chain reporting",
          "Resource utilization tracking",
          "Process efficiency analysis",
          "Operational KPI dashboards",
        ],
      },
    ],
    expertise: { source: "existing", note: "Display the existing expertise icons/list." },
    certifications: { source: "existing", note: "Display existing certification badges (components/sections/Certifications.tsx)." },
    clients: { source: "existing", note: "Display existing logos (components/sections/OurClients.tsx, dir: 'powerbi-clients')." },
    projects: [
      {
        id: "semasio",
        title: "Semasio",
        subtitle: "Business Intelligence Dashboard Development",
        description:
          "Designed and developed comprehensive Power BI dashboards to provide real-time visibility into marketing performance, campaign effectiveness, and key business metrics.",
        deliverables: [
          "Interactive Power BI dashboard design",
          "Data modeling and relationship development",
          "DAX measures and calculated columns",
          "Marketing performance analytics",
          "Campaign reporting dashboards",
          "Automated data refresh configuration",
          "Secure report publishing and sharing",
        ],
      },
    ],
  },

  hubspot: {
    eyebrow: "HubSpot",
    tagline: "Implement and customize HubSpot to streamline your marketing, sales, and customer service operations.",
    services: [
      {
        id: "api-integrations",
        title: "API Integrations",
        description:
          "Connect HubSpot with your existing business applications to create a unified ecosystem that enables seamless data flow and automation. We develop secure, scalable integrations that eliminate manual processes and improve operational efficiency.",
        points: [
          "Third-party application integrations",
          "REST API and webhook development",
          "Bi-directional data synchronization",
          "Custom API development",
          "Secure data transfer and validation",
          "Automated business workflows",
        ],
      },
      {
        id: "crm-optimization",
        title: "CRM Optimization",
        description:
          "Transform HubSpot into a CRM tailored to your business processes. We customize your CRM to improve productivity, enhance collaboration, and provide better visibility into your sales pipeline and customer relationships.",
        points: [
          "CRM implementation and customization",
          "Sales pipeline optimization",
          "Custom properties and objects",
          "Workflow automation",
          "User roles and permission management",
          "Data organization and governance",
        ],
      },
      {
        id: "reporting-dashboards",
        title: "Reporting & Dashboards",
        description:
          "Make informed business decisions with customized dashboards and reports that provide real-time visibility into your sales, marketing, and customer service performance.",
        points: [
          "Custom reports and dashboards",
          "Real-time business insights",
          "Sales and marketing analytics",
          "KPI tracking and reporting",
          "Data visualization",
          "Executive performance reporting",
        ],
      },
      {
        id: "ongoing-support",
        title: "Ongoing Support",
        description:
          "Keep your HubSpot platform running efficiently with continuous monitoring, maintenance, and expert support. Our team ensures your CRM evolves alongside your business needs.",
        points: [
          "System monitoring and maintenance",
          "Issue resolution and troubleshooting",
          "User training and onboarding",
          "Performance optimization",
          "Platform updates and enhancements",
          "Dedicated technical support",
        ],
      },
      {
        id: "custom-development",
        title: "Custom Development",
        description:
          "Extend HubSpot's capabilities with custom-built solutions designed around your unique business requirements. From advanced automation to custom modules, we create scalable solutions that support long-term growth.",
        points: [
          "Custom modules and extensions",
          "Advanced workflow automation",
          "Custom UI components",
          "HubSpot CMS development",
          "Scalable solution architecture",
          "Performance-focused development",
        ],
      },
    ],
    expertise: { source: "existing", note: "Display existing icons." },
    certifications: { source: "existing", note: "Display existing certification badges (components/sections/Certifications.tsx)." },
    clients: { source: "existing", note: "Display existing logos (components/sections/OurClients.tsx, dir: 'hubspot-clients')." },
    projects: [
      {
        id: "invous-medical",
        title: "Invous Medical",
        subtitle: "Reporting & Quota Management",
        description:
          "Designed and implemented custom reporting and quota management solutions that provided leadership with real-time visibility into sales performance, helping improve forecasting accuracy and team productivity.",
      },
      {
        id: "hello-propell",
        title: "Hello Propell",
        subtitle: "Marketing Campaign Reporting",
        description:
          "Developed comprehensive reporting dashboards to measure marketing campaign performance, track engagement metrics, and provide actionable insights for data-driven decision-making.",
      },
      {
        id: "mpower-solar",
        title: "MPower Solar",
        subtitle: "HubSpot Data Migration & Google Ads Integration",
        description:
          "Successfully migrated HubSpot data to Google Sheets using Adveronix while implementing Google Ads conversion synchronization to improve campaign tracking, reporting, and marketing attribution.",
      },
      {
        id: "edelweiss-real-estate-design",
        title: "Edelweiss Real Estate & Design",
        subtitle: "HubSpot CMS Development",
        description:
          "Developed custom HubSpot CMS pages using HubL while implementing dynamic CRM data filtering to create personalized user experiences and improve content management efficiency.",
      },
    ],
  },

  mulesoft: {
    eyebrow: "MuleSoft",
    tagline: "Design, deploy, and manage APIs effectively.",
    services: [
      {
        id: "api-management",
        title: "API Management",
        description: "Design, deploy, and manage APIs effectively.",
        points: ["API design", "Security & authentication", "Monitoring & analytics", "Rate limiting"],
      },
      {
        id: "integration-platform",
        title: "Integration Platform",
        description: "Integrate data and apps across systems.",
        points: ["Real-time integration", "ETL processing", "Pre-built connectors", "Automation workflows"],
      },
    ],
  },

  pardot: {
    eyebrow: "SalesForce Pardot",
    tagline: "Automate and optimize your B2B marketing campaigns with Salesforce Pardot integrations.",
    services: [
      {
        id: "lead-management",
        title: "Lead Management",
        description: "Automate lead generation and scoring.",
        points: ["Lead nurturing", "Lead scoring", "Automated campaigns", "Analytics & reporting"],
      },
      {
        id: "email-marketing",
        title: "Email Marketing",
        description: "Run targeted and automated email campaigns.",
        points: ["Segmentation", "Dynamic content", "A/B testing", "Performance tracking"],
      },
    ],
  },

  mern: {
    eyebrow: "MERN Stack",
    tagline: "Develop modern, full-stack web applications using the MERN stack for optimal performance.",
    services: [
      {
        id: "full-stack-app",
        title: "Full-Stack App",
        description: "Develop end-to-end web applications using MongoDB, Express, React, and Node.js.",
        points: ["RESTful APIs", "Single Page Applications", "Authentication & security", "Database integration"],
      },
      {
        id: "real-time-apps",
        title: "Real-Time Apps",
        description: "Create real-time applications with dynamic interactions.",
        points: ["WebSockets", "Live updates", "Notifications", "Collaborative features"],
      },
    ],
  },

  zoho: {
    eyebrow: "ZOHO",
    tagline: "Customize and integrate Zoho applications to manage CRM, finance, and operations efficiently.",
    services: [
      {
        id: "crm",
        title: "CRM",
        description: "Manage customer relationships efficiently.",
        points: ["Lead & contact management", "Sales pipeline", "Analytics & reporting", "Workflow automation"],
      },
      {
        id: "finance",
        title: "Finance",
        description: "Handle accounting and invoicing seamlessly.",
        points: ["Invoice generation", "Expense tracking", "Payment integration", "Financial reports"],
      },
      {
        id: "projects",
        title: "Projects",
        description: "Manage projects, tasks, and teams effectively.",
        points: ["Task assignments", "Time tracking", "Collaboration tools", "Milestone tracking"],
      },
    ],
  },

  aiMl: {
    eyebrow: "AI / ML",
    tagline: "Build intelligent systems and automated models to transform raw data into actionable insights.",
    services: [
      {
        id: "predictive-analytics",
        title: "Predictive Analytics",
        description: "Forecast trends and outcomes using historical data.",
        points: ["Demand forecasting", "Customer churn prediction", "Sales trend analysis", "Risk assessment"],
      },
      {
        id: "computer-vision",
        title: "Computer Vision",
        description: "Analyze and interpret images and videos for actionable insights.",
        points: ["Object detection", "Facial recognition", "Image classification", "Video analytics"],
      },
      {
        id: "nlp",
        title: "Natural Language Processing (NLP)",
        description: "Extract insights and automate tasks from text data.",
        points: ["Sentiment analysis", "Chatbots & virtual assistants", "Text summarization", "Language translation"],
      },
      {
        id: "recommendation-systems",
        title: "Recommendation Systems",
        description: "Provide personalized recommendations to users.",
        points: ["Product recommendations", "Content personalization", "Collaborative filtering", "Behavior-based suggestions"],
      },
    ],
  },
};
