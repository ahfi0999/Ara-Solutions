/**
 * ARA Solutions training programs: Salesforce, ServiceNow, AI & Machine Learning, Agentic AI,
 * Cybersecurity and Full Stack with AI. ServiceNow, Cybersecurity, AI & ML and Full Stack content
 * follows ARA's existing website.
 *
 * The other courses in each training track have the same kind of page; their content is in courses/.
 *
 * Fees, durations and batch dates are intentionally NOT listed: visitors are asked to speak
 * with an advisor. Add them to `details` once confirmed and they will appear on the page.
 */

import { courses, type CourseSlug } from './courses';

/** The six flagship programs: the ones on the home page, the Training page and in the site's counts. */
export type ProgramSlug =
  'salesforce' | 'servicenow' | 'ai-ml' | 'agentic-ai' | 'cybersecurity' | 'full-stack-ai';

/** Any page under /training-placement/<slug>/ with a full syllabus: a flagship program or a course. */
export type PageSlug = ProgramSlug | CourseSlug;

export type Module = {
  title: string;
  summary: string;
  topics: string[];
  /** Optional hands-on lab for the module (from a trainer or client course document). */
  lab?: string;
};

export type ProgramFamily =
  'Enterprise platforms' | 'AI' | 'Data' | 'Security' | 'Development' | 'Business analysis';

export type Program<Slug extends string = PageSlug> = {
  slug: Slug;
  family: ProgramFamily;
  name: string;
  shortName: string;
  tagline: string;
  summary: string;
  accent: 'sky' | 'violet' | 'rose' | 'emerald' | 'amber' | 'indigo';
  prerequisites: string;
  /** Optional confirmed details. Leave undefined to show "Ask an advisor". */
  details?: {
    duration?: string;
    mode?: string;
    fees?: string;
    nextBatch?: string;
    /** Shown in "at a glance" only when set. */
    coding?: string;
    location?: string;
  };
  /**
   * Optional page heading (H1) written for search, e.g. "Workday HCM Course: …". Defaults to `name`.
   * The fields below it, also optional, come from the client's page documents; a page shows each
   * section only when it is set.
   */
  h1?: string;
  /** "About the course": paragraphs, plus an optional "why learn it" list. */
  about?: { paragraphs: string[]; whyTitle?: string; why?: string[] };
  skills?: string[];
  /** A final project that brings the course together, shown after the projects. */
  capstone?: string;
  /** Shown above the certification list, e.g. who can take the exams. */
  certificationIntro?: string;
  /** Salaries (with their source) and a career path, shown with the roles. */
  careers?: {
    /** What the careers heading is about, when not the course name ("Business Analyst Careers and Salaries"). */
    field?: string;
    salaries: { role: string; experience: string; pay: string }[];
    salaryNote: string;
    path: { stage: string; roles: string }[];
  };
  /** Optional official product logo (path under /public) shown on the program card banner. */
  logo?: string;
  /** Optional photo (path under /public) shown as the program card banner and behind the page hero. */
  image?: string;
  /** Optional photo behind the page hero only (the card keeps its coloured banner with the course name). */
  heroImage?: string;
  highlights: string[];
  audience: { title: string; text: string }[];
  outcomes: string[];
  modules: Module[];
  tools: string[];
  /** `text` is what you build; `problem` and `result`, when set, frame it as a client brief. */
  projects: { title: string; text: string; stack: string[]; problem?: string; result?: string }[];
  certifications?: { name: string; note: string }[];
  roles: { title: string; text: string; level?: string }[];
  faqs: { q: string; a: string }[];
};

export const programs: Program<ProgramSlug>[] = [
  {
    slug: 'salesforce',
    image: '/images/programs/salesforce.jpg',
    logo: '/logos/programs/salesforce.svg',
    family: 'Enterprise platforms',
    // Name and short name kept. The client's page document calls the course "Salesforce Masters" in its headings,
    // which is also the name of another Hyderabad training institute (salesforcemasters.in): to confirm with the client.
    name: 'Salesforce Admin & Developer with Agentforce',
    shortName: 'Salesforce Admin & Developer',
    // From the client's page document "Salesforce Admin & Developer with Agentforce" (Nov 2026), written for the
    // keywords chosen on 26 Nov 2026: primary "salesforce training in hyderabad"; secondary "salesforce training in
    // hyderabad with placement", "salesforce admin and developer course", "salesforce developer course". Hyderabad
    // is the only location named. "Salesforce courses" belongs to the track page; admin-only, FDE (Agentforce
    // developer) and BA keywords belong to their course pages. Certification names checked on Trailhead.
    h1: 'Salesforce Training in Hyderabad: Admin, Developer and Agentforce',
    tagline: 'Configure, Code and Extend Salesforce, Then Put Agentforce AI Agents to Work on It.',
    summary:
      'This Salesforce Training in Hyderabad Takes You from Your First Login to Building AI Agents with Agentforce. You Learn to Configure and Secure an Org, Automate It with Flow, Write Apex and Lightning Web Components, Connect It to Other Systems and Launch an Agentforce Agent.',
    accent: 'sky',
    prerequisites:
      'No Prior Salesforce Experience Needed. Basic Computer Skills Help, and Any Exposure to Programming Makes the Developer Modules Easier.',
    details: {
      mode: 'Live, Online or In-Class in Hyderabad',
      coding: 'Apex and LWC Taught from the Basics',
      location: 'Hyderabad',
    },
    highlights: ['Admin, Apex, LWC & Agentforce', 'Prep for 3 Salesforce Exams', 'Placement Support'],
    about: {
      paragraphs: [
        'Salesforce Admin & Developer with Agentforce Is Our Complete Salesforce Training and Placement Course in Hyderabad. It Is a Salesforce Admin and Developer Course in One: You Learn to Configure the Platform as an Administrator and to Extend It with Code as a Developer, Two Skills Many Salesforce Job Postings Ask for Together, Then Add Agentforce, Salesforce’s AI Agents.',
        'You Start with CRM Basics, Security and Flow Automation, Move into Apex, SOQL and Lightning Web Components (LWC), Connect Salesforce to Other Systems and Finish by Launching an Agentforce Agent. Every Module Ends with a Hands-on Lab in Your Own Free Salesforce Developer Edition Org, and the Course Doubles as Salesforce Certification Training for the Platform Administrator, Platform Developer and Agentforce Specialist Exams.',
        'Classes Are Live and Instructor-Led, Online or In-Class in Hyderabad, and Every Class Is Recorded. Placement Support Covers Your Resume and LinkedIn, Mock Interviews and Job Referrals Through ARA’s IT Staffing Clients and Partner Companies. Offers Depend on Your Interview Performance.',
      ],
      whyTitle: 'Why Learn Salesforce with AI in 2026',
      why: [
        'Admin and Developer Skills Together: Many Salesforce Roles Ask for Both, so One Course Opens More Job Options.',
        'Agentforce Has Created New AI Roles on Top of Classic Admin and Developer Jobs.',
        'A Clear Certification Path: Platform Administrator, Platform Developer and Agentforce Specialist Are Official Salesforce Certifications That Employers Look For.',
      ],
    },
    audience: [
      {
        title: 'Freshers and Graduates',
        text: 'Learn Both Sides of Salesforce, Admin and Developer, Which Many Job Postings Ask for Together.',
      },
      {
        title: 'Working Professionals Switching Careers',
        text: 'Move from Support, Testing or Non-IT Work into Salesforce Admin and Developer Roles.',
      },
      {
        title: 'Salesforce Admins',
        text: 'Add Apex, LWC and Agentforce to Grow from Admin into Developer and AI Roles.',
      },
    ],
    outcomes: [
      'Set up a Salesforce Org with Apps, Objects, Fields and Records',
      'Secure Data with Profiles, Permission Sets, Roles and Sharing Rules',
      'Automate Business Processes with Flow and Approval Processes',
      'Write Bulk-Safe Apex Triggers, SOQL Queries and Test Classes',
      'Build Lightning Web Components Connected to Apex and Salesforce Data',
      'Integrate Salesforce with External Systems Through REST APIs and Named Credentials',
      'Build Agentforce Agents with Subagents, Actions and Prompt Builder Prompts',
      'Deploy Changes with Salesforce CLI',
      'Prepare for the Platform Administrator, Platform Developer and Agentforce Specialist Exams',
    ],
    modules: [
      {
        title: 'Salesforce and CRM Foundations',
        summary: 'What CRM Is, Why Companies Run on Salesforce and How an Org Is Organised.',
        topics: [
          'CRM Concepts and Salesforce Clouds',
          'Orgs, Editions and Sandboxes',
          'Objects, Fields and Records',
          'Apps, Tabs and Lightning Experience',
          'Setting up a Free Developer Edition Org',
          'The Salesforce Ecosystem and Job Roles',
        ],
        lab: 'Create a Developer Edition Org, Build a Custom App with Tabs and Find Your Way Around Lightning Experience.',
      },
      {
        title: 'Administration and Security',
        summary: 'Who Can See and Do What, and How to Import Data Safely.',
        topics: [
          'Users, Profiles and Permission Sets',
          'Permission Set Groups',
          'Roles and the Role Hierarchy',
          'Org-Wide Defaults and Sharing Rules',
          'Field-Level Security',
          'Data Import Wizard and Data Loader',
        ],
        lab: 'Set up Users, Profiles, Permission Sets and Sharing so Sales Reps See Only Their Own Deals.',
      },
      {
        title: 'Automation with Flow',
        summary: 'Replace Manual Steps with Flow, Salesforce’s Main Automation Tool.',
        topics: [
          'Record-Triggered Flows',
          'Screen Flows',
          'Scheduled and Autolaunched Flows',
          'Approval Processes',
          'Debugging and Testing Flows',
          'Flow Best Practices and Limits',
        ],
        lab: 'Build a Record-Triggered Flow That Assigns Leads and an Approval Process for Discounts.',
      },
      {
        title: 'Apex Programming',
        summary: 'Write Apex, Salesforce’s Programming Language, for Logic Flow Cannot Handle.',
        topics: [
          'Apex Syntax, Classes and Methods',
          'SOQL and SOSL',
          'Triggers and the Trigger Handler Pattern',
          'Governor Limits and Bulkification',
          'Test Classes and Code Coverage',
          'Asynchronous Apex: Future, Queueable and Batch',
        ],
        lab: 'Write a Bulk-Safe Trigger with a Handler Class and a Test Class Above 75% Code Coverage.',
      },
      {
        title: 'Lightning Web Components',
        summary: 'Build Custom User Interfaces Connected to Apex and Salesforce Data.',
        topics: [
          'LWC Structure: HTML, JavaScript and CSS',
          'Data with the Wire Service and Apex',
          'Component Communication and Events',
          'Lightning Data Service',
          'Adding Components to Lightning Pages',
          'LWC Testing Basics',
        ],
        lab: 'Build an LWC That Shows Related Opportunities on an Account Page Using Apex.',
      },
      {
        title: 'Integration',
        summary: 'Connect Salesforce to the Other Systems a Company Runs, Securely.',
        topics: [
          'REST and SOAP Basics',
          'Apex Callouts',
          'Named and External Credentials',
          'Salesforce REST API',
          'Platform Events',
          'Integration Patterns',
        ],
        lab: 'Call a Public REST API from Apex Using a Named Credential and Store the Response.',
      },
      {
        title: 'Agentforce AI Agents',
        summary: 'Build AI Agents That Answer Questions and Take Actions, and Keep Data Safe.',
        topics: [
          'Agentforce Studio and Agentforce Builder',
          'Subagents (Formerly Topics), Instructions and Actions',
          'Prompt Builder and Grounding in Salesforce Data',
          'Einstein Trust Layer',
          'Testing Agents in Agentforce Testing Center',
          'Monitoring Agents and User Feedback',
        ],
        lab: 'Build an Agentforce Agent with Two Subagents and a Custom Flow Action.',
      },
      {
        title: 'Capstone and Career Readiness',
        summary: 'Deliver an End-to-End Solution, Then Prepare for Exams and Interviews.',
        topics: [
          'Capstone Project Delivery',
          'Salesforce CLI and Deployment',
          'Code Review and Best Practices',
          'Certification Practice Questions',
          'Resume, LinkedIn and Trailhead Profile',
          'Mock Interviews',
        ],
        lab: 'Deploy Your Capstone from One Org to Another with Salesforce CLI.',
      },
    ],
    tools: [
      'Salesforce Platform',
      'Sales Cloud',
      'Service Cloud',
      'Flow Builder',
      'Data Loader',
      'Apex',
      'SOQL',
      'Lightning Web Components',
      'Agentforce',
      'Agentforce Builder',
      'Prompt Builder',
      'Salesforce CLI',
      'VS Code',
      'Trailhead',
      'Git',
    ],
    skills: [
      'Salesforce Org Configuration',
      'Security and Sharing Model Design',
      'Flow Automation',
      'Apex Programming and Triggers',
      'SOQL and SOSL',
      'Lightning Web Components',
      'REST Integrations',
      'Agentforce Agents and Prompt Builder',
      'Testing and Deployment with Salesforce CLI',
      'Reports and Dashboards',
    ],
    projects: [
      {
        title: 'Service Desk with SLA Escalations',
        problem:
          'A Support Team Misses Response Deadlines Because Cases Are Not Routed or Escalated in Time.',
        text: 'Set up Case Management with Queues, Entitlements and Escalation Flows for a Support Team.',
        result:
          'Cases Reach the Right Queue Automatically, and Overdue Cases Escalate Before the SLA Is Breached.',
        stack: ['Service Cloud', 'Flow'],
      },
      {
        title: 'Lead-to-Enrolment Pipeline',
        problem:
          'Leads from the Website Are Lost or Followed up Late, and Managers Cannot See the Pipeline Clearly.',
        text: 'Build a Sales Process from Web Lead to Enrolment, with Apex Triggers and an LWC Dashboard.',
        result:
          'Every Web Lead Is Captured, Scored and Assigned, with a Live LWC Pipeline View for Managers.',
        stack: ['Sales Cloud', 'Apex', 'LWC'],
      },
      {
        title: 'Agentforce Service Agent',
        problem: 'Customers Wait in a Queue to Ask Simple Order Questions.',
        text: 'Launch an AI Agent That Answers Order Questions and Creates Cases, with Prompts Grounded in Org Data.',
        result:
          'The Agent Answers Routine Order Questions Straight Away and Opens a Case When a Person Is Needed.',
        stack: ['Agentforce', 'Prompt Builder'],
      },
    ],
    capstone:
      'Design and Deliver a Complete Salesforce Solution for a Sample Company: Data Model, Security, Automation, Apex and LWC Customisation, an Integration and an Agentforce Agent. Present It as You Would to a Client and Deploy It with Salesforce CLI.',
    certificationIntro:
      'Salesforce Runs Its Own Certification Exams. This Course Prepares You for the Exams Below: You Register and Pay for Each Exam Yourself Through Salesforce’s Trailhead Academy, and Pearson VUE Delivers It Online or at a Test Centre. None of These Exams Needs Another Certification First. Salesforce Renamed Several Credentials in July 2025, so Older Material May Still Say "Administrator" or "Platform Developer I".',
    certifications: [
      {
        name: 'Salesforce Certified Platform Administrator',
        note: 'Shows You Can Configure and Manage a Salesforce Org. Formerly Salesforce Certified Administrator. Covered by Modules 1 to 3, with Agentforce Basics in Module 7 and Exam Practice in Module 8.',
      },
      {
        name: 'Salesforce Certified Platform Developer',
        note: 'Shows You Can Build Custom Logic and Interfaces with Apex and LWC. Formerly Platform Developer I. Covered by Modules 4 to 6, with Exam Practice in Module 8.',
      },
      {
        name: 'Salesforce Certified Agentforce Specialist',
        note: 'Shows You Can Configure and Manage Agentforce Agents. Covered by Module 7. The Exam Also Tests Data 360 (Formerly Data Cloud) Basics, Which This Course Introduces Through Grounding.',
      },
      {
        name: 'Salesforce Certified Platform App Builder',
        note: 'A Natural Next Step: Building Custom Apps with Clicks. Modules 1 to 3 Give You a Head Start.',
      },
    ],
    roles: [
      {
        title: 'Salesforce Administrator',
        text: 'Manages Users, Security, Automation and Reports for a Company’s Org.',
        level: 'Fresher to Mid',
      },
      { title: 'Salesforce Developer', text: 'Builds Apex, LWC and Integrations.', level: 'Junior to Mid' },
      {
        title: 'Salesforce Admin/Developer',
        text: 'Combines Admin Work with Development, Common in Support Teams.',
        level: 'Junior to Mid',
      },
      {
        title: 'Agentforce Developer',
        text: 'Builds and Tunes Agentforce Agents, Actions and Prompts.',
        level: 'Mid',
      },
      {
        title: 'Salesforce Consultant',
        text: 'Gathers Requirements and Configures Salesforce for Clients.',
        level: 'Mid',
      },
      {
        title: 'Salesforce Integration Developer',
        text: 'Connects Salesforce with ERP, Payment and Marketing Systems.',
        level: 'Mid',
      },
      {
        title: 'Salesforce Technical Lead',
        text: 'Leads Design and Code Quality on Salesforce Projects.',
        level: 'Experienced',
      },
    ],
    careers: {
      salaries: [
        { role: 'Salesforce Administrator', experience: '1 to 6 Years', pay: '₹2.5 L to ₹12 L' },
        { role: 'Salesforce Engineer / Developer', experience: '1 to 6 Years', pay: '₹3 L to ₹23.2 L' },
        { role: 'Senior Salesforce Administrator', experience: '3 to 9 Years', pay: '₹5.1 L to ₹25 L' },
        { role: 'Salesforce Architect', experience: '8 to 18 Years', pay: '₹19.9 L to ₹63 L' },
      ],
      salaryNote:
        'Annual Salary Ranges from AmbitionBox (Accessed November 2026). Actual Pay Depends on the Company, City, Skills and Experience.',
      path: [
        {
          stage: 'Start (0 to 2 Years)',
          roles: 'Salesforce Administrator, Junior Salesforce Developer, Admin/Developer',
        },
        {
          stage: 'Grow (2 to 5 Years)',
          roles: 'Salesforce Developer, Agentforce Developer, Salesforce Consultant',
        },
        { stage: 'Lead (5+ Years)', roles: 'Technical Lead, Salesforce Architect, Solution Architect' },
      ],
    },
    faqs: [
      {
        q: 'What Is Salesforce Used For?',
        a: 'Salesforce Is One of the Most Widely Used CRM (Customer Relationship Management) Platforms. Companies Use It to Manage Sales, Customer Service, Marketing and the Customer Data Behind Them in One Cloud Platform, and Now to Run AI Agents with Agentforce.',
      },
      {
        q: 'What Is the Salesforce Training Syllabus?',
        a: 'Eight Modules: CRM Foundations, Administration and Security, Flow Automation, Apex Programming, Lightning Web Components, Integration, Agentforce AI Agents, and a Capstone with Career Readiness. Every Module Ends with a Hands-on Lab, and You Build Three Projects and a Capstone.',
      },
      {
        q: 'Is This a Salesforce Developer Course as Well as an Admin Course?',
        a: 'Yes. Modules 1 to 3 Cover Administration: Security, Sharing and Flow, All Done with Clicks. Modules 4 to 6 Are the Salesforce Developer Course: Apex, SOQL, Lightning Web Components and Integration, for What Clicks Cannot Do. Module 7 Then Adds Agentforce on Top of Both.',
      },
      {
        q: 'Do I Need Coding Experience for Salesforce Admin & Developer with Agentforce?',
        a: 'No. The Admin Modules Need No Code, and Apex and LWC Are Taught from the Basics in Modules 4 and 5. Earlier Programming Exposure Makes the Developer Modules Easier but Is Not Required.',
      },
      {
        q: 'What Will I Learn About Apex and LWC?',
        a: 'Apex Is Salesforce’s Programming Language, Similar to Java, Used for Triggers, Complex Business Logic and Integrations. Lightning Web Components (LWC) Is Salesforce’s Framework for Custom User Interfaces, Built with HTML, JavaScript and CSS. You Write Triggers, SOQL Queries, Test Classes and Asynchronous Apex, Then Build LWCs That Read Salesforce Data Through Apex and the Wire Service.',
      },
      {
        q: 'What Will I Learn About Agentforce in This Course?',
        a: 'Agentforce Is Salesforce’s Platform for AI Agents That Answer Questions and Take Actions, Such as Updating Records or Creating Cases, Using Your Salesforce Data. In Module 7 You Build an Agent in Agentforce Builder with Subagents (Formerly Called Topics) and a Custom Flow Action, Write Prompts in Prompt Builder, Learn How the Einstein Trust Layer Protects Data, and Test the Agent. Salesforce FDE Goes Deeper into AI Agents.',
      },
      {
        q: 'Which Salesforce Certifications Does This Training Prepare Me For?',
        a: 'Salesforce Certified Platform Administrator, Platform Developer and Agentforce Specialist, with Platform App Builder as a Next Step. Salesforce Renamed Administrator to Platform Administrator and Platform Developer I to Platform Developer in July 2025. You Register and Pay for Each Exam Yourself Through Trailhead Academy.',
      },
      {
        q: 'Can I Practise Salesforce Admin, Apex and Agentforce for Free?',
        a: 'Yes. You Work in Your Own Free Salesforce Developer Edition Org, Which Now Includes Agentforce and Data 360 (Formerly Data Cloud), and in Trailhead Playgrounds. You Set up Your Org in Module 1 and Use It for Every Lab.',
      },
      {
        q: 'What Projects Will I Build in Salesforce Admin & Developer with Agentforce?',
        a: 'A Service Desk with SLA Escalations in Service Cloud, a Lead-to-Enrolment Pipeline with Apex Triggers and an LWC Dashboard, and an Agentforce Service Agent Grounded in Org Data. A Capstone Brings Them Together as a Complete Solution You Present and Deploy.',
      },
      {
        q: 'Which Salesforce Developer Jobs Can Freshers Apply for After This Course?',
        a: 'Freshers Usually Start as a Salesforce Administrator, Junior Salesforce Developer or Admin/Developer. With Experience You Can Move to Salesforce Developer, Agentforce Developer, Integration Developer or Consultant, and Later to Technical Lead or Architect. IT Services Firms, Product Companies and Capability Centres Hire for These Roles.',
      },
      {
        q: 'What Should I Learn After Salesforce Admin & Developer with Agentforce?',
        a: 'Many Learners Add Platform App Builder, Data 360 (Formerly Data Cloud) or a Cloud Such as Service Cloud, or Move on to Our Agentforce (Salesforce FDE) Course to Build AI Agents with Customers.',
      },
      {
        q: 'How Is Salesforce Admin & Developer with Agentforce Different from Salesforce Admin?',
        a: 'Salesforce Admin Covers Administration Only, with No Coding. This Course Adds Apex, LWC, Integration and Agentforce, so It Prepares You for Admin, Developer and Admin/Developer Roles. Agentforce (Salesforce FDE) Is for People Who Already Code and Want to Build AI Agents with Customers.',
      },
      {
        q: 'How Long Does It Take to Learn Salesforce Admin and Development?',
        a: 'It Depends on the Batch Format and Your Practice Time. An Advisor Can Share the Exact Duration and Weekly Schedule of Upcoming Batches.',
      },
      {
        q: 'What Is the Salesforce Training Fee in Hyderabad?',
        a: 'The Cost of Salesforce Training in Hyderabad at ARA Depends on the Batch and Payment Option. Call or WhatsApp +91 90100 09225 for the Current Fees, EMI Options and the Next Batch Date.',
      },
      {
        q: 'Is the Salesforce Training in Hyderabad Live or Recorded?',
        a: 'Both. Classes Are Live and Instructor-Led, Online or In-Class in Hyderabad, and Every Class Is Recorded so You Can Revise or Catch up. ARA Solutions Is Based in Hyderabad.',
      },
      {
        q: 'What Does Salesforce Training with Placement in Hyderabad Include?',
        a: 'Alongside the Training You Get Resume and LinkedIn Help, Technical and HR Mock Interviews, and Job Referrals Through ARA’s IT Staffing Clients and Partner Companies Until You Land Your First Offer. Offers Depend on Your Interview Performance.',
      },
    ],
  },
  {
    slug: 'servicenow',
    image: '/images/programs/servicenow.webp',
    logo: '/logos/programs/servicenow.svg',
    family: 'Enterprise platforms',
    // Renamed from "ServiceNow Training & Placement" / "ServiceNow" to the client's course name (page document and
    // the track menu label "ServiceNow Masters & AI"): to confirm with the client.
    name: 'ServiceNow Masters: Admin, Development, HRSD & AI',
    shortName: 'ServiceNow Masters',
    // From the client's page document "ServiceNow Masters" (Nov 2026), written for the keywords chosen on 24 Nov 2026:
    // primary "servicenow training in hyderabad"; secondary "servicenow training and placement in hyderabad",
    // "servicenow admin and developer training", "servicenow certification training". Hyderabad is the only
    // location named. "ServiceNow courses" belongs to the track page and AI agent developer keywords to FDSE.
    h1: 'ServiceNow Training and Placement in Hyderabad', // client, 3 Dec 2026 (was "ServiceNow Masters Training in Hyderabad: Admin, Development, HRSD and AI")
    tagline: 'Run, Build and Extend ServiceNow, Then Put Governed AI Agents to Work on It.',
    summary:
      'This ServiceNow Training in Hyderabad Takes You from Your First Login to Building on the ServiceNow AI Platform. You Learn Administration, Development and HR Service Delivery (HRSD), Then Build ServiceNow Otto (Formerly Now Assist) Skills and AI Agents and Govern Them in Super Intelligence Control Tower.',
    accent: 'emerald',
    prerequisites:
      'No Prior ServiceNow Experience Needed. A Basic Understanding of IT Concepts Helps, and Any Exposure to Programming Makes the Development Modules Easier.',
    details: {
      mode: 'Live, Online or In-Class in Hyderabad',
      coding: 'JavaScript Taught from the Basics',
      location: 'Hyderabad',
    },
    highlights: ['Admin, Development, HRSD & AI', 'CSA, CAD & CIS-HR Prep', 'Placement Support'],
    about: {
      paragraphs: [
        'ServiceNow Masters Is Our Complete ServiceNow Training and Placement Course in Hyderabad. It Is ServiceNow Admin and Developer Training, Extended with HR Service Delivery (HRSD) and AI: Four Courses in One, so You Can Apply for Administrator, Developer, HRSD and AI Roles from a Single Course.',
        'You Start by Running the Platform, Move into JavaScript, Integrations and Custom Applications, Then Deliver HR Services and Finish by Building ServiceNow Otto Skills and AI Agents, Governed in Super Intelligence Control Tower (Formerly AI Control Tower). Every Module Has a Hands-on Lab, and the Course Doubles as ServiceNow Certification Training for the CSA, CAD and CIS-HR Exams and ServiceNow’s AI Micro-Certifications.',
        'Classes Are Live and Instructor-Led, Online or In-Class in Hyderabad, and Every Class Is Recorded. Placement Support Covers Your Resume and LinkedIn, Mock Interviews and Job Referrals Through ARA’s IT Staffing Clients and Partner Companies. Offers Depend on Your Interview Performance.',
      ],
      whyTitle: 'Why Learn ServiceNow with AI in 2026',
      why: [
        'One Course, Four Job Paths: Admin, Developer, HRSD and AI Skills Together Make a Stronger Profile.',
        'AI Agents Arrived on ServiceNow in 2025, so Hands-on Experience Building and Governing Them Still Stands Out.',
        'IT Services Firms and Global Capability Centres in Hyderabad Hire ServiceNow Administrators, Developers and HRSD Consultants.',
      ],
    },
    audience: [
      {
        title: 'Freshers and Graduates',
        text: 'Get the Full ServiceNow Skill Set Employers Ask for, from Admin Basics to Coding, HRSD and AI.',
      },
      {
        title: 'IT Support and Help Desk Staff',
        text: 'Move from Handling Tickets to Configuring, Scripting and Building on the Platform.',
      },
      {
        title: 'ServiceNow Admins and HR Professionals',
        text: 'Admins Grow into Developer and AI Roles; HR Professionals Move into HR Technology.',
      },
    ],
    outcomes: [
      'Administer the Platform: Users, Groups, Roles and Access Controls',
      'Configure Incident, Problem, Change and the Service Catalog',
      'Automate Work with Flow Designer, Without Code',
      'Write Client Scripts, Business Rules and Script Includes with the Glide APIs',
      'Integrate ServiceNow with REST APIs and Import Data',
      'Build a Scoped Application and a Service Portal Widget',
      'Configure HRSD: HR Cases, Services, SLAs and Lifecycle Events',
      'Build ServiceNow Otto Skills and AI Agents, and Govern Them in Super Intelligence Control Tower',
      'Prepare for the CSA, CAD and CIS-HR Exams',
    ],
    modules: [
      {
        title: 'Introduction to ServiceNow',
        summary: 'What ServiceNow Is, How Companies Use It and Your Practice Instance.',
        topics: [
          'What ServiceNow Is: The ServiceNow AI Platform',
          'How Companies Use ServiceNow: IT, HR, Customer Service and More',
          'IT Service Management (ITSM) Basics',
          'Instances, Releases and Upgrades',
          'Your Personal Developer Instance (PDI)',
          'ServiceNow Job Roles and Career Paths',
        ],
        lab: 'Create Your PDI, Explore the Instance and Log Your First Incident.',
      },
      {
        title: 'The ServiceNow User Interface',
        summary: 'Find Your Way Around Menus, Lists, Forms and Dashboards.',
        topics: [
          'Next Experience UI: All Menu, Favorites and History',
          'Global Search and the Application Navigator',
          'Lists: Filters, Sorting, Grouping and Breadcrumbs',
          'Forms, Form Sections and Related Lists',
          'Personalising Lists and Forms',
          'Dashboards and Simple Reports',
        ],
        lab: 'Personalise Lists and Forms and Build a Dashboard of Open Incidents by Priority.',
      },
      {
        title: 'Data and Platform Architecture',
        summary: 'How Tables, Fields and Records Fit Together.',
        topics: [
          'Tables, Fields and Records',
          'Table Hierarchy and Extended Tables Such as Task',
          'Field Types, the Dictionary and Reference Fields',
          'Creating a Custom Table and Fields',
          'Schema Map and Table Relationships',
          'Import Sets: An Overview',
        ],
        lab: 'Create a Custom Table That Extends Task, Add Fields and View It in the Schema Map.',
      },
      {
        title: 'User Administration',
        summary: 'Who Can Use ServiceNow and What They Are Allowed to Do.',
        topics: [
          'Creating and Managing Users',
          'Groups and Group Membership',
          'Roles and Role Inheritance',
          'Assigning Roles to Users and Groups',
          'Impersonating Users for Testing',
          'Departments, Locations and Companies',
        ],
        lab: 'Create Users, Groups and Roles for a Service Desk and Test with Impersonation.',
      },
      {
        title: 'Access Control Lists (ACLs)',
        summary: 'Protect Data so People See Only What They Should.',
        topics: [
          'How ACLs Work and the Order in Which They Are Evaluated',
          'Table-Level and Field-Level ACLs',
          'Read, Write, Create and Delete Operations',
          'Roles and Conditions in ACLs',
          'Testing Access with Impersonation',
          'Debugging and Troubleshooting Access',
        ],
        lab: 'Write Table and Field ACLs so Only Managers Can See a Sensitive Field.',
      },
      {
        title: 'Incident Management',
        summary: 'Take an Incident from Report to Resolution.',
        topics: [
          'The Incident Lifecycle',
          'Logging Incidents from the Form and the Portal',
          'Categories, Subcategories and Assignment Groups',
          'Priority from Impact and Urgency',
          'Assignment Rules and Notifications',
          'Resolving and Closing Incidents, and Major Incidents',
        ],
        lab: 'Configure Categories, Assignment Rules and Priority for Incidents.',
      },
      {
        title: 'Problem Management',
        summary: 'Find and Fix the Root Cause of Repeat Issues.',
        topics: [
          'Incidents vs Problems',
          'Creating a Problem from Incidents',
          'Problem Lifecycle and States',
          'Root-Cause Analysis',
          'Known Errors and Workarounds',
          'Linking Problems to Changes',
        ],
        lab: 'Create a Problem from Three Repeat Incidents and Record a Known Error.',
      },
      {
        title: 'Change Management',
        summary: 'Control Changes to IT Systems Safely.',
        topics: [
          'Standard, Normal and Emergency Changes',
          'Change Lifecycle and States',
          'Risk and Impact Assessment',
          'Approvals and the Change Advisory Board (CAB)',
          'Change Schedules and Conflict Detection',
          'Post-Implementation Review',
        ],
        lab: 'Raise a Normal Change, Route It Through CAB Approval and Close It.',
      },
      {
        title: 'Service Catalog',
        summary: 'Build the Online Shop Where Employees Request What They Need.',
        topics: [
          'Catalogs and Categories',
          'Creating Catalog Items',
          'Variables and Variable Sets',
          'Requests, Requested Items (RITM) and Catalog Tasks',
          'Record Producers',
          'Catalog UI Policies',
        ],
        lab: 'Build a Catalog Item with Variables, a Variable Set and Fulfilment Tasks.',
      },
      {
        title: 'Automation with Flow Designer',
        summary: 'Automate Work Without Writing Code.',
        topics: [
          'Flow Designer in Workflow Studio',
          'Triggers: Record Created, Updated or Scheduled',
          'Actions, Conditions and Data Pills',
          'Approval Steps in Flows',
          'Flows and Subflows for Catalog Items',
          'Testing and Debugging Flows',
        ],
        lab: 'Build a Flow That Approves and Fulfils the Catalog Item Automatically.',
      },
      {
        title: 'JavaScript Fundamentals for ServiceNow',
        summary: 'The Coding Basics You Need, Even If You Have Never Coded.',
        topics: [
          'Variables, Data Types and Operators',
          'Conditions and Loops',
          'Functions and Objects',
          'Arrays and Strings',
          'Running Code in Background Scripts',
          'Debugging with Logs',
        ],
        lab: 'Write Background Scripts That Query and Update Incidents.',
      },
      {
        title: 'Client-Side Scripting',
        summary: 'Make Forms Smarter in the User’s Browser.',
        topics: [
          'Client Scripts: onLoad, onChange and onSubmit',
          'GlideForm (g_form) and GlideUser (g_user)',
          'UI Policies and UI Policy Actions',
          'Data Policies',
          'Client Script or UI Policy: When to Use Which',
          'Browser Debugging and Form Performance',
        ],
        lab: 'Write a Client Script That Makes a Field Mandatory Based on Category.',
      },
      {
        title: 'Server-Side Scripting and Business Rules',
        summary: 'Work with Data on the Server: The Core Developer Skill.',
        topics: [
          'Business Rules: Before, After, Async and Display',
          'GlideRecord: Query, Insert, Update and Delete',
          'GlideSystem (gs) Methods',
          'Dot-Walking Through Reference Fields',
          'Writing Efficient Queries',
          'Server-Side Debugging',
        ],
        lab: 'Write a Business Rule That Sets Priority and Logs Changes.',
      },
      {
        title: 'Script Includes and GlideAjax',
        summary: 'Write Reusable Code and Call the Server from Forms.',
        topics: [
          'What Script Includes Are and Why to Use Them',
          'Classless and Class-Based Script Includes',
          'Calling Script Includes from Server Scripts',
          'GlideAjax: Calling the Server from Client Scripts',
          'Client-Callable Script Includes',
          'Reusable Utility Functions',
        ],
        lab: 'Build a Script Include Called from a Client Script with GlideAjax.',
      },
      {
        title: 'UI Actions, Notifications, Events and Scheduled Jobs',
        summary: 'Add Buttons, Send Messages and Run Work in the Background.',
        topics: [
          'UI Actions: Form Buttons, List Links and Context Menus',
          'Email Notifications and Templates',
          'Registering and Firing Events',
          'Script Actions That Respond to Events',
          'Scheduled Jobs',
          'Scheduled Reports',
        ],
        lab: 'Create a UI Action, an Email Notification and a Scheduled Job.',
      },
      {
        title: 'Integrations with REST APIs and Data Imports',
        summary: 'Connect ServiceNow to Other Systems and Bring Data In.',
        topics: [
          'REST Basics: Endpoints, Methods and JSON',
          'Outbound REST Messages',
          'ServiceNow REST APIs and the REST API Explorer',
          'Scripted REST APIs',
          'Import Sets, Transform Maps and Coalesce',
          'Integration Error Handling',
        ],
        lab: 'Call an External REST API and Import a CSV with a Transform Map.',
      },
      {
        title: 'Service Portal and Widgets',
        summary: 'Build the Self-Service Website Employees Use to Get Help.',
        topics: [
          'Portals, Pages and Themes',
          'Page Designer',
          'Widget HTML, CSS and Client Script',
          'Widget Server Script and Data',
          'Cloning, Customising and Configuring Widgets',
          'Portal Menus and Branding',
        ],
        lab: 'Build a Service Portal Widget That Shows a User’s Open Requests.',
      },
      {
        title: 'Scoped Applications, Update Sets and Testing',
        summary: 'Build and Ship a Custom App the Way Real Projects Do.',
        topics: [
          'Scoped vs Global Applications',
          'Building an App in ServiceNow Studio',
          'Tables, Forms and Modules for a Custom App',
          'Update Sets: Capture, Preview and Commit',
          'Automated Test Framework (ATF) Basics',
          'Development Best Practices and Instance Scan',
        ],
        lab: 'Build a Scoped App in ServiceNow Studio and Move It with an Update Set.',
      },
      {
        title: 'HRSD Foundations and HR Roles',
        summary: 'How HR Teams Use ServiceNow, and Who Can See HR Data.',
        topics: [
          'What HR Service Delivery (HRSD) Is and the Problems It Solves',
          'HRSD Applications and Navigation',
          'HR Roles: HR Agent, HR Manager, HR Admin and More',
          'HR Data Privacy Basics',
          'Activating HRSD on a Practice Instance',
        ],
        lab: 'Activate HRSD on Your PDI and Assign HR Roles to Test Users.',
      },
      {
        title: 'HR Profiles and Case Creation',
        summary: 'The Employee Record and the HR Case, the Core of HRSD.',
        topics: [
          'HR Profiles and Employee Data',
          'Creating HR Cases',
          'Case Fields, States and Assignment',
          'Opening Cases on Behalf of Employees',
          'Work Notes and Employee Communication',
          'Case Templates',
        ],
        lab: 'Create HR Profiles and Open HR Cases on Behalf of Employees.',
      },
      {
        title: 'Centers of Excellence and HR Services',
        summary: 'Organise HR Work and the Services Employees Can Ask For.',
        topics: [
          'HR Centers of Excellence (COE)',
          'HR Service Configuration',
          'Service Categories and Topic Details',
          'Linking HR Services to COEs',
          'Templates for HR Services',
          'HR Knowledge Articles',
        ],
        lab: 'Set up a Payroll COE with Three HR Services.',
      },
      {
        title: 'HR Case and SLA Configuration',
        summary: 'Route HR Cases to the Right Team and Keep to Deadlines.',
        topics: [
          'HR Case Configuration',
          'Assignment and Routing Rules',
          'SLA Definitions: Start, Pause and Stop Conditions',
          'SLA Timers and Breach Warnings',
          'Escalating Overdue Cases',
          'SLA Reports',
        ],
        lab: 'Configure Assignment Rules and an SLA for HR Cases with a Breach Warning.',
      },
      {
        title: 'HR Criteria, Record Producers and Service Activities',
        summary: 'Control Who Sees Which HR Service and How It Is Delivered.',
        topics: [
          'HR Criteria and User Criteria',
          'Record Producers for HR Services',
          'Mapping Record Producers to HR Services',
          'Defining Service Activities',
          'Testing Visibility with Impersonation',
        ],
        lab: 'Build HR Criteria and a Record Producer for One Country’s Employees.',
      },
      {
        title: 'HR Lifecycle Events',
        summary: 'Run Onboarding and Offboarding Across HR, IT and Managers.',
        topics: [
          'Lifecycle Event Types',
          'Activity Sets and Their Order',
          'Onboarding and Offboarding Events',
          'Tasks for HR, IT and Managers',
          'Tracking Lifecycle Event Progress',
        ],
        lab: 'Build an Onboarding Lifecycle Event with HR, IT and Manager Activities.',
      },
      {
        title: 'HR Case Management and Employee Center',
        summary: 'Close the Loop from Employee Request to Closed Case.',
        topics: [
          'Service Activities Inside HR Cases',
          'Managing, Transferring and Closing HR Cases',
          'Employee Center Setup',
          'Publishing HR Services on the Portal',
          'Employee Center and the Older Employee Service Center',
          'Testing the End-to-End Employee Journey',
        ],
        lab: 'Configure Employee Center and Test the Full Employee Journey.',
      },
      {
        title: 'AI on the ServiceNow AI Platform',
        summary: 'Predictive, Generative and Agentic AI, and Where Each Fits.',
        topics: [
          'Predictive, Generative and Agentic AI on ServiceNow',
          'Large Language Models (LLMs) and How ServiceNow Uses Them',
          'The ServiceNow Otto Panel and Context Menu',
          'Activating Skills in the Admin Console',
          'AI Roles and Access',
          'AI Use Cases by Workflow',
        ],
        lab: 'Switch on ServiceNow Otto Skills in the Admin Console and Test Them as a User.',
      },
      {
        title: 'ServiceNow Otto for ITSM, HRSD and Developers',
        summary: 'Put Ready-Made AI Skills to Work in the Processes You Know.',
        topics: [
          'Incident and HR Case Summarisation',
          'Resolution Notes and Knowledge Article Generation',
          'Otto in Virtual Agent',
          'Generating Code, Flows and Catalog Items with Otto',
          'Reviewing and Testing AI-Generated Work',
          'Measuring the Results of AI Skills',
        ],
        lab: 'Use Otto to Summarise Incidents and HR Cases and Generate a Knowledge Article.',
      },
      {
        title: 'Custom AI Skills with AI Skill Kit',
        summary: 'Build Your Own Skill When the Built-in Ones Do Not Fit.',
        topics: [
          'When to Build a Custom Skill',
          'Skill Inputs, Prompts and Output',
          'Writing and Refining Prompts',
          'Testing Skills with Instance Data',
          'Evaluation Datasets with AI Data Kit',
          'Deploying and Activating a Skill',
        ],
        lab: 'Build a Custom Skill in AI Skill Kit and Test It with a Dataset.',
      },
      {
        title: 'AI Agents and Agentic Workflows with AI Agent Studio',
        summary: 'Agents That Take a Goal, Plan the Steps and Carry Out the Work.',
        topics: [
          'AI Skills vs AI Agents',
          'An Agent’s Role, Instructions and Tools',
          'Giving Agents Tools: Flows, Scripts and Skills',
          'Agentic Workflows, AI Agent Orchestrator and Human Approvals',
          'Testing and Troubleshooting AI Agents',
          'Model Context Protocol (MCP) Basics',
        ],
        lab: 'Build an AI Agent with Tools and Combine Two Agents into an Agentic Workflow.',
      },
      {
        title: 'AI Governance with Super Intelligence Control Tower',
        summary: 'Keep AI Visible, Monitored and Safe for Production.',
        topics: [
          'Why AI Governance Matters',
          'Super Intelligence Control Tower (Formerly AI Control Tower): An Inventory of Agents and Skills',
          'Monitoring AI Performance and Usage',
          'Ownership, Approvals and Risk Tracking',
          'Guardian: Offensive Content and Prompt-Injection Protection',
          'Responsible AI Practices for ServiceNow Teams',
        ],
        lab: 'Review Your Agents in Super Intelligence Control Tower and Add a Guardian Protection.',
      },
      {
        title: 'Certification and Career Readiness',
        summary: 'Prepare for Your ServiceNow Exams and Job Interviews.',
        topics: [
          'CSA, CAD and CIS-HR Exam Topic Review',
          'Practice Questions and Timed Mock Tests',
          'AI Micro-Certification Learning Paths',
          'Admin, Developer, HRSD and AI Interview Questions',
          'Resume and LinkedIn for ServiceNow Roles',
          'Technical and HR Mock Interviews',
        ],
        lab: 'Take Timed CSA, CAD and CIS-HR Practice Tests and a Mock Interview.',
      },
    ],
    tools: [
      'ServiceNow AI Platform',
      'Personal Developer Instance (PDI)',
      'Flow Designer',
      'JavaScript',
      'Glide APIs',
      'ServiceNow Studio',
      'REST API Explorer',
      'Service Portal',
      'Update Sets',
      'HR Service Delivery (HRSD)',
      'ServiceNow Otto (Formerly Now Assist)',
      'AI Skill Kit (Formerly Now Assist Skill Kit)',
      'AI Agent Studio',
      'Super Intelligence Control Tower',
    ],
    skills: [
      'Platform Administration and Security',
      'ITSM Process Configuration',
      'Flow Designer Automation',
      'JavaScript and the Glide APIs',
      'REST Integrations',
      'Scoped Application Development',
      'Service Portal Widgets',
      'HRSD Configuration',
      'ServiceNow Otto and AI Agents',
      'AI Governance with Super Intelligence Control Tower',
    ],
    projects: [
      {
        title: 'IT Service Desk with Automation',
        problem: 'A Growing Company’s IT Team Handles Requests by Email and Cannot Track or Automate Them.',
        text: 'Configure Users, ACLs, Incident, Problem and Change, and Automate a Laptop Request from Catalog to Fulfilment.',
        result:
          'A Secure Service Desk Where Incidents, Problems, Changes and Requests Are Tracked and Automated.',
        stack: ['ITSM', 'Service Catalog', 'Flow Designer'],
      },
      {
        title: 'Custom Asset Request Application',
        problem: 'Teams Track Asset Requests in Spreadsheets with No Approvals or Integration.',
        text: 'Build a Scoped App in ServiceNow Studio with an Approval Flow, Scripts, a REST Integration and a Portal Page, Then Move It with an Update Set.',
        result:
          'Asset Requests Run Through One App with Approvals, a Live Integration and a Self-Service Page, Ready to Deploy.',
        stack: ['ServiceNow Studio', 'Glide API', 'REST'],
      },
      {
        title: 'HR Onboarding with an AI Agent',
        problem: 'HR Teams Are Buried in Onboarding Tasks and Repeat Questions.',
        text: 'Configure HR Services, SLAs and an Onboarding Lifecycle Event, Then Add an AI Agent That Triages HR Cases.',
        result:
          'Onboarding Runs Automatically and an AI Agent Triages HR Cases, Governed in Super Intelligence Control Tower.',
        stack: ['HRSD', 'AI Agent Studio', 'Super Intelligence Control Tower'],
      },
    ],
    capstone:
      'Deliver an End-to-End ServiceNow Solution for a Sample Company: ITSM Processes, a Custom App with Integrations, HRSD Onboarding and an AI Agent with Governance, Presented as a Client Walkthrough.',
    certificationIntro:
      'ServiceNow Runs Its Own Exams Through ServiceNow University. This Course Prepares You for the Exams Below: You Check Each Exam’s Current Prerequisites on ServiceNow University, Complete Any Training ServiceNow Requires, Then Register and Pay for the Exam with ServiceNow. ServiceNow Has No Separate Mainline AI Certification yet (November 2026); Its AI Credentials Are Short Micro-Certifications.',
    certifications: [
      {
        name: 'ServiceNow Certified System Administrator (CSA)',
        note: 'Shows You Can Administer and Configure the Platform. Covered by Modules 1 to 10, with Exam Practice in Module 31.',
      },
      {
        name: 'ServiceNow Certified Application Developer (CAD)',
        note: 'Shows You Can Build and Script Applications. Covered by Modules 11 to 18. ServiceNow Recommends Hands-on Development Experience Before the Exam.',
      },
      {
        name: 'ServiceNow Certified Implementation Specialist – Human Resources (CIS-HR)',
        note: 'Shows You Can Implement HR Service Delivery. Covered by Modules 19 to 25. ServiceNow Lists HR Training Courses to Complete First, and Most People Take CSA Before It.',
      },
      {
        name: 'Now Assist Executive Micro-Certification',
        note: 'A Short Introductory Micro-Certification on Generative AI in ServiceNow. Covered by Modules 26 and 27.',
      },
      {
        name: 'Agentic AI Executive Micro-Certification',
        note: 'A Short Introductory Micro-Certification on AI Agents and Agentic Workflows. Covered by Modules 29 and 30.',
      },
    ],
    roles: [
      {
        title: 'ServiceNow Administrator (L1/L2)',
        text: 'Runs the Platform Day to Day.',
        level: 'Fresher to Mid',
      },
      {
        title: 'ServiceNow Developer',
        text: 'Writes Scripts, Integrations and Custom Apps.',
        level: 'Junior to Mid',
      },
      {
        title: 'ServiceNow Admin/Developer',
        text: 'Combines Administration with Scripting.',
        level: 'Junior to Mid',
      },
      {
        title: 'ServiceNow HRSD Developer',
        text: 'Builds HR Cases, Services and Lifecycle Events.',
        level: 'Junior to Mid',
      },
      {
        title: 'ServiceNow Integration Developer',
        text: 'Connects ServiceNow with Other Systems.',
        level: 'Mid',
      },
      {
        title: 'ServiceNow Technical Consultant',
        text: 'Designs and Builds Solutions for Clients.',
        level: 'Experienced',
      },
      {
        title: 'ServiceNow ITSM Process Consultant',
        text: 'Improves ITSM Processes for a Business.',
        level: 'Experienced',
      },
      {
        title: 'ServiceNow AI Developer',
        text: 'Builds and Governs ServiceNow Otto (Formerly Now Assist) Skills and AI Agents.',
        level: 'Experienced',
      },
    ],
    careers: {
      salaries: [
        { role: 'ServiceNow Administrator', experience: '1 to 7 Years', pay: '₹2.7 L to ₹10 L' },
        { role: 'ServiceNow Developer', experience: '1 to 3 Years', pay: '₹5.5 L to ₹13.6 L' },
        { role: 'ServiceNow Developer (Experienced)', experience: '3 to 6 Years', pay: '₹7.8 L to ₹21.2 L' },
      ],
      salaryNote:
        'Annual Salary Ranges from AmbitionBox (Accessed November 2026). Actual Pay Depends on the Company, City, Skills and Experience.',
      path: [
        {
          stage: 'Start (0 to 2 Years)',
          roles: 'ServiceNow Administrator, Admin/Developer, HR Administrator',
        },
        {
          stage: 'Grow (2 to 5 Years)',
          roles: 'ServiceNow Developer, HRSD Developer, Integration Developer',
        },
        {
          stage: 'Lead (5+ Years)',
          roles: 'Technical Consultant, ServiceNow AI Developer, ServiceNow Architect',
        },
      ],
    },
    faqs: [
      {
        q: 'What Is ServiceNow Used For?',
        a: 'Companies Use ServiceNow to Run Service Work in One Place: IT Incidents and Requests, HR Cases, Customer Service, Approvals and the Workflows Behind Them. It Is Now Called the ServiceNow AI Platform, with Generative AI and AI Agents Built In.',
      },
      {
        q: 'What Is the ServiceNow Training Syllabus?',
        a: '31 Modules: Administration and ITSM (Modules 1 to 10), Development with JavaScript, the Glide APIs, Integrations and Scoped Apps (11 to 18), HR Service Delivery (19 to 25), ServiceNow AI with ServiceNow Otto (Formerly Now Assist), AI Agents and Super Intelligence Control Tower (26 to 30), Then Certification and Career Readiness. Every Module Has a Hands-on Lab.',
      },
      {
        q: 'Does ServiceNow Masters Include Admin and Developer Training?',
        a: 'Yes. It Is ServiceNow Admin and Developer Training in One Course: Ten Modules Cover Administration and ITSM, and Eight Cover Scripting, Integrations and Custom Apps. The HRSD and AI Modules Then Build on Both.',
      },
      {
        q: 'Is This ServiceNow Training Suitable for Freshers?',
        a: 'Yes. The Course Starts from What ServiceNow Is and How to Set up a Free Practice Instance, and JavaScript Is Taught from the Basics. Graduates with a Basic Understanding of IT Concepts Can Join.',
      },
      {
        q: 'Do I Need Coding Experience for ServiceNow Masters?',
        a: 'No. Development Starts with JavaScript Basics in Module 11, Once You Know the Platform. Earlier Programming Exposure Makes It Easier but Is Not Required.',
      },
      {
        q: 'Which ServiceNow Certifications Does This Training Prepare Me For?',
        a: 'Certified System Administrator (CSA), Certified Application Developer (CAD) and Certified Implementation Specialist – Human Resources (CIS-HR), Plus the Now Assist and Agentic AI Executive Micro-Certifications. ServiceNow Runs the Exams Through ServiceNow University: You Complete Any Training ServiceNow Requires, Then Register and Pay for Each Exam with ServiceNow.',
      },
      {
        q: 'What Will I Learn About ServiceNow Otto (Formerly Now Assist)?',
        a: 'ServiceNow Otto (Formerly Now Assist) Is ServiceNow’s Generative AI. It Summarises Incidents and HR Cases, Drafts Notes and Knowledge Articles, and Helps Developers Generate Scripts and Flows. You Switch Skills on in the Admin Console, Use Them in ITSM and HRSD, and Build Your Own with AI Skill Kit (Formerly Now Assist Skill Kit).',
      },
      {
        q: 'How Is an AI Skill Different from an AI Agent in ServiceNow?',
        a: 'An AI Skill Suggests and Drafts, for Example a Case Summary. An AI Agent Takes a Goal, Plans the Steps and Carries Out the Work Using Tools Such as Flows, Scripts and Skills, with Human Approval Where You Need It.',
      },
      {
        q: 'Why Does the Course Teach Super Intelligence Control Tower?',
        a: 'Super Intelligence Control Tower (Formerly AI Control Tower) Is Where Companies Keep an Inventory of Their AI Agents and Skills, Monitor How They Perform, Assign Owners and Manage Risk. Companies Let AI Run Only When They Can Govern It, so the Course Ends with Governance, Not Just Building.',
      },
      {
        q: 'Why Does ServiceNow Masters Include HRSD?',
        a: 'HR Service Delivery (HRSD) Is the ServiceNow Product HR Teams Use for Employee Requests, HR Cases and Processes Such as Onboarding. HRSD Roles Are a Separate Job Path, and HRSD Work Uses the Platform Skills You Learn Earlier in the Course.',
      },
      {
        q: 'Can I Practise ServiceNow, Including the AI Modules, at Home?',
        a: 'Mostly, Yes. ServiceNow Gives Developers a Free Personal Developer Instance (PDI), Which You Set up in Module 1 and Use for the Admin, Development and HRSD Labs. ServiceNow Otto, AI Agent Studio and Super Intelligence Control Tower Are Licensed Features That a Free PDI Does Not Include, so Ask an Advisor How the AI Labs Run in Your Batch.',
      },
      {
        q: 'What Projects Will I Build in ServiceNow Masters?',
        a: 'An IT Service Desk with Automation, a Custom Asset Request App with a REST Integration, and HR Onboarding with an AI Agent That Triages HR Cases. A Capstone Brings Them Together as a Client Walkthrough.',
      },
      {
        q: 'What ServiceNow Admin and Developer Jobs Can I Apply For?',
        a: 'Freshers Usually Start as a ServiceNow Administrator (L1/L2) or Admin/Developer. With Experience You Can Move to ServiceNow Developer, HRSD Developer or Integration Developer, and Later to Technical Consultant or ServiceNow Architect. IT Services Firms and Capability Centres in Hyderabad Hire for These Roles.',
      },
      {
        q: 'What Is the ServiceNow Training Fee in Hyderabad?',
        a: 'Fees Depend on the Batch and Payment Option. Call or WhatsApp +91 90100 09225 for the Current Fees, EMI Options and the Next Batch Date.',
      },
      {
        q: 'Is the ServiceNow Training in Hyderabad Live or Recorded?',
        a: 'Both. Classes Are Live and Instructor-Led, Online or In-Class in Hyderabad, and Every Class Is Recorded so You Can Revise or Catch up. ARA Solutions Is Based in Hyderabad.',
      },
      {
        q: 'What Does ServiceNow Training and Placement in Hyderabad Include?',
        a: 'Alongside the Training You Get Resume and LinkedIn Help, Technical and HR Mock Interviews, and Job Referrals Through ARA’s IT Staffing Clients and Partner Companies Until You Land Your First Offer. Offers Depend on Your Interview Performance.',
      },
      {
        q: 'How Is ServiceNow Masters Different from ServiceNow Admin?',
        a: 'ServiceNow Admin Covers Platform Administration. Masters Adds Development, HRSD and AI, so It Prepares You for a Wider Range of Roles.',
      },
    ],
  },
  {
    slug: 'ai-ml',
    image: '/images/programs/ai-ml.jpg',
    family: 'AI',
    name: 'AI & Machine Learning',
    shortName: 'AI & ML',
    // From the client's page document "AI & Machine Learning" (Nov 2026), written for the keywords chosen on
    // 26 Nov 2026: primary "ai and machine learning course in hyderabad"; secondary "machine learning course
    // in hyderabad", "generative ai course in hyderabad", "ai ml course with placement in hyderabad".
    // Hyderabad is the only location named. "AI courses" belongs to the AI & Data track page, and the AI
    // agents and AI engineering keywords to Agentic AI.
    h1: 'AI and Machine Learning Course in Hyderabad, from ML to Generative AI',
    tagline: 'From Python and Machine Learning to LLMs, RAG and Deployed AI Apps.',
    summary:
      'This AI and Machine Learning Course in Hyderabad Takes You from Python Basics to AI Apps People Can Use. You Train Classic Machine Learning Models, Build a Retrieval-Augmented Generation (RAG) App on a Large Language Model, Fine-Tune and Evaluate a Model, and Deploy It as an API.',
    accent: 'violet',
    prerequisites:
      'Basic Programming Helps, but Python Is Taught from the Essentials. School-Level Maths Is Enough to Start.',
    details: {
      mode: 'Live, Online or In-Class in Hyderabad',
      coding: 'Python Taught from the Basics',
      location: 'Hyderabad',
    },
    highlights: ['Machine Learning + Generative AI', 'LLMs, RAG & Fine-Tuning', 'Placement Support'],
    about: {
      paragraphs: [
        'Our AI and Machine Learning Course in Hyderabad Takes You from Python Basics to Building and Deploying AI Applications. You Learn Classic Machine Learning, Which Predicts Outcomes from Data, and Generative AI with Large Language Models (LLMs), Which Many New AI Roles Now Ask For.',
        'You Train Models with scikit-learn and PyTorch, See How Transformers Work, Build RAG Apps with LangChain and a Vector Database, Fine-Tune and Evaluate a Model, and Deploy It as an API with FastAPI and Docker. Every Module Has a Hands-on Lab, and the Course Builds the Machine Learning and Generative AI Skills Tested in the AWS Machine Learning Engineer and Microsoft AI-103 Exams.',
        'Classes Are Live and Instructor-Led, Online or In-Class in Hyderabad, and Every Class Is Recorded. Placement Support Covers Your Resume and LinkedIn, Mock Interviews and Job Referrals Through ARA’s IT Staffing Clients and Partner Companies. Offers Depend on Your Interview Performance.',
      ],
      whyTitle: 'Why Learn AI and Machine Learning in 2026',
      why: [
        'AI Skills Are Now Asked for Across IT Roles, Not Only in Research Teams.',
        'Generative AI Has Created New Roles, Such as Generative AI Developer and AI Engineer.',
        'Deployed Projects Stand Out: Employers Want Proof That You Can Ship a Model, Not Only Train One.',
      ],
    },
    audience: [
      {
        title: 'Graduates and Freshers',
        text: 'Build AI Skills from Python up, with Projects to Show Employers.',
      },
      {
        title: 'Software Developers',
        text: 'Add Machine Learning and LLM Development to Your Coding Skills.',
      },
      {
        title: 'Data and Analytics Professionals',
        text: 'Move from Reporting into Predictive and Generative AI.',
      },
    ],
    outcomes: [
      'Write Python for Data and AI with NumPy and pandas',
      'Train and Evaluate Machine Learning Models with scikit-learn',
      'Build and Train Neural Networks in PyTorch',
      'Explain How Transformers and Large Language Models Work',
      'Write Prompts That Return Reliable, Structured Output',
      'Build RAG Apps with Embeddings and a Vector Database',
      'Fine-Tune a Model and Check It for Quality, Bias and Hallucinations',
      'Deploy a Model as an API with FastAPI and Docker',
      'Prepare for AWS and Microsoft AI Certification Exams',
    ],
    modules: [
      {
        title: 'Python for AI',
        summary: 'The Python Base Every AI Role Needs: Working with Data and Visualising It.',
        topics: [
          'Python Essentials',
          'NumPy Arrays',
          'pandas DataFrames',
          'Data Visualisation',
          'Jupyter Notebooks',
          'Python for Data Pipelines',
        ],
        lab: 'Clean and Explore a Real Dataset with Pandas.',
      },
      {
        title: 'Machine Learning Foundations',
        summary: 'Train Classic Models for Business Problems and Judge Whether a Model Is Good.',
        topics: [
          'Supervised and Unsupervised Learning',
          'Regression and Classification',
          'Decision Trees and Ensembles',
          'Feature Engineering',
          'scikit-learn Pipelines',
          'Model Evaluation Metrics',
        ],
        lab: 'Train Three Classifiers and Compare Them with Cross-Validation.',
      },
      {
        title: 'Deep Learning and Transformers',
        summary: 'Build Neural Networks with PyTorch and See How Transformers Power Modern AI.',
        topics: [
          'Neural Network Basics',
          'PyTorch Training Loops',
          'CNNs and Sequence Models',
          'Attention and Transformers',
          'Hugging Face Models',
          'Transfer Learning',
        ],
        lab: 'Train a Neural Network in PyTorch and Fine-Tune a Hugging Face Model.',
      },
      {
        title: 'LLMs and Prompt Engineering',
        summary: 'Use Large Language Models Through APIs and Write Prompts That Give Reliable Results.',
        topics: [
          'How LLMs Work',
          'LLM APIs',
          'Prompt Patterns',
          'Structured Outputs',
          'Cost and Latency',
          'Prompt Injection Risks',
        ],
        lab: 'Build a Prompt Library and Get Structured JSON Output from an LLM.',
      },
      {
        title: 'Retrieval-Augmented Generation (RAG)',
        summary: 'Connect LLMs to Company Documents so Answers Are Accurate and Current.',
        topics: [
          'Embeddings',
          'Vector Databases',
          'Chunking and Retrieval',
          'Hybrid Search',
          'RAG Pipelines with LangChain',
          'Evaluating RAG Answers',
        ],
        lab: 'Build a RAG App Over PDFs with a Vector Database.',
      },
      {
        title: 'Fine-Tuning and Evaluation',
        summary: 'Adapt Models to a Specific Task and Measure Quality Before Release.',
        topics: [
          'When to Fine-Tune',
          'Parameter-Efficient Fine-Tuning',
          'Evaluation Datasets',
          'LLM Evaluation Methods',
          'Hallucination Checks',
          'Safety and Bias Checks',
        ],
        lab: 'Fine-Tune a Small Model and Evaluate It on a Test Set.',
      },
      {
        title: 'Building and Deploying AI Apps',
        summary: 'Turn Models into Apps People Can Use, Served as APIs in Containers.',
        topics: [
          'FastAPI Services',
          'Docker',
          'Cloud Deployment Basics',
          'Git Workflows and CI for ML',
          'Monitoring Models in Production',
        ],
        lab: 'Serve a Model with FastAPI in a Docker Container.',
      },
      {
        title: 'Capstone and Career Readiness',
        summary: 'Deliver an End-to-End AI Project and Get Ready for Interviews and Exams.',
        topics: [
          'Capstone Project',
          'Portfolio on GitHub',
          'Certification Practice Questions',
          'AI Interview Questions and Case Studies',
          'Technical and HR Mock Interviews',
        ],
        lab: 'Present Your Capstone and Publish It on GitHub.',
      },
    ],
    tools: [
      'Python',
      'NumPy',
      'pandas',
      'Jupyter',
      'scikit-learn',
      'PyTorch',
      'Hugging Face',
      'LLM APIs',
      'LangChain',
      'Vector Databases',
      'FastAPI',
      'Docker',
      'Git',
    ],
    skills: [
      'Python, NumPy and pandas',
      'Machine Learning with scikit-learn',
      'Deep Learning with PyTorch',
      'Transformers and Hugging Face',
      'Prompt Engineering',
      'RAG and Vector Databases',
      'Fine-Tuning',
      'Model Evaluation',
      'FastAPI and Docker',
      'Git and GitHub',
    ],
    projects: [
      {
        title: 'Document Q&A Assistant',
        problem: 'Staff Waste Hours Searching Long Documents for Answers.',
        text: 'Build a RAG App That Answers Questions from Company PDFs and Cites Its Sources.',
        result: 'An Assistant That Answers Questions from Company PDFs, with the Source for Every Answer.',
        stack: ['LangChain', 'Vector Database', 'LLM API'],
      },
      {
        title: 'Support-Ticket Summariser',
        problem: 'Support Teams Read Every Ticket in Full Before Acting.',
        text: 'Fine-Tune and Evaluate a Model That Summarises and Tags Support Tickets.',
        result:
          'A Model That Summarises and Tags Tickets Automatically, with Its Quality Measured on a Test Set.',
        stack: ['Hugging Face', 'PyTorch', 'Evaluation'],
      },
      {
        title: 'Resume Screening Model',
        problem: 'Recruiters Screen Hundreds of Resumes by Hand.',
        text: 'Train a Model That Ranks Resumes for a Role, Check It for Bias and Deploy It as an API.',
        result: 'A Screening Model That Ranks Resumes, with Bias Checks, Served as an API.',
        stack: ['scikit-learn', 'FastAPI', 'Docker'],
      },
    ],
    capstone:
      'Build and Deploy an End-to-End AI Application for a Real Business Problem, Combining Machine Learning or LLMs with a Clean API, Evaluation and Documentation.',
    certificationIntro:
      'AWS, Microsoft and Google Cloud Run These Exams. The Course Teaches the Machine Learning and Generative AI Skills They Test, with Practice Questions in Module 8. Each Exam Also Tests the Provider’s Own Cloud Services, Such as Amazon SageMaker AI or Microsoft Foundry, so Plan Extra Hands-on Practice on That Platform. You Register and Pay for Each Exam with the Provider.',
    certifications: [
      {
        name: 'AWS Certified Machine Learning Engineer – Associate',
        note: 'Shows You Can Build, Deploy and Monitor Machine Learning on AWS. Modules 2 to 7 Cover the ML Skills It Tests. AWS Is Moving the Exam to a New Version (MLA-C02), in Beta from September 2026, and Recommends at Least a Year of Hands-on Experience with Amazon SageMaker AI.',
      },
      {
        name: 'Microsoft Certified: Azure AI Apps and Agents Developer Associate (AI-103)',
        note: 'Shows You Can Build Generative AI Apps and Agents on Azure with Microsoft Foundry. Modules 4 to 7 Cover the LLM, RAG and Evaluation Skills; the Exam Also Covers Azure Vision, Speech and Document Services. It Took Over from AI-102, Which Microsoft Retired on 30 June 2026.',
      },
      {
        name: 'Google Cloud Professional Machine Learning Engineer',
        note: 'A Next Step Once You Have Work Experience. Google Recommends 3+ Years of Industry Experience, Including a Year or More Designing and Managing Solutions on Google Cloud.',
      },
    ],
    roles: [
      { title: 'AI Engineer', text: 'Builds and Deploys AI Features and Apps.', level: 'Junior to Mid' },
      {
        title: 'Generative AI Developer',
        text: 'Builds LLM, RAG and Prompt-Based Apps.',
        level: 'Junior to Mid',
      },
      { title: 'Machine Learning Engineer', text: 'Trains, Deploys and Monitors ML Models.', level: 'Mid' },
      {
        title: 'Data Scientist',
        text: 'Builds Models That Answer Business Questions.',
        level: 'Junior to Mid',
      },
      { title: 'AI Application Developer', text: 'Adds AI to Web and Business Apps.', level: 'Junior' },
      { title: 'NLP Engineer', text: 'Builds Language Models and Text AI.', level: 'Mid' },
      { title: 'MLOps Engineer', text: 'Automates Model Deployment and Monitoring.', level: 'Mid' },
    ],
    careers: {
      salaries: [
        { role: 'AI Engineer', experience: '0 to 6 Years', pay: '₹3.5 L to ₹33 L' },
        { role: 'ML Engineer', experience: 'Varies', pay: '₹3.6 L to ₹29 L' },
        { role: 'Data Scientist', experience: '1 to 8 Years', pay: '₹3.8 L to ₹27.9 L' },
      ],
      salaryNote:
        'Annual Salary Ranges from AmbitionBox (Accessed November 2026). Actual Pay Depends on the Company, City, Skills and Experience.',
      path: [
        {
          stage: 'Start (0 to 2 Years)',
          roles: 'AI Application Developer, Junior ML Engineer, Generative AI Developer',
        },
        { stage: 'Grow (2 to 5 Years)', roles: 'AI Engineer, ML Engineer, NLP Engineer' },
        { stage: 'Lead (5+ Years)', roles: 'Senior AI Engineer, AI Architect, MLOps Lead' },
      ],
    },
    faqs: [
      {
        q: 'What Is the AI & ML Course Syllabus?',
        a: 'Eight Modules: Python for AI, Machine Learning Foundations, Deep Learning and Transformers, LLMs and Prompt Engineering, Retrieval-Augmented Generation (RAG), Fine-Tuning and Evaluation, Building and Deploying AI Apps, Then a Capstone with Career Readiness. Every Module Has a Hands-on Lab.',
      },
      {
        q: 'Is This AI & ML Course in Hyderabad Suitable for Freshers?',
        a: 'Yes. Python Is Taught from the Essentials, School-Level Maths Is Enough to Start, and You Do Not Need a Computer Science Degree: Graduates from Science, Commerce and Engineering Join. Basic Programming Helps, and Regular Practice Matters Most.',
      },
      {
        q: 'Do I Need Maths to Learn AI?',
        a: 'School-Level Maths Is Enough to Start. The Course Explains the Maths Behind Each Model in Plain Terms as You Need It, with the Focus on Using Models Well Rather Than on Proofs.',
      },
      {
        q: 'What Is the Difference Between Machine Learning and Generative AI?',
        a: 'Machine Learning Predicts or Classifies from Data, for Example Whether a Customer Will Leave. Generative AI Creates New Text, Images or Code Using Models Such as Large Language Models. This Course Teaches Both, in That Order.',
      },
      {
        q: 'Does This Course Cover Generative AI and LLMs?',
        a: 'Yes. After a Module on Transformers, Three Modules Cover Generative AI: LLMs and Prompt Engineering, RAG, and Fine-Tuning and Evaluation. So It Works as a Generative AI Course in Hyderabad That Also Teaches the Machine Learning Underneath.',
      },
      {
        q: 'What Is RAG in AI?',
        a: 'Retrieval-Augmented Generation (RAG) Gives a Large Language Model the Relevant Documents at Question Time, so Its Answers Are Accurate, Current and Based on Your Own Data. You Build a RAG App with LangChain and a Vector Database in Module 5.',
      },
      {
        q: 'What Is Fine-Tuning?',
        a: 'Training an Existing Model Further on Your Own Examples so It Performs Better on a Specific Task. In Module 6 You Fine-Tune a Small Model and Evaluate It on a Test Set.',
      },
      {
        q: 'Which Certifications Does the AI & ML Course Prepare Me For?',
        a: 'AWS Certified Machine Learning Engineer – Associate and Microsoft Certified: Azure AI Apps and Agents Developer Associate (AI-103), with Google Cloud Professional Machine Learning Engineer as a Next Step. Each Exam Also Tests the Provider’s Own Cloud Services, so You Add Hands-on Practice on AWS or Azure, Then Register and Pay for the Exam with the Provider.',
      },
      {
        q: 'Should I Choose AI & ML or Agentic AI Engineering?',
        a: 'Start with AI & ML for the Foundations: Machine Learning, LLMs, RAG and Deployment. Agentic AI Engineering Builds on Them to Create AI Agents That Plan, Use Tools and Work Together.',
      },
      {
        q: 'Will I Deploy the AI Apps I Build?',
        a: 'Yes. You Serve Models as APIs with FastAPI and Docker in Module 7, and You Deploy Your Capstone and Publish It on GitHub.',
      },
      {
        q: 'What Projects Will I Build in the AI & ML Course?',
        a: 'A Document Q&A Assistant Built with RAG, a Support-Ticket Summariser You Fine-Tune and Evaluate, and a Resume Screening Model with Bias Checks, Served as an API. A Capstone Brings the Skills Together in One Deployed Application.',
      },
      {
        q: 'What Jobs Can I Get After an AI and Machine Learning Course?',
        a: 'Freshers Usually Start as AI Application Developers, Generative AI Developers or Junior ML Engineers. With Experience You Can Move to AI Engineer, ML Engineer or NLP Engineer, and Later to Senior AI Engineer, AI Architect or MLOps Lead.',
      },
      {
        q: 'What Is the AI and Machine Learning Course Fee in Hyderabad?',
        a: 'Fees Depend on the Batch and Payment Option. Call or WhatsApp +91 90100 09225 for the Current Fees, EMI Options and the Next Batch Date.',
      },
      {
        q: 'Is the AI and Machine Learning Course in Hyderabad Live or Recorded?',
        a: 'Both. Classes Are Live and Instructor-Led, Online or In-Class in Hyderabad, and Every Class Is Recorded so You Can Revise or Catch up. ARA Solutions Is Based in Hyderabad.',
      },
      {
        q: 'Is There Placement Support with This AI & ML Course in Hyderabad?',
        a: 'Yes. You Get Resume and LinkedIn Help, Technical and HR Mock Interviews, and Job Referrals Through ARA’s IT Staffing Clients and Partner Companies Until You Land Your First Offer. Offers Depend on Your Interview Performance.',
      },
    ],
  },
  {
    slug: 'agentic-ai',
    image: '/images/programs/agentic-ai.jpg',
    family: 'AI',
    name: 'Agentic AI Engineering',
    shortName: 'Agentic AI',
    // From the client's page document "Agentic AI Engineering" (Nov 2026), written for the keywords chosen on
    // 26 Nov 2026: primary "agentic ai course in hyderabad"; secondary "ai agents course", "ai engineering
    // course", "agentic ai course with placement in hyderabad". Hyderabad is the only location named.
    // Generative AI, LLM and RAG course keywords belong to AI & ML, and "AI courses" to the AI & Data track
    // page.
    h1: 'Agentic AI Course in Hyderabad: AI Agents, MCP and Multi-Agent Systems',
    tagline: 'Build AI Agents That Plan, Use Tools and Work Together, Safely and in Production.',
    summary:
      'This Agentic AI Course in Hyderabad Teaches You to Build AI Agents That Plan Steps, Use Tools and Finish Real Tasks. Your Agents Call Real Systems Through the Model Context Protocol (MCP), Remember Context, Work as a Team, Pass Evaluation and Guardrail Checks and Run as Production Services.',
    accent: 'rose',
    prerequisites:
      'Basic Python Needed. The AI & Machine Learning Course, or Similar Experience with LLMs, Is Recommended.',
    details: {
      mode: 'Live, Online or In-Class in Hyderabad',
      coding: 'Python Required (Basic Level)',
      location: 'Hyderabad',
    },
    highlights: ['Agents, Tools & MCP', 'LangGraph, CrewAI & Multi-Agent', 'Placement Support'],
    about: {
      paragraphs: [
        'Our Agentic AI Course in Hyderabad, Agentic AI Engineering, Is an AI Engineering Course Built Around AI Agents That Plan, Use Tools and Complete Real Tasks. Agents Go Beyond Chatbots: They Read Data, Call APIs, Take Actions and Work Together, so Companies That Build Them Need Engineers Who Can Make Them Safe and Reliable.',
        'You Learn Agent Design, Tools and the Model Context Protocol (MCP), Memory and Retrieval, LangGraph and CrewAI, Multi-Agent Systems, Evaluation, Guardrails and Observability, and How to Deploy Agents as Reliable Services. Every Module Has a Hands-on Lab, and the Course Covers the Agent, RAG and Guardrail Skills Tested in the AWS Generative AI Developer – Professional and Microsoft AI-103 Exams.',
        'Classes Are Live and Instructor-Led, Online or In-Class in Hyderabad, and Every Class Is Recorded. Placement Support Covers Your Resume and LinkedIn, Mock Interviews and Job Referrals Through ARA’s IT Staffing Clients and Partner Companies. Offers Depend on Your Interview Performance.',
      ],
      whyTitle: 'Why Learn Agentic AI in 2026',
      why: [
        'Agents Are the Step After Chatbots: They Carry Out Tasks, Not Only Answer Questions.',
        'MCP Is Now an Open Standard for Connecting Agents to Tools, Run by the Agentic AI Foundation Under the Linux Foundation.',
        'Building Agents That Are Safe to Run Takes Engineering: Evaluation, Guardrails and Monitoring Matter as Much as the Model.',
      ],
    },
    audience: [
      {
        title: 'Software Developers',
        text: 'Move into AI Engineering by Building Agents on Top of the Code You Already Write.',
      },
      {
        title: 'AI and ML Engineers',
        text: 'Go Beyond Models to Agents That Take Actions.',
      },
      {
        title: 'Automation and RPA Professionals',
        text: 'Upgrade Rule-Based Automation to AI Agents.',
      },
    ],
    outcomes: [
      'Explain How Agents Reason, Plan and Act, and When Not to Use One',
      'Give Agents Tools Through Function Calling and REST APIs',
      'Build an MCP Server and Connect Agents to It',
      'Add Memory and RAG so Agents Remember and Look Things Up',
      'Build Agents with LangGraph and CrewAI, and Choose Between Frameworks',
      'Design Multi-Agent Systems with Handoffs and Human Approval Steps',
      'Test Agents with Evaluations, Guardrails, Tracing and Red-Teaming',
      'Deploy Agents as FastAPI Services in Docker',
      'Prepare for AWS and Microsoft Generative AI Certification Exams',
    ],
    modules: [
      {
        title: 'Agent Foundations',
        summary: 'What Makes an Agent Different from a Chatbot: Goals, Planning and Actions.',
        topics: [
          'LLMs and Agents',
          'Reasoning and Planning Patterns',
          'Function Calling',
          'Agent Loops',
          'Agent Design Patterns',
          'When Not to Use Agents',
        ],
        lab: 'Build a Simple Agent Loop with Function Calling.',
      },
      {
        title: 'Tools, APIs and MCP',
        summary: 'Give Agents Real Abilities Through APIs and Model Context Protocol Servers.',
        topics: [
          'Tool Design',
          'Calling REST APIs',
          'Model Context Protocol (MCP)',
          'Building an MCP Server',
          'Tool Security and Permissions',
        ],
        lab: 'Build an MCP Server and Connect an Agent to It.',
      },
      {
        title: 'Memory and Knowledge',
        summary: 'Help Agents Remember and Look Things Up.',
        topics: [
          'Short- and Long-Term Memory',
          'RAG for Agents',
          'Vector Databases',
          'Knowledge Graph Basics',
          'Context Management',
          'Memory Privacy',
        ],
        lab: 'Add Memory and RAG to an Agent.',
      },
      {
        title: 'Agent Frameworks',
        summary: 'Build Agents with Popular Frameworks and Provider SDKs.',
        topics: [
          'LangGraph',
          'CrewAI',
          'Provider Agent SDKs',
          'State and Control Flow',
          'Choosing a Framework: The Trade-Offs',
        ],
        lab: 'Build the Same Agent in LangGraph and CrewAI and Compare Them.',
      },
      {
        title: 'Multi-Agent Systems',
        summary: 'Design Teams of Agents That Share Work.',
        topics: [
          'Orchestrator and Worker Patterns',
          'Agent Handoffs and Handoff Protocols',
          'Shared State',
          'Human-in-the-Loop Approvals',
          'Failure Handling',
        ],
        lab: 'Build a Planner-Worker Multi-Agent System with a Human Approval Step.',
      },
      {
        title: 'Evaluation, Guardrails and Observability',
        summary: 'Make Agents Safe and Measurable.',
        topics: [
          'Agent Evaluation Methods',
          'Guardrails and Policies',
          'Prompt Injection Defence',
          'Tracing and Observability Tools',
          'Red-Teaming Agents',
          'Cost Control',
        ],
        lab: 'Add Evaluation Tests, Guardrails and Tracing to an Agent.',
      },
      {
        title: 'Deploying Agents',
        summary: 'Ship Agents as Reliable Services.',
        topics: [
          'FastAPI Services',
          'Docker',
          'Queues and Long-Running Tasks',
          'Secrets and Access',
          'Rate Limits and Retries',
          'Monitoring in Production',
        ],
        lab: 'Deploy an Agent as a FastAPI Service in Docker.',
      },
      {
        title: 'Capstone and Career Readiness',
        summary: 'Deliver a Production-Style Agent and Get Ready for Interviews and Exams.',
        topics: [
          'Capstone Agent',
          'Portfolio and Demo',
          'Certification Practice Questions',
          'Agentic AI Interview Questions',
          'Agent System Design Interviews',
          'Mock Interviews',
        ],
        lab: 'Demo Your Capstone Agent and Publish It on GitHub.',
      },
    ],
    tools: [
      'Python',
      'LLM APIs',
      'LangGraph',
      'CrewAI',
      'Model Context Protocol (MCP)',
      'Vector Databases',
      'FastAPI',
      'Docker',
      'Observability Tools',
      'Git',
    ],
    skills: [
      'Agent Design',
      'Function Calling',
      'Model Context Protocol (MCP)',
      'Memory and Retrieval',
      'LangGraph',
      'CrewAI',
      'Multi-Agent Systems',
      'Evaluation and Guardrails',
      'Observability',
      'Deploying Agents',
    ],
    projects: [
      {
        title: 'Research Agent',
        problem: 'Analysts Spend Days Collecting and Summarising Research.',
        text: 'Build an Agent That Searches, Reads Sources and Writes a Cited Report.',
        result: 'An Agent That Researches a Topic and Writes a Report with Its Sources Cited.',
        stack: ['LangGraph', 'LLM API', 'Tool Calling'],
      },
      {
        title: 'Multi-Agent Support Desk',
        problem: 'Support Teams Are Overwhelmed by Ticket Volume.',
        text: 'Build a Team of Agents That Triage, Answer and Escalate Support Tickets, Using RAG to Find Answers.',
        result: 'A Team of Agents That Triage, Answer and Escalate Tickets.',
        stack: ['CrewAI', 'RAG', 'Multi-Agent'],
      },
      {
        title: 'Operations Agent with MCP',
        problem: 'Operations Teams Repeat the Same System Tasks Every Day.',
        text: 'Build an Agent That Acts on Business Systems Through MCP Servers, with Guardrails on What It May Do.',
        result: 'An Agent That Handles Routine System Tasks Through MCP, Within Guardrails.',
        stack: ['MCP', 'FastAPI', 'Guardrails'],
      },
    ],
    capstone:
      'Design, Build and Deploy a Production-Style Agentic System for a Business Process, with Tools, Memory, Evaluation, Guardrails and Monitoring.',
    certificationIntro:
      'AWS, Microsoft and NVIDIA Run These Exams. The Course Teaches the Agent, RAG, Evaluation and Guardrail Skills They Test, Using Open Tools, with Practice Questions in Module 8. The AWS and Microsoft Exams Test Those Skills on Their Own Platforms, Amazon Bedrock and Microsoft Foundry, so Plan Extra Hands-on Practice There. You Register and Pay for Each Exam with the Provider.',
    certifications: [
      {
        name: 'AWS Certified Generative AI Developer – Professional (AIP-C01)',
        note: 'Shows You Can Put Generative AI, Including RAG and Agents, into Production on AWS. It Is a Professional-Level Exam: AWS Recommends 2+ Years of Building Production Applications and a Year of Hands-on Generative AI Work First.',
      },
      {
        name: 'Microsoft Certified: Azure AI Apps and Agents Developer Associate (AI-103)',
        note: 'Shows You Can Build AI Apps and Agents on Azure with Microsoft Foundry. Modules 1 to 6 Cover the Agent, RAG and Responsible AI Skills; the Exam Also Covers Azure Vision, Speech and Document Services.',
      },
      {
        name: 'NVIDIA-Certified Associate: Generative AI LLMs (NCA-GENL)',
        note: 'A Next Step That Shows You Understand How LLM Applications Are Built and Evaluated. NVIDIA Asks for a Basic Understanding of Generative AI and LLMs.',
      },
    ],
    roles: [
      { title: 'Agentic AI Engineer', text: 'Builds AI Agents and Agentic Workflows.', level: 'Mid' },
      {
        title: 'AI Automation Engineer',
        text: 'Automates Business Processes with AI Agents.',
        level: 'Junior to Mid',
      },
      { title: 'AI Solutions Engineer', text: 'Designs AI Solutions for Clients.', level: 'Mid' },
      { title: 'LLM Application Developer', text: 'Builds LLM-Powered Apps.', level: 'Junior to Mid' },
      { title: 'Generative AI Developer', text: 'Builds Generative AI Features.', level: 'Junior to Mid' },
      {
        title: 'AI Platform Engineer',
        text: 'Runs the Infrastructure Agents Depend On.',
        level: 'Mid to Senior',
      },
    ],
    careers: {
      salaries: [
        { role: 'AI Engineer', experience: '0 to 6 Years', pay: '₹3.5 L to ₹33 L' },
        { role: 'ML Engineer', experience: 'Varies', pay: '₹3.6 L to ₹29 L' },
      ],
      salaryNote:
        'Annual Salary Ranges for AI and ML Engineer Roles in General, from AmbitionBox (Accessed November 2026). Actual Pay Depends on the Company, City, Skills and Experience.',
      path: [
        {
          stage: 'Start (with Python and LLM Basics)',
          roles: 'AI Automation Engineer, LLM Application Developer',
        },
        { stage: 'Grow (2 to 5 Years)', roles: 'Agentic AI Engineer, AI Solutions Engineer' },
        { stage: 'Lead (5+ Years)', roles: 'AI Platform Lead, AI Architect' },
      ],
    },
    faqs: [
      {
        q: 'What Is an AI Agent?',
        a: 'An AI System That Takes a Goal, Plans the Steps, Uses Tools and Completes the Task, Rather Than Only Answering Questions. In This AI Agents Course You Build Three of Them, Plus a Capstone Agent.',
      },
      {
        q: 'What Is the Difference Between Agentic AI and Generative AI?',
        a: 'Generative AI Creates Content Such as Text, Images or Code. Agentic AI Uses Generative Models to Plan and Take Actions Towards a Goal: An Agent Reads Data, Calls Tools and Checks Its Own Results.',
      },
      {
        q: 'What Is MCP (Model Context Protocol)?',
        a: 'An Open Standard for Connecting AI Agents to Tools and Data Sources. Anthropic Released It in 2024, and It Is Now Run by the Agentic AI Foundation Under the Linux Foundation. You Build an MCP Server and Connect an Agent to It in Module 2.',
      },
      {
        q: 'What Is the Agentic AI Course Syllabus?',
        a: 'Eight Modules: Agent Foundations; Tools, APIs and MCP; Memory and Knowledge; Agent Frameworks (LangGraph and CrewAI); Multi-Agent Systems; Evaluation, Guardrails and Observability; Deploying Agents; Then a Capstone with Career Readiness. Every Module Has a Hands-on Lab.',
      },
      {
        q: 'Which Agent Frameworks Does the Course Teach?',
        a: 'LangGraph for Graph-Based Agents with State and Control Flow, and CrewAI for Role-Based Teams of Agents, Plus an Introduction to Provider Agent SDKs. You Build the Same Agent in LangGraph and CrewAI and Compare Them.',
      },
      {
        q: 'What Is a Multi-Agent System?',
        a: 'Several Agents with Different Roles Working Together, for Example One That Plans and Others That Carry Out Tasks. Module 5 Covers Orchestrator and Worker Patterns, Handoffs, Shared State and Human Approval Steps.',
      },
      {
        q: 'What Are Guardrails for AI Agents?',
        a: 'Rules and Checks That Stop an Agent from Taking Unsafe Actions or Giving Harmful Answers, Such as Limits on Which Tools It May Use and Checks for Prompt Injection. Module 6 Covers Guardrails with Evaluation, Tracing and Red-Teaming.',
      },
      {
        q: 'Do I Need to Know Machine Learning Before Agentic AI Engineering?',
        a: 'You Need Basic Python, and LLM Knowledge Helps. The AI & Machine Learning Course, or Similar Experience with LLM APIs and RAG, Is a Good First Step. You Do Not Need to Train Models Yourself.',
      },
      {
        q: 'Which Certifications Does the Agentic AI Course Prepare Me For?',
        a: 'AWS Certified Generative AI Developer – Professional (AIP-C01) and Microsoft Certified: Azure AI Apps and Agents Developer Associate (AI-103), with NVIDIA’s Generative AI LLMs Associate Certification as a Next Step. AWS Recommends 2+ Years of Building Production Applications Before Its Professional Exam. You Register and Pay for Each Exam with the Provider.',
      },
      {
        q: 'What Projects Will I Build in Agentic AI Engineering?',
        a: 'A Research Agent That Writes Cited Reports, a Multi-Agent Support Desk That Triages, Answers and Escalates Tickets, and an Operations Agent That Works on Business Systems Through MCP. A Capstone Brings Them Together in One Deployed Agentic System.',
      },
      {
        q: 'What Agentic AI Jobs Can I Apply For?',
        a: 'Developers with Python and LLM Basics Usually Start as AI Automation Engineers or LLM Application Developers. With Experience They Move into Agentic AI Engineer and AI Solutions Engineer Roles, and Later into AI Platform Lead or AI Architect Roles.',
      },
      {
        q: 'How Is This Course Different from Salesforce FDE or ServiceNow FDSE?',
        a: 'Those Courses Build AI Agents Inside One Platform: Agentforce on Salesforce, or AI Agent Studio on ServiceNow. This Course Builds Agents with Open Tools Such as LangGraph, CrewAI and MCP That Work Across Any System.',
      },
      {
        q: 'What Is the Agentic AI Course Fee in Hyderabad?',
        a: 'Fees Depend on the Batch and Payment Option. Call or WhatsApp +91 90100 09225 for the Current Fees, EMI Options and the Next Batch Date.',
      },
      {
        q: 'Is the Agentic AI Course in Hyderabad Live or Recorded?',
        a: 'Both. Classes Are Live and Instructor-Led, Online or In-Class in Hyderabad, and Every Class Is Recorded so You Can Revise or Catch up. ARA Solutions Is Based in Hyderabad.',
      },
      {
        q: 'Does the Agentic AI Course in Hyderabad Include Placement Support?',
        a: 'Yes. You Get Resume and LinkedIn Help, Technical and HR Mock Interviews, and Job Referrals Through ARA’s IT Staffing Clients and Partner Companies Until You Land Your First Offer. Offers Depend on Your Interview Performance.',
      },
    ],
  },
  {
    slug: 'cybersecurity',
    image: '/images/programs/cybersecurity.webp',
    family: 'Security',
    name: 'Cybersecurity Training & Placement',
    shortName: 'Cybersecurity',
    // From the client's page document "Cybersecurity" (Nov 2026), written for the keywords chosen on 26 Nov 2026:
    // primary "cyber security course in hyderabad"; secondary "cyber security course in hyderabad with placement",
    // "soc analyst course in hyderabad", "comptia security+ training in hyderabad". The site has no Cybersecurity
    // overview page, so this page owns the broad cyber security keywords. CompTIA launched Security+ SY0-801 on
    // 17 Nov 2026 (SY0-701 retires in English on 11 Jun 2027); "Azure Entra ID" is Microsoft Entra ID.
    h1: 'Cybersecurity Course in Hyderabad with Placement Support',
    tagline: 'Detect, Investigate and Stop Attacks: Network, Cloud, Identity and SOC Skills.',
    summary:
      'A Cybersecurity Analyst in a Security Operations Centre (SOC) Watches a Company’s Systems for Attacks and Helps Stop Them Before Damage Is Done. This Cybersecurity Course in Hyderabad Trains You for That Work: You Triage Alerts in a SIEM, Review a Cloud Account for Risks, Run a Vulnerability Assessment and Handle an Incident from Detection to Report.',
    accent: 'amber',
    prerequisites: 'No Security Experience Needed. Basic Networking and Computer Skills Help.',
    details: {
      mode: 'Live, Online or In-Class in Hyderabad',
      coding: 'No Coding Needed',
      location: 'Hyderabad',
    },
    highlights: ['SOC, SIEM & Incident Response', 'Security+, SC-200 & CC Prep', 'Placement Support'],
    about: {
      paragraphs: [
        'Our Cybersecurity Course Prepares You for Security Operations Roles That Protect Companies from Attacks. You Learn How Attacks Work, How to Detect Them in a SIEM and How to Respond, with a Focus on the Defensive (Blue Team) Skills That SOC Analysts Use Every Day.',
        'You Cover Security Fundamentals, Network and Cloud Security, Identity and Access Management, SIEM and SOC Operations with Splunk and Microsoft Sentinel, Vulnerability Management and Incident Response. Every Module Has a Hands-on Lab, and the Course Prepares You for CompTIA Security+, Microsoft SC-200 and ISC2 Certified in Cybersecurity (CC).',
        'Classes Are Live and Instructor-Led, Online or In-Class in Hyderabad, and Every Class Is Recorded. Placement Support Covers Your Resume and LinkedIn, Mock Interviews and Job Referrals Through ARA’s IT Staffing Clients and Partner Companies. Offers Depend on Your Interview Performance.',
      ],
      whyTitle: 'Why Learn Cybersecurity in 2026',
      why: [
        'Every Organisation That Runs on IT Needs Security, from Banks to Startups.',
        'SOC Analyst Is a Clear Entry Role, with a Path to L2, L3 and Security Engineering.',
        'Recognised Certifications Such as CompTIA Security+ Can Help Freshers Get Shortlisted.',
      ],
    },
    audience: [
      {
        title: 'Freshers and Graduates',
        text: 'Start in Security Through a Clear Entry Role: SOC Analyst L1.',
      },
      {
        title: 'Network and System Administrators',
        text: 'Move into Security with the Infrastructure Knowledge You Already Have.',
      },
      {
        title: 'IT Support Professionals',
        text: 'Use Your Troubleshooting Skills in Security Operations.',
      },
    ],
    outcomes: [
      'Explain Common Attacks and the Security Controls That Stop Them',
      'Analyse Network Traffic with Wireshark and Secure Networks with Firewalls and Segmentation',
      'Find and Fix Misconfigurations in AWS and Azure Accounts',
      'Enforce MFA and Least Privilege with AWS IAM and Microsoft Entra ID',
      'Triage Alerts and Write Detections in Splunk and Microsoft Sentinel',
      'Scan for Vulnerabilities with Nessus and Qualys and Prioritise Them by Risk',
      'Run an Incident Response Playbook from Detection to Report',
      'Prepare for CompTIA Security+, Microsoft SC-200 and ISC2 CC',
    ],
    modules: [
      {
        title: 'Security Fundamentals',
        summary: 'How Attacks Work and How Companies Defend Against Them.',
        topics: [
          'CIA Triad and Security Controls',
          'Threats, Vulnerabilities and Risk',
          'Common Attack Types',
          'Cryptography Basics',
          'Security Frameworks: An Overview',
          'Security Policies',
        ],
        lab: 'Map Common Attacks to the Controls That Stop Them.',
      },
      {
        title: 'Network Security',
        summary: 'Secure the Network and Read Its Traffic.',
        topics: [
          'Networking Refresher: TCP/IP and DNS',
          'Firewalls and Segmentation',
          'VPNs and Secure Access',
          'Traffic Analysis with Wireshark',
          'Attack Vectors on Networks',
          'Zero Trust Basics',
        ],
        lab: 'Capture and Analyse Network Traffic with Wireshark.',
      },
      {
        title: 'Cloud Security',
        summary: 'Secure AWS and Azure Accounts.',
        topics: [
          'The Shared Responsibility Model',
          'AWS and Azure Security Basics',
          'Common Cloud Misconfigurations',
          'Logging and Monitoring in the Cloud',
          'Cloud Security Posture',
        ],
        lab: 'Find Misconfigurations in a Lab AWS Account.',
      },
      {
        title: 'Identity and Access Management',
        summary: 'Control Who Can Access What.',
        topics: [
          'Authentication and MFA',
          'AWS IAM and Microsoft Entra ID',
          'Least Privilege',
          'Privileged Access',
          'Identity Attacks and Threats',
        ],
        lab: 'Enforce MFA and Least Privilege in Microsoft Entra ID.',
      },
      {
        title: 'SIEM and Security Monitoring',
        summary: 'Work as a SOC Analyst: Monitor and Triage Alerts.',
        topics: [
          'SOC Roles and Workflow',
          'Splunk Searches (SPL)',
          'Microsoft Sentinel and KQL Queries',
          'Alert Triage',
          'Threat Intelligence Basics',
          'MITRE ATT&CK',
        ],
        lab: 'Triage Alerts and Write Detections in Splunk and Microsoft Sentinel.',
      },
      {
        title: 'Vulnerability Management',
        summary: 'Find and Fix Weaknesses Before Attackers Do.',
        topics: [
          'Vulnerability Scanning with Nessus and Qualys',
          'CVSS Scoring',
          'Risk-Based Prioritisation',
          'Patch Management',
          'Vulnerability Reporting',
        ],
        lab: 'Scan a Lab Network with Nessus and Prioritise the Findings.',
      },
      {
        title: 'Incident Response',
        summary: 'Handle Incidents from Detection to Lessons Learned.',
        topics: [
          'The Incident Response Lifecycle',
          'Playbooks',
          'Linux Forensics Basics',
          'Evidence Handling',
          'Containment and Recovery',
          'Incident Reports',
        ],
        lab: 'Run an Incident Response Playbook on a Simulated Attack.',
      },
      {
        title: 'Certification and Career Readiness',
        summary: 'Prepare for Your Certification Exams and SOC Interviews.',
        topics: [
          'CompTIA Security+ Practice Tests',
          'SC-200 Practice Tests',
          'SOC Interview Questions and Scenarios',
          'Resume and LinkedIn',
          'Mock Interviews',
        ],
        lab: 'Take Timed Security+ and SC-200 Practice Tests.',
      },
    ],
    tools: [
      'Splunk',
      'Microsoft Sentinel',
      'Qualys',
      'Nessus',
      'AWS IAM',
      'Microsoft Entra ID',
      'Wireshark',
      'Linux',
    ],
    skills: [
      'Security Fundamentals',
      'Network Security',
      'Cloud Security (AWS and Azure)',
      'Identity and Access Management',
      'SIEM: Splunk and Sentinel',
      'Alert Triage',
      'Vulnerability Management',
      'Incident Response',
      'Linux Basics',
      'Security Reporting',
    ],
    projects: [
      {
        title: 'SOC Alert Triage',
        problem: 'A SOC Receives Hundreds of Alerts and Cannot Tell Which Ones Matter.',
        text: 'Investigate and Triage Alerts in a SIEM, Separate Real Threats from Noise and Write up Your Findings.',
        result: 'Triaged Alerts with Clear Write-Ups and Escalations.',
        stack: ['Splunk', 'Microsoft Sentinel'],
      },
      {
        title: 'Cloud Security Review',
        problem: 'A Company’s Cloud Account Has Risky Settings Nobody Has Checked.',
        text: 'Review an AWS Account for Misconfigurations and Risky IAM Permissions, and Recommend Fixes.',
        result: 'A Cloud Security Review with Prioritised Fixes.',
        stack: ['AWS IAM', 'Cloud Logs'],
      },
      {
        title: 'Vulnerability Assessment',
        problem: 'A Network Has Never Been Tested for Weaknesses.',
        text: 'Scan a Lab Network, Prioritise the Findings by Risk and Write a Report.',
        result: 'A Vulnerability Report with a Remediation Plan.',
        stack: ['Nessus', 'Qualys'],
      },
    ],
    capstone:
      'Act as the SOC Team for a Simulated Company: Monitor, Detect, Investigate and Respond to an Attack, Then Write the Incident Report and Lessons Learned.',
    certificationIntro:
      'CompTIA, Microsoft and ISC2 Run Their Own Exams. This Course Prepares You for the First Three Below: You Book and Pay for Each Exam with the Vendor. CompTIA Launched a New Security+ Exam, SY0-801, on 17 November 2026, and the English SY0-701 Exam Stays Available Until 11 June 2027. An Advisor Can Help You Choose the Version and the Order.',
    certifications: [
      {
        name: 'CompTIA Security+ (SY0-701 / SY0-801)',
        note: 'Shows You Know the Core Security Skills Employers Expect. Covered by Modules 1 to 7, with Practice Tests in Module 8. There Is No Formal Prerequisite; CompTIA Recommends About Two Years of Hands-on Experience.',
      },
      {
        name: 'Microsoft Certified: Security Operations Analyst Associate (SC-200)',
        note: 'Shows You Can Detect and Respond to Threats with Microsoft Tools. Microsoft Sentinel and Entra ID Are Covered in Modules 4, 5 and 7, with Practice Tests in Module 8. The Exam Also Tests Microsoft Defender XDR, Which Needs Extra Study Beyond This Syllabus.',
      },
      {
        name: 'ISC2 Certified in Cybersecurity (CC)',
        note: 'An Entry-Level Certification with No Work Experience Required. Its Domains (Security Principles, Governance, Identity, Network and Cloud Security, and Security Operations) Are Covered by Modules 1 to 7. ISC2’S Free Exam Offer Closed to New Learners in May 2026.',
      },
      {
        name: 'CompTIA Cybersecurity Analyst, CySA+ (CS0-004)',
        note: 'A Next Step Once You Work in a SOC. CompTIA Recommends About Four Years in a SOC or Vulnerability Analyst Role Before This Exam.',
      },
    ],
    roles: [
      {
        title: 'SOC Analyst (L1/L2)',
        text: 'Monitors Alerts and Investigates Threats.',
        level: 'Fresher to Mid',
      },
      { title: 'Security Engineer', text: 'Builds and Runs Security Controls.', level: 'Mid' },
      { title: 'IAM Specialist', text: 'Manages Identities and Access.', level: 'Junior to Mid' },
      { title: 'GRC Analyst', text: 'Supports Risk and Compliance Work.', level: 'Fresher to Mid' },
      { title: 'Cloud Security Analyst', text: 'Secures Cloud Accounts.', level: 'Junior to Mid' },
      {
        title: 'Vulnerability Management Analyst',
        text: 'Finds and Tracks Vulnerabilities.',
        level: 'Fresher to Mid',
      },
      { title: 'Incident Responder', text: 'Handles Security Incidents.', level: 'Mid' },
    ],
    careers: {
      salaries: [{ role: 'SOC Analyst', experience: '1 to 5 Years', pay: '₹3 L to ₹8.9 L' }],
      salaryNote:
        'Annual Salary Range from AmbitionBox (Accessed November 2026). Actual Pay Depends on the Company, City, Skills and Experience.',
      path: [
        { stage: 'Start (0 to 2 Years)', roles: 'SOC Analyst L1, Vulnerability Analyst' },
        {
          stage: 'Grow (2 to 5 Years)',
          roles: 'SOC Analyst L2/L3, Security Engineer, Cloud Security Analyst',
        },
        { stage: 'Lead (5+ Years)', roles: 'Security Architect, SOC Manager' },
      ],
    },
    faqs: [
      {
        q: 'What Does a SOC Analyst Do?',
        a: 'A SOC Analyst Works in a Security Operations Centre, Watching Security Alerts, Investigating Suspicious Activity and Escalating Real Threats. L1 Analysts Triage Alerts; L2 and L3 Analysts Investigate Further and Lead the Response.',
      },
      {
        q: 'Is This a SOC Analyst Course?',
        a: 'Yes. It Works as a SOC Analyst Course in Hyderabad: Module 5 Trains You in Monitoring and Alert Triage, Module 6 in Vulnerability Management and Module 7 in Incident Response, and Module 8 Covers SOC Interview Questions. The Capstone Puts You in a Simulated SOC.',
      },
      {
        q: 'What Is the Cybersecurity Course Syllabus?',
        a: 'Eight Modules, Each with a Hands-on Lab: Security Fundamentals, Network Security, Cloud Security, Identity and Access Management, SIEM and Security Monitoring, Vulnerability Management, Incident Response, and Certification and Career Readiness. Three Projects and a SOC Capstone Bring Them Together.',
      },
      {
        q: 'Is This Cybersecurity Course in Hyderabad Suitable for Freshers?',
        a: 'Yes. No Security Experience Is Needed, and the Course Starts with the Fundamentals; Basic Networking and Computer Skills Help. SOC Analyst L1 Roles Are Open to Freshers, and Strong Labs Plus a Certification Such as Security+ Can Help You Get Shortlisted.',
      },
      {
        q: 'Does Cybersecurity Require Coding?',
        a: 'Not for SOC and Analyst Roles. You Write Search Queries in Splunk and Microsoft Sentinel and Use Basic Linux Commands, but No Programming. Scripting Helps Later If You Move into Security Engineering.',
      },
      {
        q: 'Do I Need Networking Knowledge Before I Join?',
        a: 'Basics Help but Are Not Required. Module 2 Refreshes TCP/IP and DNS Before Moving on to Firewalls, VPNs and Traffic Analysis with Wireshark.',
      },
      {
        q: 'Is Cybersecurity a Good Career?',
        a: 'For People Who Enjoy Investigation and Problem-Solving, Yes. Every Organisation That Runs on IT Needs Security, and There Is a Clear Path from SOC Analyst L1 to L2 and L3, Security Engineer and Security Architect. AmbitionBox Lists SOC Analyst Salaries of ₹3 L to ₹8.9 L a Year for 1 to 5 Years of Experience.',
      },
      {
        q: 'Which Certifications Does This Cybersecurity Course Prepare Me For?',
        a: 'CompTIA Security+, Microsoft SC-200 (Security Operations Analyst Associate) and ISC2 Certified in Cybersecurity (CC), with CompTIA CySA+ as a Next Step Once You Have SOC Experience. You Book and Pay for Each Exam with CompTIA, Microsoft or ISC2.',
      },
      {
        q: 'Does This Course Include CompTIA Security+ Training?',
        a: 'Yes. Modules 1 to 7 Cover the Security+ Topics and Module 8 Adds Timed Practice Tests. CompTIA Launched the New SY0-801 Exam on 17 November 2026, and the English SY0-701 Exam Stays Available Until 11 June 2027, so Ask Your Trainer Which Version Your Batch Practises For.',
      },
      {
        q: 'What Is a SIEM?',
        a: 'Security Information and Event Management: A Tool, Such as Splunk or Microsoft Sentinel, That Collects Logs from Across a Company and Raises Alerts on Suspicious Activity. SOC Analysts Work in One Every Day.',
      },
      {
        q: 'Is This an Ethical Hacking Course?',
        a: 'No. It Focuses on Defence (Blue Team). You Learn How Attacks Work so You Can Detect and Stop Them, but the Course Does Not Prepare You for Offensive Certifications Such as EC-Council’s Certified Ethical Hacker (CEH).',
      },
      {
        q: 'What Projects Will I Build in the Cybersecurity Course?',
        a: 'A SOC Alert Triage in a SIEM, a Cloud Security Review of an AWS Account and a Vulnerability Assessment of a Lab Network. In the Capstone You Act as the SOC Team for a Simulated Company and Handle an Attack from Detection to the Incident Report.',
      },
      {
        q: 'What Can I Learn After the Cybersecurity Course?',
        a: 'Cloud Security in More Depth, ServiceNow GRC for Governance, Risk and Compliance Roles, or a Next-Step Certification Such as CompTIA CySA+ Once You Have SOC Experience.',
      },
      {
        q: 'What Is the Cybersecurity Course Fee in Hyderabad?',
        a: 'Fees Depend on the Batch and Payment Option. Call or WhatsApp +91 90100 09225 for the Current Fees, EMI Options and the Next Batch Date.',
      },
      {
        q: 'Are the Cybersecurity Classes Live or Recorded?',
        a: 'Both. Classes Are Live and Instructor-Led, Online or In-Class in Hyderabad, and Every Class Is Recorded so You Can Revise or Catch up. ARA Solutions Is Based in Hyderabad.',
      },
      {
        q: 'Does the Cybersecurity Course Include Placement Support?',
        a: 'Yes. Alongside the Training You Get Resume and LinkedIn Help, Technical and HR Mock Interviews, and Job Referrals Through ARA’s IT Staffing Clients and Partner Companies Until You Land Your First Offer. Offers Depend on Your Interview Performance.',
      },
    ],
  },
  {
    slug: 'full-stack-ai',
    image: '/images/programs/full-stack-ai.jpg',
    family: 'Development',
    // Names from the client's page documents (Nov 2026): the short name no longer repeats the track's name.
    name: 'Full Stack Development with AI (MERN)',
    shortName: 'MERN Full Stack with AI',
    // From the client's page document "Full Stack Development with AI (MERN)" (Nov 2026), written for the keywords
    // chosen on 26 Nov 2026: primary "mern stack course in hyderabad"; secondary "mern stack course with placement",
    // "react and node js course", "full stack development with ai course". Hyderabad is the only location named.
    // "Full stack developer course in Hyderabad" belongs to the track page, and the Python and Java full stack
    // keywords to their own pages.
    h1: 'MERN Stack Course in Hyderabad: Full Stack Development with AI',
    tagline: 'Build and Ship Full Stack Web Apps with React, Node.js and MongoDB, with AI Built In.',
    summary:
      'This MERN Stack Course in Hyderabad Teaches You to Build Complete Web Apps in JavaScript: React and Next.js on the Front End, Node.js and Express on the Back End and MongoDB for Data. You Add AI Features with LLM APIs, Learn to Use AI Coding Tools Well and Deploy Your Apps Live with Docker and CI.',
    accent: 'indigo',
    prerequisites:
      'No Prior Coding Experience Needed. Logical Thinking and Regular Practice Matter More Than Your Background.',
    details: {
      mode: 'Live, Online or In-Class in Hyderabad',
      coding: 'Taught from the Basics (JavaScript)',
      location: 'Hyderabad',
    },
    highlights: ['React, Node.js & MongoDB', 'AI Features & Deployed Apps', 'Placement Support'],
    about: {
      paragraphs: [
        'Our MERN Stack Course in Hyderabad Teaches Full Stack Development with AI in One Language, JavaScript. You Build Front Ends with React and Next.js, Servers and REST APIs with Node.js and Express, and Store Data in MongoDB, with SQL Basics so You Can Work with Both Kinds of Database. It Is a React and Node.js Course from the First Lab to the Last Project.',
        'Along the Way You Add AI Features to Your Apps, Such as Chat, Summaries and Answers from Your Own Documents (RAG), and Learn to Use AI Coding Assistants While Checking What They Produce. You Deploy Your Apps with Docker and GitHub Actions so Employers Can Try Them, and Finish with Three Projects and a Capstone. The Course Also Prepares You for the MongoDB Associate Developer Exam in Its Node.js Version.',
        'Classes Are Live and Instructor-Led, Online or In-Class in Hyderabad, and Every Class Is Recorded. Placement Support Covers Your Resume and LinkedIn, Mock Interviews and Job Referrals Through ARA’s IT Staffing Clients and Partner Companies. Offers Depend on Your Interview Performance.',
      ],
      whyTitle: 'Why Learn the MERN Stack with AI in 2026',
      why: [
        'JavaScript Runs the Whole Stack, so One Language Takes You from the Front End to the Back End.',
        'Startups and Product Companies Often Build with React and Node.js, so MERN Skills Match Many Developer Job Posts.',
        'Employers Increasingly Expect Developers to Build AI Features and Use AI Coding Tools Well, and This Course Teaches Both.',
      ],
    },
    audience: [
      {
        title: 'Freshers and Graduates',
        text: 'Start a Developer Career with JavaScript, the Language of the Web, from the Front End to the Back End.',
      },
      {
        title: 'Front-End or Back-End Developers',
        text: 'Learn the Half of the Stack You Do Not Know yet, and Add AI Features to Your Apps.',
      },
      {
        title: 'Career Switchers',
        text: 'Build a Portfolio of Deployed Apps That Employers Can Open and Try.',
      },
    ],
    outcomes: [
      'Build Responsive, Accessible Pages with HTML, CSS and JavaScript',
      'Build Interactive Interfaces with React and Production Apps with Next.js',
      'Create REST APIs with Node.js and Express, with JWT Login and Validation',
      'Model and Query Data in MongoDB with Mongoose, and Write Basic SQL',
      'Add AI Features: Chat, Summaries, Streaming Responses and RAG with Vector Search',
      'Use AI Coding Assistants to Build, Test and Review Code',
      'Deploy Apps with Docker, GitHub Actions and Cloud Hosting',
      'Prepare for the MongoDB Associate Developer Exam (Node.js)',
    ],
    modules: [
      {
        title: 'Web Foundations and JavaScript',
        summary: 'The Base of Every Web App.',
        topics: [
          'HTML and CSS',
          'Responsive Design',
          'JavaScript Essentials',
          'The DOM and Events',
          'Git and GitHub',
          'Accessibility Basics',
        ],
        lab: 'Build a Responsive Landing Page and Push It to GitHub.',
      },
      {
        title: 'Front End with React',
        summary: 'Build Interactive Interfaces with React.',
        topics: [
          'Components and Props',
          'State and Hooks',
          'Forms',
          'Routing',
          'Calling APIs',
          'React Performance',
        ],
        lab: 'Build a React App with Routing and Forms.',
      },
      {
        title: 'Production React with Next.js',
        summary: 'Build React Apps That Are Ready for Real Users and Search Engines.',
        topics: [
          'Pages and the App Router',
          'Server and Client Components',
          'Data Fetching',
          'SEO Basics',
          'Image Optimisation',
          'Deployment on Vercel',
        ],
        lab: 'Build a Next.js Site with Server Components and SEO Tags.',
      },
      {
        title: 'Back End and APIs with Node.js and Express',
        summary: 'Build the Servers and REST APIs Behind Your Apps.',
        topics: [
          'Node.js Basics',
          'Express Routes',
          'REST API Design',
          'Authentication with JWT',
          'Validation and Error Handling',
          'Rate Limiting',
        ],
        lab: 'Build a REST API with Express and JWT Login.',
      },
      {
        title: 'Databases: MongoDB and SQL',
        summary: 'Store and Query Data with MongoDB, Plus the SQL Basics Every Developer Needs.',
        topics: [
          'MongoDB and Mongoose',
          'Data Modelling',
          'Indexes',
          'SQL Basics',
          'Choosing a Database',
          'Database Security',
        ],
        lab: 'Model Data in MongoDB and Query It with Mongoose.',
      },
      {
        title: 'AI Features in Apps',
        summary: 'Add AI to the Apps You Build.',
        topics: [
          'LLM APIs',
          'Prompt Design for Apps',
          'Chat and Summarisation Features',
          'Streaming Responses',
          'RAG with Vector Search',
          'AI Safety Basics',
        ],
        lab: 'Add an AI Chat Feature with Streaming Responses.',
      },
      {
        title: 'AI-Assisted Development',
        summary: 'Use AI Coding Tools to Work Faster, and Check What They Produce.',
        topics: [
          'AI Coding Assistants',
          'Prompting for Code',
          'Reviewing AI-Generated Code',
          'Writing Tests with AI Help',
          'Security of AI-Generated Code',
        ],
        lab: 'Build a Feature with an AI Coding Assistant and Review the Code.',
      },
      {
        title: 'Deployment and Interview Readiness',
        summary: 'Ship Your Apps and Prepare for Interviews.',
        topics: [
          'Docker',
          'CI/CD with GitHub Actions',
          'Cloud Hosting',
          'Monitoring in Production',
          'Your Developer Portfolio',
          'Coding Interviews and Mock Interviews',
        ],
        lab: 'Deploy an App with Docker and GitHub Actions.',
      },
    ],
    tools: [
      'HTML',
      'CSS',
      'JavaScript',
      'React',
      'Next.js',
      'Node.js',
      'Express',
      'MongoDB',
      'Mongoose',
      'SQL',
      'LLM APIs',
      'Git and GitHub',
      'Docker',
      'GitHub Actions',
      'Vercel',
    ],
    skills: [
      'HTML, CSS and JavaScript',
      'React',
      'Next.js',
      'Node.js and Express',
      'REST API Design',
      'MongoDB',
      'Authentication',
      'AI Features with LLM APIs',
      'AI-Assisted Coding',
      'Docker and CI/CD',
    ],
    projects: [
      {
        title: 'Job Search Portal',
        problem: 'Job Seekers and Recruiters Need One Simple Place to Meet.',
        text: 'Build a Job Portal with Job Search, Applications and User Accounts, from the MongoDB Database to the React Interface.',
        result: 'A Working Job Portal Where Recruiters Post Jobs and Candidates Search, Sign in and Apply.',
        stack: ['React', 'Node.js', 'Express', 'MongoDB'],
      },
      {
        title: 'AI Study Assistant',
        problem: 'Students Struggle to Find Answers in Their Own Notes.',
        text: 'Build a Next.js App That Answers Questions from Uploaded Study Notes, Using RAG and an LLM API.',
        result: 'An AI Assistant That Answers a Student’s Questions from Their Own Notes.',
        stack: ['Next.js', 'LLM API', 'RAG'],
      },
      {
        title: 'Live Deployment with CI/CD',
        problem: 'Employers Want Proof You Can Ship an App, Not Just Run It on a Laptop.',
        text: 'Deploy a Full App with Docker and a GitHub Actions Pipeline That Tests and Ships Each Change to the Cloud.',
        result: 'A Live App with Continuous Integration That Employers Can Open and Try.',
        stack: ['Docker', 'GitHub Actions', 'Cloud Hosting'],
      },
    ],
    capstone:
      'Build and Deploy a Product of Your Choice with React or Next.js, Node.js, a Database and an AI Feature, and Present It as a Portfolio Piece.',
    certificationIntro:
      'MongoDB Runs Its Own Exams Through MongoDB University. This Course Prepares You for the MongoDB Associate Developer Exam, Which You Take in Its Node.js Version: You Register and Pay for It with MongoDB and Sit It Online with a Remote Proctor. MongoDB University’s Free Node.js Learning Path Is a Useful Extra, and Completing It Earns a Discount on the Exam.',
    certifications: [
      {
        name: 'MongoDB Associate Developer (Node.js)',
        note: 'Shows You Can Build Applications with MongoDB and Node.js: The Document Model, CRUD, Indexes and Data Modelling. Covered by Modules 4 and 5.',
      },
      {
        name: 'Meta Front-End Developer Professional Certificate',
        note: 'Optional, and Earned on Coursera, Not by an Exam: You Complete Meta’s Nine-Course Series There. Modules 1 and 2 Cover Much of Its HTML, CSS, JavaScript, Git and React Content.',
      },
      {
        name: 'AWS Certified Developer – Associate',
        note: 'A Next Step Once You Build on AWS: AWS Recommends at Least a Year of Hands-on AWS Experience. Its New Version, DVA-C03, Replaces DVA-C02 from 1 December 2026.',
      },
    ],
    roles: [
      {
        title: 'Full Stack Developer',
        text: 'Builds the Front End and Back End of Web Apps.',
        level: 'Fresher to Mid',
      },
      {
        title: 'MERN Stack Developer',
        text: 'Builds Apps with MongoDB, Express, React and Node.js.',
        level: 'Fresher to Mid',
      },
      {
        title: 'Front-End (React) Developer',
        text: 'Builds User Interfaces with React.',
        level: 'Fresher to Mid',
      },
      { title: 'Back-End / API Developer', text: 'Builds APIs and Server Logic.', level: 'Fresher to Mid' },
      { title: 'AI Application Developer', text: 'Adds AI Features to Apps.', level: 'Junior' },
      {
        title: 'Next.js Developer',
        text: 'Builds Production React Apps with Next.js.',
        level: 'Junior to Mid',
      },
    ],
    careers: {
      salaries: [
        { role: 'Full Stack Developer', experience: '0 to 7 Years', pay: '₹1.8 L to ₹15.4 L' },
        { role: 'Full Stack Developer (Hyderabad)', experience: 'Varies', pay: '₹2 L to ₹14.5 L' },
      ],
      salaryNote:
        'Annual Salary Ranges from AmbitionBox (Accessed November 2026). Actual Pay Depends on the Company, City, Skills and Experience.',
      path: [
        { stage: 'Start (0 to 2 Years)', roles: 'Junior Full Stack Developer, React Developer' },
        { stage: 'Grow (2 to 5 Years)', roles: 'Full Stack Developer, Next.js Developer' },
        { stage: 'Lead (5+ Years)', roles: 'Senior Full Stack Developer, Tech Lead' },
      ],
    },
    faqs: [
      {
        q: 'What Is the MERN Stack?',
        a: 'MERN Stands for MongoDB, Express, React and Node.js: Four JavaScript Technologies for Building Complete Web Apps. React Builds the Interface, Express and Node.js Run the Server and APIs, and MongoDB Stores the Data.',
      },
      {
        q: 'Do I Need Coding Experience for the MERN Stack Course?',
        a: 'No. The Course Starts with HTML, CSS and JavaScript and Builds up to Complete Apps. Logical Thinking and Regular Practice Matter More Than Your Background.',
      },
      {
        q: 'What Is the MERN Stack Course Syllabus?',
        a: 'Eight Modules, Each with a Hands-on Lab: Web Foundations and JavaScript, React, Next.js, Back End and APIs with Node.js and Express, MongoDB and SQL, AI Features in Apps, AI-Assisted Development, and Deployment with Interview Preparation.',
      },
      {
        q: 'Is This a React and Node.js Course?',
        a: 'Yes. React and Node.js Are the Core of the Course: React and Next.js for the Front End, Node.js and Express for the Back End, and MongoDB for Data. You Use Them Together in Every Project.',
      },
      {
        q: 'What Does Full Stack Development with AI Mean in This Course?',
        a: 'Two Things. You Build AI Features into Your Apps, Such as Chat, Summaries and Answers from Documents with RAG. And You Learn to Use AI Coding Assistants While Reviewing and Testing What They Produce. Employers Increasingly Expect Both.',
      },
      {
        q: 'Will AI Coding Tools Replace Developers?',
        a: 'They Make Developers Faster, but Someone Still Has to Design the App, Check the Code and Fix What the Tool Gets Wrong. Employers Want Developers Who Use These Tools Well and Can Check Their Output.',
      },
      {
        q: 'What Is Next.js, and Why Learn It with MERN?',
        a: 'Next.js Is a React Framework for Production Apps, with Routing, Server Rendering and Built-in SEO Features. Many Teams Build Their React Apps with It, so the Course Teaches It Alongside the Core MERN Stack.',
      },
      {
        q: 'Does the Course Prepare Me for the MongoDB Associate Developer Certification?',
        a: 'Yes. Modules 4 and 5 Cover What the MongoDB Associate Developer Exam Tests, and You Take the Node.js Version. You Register and Pay for the Exam with MongoDB University and Sit It Online. AWS Certified Developer – Associate Is a Later Step Once You Have Built on AWS.',
      },
      {
        q: 'What MERN Stack Projects Will I Build for My Resume?',
        a: 'A Job Search Portal with React, Node.js and MongoDB, an AI Study Assistant with Next.js and RAG, and a Live Deployment with Docker and GitHub Actions. A Capstone of Your Own Choice Completes Your Portfolio.',
      },
      {
        q: 'Will My Apps Be Live for Employers to Try?',
        a: 'Yes. You Deploy Them with Docker, GitHub Actions and Cloud Hosting, so You Can Share a Working Link as Well as Your Code on GitHub.',
      },
      {
        q: 'Is the MERN Stack Still in Demand?',
        a: 'Yes. React and Node.js Are Widely Used, and Startups, Product Companies and IT Services Firms Hire MERN and Full Stack Developers, Including Freshers. Developers Who Can Also Add AI Features and Deploy Their Own Apps Stand Out.',
      },
      {
        q: 'Should I Learn MERN or Another Stack?',
        a: 'Choose MERN If You Want One Language, JavaScript, from the Front End to the Back End; It Suits Startups and Product Companies. If You Would Rather Work in Python or Java, Compare All Our Full Stack with AI Courses on the Track Page, or Ask an Advisor.',
      },
      {
        q: 'What Can I Learn After the MERN Stack Course?',
        a: 'You Can Go Deeper into AI with Our Agentic AI Engineering Course, Work Towards the AWS Certified Developer – Associate Certification, or Move into Mobile Development.',
      },
      {
        q: 'What Is the MERN Stack Course Fee in Hyderabad?',
        a: 'Fees Depend on the Batch and Payment Option. Call or WhatsApp +91 90100 09225 for the Current Fees, EMI Options and the Next Batch Date.',
      },
      {
        q: 'Is the MERN Stack Course in Hyderabad Live or Recorded?',
        a: 'Both. Classes Are Live and Instructor-Led, Online or In-Class in Hyderabad, and Every Class Is Recorded so You Can Revise or Catch up. ARA Solutions Is Based in Hyderabad.',
      },
      {
        q: 'Does the MERN Stack Course Include Placement Support?',
        a: 'Yes. You Get Resume and LinkedIn Help, Technical and HR Mock Interviews, and Job Referrals Through ARA’s IT Staffing Clients and Partner Companies Until You Land Your First Offer. Offers Depend on Your Interview Performance.',
      },
    ],
  },
];

/** Every page with a full syllabus: the flagship programs, then the courses in each track (courses/). */
export const allPrograms: Program[] = [...programs, ...courses];

export const getProgram = (slug: string) => allPrograms.find((program) => program.slug === slug);

/** Most programs listed in compact places: menus, footer, homepage cards and the hero orbit. */
export const LIST_LIMIT = 6;

/**
 * Programs for a compact list. When there are more than `limit`, one slot is used for a
 * "+ N more programs" link, so the list never grows past `limit` rows.
 */
export function programPreview(limit = LIST_LIMIT) {
  const shown = programs.length > limit ? programs.slice(0, limit - 1) : programs;
  return { shown, more: programs.length - shown.length, total: programs.length };
}
