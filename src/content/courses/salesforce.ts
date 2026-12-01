import type { Program } from '../programs';

export type SalesforceCourseSlug = 'salesforce-admin' | 'salesforce-fde' | 'salesforce-ba';

/** Shared by every Salesforce course page. */
const salesforce = {
  family: 'Enterprise platforms',
  accent: 'sky',
  logo: '/logos/programs/salesforce.svg',
  heroImage: '/images/programs/salesforce.jpg',
} as const;

export const salesforceCourses: Program<SalesforceCourseSlug>[] = [
  {
    ...salesforce,
    slug: 'salesforce-admin',
    name: 'Salesforce Administrator',
    shortName: 'Salesforce Admin',
    // From the client's page document (Nov 2026), written for the keywords chosen on 26 Nov 2026: primary
    // "salesforce admin course in hyderabad"; secondary "salesforce administrator training", "salesforce
    // admin certification", "salesforce admin jobs for freshers". Hyderabad is the only location named.
    // Certification names follow Salesforce's 2025 renames: Administrator is now Platform Administrator and
    // Advanced Administrator is Platform Administrator II. Apex, LWC and "admin and developer" keywords
    // belong to the flagship Salesforce page.
    h1: 'Salesforce Admin Course in Hyderabad',
    tagline: 'Run Salesforce for a Business: Users, Security, Automation, Reports and AI Basics.',
    summary:
      'A Salesforce Administrator Keeps the CRM Running for Everyone in Sales and Service, from Who Sees Which Records to the Reports Leaders Read Every Monday. This Salesforce Administrator Training Goes Beyond Fields and Page Layouts: You Secure an Org, Automate Processes with Flow, Set up Sales Cloud and Service Cloud and Build the Dashboards Managers Use.',
    prerequisites: 'No Prior Salesforce Experience Needed. Basic Computer and Logical-Thinking Skills Help.',
    details: {
      mode: 'Live, Online or In-Class in Hyderabad',
      coding: 'No Coding Needed',
      location: 'Hyderabad',
    },
    highlights: ['Security & Sharing', 'Flow Automation', 'Platform Administrator Exam Prep'],
    about: {
      paragraphs: [
        'Our Salesforce Admin Course in Hyderabad Prepares You for a Common Way into the Salesforce Ecosystem: The Administrator Role. Salesforce Administrators Keep Salesforce Working for Sales and Service Teams. They Manage Users and Access, Automate Processes, Keep Data Clean and Build the Reports Managers Rely On.',
        'You Learn Through Hands-on Labs in Your Own Free Salesforce Developer Edition Org, from Designing a Data Model to Securing It, Automating It with Flow and Setting up Sales Cloud and Service Cloud. Classes Are Live and Instructor-Led, No Coding Is Needed, and the Course Prepares You for the Salesforce Certified Platform Administrator Exam, with Platform App Builder as a Second Exam.',
      ],
      whyTitle: 'Why Learn Salesforce Administration in 2026',
      why: [
        'No Coding Needed: A Practical Way into IT for Graduates from Any Field.',
        'Companies That Run on Salesforce Need Administrators to Keep It Secure, Clean and Useful.',
        'Platform Administrator Is Salesforce’s Core Admin Certification, and Many Admin Job Posts Ask for It.',
      ],
    },
    audience: [
      {
        title: 'Freshers & Graduates',
        text: 'Start an IT Career on a Widely Used CRM, with No Coding Needed.',
      },
      {
        title: 'Sales, Support & Operations Staff',
        text: 'Use Your Business Knowledge to Move into Salesforce Roles.',
      },
      {
        title: 'IT Support Staff & Testers',
        text: 'Move from Using Applications to Configuring Them.',
      },
    ],
    outcomes: [
      'Set up an Org and Find Your Way Around Lightning Experience',
      'Design Data Models with Objects, Fields and Relationships',
      'Control Access with Profiles, Permission Sets, Roles and Sharing Rules',
      'Automate Processes with Record-Triggered, Screen and Scheduled Flows',
      'Configure Sales and Service Processes in Sales Cloud and Service Cloud',
      'Import and Clean Data with Data Import Wizard and Data Loader',
      'Build the Reports and Dashboards Managers Use',
      'Move Changes to Production and Prepare for the Platform Administrator Exam',
    ],
    modules: [
      {
        title: 'Salesforce Foundations',
        summary: 'What Salesforce Is and How Orgs Are Organised.',
        topics: [
          'CRM Concepts and Salesforce Clouds',
          'Orgs and Editions',
          'Lightning Experience Navigation',
          'Apps and Tabs',
          'Trailhead and Your Developer Edition Org',
        ],
        lab: 'Create a Developer Edition Org and Build a Simple App with Tabs and a Home Page.',
      },
      {
        title: 'Data Model',
        summary: 'Design How a Business Stores Its Data.',
        topics: [
          'Standard and Custom Objects',
          'Field Types and Formula Fields',
          'Lookup and Master-Detail Relationships',
          'Validation Rules',
          'Record Types and Page Layouts',
          'Schema Builder',
        ],
        lab: 'Build Custom Objects, Lookup and Master-Detail Relationships, and Validation Rules.',
      },
      {
        title: 'Users & Security',
        summary: 'Control Who Can See and Do What, at the Org, Object, Field and Record Level.',
        topics: [
          'Users and Licences',
          'Profiles and Permission Sets',
          'Roles and the Role Hierarchy',
          'Org-Wide Defaults and Sharing Rules',
          'Field-Level Security',
          'Login Hours and IP Restrictions',
        ],
        lab: 'Create Users and Control Access with Profiles, Permission Sets, Roles and Sharing Rules.',
      },
      {
        title: 'Automation with Flow',
        summary: 'Replace Manual Work with Flow, Without Code.',
        topics: [
          'Record-Triggered Flows',
          'Screen Flows',
          'Scheduled Flows',
          'Approval Processes',
          'Testing and Debugging Flows',
          'Flow Error Handling',
        ],
        lab: 'Build a Record-Triggered Flow and an Approval Process.',
      },
      {
        title: 'Sales Cloud & Service Cloud',
        summary: 'Set up the Apps Sales and Support Teams Use Every Day.',
        topics: [
          'Leads, Accounts, Contacts and Opportunities',
          'Sales Process and Opportunity Stages',
          'Web-to-Lead and Lead Assignment Rules',
          'Cases, Queues and Assignment Rules',
          'Escalation Rules and Entitlements',
          'Email-to-Case and Web-to-Case',
        ],
        lab: 'Configure a Sales Process, Opportunity Stages, Case Queues and Escalation Rules.',
      },
      {
        title: 'Data & Reporting',
        summary: 'Keep Data Clean and Turn It into Reports Managers Use.',
        topics: [
          'Data Import Wizard and Data Loader',
          'Duplicate and Matching Rules',
          'Report Types and Reports',
          'Report Formulas and Bucket Fields',
          'Dashboards and Components',
          'Scheduling and Sharing Reports',
        ],
        lab: 'Import Records with Data Loader and Build a Pipeline Dashboard.',
      },
      {
        title: 'User Experience & AI',
        summary: 'Make Salesforce Easier to Use, and Set up Agentforce Basics.',
        topics: [
          'Lightning App Builder',
          'Dynamic Forms and Dynamic Actions',
          'Quick Actions',
          'Path and In-App Guidance',
          'AppExchange',
          'Agentforce and Einstein Basics for Admins',
        ],
        lab: 'Build a Lightning Record Page with Dynamic Forms and In-App Guidance.',
      },
      {
        title: 'Release & Career Readiness',
        summary: 'Move Changes Safely, Then Get Ready for the Exam and Interviews.',
        topics: [
          'Sandboxes and Change Sets',
          'Release Management Basics',
          'Org Health Check',
          'Platform Administrator Exam Practice',
          'Salesforce Admin Interview Questions',
          'Resume and Trailhead Profile',
        ],
        lab: 'Move Changes from a Sandbox to Production with a Change Set.',
      },
    ],
    tools: [
      'Salesforce Platform',
      'Lightning Experience',
      'Sales Cloud',
      'Service Cloud',
      'Flow Builder',
      'Lightning App Builder',
      'Data Loader',
      'Reports and Dashboards',
      'AppExchange',
      'Agentforce',
      'Trailhead',
    ],
    skills: [
      'Salesforce Org Setup',
      'Data Modelling',
      'Users, Profiles and Permission Sets',
      'Sharing and Record Access',
      'Flow Automation',
      'Sales Cloud Configuration',
      'Service Cloud Configuration',
      'Data Import and Cleaning',
      'Reports and Dashboards',
      'Change Sets and Release Basics',
    ],
    projects: [
      {
        title: 'Sales Pipeline for a Growing Company',
        problem: 'Sales Managers Cannot See Which Deals Are Moving and Which Are Stuck.',
        text: 'Configure Leads, Opportunities, a Sales Process and a Pipeline Dashboard.',
        result: 'A Clear Sales Process and a Pipeline Dashboard Managers Use Every Week.',
        stack: ['Sales Cloud', 'Reports', 'Dashboards'],
      },
      {
        title: 'Support Desk with Queues',
        problem: 'Support Requests Arrive by Email and Get Lost or Answered Late.',
        text: 'Set up Cases, Queues, Assignment and Escalation Rules for a Support Team.',
        result: 'Every Request Becomes a Case, Reaches the Right Queue and Escalates on Time.',
        stack: ['Service Cloud', 'Flow'],
      },
      {
        title: 'Secure Data Model',
        problem: 'Sensitive Data Is Visible to Everyone in the Company.',
        text: 'Design Objects and Relationships, and Secure Them with Roles, Sharing Rules and Field-Level Security.',
        result: 'Each Team Sees Only the Records and Fields It Needs.',
        stack: ['Schema Builder', 'Sharing Rules', 'Field-Level Security'],
      },
    ],
    capstone:
      'Set up Salesforce for a Sample Company End to End: Data Model, Security, Sales Cloud and Service Cloud Processes, Automation and Dashboards, Then Present Your Org and Release Plan.',
    certificationIntro:
      'Salesforce Runs Its Own Certification Exams. You Book and Pay for an Exam Through Trailhead with Pearson VUE, Salesforce’s Exam Provider, and Sit It Remotely or at a Test Centre; the Exam Fee Is Paid When You Book. Platform Administrator and Platform App Builder Need No Other Certification First, and Platform Administrator II Needs Platform Administrator. Salesforce Renamed Its Administrator Certification to Platform Administrator in 2025, and the Exam Now Includes a Section on Agentforce AI. Check the Exam Guide on Trailhead for the Current Rules Before You Book. This Course Prepares You for the Platform Administrator Exam.',
    certifications: [
      {
        name: 'Salesforce Certified Platform Administrator',
        note: 'Prepared in This Course, with Exam Practice in Module 8. Formerly Called Salesforce Certified Administrator. Shows You Can Configure and Manage a Salesforce Org.',
      },
      {
        name: 'Salesforce Certified Platform App Builder',
        note: 'A Second Exam. Its Main Topics, the Data Model, Flow, Lightning App Builder and Deployment, Are Taught in Modules 2, 4, 7 and 8. Shows You Can Build Custom Apps with Clicks, Not Code.',
      },
      {
        name: 'Salesforce Certified Platform Administrator II',
        note: 'A Next Step for Experienced Admins, Formerly Called Advanced Administrator. You Need the Platform Administrator Certification First.',
      },
    ],
    roles: [
      {
        title: 'Salesforce Administrator',
        text: 'Manages Users, Security, Automation and Reports.',
        level: 'Fresher to Mid',
      },
      {
        title: 'Salesforce Support Analyst',
        text: 'Resolves User Issues and Keeps the Org Healthy.',
        level: 'Fresher',
      },
      {
        title: 'CRM Analyst',
        text: 'Analyses CRM Data and Improves Sales and Service Processes.',
        level: 'Fresher to Mid',
      },
      {
        title: 'Junior Salesforce Consultant',
        text: 'Configures Salesforce for Clients on Projects.',
        level: 'Fresher to Mid',
      },
      {
        title: 'Salesforce Business Analyst',
        text: 'Turns Business Needs into Salesforce Requirements.',
        level: 'Mid',
      },
      {
        title: 'Salesforce Release Coordinator',
        text: 'Manages Sandboxes, Testing and Deployments.',
        level: 'Mid',
      },
    ],
    careers: {
      salaries: [
        { role: 'Salesforce Administrator', experience: '1 to 6 Years', pay: '₹2.5 L to ₹12 L' },
        { role: 'Senior Salesforce Administrator', experience: '3 to 9 Years', pay: '₹5.1 L to ₹25 L' },
      ],
      salaryNote:
        'Annual Salary Ranges from AmbitionBox (Accessed November 2026). Actual Pay Depends on the Company, City, Skills and Experience.',
      path: [
        { stage: 'Start (0 to 2 Years)', roles: 'Salesforce Administrator, Support Analyst, CRM Analyst' },
        {
          stage: 'Grow (2 to 5 Years)',
          roles: 'Senior Administrator, Salesforce Consultant, Business Analyst',
        },
        { stage: 'Lead (5+ Years)', roles: 'Salesforce Lead, Solution Architect, CRM Manager' },
      ],
    },
    faqs: [
      {
        q: 'What Does a Salesforce Admin Do?',
        a: 'A Salesforce Admin Adds Users and Manages Access, Builds Automations with Flow, Fixes Data Issues, Creates Reports and Dashboards, and Helps Sales and Service Teams Get More from Salesforce.',
      },
      {
        q: 'What Is the Salesforce Admin Course Syllabus?',
        a: 'Eight Modules: Salesforce Foundations, Data Model, Users and Security, Automation with Flow, Sales Cloud and Service Cloud, Data and Reporting, User Experience and AI, and Release and Career Readiness. Every Module Has a Hands-on Lab.',
      },
      {
        q: 'Does Salesforce Admin Work Require Coding?',
        a: 'No. Admin Work Is Done with Clicks: Settings, Flow and Reports. Coding with Apex and Lightning Web Components Is Only Needed If You Move into Development Later.',
      },
      {
        q: 'Salesforce Admin vs Developer: What Is the Difference?',
        a: 'Admins Configure Salesforce with Clicks: Users, Security, Objects, Flows and Reports. Developers Write Apex and Lightning Web Components for Needs That Clicks Cannot Meet. Our Salesforce Admin & Developer with Agentforce Program Teaches Both.',
      },
      {
        q: 'Which Salesforce Admin Certification Does This Course Prepare Me For?',
        a: 'The Salesforce Certified Platform Administrator Exam, with Platform App Builder as a Second Exam. Module 8 Has Exam Practice. You Book and Pay for the Exam Yourself Through Trailhead with Pearson VUE, Salesforce’s Exam Provider.',
      },
      {
        q: 'What Is the Salesforce Admin Certification Called Now?',
        a: 'Salesforce Certified Platform Administrator. Salesforce Renamed It from Salesforce Certified Administrator in 2025, and Advanced Administrator Became Platform Administrator II. The Updated Exam Also Has a Section on Agentforce AI.',
      },
      {
        q: 'Can Freshers Get Salesforce Admin Jobs?',
        a: 'Yes. Entry Roles Such as Salesforce Administrator, Salesforce Support Analyst and CRM Analyst Suit Freshers Who Know the Platform. The Platform Administrator Certification and the Projects You Build in This Course Make Your Profile Stronger.',
      },
      {
        q: 'Is Salesforce Admin a Good Career?',
        a: 'Many Companies Run Sales and Service on Salesforce and Need Admins to Keep It Secure and Useful. AmbitionBox Lists Salesforce Administrator Salaries of ₹2.5 L to ₹12 L a Year in India for 1 to 6 Years of Experience (November 2026). From Admin You Can Grow into Consulting, Business Analysis or Architecture.',
      },
      {
        q: 'Can I Become a Salesforce Admin Without an IT Background?',
        a: 'Yes. Many Admins Come from Sales, Operations or Support Roles, and the Course Starts from the Basics.',
      },
      {
        q: 'What Is Flow in Salesforce?',
        a: 'Flow Is Salesforce’s Main Automation Tool. Admins Use Flow Builder to Update Records, Send Emails and Run Approvals Without Code. Module 4 Covers Record-Triggered, Screen and Scheduled Flows.',
      },
      {
        q: 'Can I Practise on a Real Salesforce Org?',
        a: 'Yes. Salesforce Offers Free Developer Edition Orgs and Trailhead Playgrounds, Which You Use for the Labs. Developer Edition Orgs Have No Sandboxes, so Ask an Advisor How the Change Set Lab in Module 8 Runs for Your Batch.',
      },
      {
        q: 'Will I Learn Agentforce in the Salesforce Admin Course?',
        a: 'Yes, the Basics. Module 7 Covers Setting up Agentforce and Einstein Features as an Admin. Salesforce Admin & Developer with Agentforce Goes Deeper.',
      },
      {
        q: 'What Can I Learn After the Salesforce Admin Course?',
        a: 'Platform App Builder and Platform Administrator II, Salesforce Development in Our Salesforce Admin & Developer with Agentforce Program, or the Salesforce Business Analyst Course.',
      },
      {
        q: 'Are the Salesforce Admin Classes Live or Recorded?',
        a: 'Both. Classes Are Live and Instructor-Led, Online or In-Class in Hyderabad, and Every Class Is Recorded so You Can Revise or Catch up. ARA Solutions Is Based in Hyderabad.',
      },
      {
        q: 'How Much Is the Salesforce Admin Course Fee in Hyderabad?',
        a: 'The Salesforce Admin Course Cost Depends on the Batch and Payment Option. Call or WhatsApp +91 90100 09225 for the Current Fees, EMI Options and the Next Batch Date.',
      },
      {
        q: 'Does the Salesforce Admin Course Include Placement Support?',
        a: 'Yes. It Includes Resume and LinkedIn Help, Mock Interviews and Job Referrals Through ARA’s IT Staffing Clients and Partner Companies Until You Land Your First Offer. Offers Depend on Your Interview Performance.',
      },
    ],
  },
  {
    ...salesforce,
    slug: 'salesforce-fde',
    name: 'Salesforce Forward Deployed Engineer (FDE)',
    // Menu and breadcrumb name starts with the heading's words, so the page a visitor lands on matches the link.
    shortName: 'Agentforce (Salesforce FDE)',
    // From the client's page document (Nov 2026), written for the keywords chosen on 26 Nov 2026: primary
    // "agentforce training in hyderabad"; secondary "salesforce forward deployed engineer", "agentforce
    // specialist certification", "agentforce developer". Hyderabad is the only location named. Product names
    // follow Salesforce's current naming: Data Cloud is now Data 360, agents are built in the new Agentforce
    // Builder and topics are now called subagents. Platform Developer I is now Platform Developer, and Data
    // Cloud Consultant is now Data 360 Consultant. Salesforce's FDE Ready enablement is for partner
    // consultants only.
    h1: 'Agentforce Training in Hyderabad (Salesforce FDE)',
    tagline:
      'Build, Ground and Deploy Agentforce Agents with Customers, the Way Forward Deployed Engineers Do.',
    summary:
      'A Salesforce Forward Deployed Engineer Works Directly with Customers to Turn AI Ideas into Working Agentforce Agents in Their Salesforce Org. This Course Goes Past Demos: Your Agent Is Grounded in Real Data, Connected Through Data 360 and Apex, Tested for Trust and Rolled Out as a Customer Pilot.',
    prerequisites:
      'Programming Experience and Salesforce Basics Are Recommended. The Course Suits Developers and Experienced Salesforce Professionals.',
    details: {
      mode: 'Live, Online or In-Class in Hyderabad',
      coding: 'Coding Required (Apex)',
      location: 'Hyderabad',
    },
    highlights: [
      'Agentforce Builder & Prompt Builder',
      'Data 360 & Apex Actions',
      'Agentforce Specialist Exam Prep',
    ],
    about: {
      paragraphs: [
        'Our Agentforce Training in Hyderabad Is Built Around the Salesforce Forward Deployed Engineer (FDE) Role. It Is for Developers and Experienced Salesforce Professionals Who Want to Build AI Solutions with Customers. Forward Deployed Engineers Work Side by Side with a Customer’s Team to Turn a Business Problem into a Working Agentforce Agent, Fast.',
        'You Run Discovery, Build Agents in Agentforce Builder with Custom Apex and Flow Actions, Ground Prompts in Real Data, Unify Customer Data in Data 360 (Formerly Data Cloud) and Test Agents for Trust Before Rollout. Classes Are Live and Instructor-Led, and the Course Ends with a Customer-Style Pilot You Plan, Deploy and Measure, Plus Preparation for the Agentforce Specialist Exam.',
      ],
      whyTitle: 'Why Learn Agentforce in 2026',
      why: [
        'Salesforce Launched a Forward Deployed Engineer Partner Network in April 2026 to Get More Agentforce Agents into Production.',
        'The FDE Role Combines Coding, AI and Customer Work, so It Rewards People Who Can Do All Three.',
        'It Builds on the Salesforce or Developer Experience You Already Have.',
      ],
    },
    audience: [
      {
        title: 'Salesforce Developers',
        text: 'Move into AI Agent Development, One of the Newest Salesforce Roles.',
      },
      {
        title: 'Experienced Admins & Consultants',
        text: 'Add Hands-on Agentforce Building to Your Design Skills.',
      },
      {
        title: 'Software Developers',
        text: 'Bring Your Coding Skills to Agentforce and the Salesforce Platform.',
      },
    ],
    outcomes: [
      'Run Customer Discovery and Scope an Agent Pilot with Success Metrics',
      'Write Apex and Flow Actions That Agents Can Call',
      'Build Agents in Agentforce Builder with Subagents, Instructions and Actions',
      'Create and Test Grounded Prompt Templates in Prompt Builder',
      'Ingest and Unify Customer Data in Data 360',
      'Connect Outside Systems Through MuleSoft and APIs',
      'Test Agents and Protect Data with the Einstein Trust Layer',
      'Deploy with DevOps Center and the Salesforce CLI, Then Measure a Pilot',
    ],
    modules: [
      {
        title: 'The Forward Deployed Role',
        summary: 'How FDEs Turn Customer Problems into Working AI Solutions, Fast.',
        topics: [
          'What a Forward Deployed Engineer Does',
          'Customer Discovery and Use-Case Selection',
          'Scoping a Pilot',
          'Success Metrics',
          'Working with Customer Teams',
          'Writing a Pilot Proposal',
        ],
        lab: 'Run a Mock Discovery Workshop and Write a One-Page Pilot Scope.',
      },
      {
        title: 'Salesforce Platform Engineering',
        summary: 'A Refresher on the Apex, Flow and LWC Skills Agents Depend On.',
        topics: [
          'Apex Invocable Actions',
          'Flow for Agent Actions',
          'Lightning Web Components Basics',
          'Data Model for Agents',
          'Salesforce CLI and VS Code',
          'Error Handling in Actions',
        ],
        lab: 'Write an Apex Invocable Action and a Flow That an Agent Can Call.',
      },
      {
        title: 'Agentforce',
        summary: 'Build Agents That Answer Questions and Complete Tasks.',
        topics: [
          'Agentforce and Agentforce Builder',
          'Subagents (Formerly Topics) and Instructions',
          'Standard and Custom Actions',
          'Agent Channels',
          'Agent Personas and Tone',
          'First Tests in Agentforce Testing Center',
        ],
        lab: 'Build an Agent with Three Subagents and Test It in Agentforce Testing Center.',
      },
      {
        title: 'Prompts & Grounding',
        summary: 'Good Answers Need Good Prompts and the Right Data.',
        topics: [
          'Prompt Builder Templates',
          'Grounding with Records and Flow',
          'Grounding with Knowledge Articles',
          'Prompt Testing',
          'Reducing Wrong Answers',
          'Prompt Versioning',
        ],
        lab: 'Create a Grounded Prompt Template and Compare Answers with and Without Grounding.',
      },
      {
        title: 'Data 360 & Integration',
        summary: 'Unify Customer Data and Connect Outside Systems.',
        topics: [
          'Data 360 (Formerly Data Cloud) Data Streams and Ingestion',
          'Identity Resolution and Unified Profiles',
          'Calculated Insights',
          'Segments',
          'Retrieval from Data 360 for Agents',
          'MuleSoft and API Basics',
        ],
        lab: 'Ingest Two Data Sources into Data 360 and Build a Unified Profile.',
      },
      {
        title: 'Testing, Trust & Deployment',
        summary: 'Make Agents Safe and Ready for Production.',
        topics: [
          'Einstein Trust Layer',
          'Guardrails and Data Masking',
          'Agent Testing and Evaluation at Scale',
          'DevOps Center and CLI Deployment',
          'Monitoring Agents in Production',
          'Production Readiness Checklist',
        ],
        lab: 'Run Agent Test Cases and Add Data Masking Through the Einstein Trust Layer.',
      },
      {
        title: 'Customer Pilot',
        summary: 'Plan and Run a Pilot Like a Real Customer Engagement.',
        topics: [
          'Pilot Planning',
          'Demo and Feedback Sessions',
          'Iterating on Agents',
          'Measuring Adoption, Value and ROI',
          'Handover Documentation',
        ],
        lab: 'Plan and Demo a Pilot, Collect Feedback and Update the Agent.',
      },
      {
        title: 'Capstone & Career Readiness',
        summary: 'Deliver a Full Agent Solution, Then Get Ready for the Exam and Interviews.',
        topics: [
          'Capstone Delivery',
          'Presenting to Stakeholders',
          'Agentforce Specialist Exam Practice',
          'Agentforce and FDE Interview Questions',
          'Portfolio and GitHub',
          'Mock Interviews',
        ],
        lab: 'Deliver the Capstone Agent with Documentation and a Handover Pack.',
      },
    ],
    tools: [
      'Agentforce',
      'Agentforce Builder',
      'Agentforce Testing Center',
      'Prompt Builder',
      'Data 360 (Formerly Data Cloud)',
      'Apex',
      'Flow',
      'Lightning Web Components',
      'Einstein Trust Layer',
      'MuleSoft',
      'Salesforce CLI',
      'DevOps Center',
      'VS Code',
    ],
    skills: [
      'Customer Discovery and Scoping',
      'Agentforce Agent Design',
      'Custom Apex and Flow Actions',
      'Prompt Builder and Grounding',
      'Data 360 Ingestion and Unification',
      'Einstein Trust Layer',
      'Agent Testing and Evaluation',
      'DevOps Center and CLI Deployment',
      'Pilot Planning and Measurement',
      'Stakeholder Communication',
    ],
    projects: [
      {
        title: 'Customer Service Agent',
        problem: 'Customer Service Teams Spend Most of Their Time on Repeat Questions.',
        text: 'Build an Agent That Answers Order Questions and Creates Cases, Grounded in Knowledge Articles.',
        result: 'The Agent Resolves Routine Questions and Creates Cases with Full Context for Service Reps.',
        stack: ['Agentforce', 'Prompt Builder'],
      },
      {
        title: 'Sales Assistant with Custom Actions',
        problem: 'Sales Reps Spend Time on Admin Instead of Selling.',
        text: 'Build an Agent That Drafts Emails and Updates Opportunities Through Apex Actions.',
        result: 'Reps Get Draft Emails and Updated Opportunities Without the Manual Admin.',
        stack: ['Agentforce', 'Apex'],
      },
      {
        title: 'Customer Pilot Rollout',
        problem: 'Leaders Want Proof That AI Agents Work Before a Full Rollout.',
        text: 'Plan, Deploy and Measure an Agent Pilot That Uses Data 360 Data.',
        result: 'A Measured Pilot with Adoption and Value Results, Ready for a Go or No-Go Decision.',
        stack: ['Data 360', 'DevOps Center'],
      },
    ],
    capstone:
      'Run a Full Forward Deployed Engagement for a Sample Customer: Discovery, Agent Design, Grounding with Data 360, Custom Actions, Trust Testing and a Measured Pilot, Presented to a Mock Leadership Team.',
    certificationIntro:
      'Salesforce Runs Its Own Certification Exams. You Book and Pay for an Exam Through Trailhead with Pearson VUE, Salesforce’s Exam Provider, and Sit It Remotely or at a Test Centre. None of the Exams Below Needs Another Certification First. Salesforce Has No Public Certification for Forward Deployed Engineers: Its Agentforce FDE Ready Enablement Is for Consultants at Salesforce Partner Firms, and It Lists the Agentforce Specialist and Data 360 Consultant Certifications Among Its Prerequisites. Check Each Exam Guide on Trailhead Before You Book. This Course Prepares You for the Agentforce Specialist Exam.',
    certifications: [
      {
        name: 'Salesforce Certified Agentforce Specialist',
        note: 'Prepared in This Course, with Exam Practice in Module 8. Shows You Can Configure and Manage Agentforce. Trailhead’s Free Agentblazer Status Trail Is Salesforce’s Suggested Preparation.',
      },
      {
        name: 'Salesforce Certified Data 360 Consultant',
        note: 'Formerly Data Cloud Consultant. Module 5 Covers Ingestion, Identity Resolution, Calculated Insights and Segments. Salesforce Describes Certified Consultants as Having Experience Implementing Enterprise Data Platforms for Customers, so Plan Extra Practice.',
      },
      {
        name: 'Salesforce Certified Platform Developer',
        note: 'Formerly Platform Developer I. Module 2 Refreshes the Apex, Flow and LWC Skills It Tests, but the Exam Goes Deeper; Our Salesforce Admin & Developer with Agentforce Program Prepares You for It.',
      },
    ],
    roles: [
      {
        title: 'Forward Deployed Engineer',
        text: 'Builds AI Solutions Directly with Customers.',
        level: 'Experienced',
      },
      { title: 'Agentforce Developer', text: 'Builds Agents, Actions and Prompts.', level: 'Mid' },
      {
        title: 'Salesforce AI Engineer',
        text: 'Designs and Builds AI Features on Salesforce.',
        level: 'Mid to Senior',
      },
      {
        title: 'Technical Solution Consultant',
        text: 'Designs Technical Solutions in Pre-Sales and Delivery.',
        level: 'Mid',
      },
      {
        title: 'Data 360 (Data Cloud) Developer',
        text: 'Builds Data Streams, Unification and Insights.',
        level: 'Mid',
      },
      {
        title: 'Salesforce Solution Engineer',
        text: 'Demos and Prototypes Solutions for Customers.',
        level: 'Mid',
      },
    ],
    careers: {
      salaries: [
        { role: 'Salesforce Engineer / Developer', experience: '1 to 6 Years', pay: '₹3 L to ₹23.2 L' },
        { role: 'Salesforce Architect', experience: '8 to 18 Years', pay: '₹19.9 L to ₹63 L' },
      ],
      salaryNote:
        'Annual Salary Ranges for Salesforce Developers and Architects in General, Not Forward Deployed or Agentforce Roles Specifically, from AmbitionBox (Accessed November 2026). Actual Pay Depends on the Company, City, Skills and Experience.',
      path: [
        { stage: 'Entry (with Developer Experience)', roles: 'Agentforce Developer, Salesforce AI Engineer' },
        { stage: 'Grow (2 to 5 Years)', roles: 'Forward Deployed Engineer, Solution Engineer' },
        { stage: 'Lead (5+ Years)', roles: 'AI Solution Architect, Technical Architect' },
      ],
    },
    faqs: [
      {
        q: 'What Does Forward Deployed Mean?',
        a: 'A Forward Deployed Engineer Works Directly with a Customer’s Team, Often on Site, to Build and Launch a Solution Quickly, Rather Than Working Only on Internal Products. At Salesforce, FDEs Design, Build and Deploy Agentforce Agents with Customers, from the First Use Case to a Live Agent.',
      },
      {
        q: 'Who Is This Agentforce Training For?',
        a: 'Developers and Experienced Salesforce Professionals. It Is Not a First Salesforce Course: If You Are New, Start with Salesforce Admin, or with Salesforce Admin & Developer with Agentforce, Which Builds Core Salesforce Skills from the Start. An Advisor Can Suggest a Path.',
      },
      {
        q: 'What Is Agentforce in Salesforce?',
        a: 'Agentforce Is Salesforce’s Platform for Building AI Agents That Answer Questions and Take Actions Using Company Data, Such as Updating Records or Creating Cases. Agents Are Built in Agentforce Builder and Protected by the Einstein Trust Layer.',
      },
      {
        q: 'What Is Agentforce Builder?',
        a: 'Salesforce’s Workspace for Building Agents, Part of Agentforce Studio. You Set up Subagents (Formerly Called Topics), Instructions and Actions, Then Preview and Test the Agent. Since July 2026, New Agents Can Be Created Only in the New Agentforce Builder.',
      },
      {
        q: 'What Does an Agentforce Developer Do?',
        a: 'Builds the Actions, Prompts and Data Connections That Agents Use: Apex and Flow Actions, Prompt Builder Templates and Grounding in Data 360, Then Tests the Agent and Deploys It. Most Agentforce Developer Roles Ask for Some Salesforce Development Experience.',
      },
      {
        q: 'Does This Course Prepare Me for the Agentforce Specialist Certification?',
        a: 'Yes. Modules 3, 4 and 6 Cover the Agentforce Topics, and Module 8 Has Exam Practice. The Exam Needs No Other Certification First. You Book and Pay for It Yourself Through Trailhead with Pearson VUE.',
      },
      {
        q: 'Is There a Salesforce FDE Certification?',
        a: 'Not a Public One. Salesforce’s Agentforce FDE Ready Enablement Is for Consultants at Salesforce Partner Firms, and It Lists the Agentforce Specialist and Data 360 Consultant Certifications Among Its Prerequisites. This Course Prepares You for Agentforce Specialist and Teaches the Data 360 Skills.',
      },
      {
        q: 'Does the Course Include Salesforce Data Cloud Training?',
        a: 'Yes. Module 5 Covers Data 360, Salesforce’s New Name for Data Cloud Since October 2025: Data Streams, Identity Resolution, Unified Profiles, Calculated Insights, Segments and How Agents Retrieve That Data. No Previous Data Cloud Experience Is Needed.',
      },
      {
        q: 'What Is Grounding in Agentforce?',
        a: 'Grounding Gives the AI Model the Right Company Data, Such as Records or Knowledge Articles, so Its Answers Are Accurate and Specific. In Module 4 You Compare Answers with and Without Grounding.',
      },
      {
        q: 'What Is the Einstein Trust Layer?',
        a: 'Salesforce’s Set of Safety Features, Such as Data Masking and Toxicity Checks, That Protect Company Data When Agents and Prompts Use Generative AI. Module 6 Covers It.',
      },
      {
        q: 'Do I Need to Know Apex for the FDE Course?',
        a: 'Yes, Basic Apex Helps. Module 2 Refreshes the Apex and Flow Skills That Agent Actions Need.',
      },
      {
        q: 'What Agentforce Interview Questions Should I Prepare For?',
        a: 'Expect Questions on Subagents, Instructions and Actions, Custom Apex and Flow Actions, Prompt Builder and Grounding, Data 360, the Einstein Trust Layer and Testing, Often as a Customer Scenario. Module 8 Covers Them and Ends with Mock Interviews.',
      },
      {
        q: 'Can I Practise Agentforce and Data 360 on a Free Org?',
        a: 'Yes, Within Limits. Salesforce’s Free Developer Edition Includes Agentforce and Data 360, with Usage Limits. Ask an Advisor How the Labs Run for Your Batch.',
      },
      {
        q: 'Are the Salesforce FDE Classes Live or Recorded?',
        a: 'Both. Classes Are Live and Instructor-Led, Online or In-Class in Hyderabad, and Every Class Is Recorded so You Can Revise or Catch up. ARA Solutions Is Based in Hyderabad.',
      },
      {
        q: 'What Is the Salesforce Forward Deployed Engineer Course Fee?',
        a: 'Fees Depend on the Batch. Call or WhatsApp +91 90100 09225 for the Current Fees and the Next Batch Date.',
      },
      {
        q: 'Does the Salesforce FDE Course Include Placement Support?',
        a: 'Yes. It Includes Resume and LinkedIn Help, Mock Interviews and Job Referrals Through ARA’s IT Staffing Clients and Partner Companies Until You Land Your First Offer. Offers Depend on Your Interview Performance.',
      },
    ],
  },
  {
    ...salesforce,
    slug: 'salesforce-ba',
    name: 'Salesforce Business Analyst',
    shortName: 'Salesforce BA',
    // From the client's page document (Nov 2026), written for the keywords chosen on 26 Nov 2026: primary
    // "salesforce business analyst course"; secondary "salesforce business analyst certification",
    // "salesforce business analyst jobs in hyderabad", "salesforce functional consultant". Hyderabad is the
    // only location named. Generic business analyst keywords belong to Business Analyst with GenAI. The
    // Salesforce Certified Business Analyst exam has no prerequisite certification; Salesforce designs it for
    // people with two years of BA and two years of Salesforce Platform experience.
    h1: 'Salesforce Business Analyst Course in Hyderabad',
    tagline: 'Turn Business Needs into Salesforce Solutions: Discovery, User Stories, Testing and Adoption.',
    summary:
      'A Salesforce Business Analyst Is the Bridge Between the Business and the Salesforce Team, Deciding What Gets Built and Why. In This Course You Run Discovery for a Real Salesforce Process, Write User Stories a Developer Can Build from and Take a Release Through Testing and User Adoption.',
    prerequisites: 'No Coding Needed. Experience in Sales, Service, Operations or Business Roles Helps.',
    details: {
      mode: 'Live, Online or In-Class in Hyderabad',
      coding: 'No Coding Needed',
      location: 'Hyderabad',
    },
    highlights: ['Discovery & Process Mapping', 'User Stories & UAT', 'Business Analyst Exam Prep'],
    about: {
      paragraphs: [
        'Our Salesforce Business Analyst Course in Hyderabad Prepares You to Lead the Business Side of Salesforce Projects. Business Analysts Work Out What a Business Really Needs, Map It to Salesforce Features and Make Sure the Delivered Solution Is Tested and Adopted by Users.',
        'You Learn to Run Discovery Workshops, Map Processes, Write User Stories with Acceptance Criteria, Prototype in a Salesforce Org and Plan UAT and Go-Live. Classes Are Live and Instructor-Led, and the Course Prepares You for the Salesforce Certified Business Analyst Exam While You Build a Portfolio of BA Documents to Show in Interviews.',
      ],
      whyTitle: 'Why Learn Salesforce Business Analysis in 2026',
      why: [
        'Salesforce Projects of Every Size Need Someone to Work Out What to Build and Why.',
        'It Uses Business Skills, Not Code: A Good Fit for MBA, BBA, BCom and Operations Professionals.',
        'A Path into Consulting: BAs Often Grow into Functional Consultant and Product Owner Roles.',
      ],
    },
    audience: [
      {
        title: 'Business & Operations Professionals',
        text: 'Use Your Process Knowledge to Move into Salesforce Projects.',
      },
      {
        title: 'Salesforce Admins',
        text: 'Add Analysis and Requirements Skills to Grow into Consultant Roles.',
      },
      {
        title: 'Fresh Graduates (MBA, BBA, BCom)',
        text: 'Start a CRM Career That Uses Business Skills, Not Coding.',
      },
    ],
    outcomes: [
      'Explain How Salesforce Projects Run and Where the BA Fits',
      'Prototype Requirements with Objects, Fields and Simple Flows',
      'Run Discovery Workshops and Stakeholder Interviews',
      'Map as-Is and to-Be Processes in Lucidchart',
      'Write User Stories with Acceptance Criteria and Manage a Backlog in Jira',
      'Map Lead-to-Cash and Case Management to Sales Cloud and Service Cloud',
      'Plan Data Migration, UAT and User Training for Go-Live',
      'Use AI to Speed up Analysis, and Spot Agentforce Opportunities',
    ],
    modules: [
      {
        title: 'BA on Salesforce Projects',
        summary: 'How a Salesforce Project Runs and Where the BA Fits.',
        topics: [
          'Role of a Salesforce BA',
          'Agile Delivery on Salesforce Projects',
          'Implementation Lifecycle',
          'Stakeholders and the Project Team',
          'Working with Architects and Developers',
          'BA Deliverables',
        ],
        lab: 'Map the Roles on a Sample Salesforce Project and Write a BA Plan.',
      },
      {
        title: 'Salesforce for Analysts',
        summary: 'Enough Salesforce to Design Realistic Solutions and Prototype Them.',
        topics: [
          'Objects, Fields and Relationships',
          'Security Basics',
          'Flow Basics',
          'Reports and Dashboards for Validating Requirements',
          'Prototyping in a Developer Edition Org',
        ],
        lab: 'Build Objects, Fields and a Simple Flow to Prototype a Requirement.',
      },
      {
        title: 'Discovery & Process Mapping',
        summary: 'Run Discovery the Way Consultants Do.',
        topics: [
          'Discovery Workshops and Facilitation',
          'Stakeholder Interviews',
          'As-Is and to-Be Process Maps',
          'Pain Points and Opportunities',
          'Process Models in Lucidchart',
        ],
        lab: 'Run a Mock Discovery Interview and Draw the as-Is Process.',
      },
      {
        title: 'Requirements & User Stories',
        summary: 'Turn Findings into Requirements the Team Can Build.',
        topics: [
          'Requirement Types',
          'User Stories and Acceptance Criteria',
          'Non-Functional Requirements',
          'Backlog Prioritisation',
          'Jira and Confluence',
          'Traceability',
        ],
        lab: 'Write 10 User Stories with Acceptance Criteria in Jira.',
      },
      {
        title: 'Sales Cloud & Service Cloud',
        summary: 'The Processes Salesforce BAs Work on Most.',
        topics: [
          'Lead-to-Cash Process',
          'Opportunity Management',
          'Case Management and Queues',
          'Service Processes and SLAs',
          'Agentforce Use Cases',
        ],
        lab: 'Map a Lead-to-Cash Process to Sales Cloud Features.',
      },
      {
        title: 'Data, Testing & Adoption',
        summary: 'Make Sure Releases Work and Get Used.',
        topics: [
          'Data Mapping and Migration',
          'Test Scenarios and UAT',
          'Defect Tracking',
          'Release Notes',
          'Training and Change Management',
          'Adoption Dashboards',
        ],
        lab: 'Write UAT Scripts and Log Defects for a Release.',
      },
      {
        title: 'AI for Business Analysts',
        summary: 'Use Generative AI to Speed up Analysis, and Check Its Work.',
        topics: [
          'Prompting for Analysis',
          'AI for Interview Summaries',
          'Drafting User Stories with AI',
          'Reviewing AI Output',
          'Responsible Use of AI',
          'Spotting Agentforce Opportunities',
        ],
        lab: 'Use AI to Summarise an Interview and Review the Output for Accuracy.',
      },
      {
        title: 'Certification & Career Readiness',
        summary: 'Prepare for the Business Analyst Exam and Interviews.',
        topics: [
          'Business Analyst Exam Practice',
          'Portfolio of BA Artefacts',
          'Salesforce BA Case-Study Interviews',
          'Interview Storytelling',
          'Resume and LinkedIn',
          'Mock Interviews',
        ],
        lab: 'Assemble a Portfolio of Your BA Artefacts.',
      },
    ],
    tools: [
      'Salesforce Platform',
      'Sales Cloud',
      'Service Cloud',
      'Flow Builder',
      'Reports and Dashboards',
      'Agentforce',
      'Lucidchart',
      'Jira',
      'Confluence',
      'Excel',
    ],
    skills: [
      'Stakeholder Interviews',
      'Discovery Workshops',
      'Process Mapping',
      'User Stories and Acceptance Criteria',
      'Backlog Prioritisation',
      'Salesforce Prototyping',
      'Sales and Service Cloud Processes',
      'UAT Planning',
      'Change Management',
      'AI-Assisted Analysis',
    ],
    projects: [
      {
        title: 'Lead-to-Cash Redesign',
        problem: 'A Sales Team Runs on Spreadsheets and Email, and Leadership Cannot Forecast.',
        text: 'Map the Current Sales Process, Design the Future One and Write the User Stories.',
        result: 'A Future-State Lead-to-Cash Design with User Stories Ready for the Build Team.',
        stack: ['Lucidchart', 'Jira', 'Sales Cloud'],
      },
      {
        title: 'Service Process Discovery',
        problem: 'A Support Team Is Overloaded and Cannot Measure Service Quality.',
        text: 'Run Discovery for the Support Team and Propose a Service Cloud Design.',
        result: 'A Service Cloud Design with Clear Processes, SLAs and Reporting Needs.',
        stack: ['Service Cloud', 'Confluence'],
      },
      {
        title: 'Go-Live Readiness Pack',
        problem: 'A Release Is About to Go Live Without Testing or User Training.',
        text: 'Prepare UAT Scripts, a Data Migration Plan and User Training.',
        result: 'A Go-Live Pack: UAT Scripts, a Data Migration Plan and a Training Plan.',
        stack: ['Excel', 'Jira'],
      },
    ],
    capstone:
      'Act as the BA on a Salesforce Rollout for a Sample Company: Run Discovery, Map Processes, Write the Backlog, Prototype Key Screens and Prepare the UAT and Training Plan.',
    certificationIntro:
      'Salesforce Runs Its Own Certification Exams. You Book and Pay for an Exam Through Trailhead with Pearson VUE, Salesforce’s Exam Provider, and Sit It Remotely or at a Test Centre. The Business Analyst Exam Needs No Other Certification First, but Salesforce Designs It for People with About Two Years of Business Analyst Experience and Two Years of Salesforce Platform Experience, so Freshers Should Plan Extra Practice. IIBA Certificates Are Booked with IIBA. Check the Exam Guide on Trailhead Before You Book. This Course Prepares You for the Salesforce Certified Business Analyst Exam.',
    certifications: [
      {
        name: 'Salesforce Certified Business Analyst',
        note: 'Prepared in This Course, with Exam Practice in Module 8. The Syllabus Follows the Exam’s Areas: Customer Discovery, Collaboration with Stakeholders, Process Mapping, Requirements, User Stories and User Acceptance.',
      },
      {
        name: 'Salesforce Certified Platform Administrator',
        note: 'A Next Step If You Also Want to Configure Salesforce. Our Salesforce Admin Course Prepares You for It.',
      },
      {
        name: 'IIBA Entry Certificate in Business Analysis (ECBA)',
        note: 'A General Business Analysis Certificate from IIBA, Not Salesforce. IIBA Asks for No Prior Experience or Training Hours. A Next Step If You Want BA Credentials Beyond Salesforce.',
      },
    ],
    roles: [
      {
        title: 'Salesforce Business Analyst',
        text: 'Gathers Requirements and Designs Salesforce Solutions.',
        level: 'Fresher to Mid',
      },
      {
        title: 'Salesforce Functional Consultant',
        text: 'Configures Salesforce to Meet Client Needs.',
        level: 'Mid',
      },
      { title: 'CRM Business Analyst', text: 'Improves CRM Processes and Data.', level: 'Fresher to Mid' },
      {
        title: 'Product Owner',
        text: 'Owns the Backlog and Priorities for a Salesforce Team.',
        level: 'Mid',
      },
      {
        title: 'Salesforce Implementation Consultant',
        text: 'Leads Design and Rollout for Clients.',
        level: 'Mid to Senior',
      },
      { title: 'UAT Analyst', text: 'Plans and Runs User Acceptance Testing.', level: 'Fresher to Mid' },
    ],
    careers: {
      salaries: [
        { role: 'Business Analyst', experience: '1+ Years', pay: '₹3 L to ₹17 L' },
        { role: 'IT Business Analyst', experience: 'Varies', pay: '₹3 L to ₹19 L' },
      ],
      salaryNote:
        'Annual Salary Ranges for Business Analysts in General, Not Salesforce BAs Specifically, from AmbitionBox (Accessed November 2026). Actual Pay Depends on the Company, City, Skills and Experience.',
      path: [
        { stage: 'Start (0 to 2 Years)', roles: 'Salesforce Business Analyst, UAT Analyst, CRM Analyst' },
        { stage: 'Grow (2 to 5 Years)', roles: 'Functional Consultant, Product Owner' },
        { stage: 'Lead (5+ Years)', roles: 'Implementation Lead, Salesforce Solution Consultant' },
      ],
    },
    faqs: [
      {
        q: 'What Does a Salesforce Business Analyst Do?',
        a: 'A Salesforce BA Works Out What the Business Needs. They Run Discovery Workshops and Interviews, Map Current and Future Processes, Write User Stories with Acceptance Criteria, and Check Through UAT That the Delivered Solution Works for Users.',
      },
      {
        q: 'Who Should Join This Salesforce Business Analyst Course?',
        a: 'Business and Operations Professionals, Salesforce Admins Who Want to Move into Consulting, and MBA, BBA or BCom Graduates. No Coding Is Needed, and Experience in Sales, Service or Operations Helps.',
      },
      {
        q: 'Does a Salesforce Business Analyst Role Require Coding?',
        a: 'No. BA Work Is About Understanding the Business, Writing Requirements and Testing. You Learn Enough Salesforce Configuration, Such as Objects, Fields and Simple Flows, to Prototype Ideas.',
      },
      {
        q: 'Salesforce Business Analyst vs Administrator: What Is the Difference?',
        a: 'Administrators Configure and Run the Org. Business Analysts Decide What Should Be Built and Why, Then Check That It Works for Users. Many Professionals Learn Both, and Our Salesforce Admin Course Covers the Admin Side.',
      },
      {
        q: 'Is There a Salesforce Business Analyst Certification?',
        a: 'Yes: Salesforce Certified Business Analyst. It Tests Customer Discovery, Collaboration with Stakeholders, Process Mapping, Requirements, User Stories and User Acceptance. It Needs No Other Certification First, and You Book and Pay for It Yourself Through Trailhead with Pearson VUE.',
      },
      {
        q: 'Is the Salesforce Business Analyst Exam Hard?',
        a: 'It Tests Real BA Scenarios on Salesforce Projects, and Salesforce Designs It for People with About Two Years of BA Experience and Two Years of Salesforce Experience. The Course Includes Practice Questions for Every Exam Area, but Freshers Should Expect to Study Beyond the Classes.',
      },
      {
        q: 'What Do Salesforce User Stories Look Like?',
        a: 'A User Story Says Who Needs What and Why, for Example: “As a Sales Manager, I Want Overdue Opportunities Flagged so That I Can Follow up Before the Quarter Ends.” Acceptance Criteria Then Say When It Is Done. In Module 4 You Write 10 User Stories in Jira.',
      },
      {
        q: 'What Is UAT on a Salesforce Project?',
        a: 'User Acceptance Testing: Real Users Test a Release to Confirm It Meets Their Needs Before Go-Live. Module 6 Covers Test Scenarios, UAT Scripts and Defect Tracking.',
      },
      {
        q: 'Can This Course Lead to a Salesforce Functional Consultant Role?',
        a: 'Yes, with Experience. A Salesforce Functional Consultant Configures Salesforce to Meet Client Needs, and BAs Often Move into the Role After Two to Five Years on Projects, Especially If They Also Learn Administration.',
      },
      {
        q: 'Are There Salesforce Business Analyst Jobs in Hyderabad?',
        a: 'Yes. IT Services Firms and Consultancies in Hyderabad Post Salesforce Business Analyst Roles. Entry Roles Include Salesforce Business Analyst, CRM Business Analyst and UAT Analyst.',
      },
      {
        q: 'What Salesforce Business Analyst Interview Questions Should I Prepare For?',
        a: 'Expect Questions on Discovery, Process Mapping, User Stories and Acceptance Criteria, Sales Cloud and Service Cloud Processes and UAT, Often as a Case Study. Module 8 Covers Them and Ends with Mock Interviews and Your BA Portfolio.',
      },
      {
        q: 'Is Salesforce Business Analyst a Good Career?',
        a: 'It Suits People Who Like Solving Business Problems Without Coding. Salesforce Projects Need Analysts to Decide What to Build, and BAs Can Grow into Functional Consultant, Product Owner and Implementation Lead Roles. AmbitionBox Lists General Business Analyst Salaries of ₹3 L to ₹17 L a Year in India (November 2026).',
      },
      {
        q: 'Will I Learn AI in the Salesforce BA Course?',
        a: 'Yes. In Module 7 You Use AI to Summarise Interviews and Draft User Stories, Learn to Check Its Output, and Practise Spotting Agentforce Opportunities for Clients.',
      },
      {
        q: 'Are the Salesforce BA Classes Live or Recorded?',
        a: 'Both. Classes Are Live and Instructor-Led, Online or In-Class in Hyderabad, and Every Class Is Recorded so You Can Revise or Catch up. ARA Solutions Is Based in Hyderabad.',
      },
      {
        q: 'What Is the Salesforce Business Analyst Course Fee in Hyderabad?',
        a: 'Fees Depend on the Batch. Call or WhatsApp +91 90100 09225 for the Current Fees and the Next Batch Date.',
      },
      {
        q: 'Does the Salesforce Business Analyst Course Include Placement Support?',
        a: 'Yes. It Includes Resume and LinkedIn Help, Mock Interviews and Job Referrals Through ARA’s IT Staffing Clients and Partner Companies Until You Land Your First Offer. Offers Depend on Your Interview Performance.',
      },
    ],
  },
];
