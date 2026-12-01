import type { Program } from '../programs';

export type ServiceNowCourseSlug =
  | 'servicenow-admin-platform'
  | 'servicenow-itsm-development'
  | 'servicenow-hrsd'
  | 'servicenow-crm'
  | 'servicenow-grc'
  | 'servicenow-fdse'
  | 'servicenow-ba';

/** Shared by every ServiceNow course page. */
const servicenow = {
  family: 'Enterprise platforms',
  accent: 'emerald',
  logo: '/logos/programs/servicenow.svg',
  heroImage: '/images/programs/servicenow.webp',
} as const;

export const servicenowCourses: Program<ServiceNowCourseSlug>[] = [
  {
    ...servicenow,
    slug: 'servicenow-admin-platform',
    name: 'ServiceNow Platform Administration',
    shortName: 'ServiceNow Admin',
    // From the client's page document (Nov 2026), written for the keywords chosen on 24 Nov 2026:
    // primary "servicenow admin course in hyderabad"; secondary "servicenow administrator course",
    // "servicenow csa certification", "servicenow admin jobs for freshers". Hyderabad is the only location named.
    // The document's URL is /servicenow-admin/; the page keeps its existing slug.
    h1: 'ServiceNow Admin Course in Hyderabad',
    tagline:
      'Administer the ServiceNow Platform: Users, Security, ITSM Processes, the Service Catalog and Flows.',
    summary:
      'A ServiceNow Administrator Keeps the Platform Running for the Whole Company: Users, Security, IT Processes and the Requests Employees Raise Every Day. This ServiceNow Administrator Course Goes Beyond Lists and Forms: You Secure Data with ACLs, Run Incident, Problem and Change End to End, and Automate a Catalog Request with Flow Designer, the Skills the CSA Exam and Employers Test.',
    prerequisites:
      'No Prior ServiceNow Experience Needed. A Basic Understanding of IT Concepts, Such as Databases and Help Desk Work, Helps.',
    details: {
      mode: 'Live, Online or In-Class in Hyderabad',
      coding: 'No Coding Needed',
      location: 'Hyderabad',
    },
    highlights: ['Users, Roles & ACLs', 'Incident, Problem & Change', 'CSA Certification Prep'],
    about: {
      paragraphs: [
        'Our ServiceNow Admin Course in Hyderabad Prepares You for a Common Way into Enterprise IT: The ServiceNow Administrator Role. ServiceNow Administrators Keep the Platform Running. They Manage Users and Access, Secure Data, Configure IT Service Processes and Automate the Requests Employees Raise Every Day.',
        'You Practise on Your Own Free ServiceNow Personal Developer Instance (PDI), from Navigation and the Data Model to ACLs, Incident, Problem and Change Management, the Service Catalog and Flow Designer. Classes Are Live and Instructor-Led, and the Course Prepares You for the ServiceNow Certified System Administrator (CSA) Exam.',
      ],
      whyTitle: 'Why Learn ServiceNow Administration in 2026',
      why: [
        'CSA Is ServiceNow’s Core Administrator Certification, and Many ServiceNow Job Posts Ask for It.',
        'No Coding Needed: A Practical Way into IT for Graduates and Support Professionals.',
        'ServiceNow Partners and Global Capability Centres in Hyderabad Hire ServiceNow Administrators.',
      ],
    },
    audience: [
      {
        title: 'Freshers & Graduates',
        text: 'Start an IT Career on a Widely Used Enterprise Platform, with No Coding Needed.',
      },
      {
        title: 'IT Support & Help Desk Staff',
        text: 'Move from Working on ServiceNow Tickets to Configuring and Running the Platform.',
      },
      {
        title: 'Career Switchers',
        text: 'Testers and Non-IT Professionals Can Build a Platform Skill with Clear Entry-Level Roles.',
      },
    ],
    outcomes: [
      'Navigate ServiceNow and Personalise Lists, Forms and Dashboards',
      'Create Tables and Fields and Read the Schema Map',
      'Manage Users, Groups and Roles, and Test Access with Impersonation',
      'Secure Records and Fields with Access Control Lists (ACLs)',
      'Configure Incident, Problem and Change Management',
      'Build Service Catalog Items with Variables and Fulfilment Tasks',
      'Automate Approvals and Fulfilment with Flow Designer, Without Code',
      'Prepare for the ServiceNow CSA Exam',
    ],
    modules: [
      {
        title: 'Introduction to ServiceNow',
        summary: 'What ServiceNow Is and How Companies Use It.',
        topics: [
          'What ServiceNow Is and How the Platform Works',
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
        summary: 'Find Your Way Around ServiceNow with Confidence.',
        topics: [
          'Next Experience UI: All, Favorites and History Menus',
          'Global Search and the Application Navigator',
          'Lists: Filters, Sorting, Grouping and Breadcrumbs',
          'Forms, Form Sections and Related Lists',
          'Personalising Lists and Forms',
          'Dashboards and Simple Reports',
        ],
        lab: 'Personalise Lists and Forms and Build a Dashboard of Open Incidents by Priority.',
      },
      {
        title: 'Data Model & Architecture',
        summary: 'How ServiceNow Stores Information in Tables.',
        topics: [
          'Tables, Fields and Records',
          'Table Hierarchy and Extended Tables, Such as Task',
          'Field Types, the Dictionary and Reference Fields',
          'Creating a Custom Table and Fields',
          'Schema Map and Table Relationships',
          'Importing Data with Import Sets: An Overview',
        ],
        lab: 'Create a Custom Table That Extends Task, Add Fields and View It in the Schema Map.',
      },
      {
        title: 'User Administration',
        summary: 'Who Can Use ServiceNow and What They Can Do.',
        topics: [
          'Creating and Managing User Records',
          'Groups and Group Membership',
          'Roles, Role Inheritance and Role Assignment',
          'Impersonating Users for Testing',
          'Departments, Locations and Companies',
          'Delegated Administration',
        ],
        lab: 'Create Users, Groups and Roles for a Service Desk and Test Them with Impersonation.',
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
          'Troubleshooting and Debugging Access',
        ],
        lab: 'Write Table and Field ACLs so Only Managers Can See a Sensitive Field.',
      },
      {
        title: 'Incident Management',
        summary: 'Restore Service Fast, from Report to Closure.',
        topics: [
          'The Incident Lifecycle',
          'Logging Incidents from the Form and the Portal',
          'Categories, Subcategories and Assignment Groups',
          'Priority from Impact and Urgency',
          'Assignment Rules and Notifications',
          'Resolving and Closing Incidents, and Major Incident Basics',
        ],
        lab: 'Configure Categories, Assignment Rules and Priority for Incidents.',
      },
      {
        title: 'Problem Management',
        summary: 'Find the Root Cause of Repeat Issues.',
        topics: [
          'Incidents Versus Problems',
          'Creating a Problem from Incidents',
          'The Problem Lifecycle and States',
          'Root-Cause Analysis',
          'Known Errors and Workarounds',
          'Linking Problems to Changes',
        ],
        lab: 'Create a Problem from Three Repeat Incidents and Record a Known Error.',
      },
      {
        title: 'Change Management',
        summary: 'Make Changes Safely, with Approvals.',
        topics: [
          'Standard, Normal and Emergency Changes',
          'The Change Lifecycle and States',
          'Risk and Impact Assessment',
          'Approvals and the Change Advisory Board (CAB)',
          'Change Calendar and Conflict Detection',
          'Post-Implementation Review',
        ],
        lab: 'Raise a Normal Change, Route It Through CAB Approval and Close It.',
      },
      {
        title: 'Service Catalog',
        summary: 'The Self-Service Shop Where Employees Request What They Need.',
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
        title: 'Flow Designer',
        summary: 'Automate Work Without Writing Code.',
        topics: [
          'Flow Designer Basics in Workflow Studio',
          'Triggers: Record Created, Updated or Scheduled',
          'Actions, Conditions and Data Pills',
          'Approval Steps in Flows',
          'Flows and Subflows for Catalog Items',
          'Testing and Debugging Flows',
        ],
        lab: 'Build a Flow That Approves and Fulfils the Catalog Item Automatically.',
      },
      {
        title: 'Certification & Career Readiness',
        summary: 'Get Ready for the CSA Exam and Job Interviews.',
        topics: [
          'CSA Exam Structure and Topic Review',
          'Practice Questions and Mock Tests',
          'Exam-Day Strategy',
          'ServiceNow Admin Interview Questions',
          'Resume and LinkedIn for ServiceNow Roles',
          'Mock Interview',
        ],
        lab: 'Take a Timed CSA Practice Test and Review Weak Areas.',
      },
    ],
    tools: [
      'ServiceNow Platform',
      'Personal Developer Instance (PDI)',
      'Next Experience UI',
      'Application Navigator',
      'Lists and Forms',
      'Schema Map',
      'Access Control Lists (ACLs)',
      'Incident Management',
      'Problem Management',
      'Change Management',
      'Service Catalog',
      'Flow Designer',
    ],
    skills: [
      'Platform Navigation',
      'Tables and Data Model',
      'User and Group Administration',
      'Access Control (ACLs)',
      'Incident Management',
      'Problem Management',
      'Change Management',
      'Service Catalog',
      'Flow Designer',
      'Dashboards and Reports',
    ],
    projects: [
      {
        title: 'IT Service Desk Setup',
        problem:
          'A Service Desk Has No Clear Ownership of Tickets, and Sensitive Data Is Visible to Everyone.',
        text: 'Set up Users, Groups and Roles, Configure Incident Assignment and Secure Records with ACLs.',
        result: 'Tickets Reach the Right Group, and Data Is Secured by Role.',
        stack: ['User Administration', 'ACLs', 'Incident Management'],
      },
      {
        title: 'Problem and Change Process',
        problem: 'The Same Outage Keeps Returning, and Fixes Go Live Without Approval.',
        text: 'Link Repeat Incidents to a Problem, Record a Known Error and Raise a Change with CAB Approval.',
        result: 'Root Causes Are Tracked, and Every Fix Goes Through a Controlled Change.',
        stack: ['Problem Management', 'Change Management'],
      },
      {
        title: 'Laptop Request Catalog Item',
        problem: 'Employees Request Laptops by Email and Wait Days for Approvals.',
        text: 'Build a Catalog Item with Variables and a Flow for Approval and Fulfilment Tasks.',
        result: 'A Self-Service Catalog Item with Automatic Approval and Fulfilment.',
        stack: ['Service Catalog', 'Flow Designer'],
      },
    ],
    capstone:
      'Set up ServiceNow for a Sample IT Team End to End: Users and Security, Incident, Problem and Change, a Service Catalog and Automated Flows, Then Present Your Instance.',
    certificationIntro:
      'ServiceNow Runs Its Own Certification Exams. You Register and Pay for an Exam on ServiceNow University, ServiceNow’s Learning Site, and Sit It with Pearson VUE, Remotely or at a Test Centre; the Exam Fee Is Paid to ServiceNow. For CSA, ServiceNow Suggests Its Welcome to ServiceNow and ServiceNow Administration Fundamentals Courses First. Check the Exam Page on ServiceNow University for the Current Rules Before You Book. This Course Prepares You for the CSA Exam; CIS-ITSM and CAD Are the Usual Next Steps.',
    certifications: [
      {
        name: 'ServiceNow Certified System Administrator (CSA)',
        note: 'Prepared in This Course, with a Topic Review and Mock Tests in Module 11. Shows You Can Administer and Configure the Platform.',
      },
      {
        name: 'ServiceNow Certified Implementation Specialist – IT Service Management (CIS-ITSM)',
        note: 'A Next Step, Prepared in Our ServiceNow ITSM Development Course. ServiceNow Requires the CIS – Data Foundations (CMDB and CSDM) Certification Before This Exam and Suggests CSA First.',
      },
      {
        name: 'ServiceNow Certified Application Developer (CAD)',
        note: 'A Next Step for Scripting and Building Applications, Prepared in Our ServiceNow ITSM Development Course.',
      },
    ],
    roles: [
      {
        title: 'ServiceNow Administrator (L1/L2)',
        text: 'Runs the Platform: Users, Roles, ACLs, Forms and Catalog Items.',
        level: 'Fresher to Mid',
      },
      {
        title: 'ServiceNow Admin & Support Specialist (ITSM)',
        text: 'Handles Platform Tickets and Keeps ITSM Processes Running.',
        level: 'Fresher to Mid',
      },
      {
        title: 'ServiceNow Platform Support Analyst',
        text: 'Fixes Platform Issues and Finds Root Causes.',
        level: 'Fresher to Mid',
      },
      {
        title: 'Junior ServiceNow Consultant',
        text: 'Configures ServiceNow for Clients.',
        level: 'Fresher to Mid',
      },
      {
        title: 'ServiceNow ITSM Process Consultant',
        text: 'Improves Incident, Problem, Change and Catalog Processes.',
        level: 'Experienced',
      },
      {
        title: 'ServiceNow Developer (Next Step)',
        text: 'Builds Custom Features with Scripting.',
        level: 'After Further Training',
      },
    ],
    careers: {
      salaries: [{ role: 'ServiceNow Administrator', experience: '1 to 7 Years', pay: '₹2.7 L to ₹10 L' }],
      salaryNote:
        'Annual Salary Range from AmbitionBox (Accessed November 2026). Actual Pay Depends on the Company, City, Skills and Experience.',
      path: [
        { stage: 'Start (0 to 2 Years)', roles: 'ServiceNow Administrator L1/L2, Platform Support Analyst' },
        {
          stage: 'Grow (2 to 5 Years)',
          roles: 'Senior Administrator, ITSM Process Consultant, ServiceNow Developer',
        },
        { stage: 'Lead (5+ Years)', roles: 'Platform Owner, ServiceNow Architect' },
      ],
    },
    faqs: [
      {
        q: 'What Does a ServiceNow Admin Do?',
        a: 'A ServiceNow Admin Manages Users, Groups and Roles, Secures Data with ACLs, Configures Lists and Forms, and Sets up Catalog Items, Flows and IT Processes Such as Incident, Problem and Change.',
      },
      {
        q: 'What Is the ServiceNow Admin Course Syllabus?',
        a: 'Eleven Modules: Introduction to ServiceNow, the User Interface, Data Model and Architecture, User Administration, ACLs, Incident Management, Problem Management, Change Management, the Service Catalog, Flow Designer, and Certification and Career Readiness. Every Module Has a Hands-on Lab.',
      },
      {
        q: 'Does ServiceNow Admin Work Require Coding?',
        a: 'No. Admin Work Is Configuration, and Flows Are Built in Flow Designer Without Code. If You Want to Code Later, Our ServiceNow ITSM Development Course Teaches JavaScript and Scripting.',
      },
      {
        q: 'ServiceNow Admin vs Developer: What Is the Difference?',
        a: 'Admins Configure the Platform: Users, Security, Forms, Catalog Items and Flows. Developers Write Scripts and Build Custom Applications and Integrations. Most Developers Start as Admins.',
      },
      {
        q: 'Does This Course Prepare Me for the ServiceNow CSA Certification?',
        a: 'Yes. It Prepares You for the ServiceNow Certified System Administrator (CSA) Exam, with a Topic Review, Practice Questions and a Timed Mock Test in the Final Module. You Register and Pay for the Exam with ServiceNow on ServiceNow University.',
      },
      {
        q: 'Can Freshers Get ServiceNow Admin Jobs?',
        a: 'Yes. Entry Roles Such as ServiceNow Administrator L1/L2 and Platform Support Analyst Suit Freshers Who Know the Platform. The CSA Certification and the Projects You Build in This Course Make Your Profile Stronger.',
      },
      {
        q: 'Is ServiceNow Administration a Good Career?',
        a: 'Many Large Companies Run IT and Business Workflows on ServiceNow, and ServiceNow Partners and Capability Centres in Hyderabad Hire Administrators. AmbitionBox Lists ServiceNow Administrator Salaries of ₹2.7 L to ₹10 L a Year in India for 1 to 7 Years of Experience (November 2026). From Admin You Can Grow into Development, Consulting or Architecture.',
      },
      {
        q: 'Can Non-IT Graduates Learn ServiceNow Administration?',
        a: 'Yes. The Course Starts from the Basics. Comfort with Computers and Logical Thinking Matter More Than Your Degree.',
      },
      {
        q: 'Do I Need to Know ITIL for ServiceNow Admin?',
        a: 'No. The Course Explains Incident, Problem and Change from the Start. ITIL Knowledge Helps, but No ITIL Certificate Is Needed.',
      },
      {
        q: 'What Is the Difference Between Incident, Problem and Change?',
        a: 'An Incident Restores Service Fast, a Problem Finds the Root Cause, and a Change Makes the Fix Safely, with Approvals.',
      },
      {
        q: 'Can I Practise ServiceNow at Home?',
        a: 'Yes. ServiceNow Offers a Free Personal Developer Instance (PDI) Through Its Developer Program. You Set It up in Module 1 and Use It for Every Lab.',
      },
      {
        q: 'Are the ServiceNow Admin Classes Live or Recorded?',
        a: 'Both. Classes Are Live and Instructor-Led, Online or In-Class in Hyderabad, and Every Class Is Recorded so You Can Revise or Catch up. ARA Solutions Is Based in Hyderabad.',
      },
      {
        q: 'What Can I Learn After the ServiceNow Admin Course?',
        a: 'ServiceNow ITSM Development for Scripting, a Product Course Such as HRSD, CSM or GRC, or the Full ServiceNow Masters Program.',
      },
      {
        q: 'What Is the ServiceNow Admin Course Fee in Hyderabad?',
        a: 'Fees Depend on the Batch and Payment Option. Call or WhatsApp +91 90100 09225 for the Current Fees, EMI Options and the Next Batch Date.',
      },
      {
        q: 'Does the ServiceNow Admin Course Include Placement Support?',
        a: 'Yes. It Includes Resume and LinkedIn Help, Mock Interviews and Job Referrals Through ARA’s IT Staffing Clients and Partner Companies Until You Land Your First Offer. Offers Depend on Your Interview Performance.',
      },
    ],
  },
  {
    ...servicenow,
    slug: 'servicenow-itsm-development',
    name: 'ServiceNow ITSM Development',
    shortName: 'ServiceNow ITSM Development',
    // From the client's page document (Nov 2026), written for the keywords chosen on 24 Nov 2026:
    // primary "servicenow developer course in hyderabad"; secondary "servicenow itsm developer course",
    // "servicenow scripting course", "servicenow cad certification". Hyderabad is the only location named.
    // CIS-ITSM: ServiceNow University lists CIS – Data Foundations (CMDB and CSDM) as the required certification
    // and CSA only as suggested.
    h1: 'ServiceNow Developer Course in Hyderabad: ITSM Development',
    tagline: 'Script, Extend and Integrate ServiceNow ITSM the Way Enterprise Developers Do.',
    summary:
      'A ServiceNow ITSM Developer Builds the Scripts, Integrations and Automations That Make Incident, Problem and Change Work at Enterprise Scale. This ServiceNow ITSM Developer Course Goes Beyond Scripting in Isolation: Your Code Runs Inside Real ITSM Processes, from Auto-Assignment and Major Incidents to Change Risk Checks and Monitoring Integrations.',
    prerequisites:
      'ServiceNow Admin Knowledge (CSA Level) Is Recommended. Basic Programming Helps; JavaScript Is Taught from the Essentials.',
    details: {
      mode: 'Live, Online or In-Class in Hyderabad',
      coding: 'Coding Required, Taught from the Essentials',
      location: 'Hyderabad',
    },
    highlights: ['JavaScript & Glide API', 'ITSM Automation & Integrations', 'CAD and CIS-ITSM Prep'],
    about: {
      paragraphs: [
        'Our ServiceNow Developer Course in Hyderabad Is the Next Step for ServiceNow Admins and Developers Who Want to Build, Not Just Configure. You Learn to Write the JavaScript, Integrations and Automations That Make IT Service Management Work at Enterprise Scale.',
        'You Script Client and Server Logic for Incident, Problem and Change with the Glide API, Automate Assignment and Escalation, Connect ServiceNow to Monitoring and DevOps Tools, Build Service Portal Widgets and Move Changes Safely with Update Sets and Automated Tests. Classes Are Live and Instructor-Led, and the Course Prepares You for the CAD and CIS-ITSM Certifications.',
      ],
      whyTitle: 'Why Learn ServiceNow ITSM Development in 2026',
      why: [
        'Developer Roles Pay More Than Admin Roles, According to AmbitionBox Salary Data for ServiceNow Jobs.',
        'ITSM Is ServiceNow’s Core Product, so ITSM Development Skills Are in Steady Demand.',
        'Integrations Are in Demand: Companies Connect ServiceNow to Monitoring, Chat and DevOps Tools.',
      ],
    },
    audience: [
      {
        title: 'ServiceNow Administrators',
        text: 'Move from Configuration into Development, the Next Step Most Admins Take.',
      },
      {
        title: 'Software Developers',
        text: 'Bring Your Coding Skills to a Widely Used Enterprise Platform.',
      },
      {
        title: 'ITSM Process Specialists',
        text: 'Learn to Build the Automations Your Processes Need.',
      },
    ],
    outcomes: [
      'Work with the Task Table and the ITSM Data Model',
      'Write JavaScript with GlideRecord and GlideSystem',
      'Write Client Scripts and UI Policies for ITSM Forms',
      'Build Business Rules, Script Includes and GlideAjax Calls',
      'Automate Major Incidents, Problem Creation and Change Risk Checks',
      'Integrate ServiceNow with REST APIs and IntegrationHub',
      'Build Service Portal Widgets',
      'Test with ATF and Move Work with Update Sets',
    ],
    modules: [
      {
        title: 'ITSM Processes for Developers',
        summary: 'The Tables, States and Relationships Your Code Works With.',
        topics: [
          'The Task Table and Task-Based ITSM Tables',
          'Incident, Problem and Change Lifecycles',
          'Request and RITM Structure',
          'CMDB Basics',
          'Where Code Is Needed in ITSM',
        ],
        lab: 'Map ITSM Tables and Relationships in the Schema Map.',
      },
      {
        title: 'JavaScript & Glide API',
        summary: 'The Coding Base for ServiceNow.',
        topics: [
          'JavaScript Essentials',
          'GlideRecord Queries and Updates',
          'GlideSystem Methods',
          'Background Scripts',
          'Script Debugging and Logs',
        ],
        lab: 'Write GlideRecord Scripts That Report Open Incidents by Group.',
      },
      {
        title: 'Client-Side Scripting for ITSM Forms',
        summary: 'Guide Agents as They Log and Update Tickets.',
        topics: [
          'onLoad, onChange and onSubmit Client Scripts',
          'g_form and g_user',
          'UI Policies and Data Policies',
          'Catalog Client Scripts',
          'Client Script Performance',
        ],
        lab: 'Write Client Scripts That Guide Agents When Logging Incidents.',
      },
      {
        title: 'Server-Side Scripting & Automation',
        summary: 'The Server Logic Behind ITSM.',
        topics: [
          'Business Rules: Before, After and Async',
          'Script Includes and GlideAjax',
          'Assignment and Escalation Logic',
          'Scheduled Jobs',
          'Events and Event-Driven Notifications',
        ],
        lab: 'Build Assignment Logic in a Script Include and Call It from a Business Rule.',
      },
      {
        title: 'Incident, Problem & Change Automation',
        summary: 'Automate the Key ITSM Scenarios.',
        topics: [
          'Major Incident Automation',
          'Auto-Creating Problems from Repeat Incidents',
          'Change Risk Calculation and Conflict Checks',
          'SLA Definitions and Scripting',
          'Flow Designer with Script Steps',
        ],
        lab: 'Automate Major Incident Creation and Change Conflict Checks.',
      },
      {
        title: 'Integrations',
        summary: 'Connect ServiceNow to Monitoring, Chat and DevOps Tools.',
        topics: [
          'Outbound REST Messages',
          'Scripted REST APIs',
          'IntegrationHub Spokes',
          'Import Sets and Transform Maps',
          'Inbound Email Actions',
          'Authentication for APIs',
        ],
        lab: 'Create Incidents from a Monitoring Alert Through a Scripted REST API.',
      },
      {
        title: 'Service Portal & Self-Service',
        summary: 'The Self-Service Experience Employees Use to Raise Tickets.',
        topics: [
          'Service Portal Structure',
          'Widget Development',
          'Catalog Items and Record Producers',
          'Knowledge in the Portal',
          'Virtual Agent Basics',
          'Portal Performance',
        ],
        lab: 'Build a Portal Widget That Shows a User’s Open Tickets.',
      },
      {
        title: 'Delivery, Testing & Career Readiness',
        summary: 'Move Code Safely, Then Prepare for Certification and Interviews.',
        topics: [
          'Update Sets and Scoped Apps',
          'Automated Test Framework (ATF)',
          'Instance Scan',
          'CAD and CIS-ITSM Exam Practice',
          'Developer Interview Questions',
          'Mock Interviews',
        ],
        lab: 'Write ATF Tests and Move Your Work with an Update Set.',
      },
    ],
    tools: [
      'ServiceNow Platform',
      'Personal Developer Instance (PDI)',
      'JavaScript',
      'Glide API',
      'Business Rules',
      'Script Includes',
      'Flow Designer',
      'IntegrationHub',
      'REST API Explorer',
      'Service Portal',
      'Update Sets',
      'Automated Test Framework (ATF)',
    ],
    skills: [
      'JavaScript for ServiceNow',
      'Glide API',
      'Client Scripts and UI Policies',
      'Business Rules and Script Includes',
      'GlideAjax',
      'ITSM Automation',
      'Scripted REST APIs',
      'IntegrationHub',
      'Service Portal Widgets',
      'ATF and Update Sets',
    ],
    projects: [
      {
        title: 'Smart Incident Assignment',
        problem: 'Incidents Sit Unassigned, and the Right Team Finds Out Too Late.',
        text: 'Script Auto-Assignment and Escalation for Incidents Based on Category, CI and Workload.',
        result: 'Incidents Are Assigned and Escalated Automatically by Category, CI and Workload.',
        stack: ['Business Rules', 'Script Includes'],
      },
      {
        title: 'Monitoring Tool Integration',
        problem: 'Monitoring Alerts Arrive by Email, and Engineers Create Tickets by Hand.',
        text: 'Create Incidents Automatically from Monitoring Alerts Through a Scripted REST API.',
        result: 'Alerts Create Incidents Automatically Through an API.',
        stack: ['Scripted REST API', 'IntegrationHub'],
      },
      {
        title: 'Change Risk Checker',
        problem: 'Risky Changes Go Live Without Checks, Causing Outages.',
        text: 'Build a Change Risk Score and Conflict Check, with a Portal View for Approvers.',
        result: 'Every Change Gets a Risk Score and Conflict Check Before Approval.',
        stack: ['Script Includes', 'Service Portal'],
      },
    ],
    capstone:
      'Build and Hand Over a Set of ITSM Enhancements for a Sample Company: Scripts, an Integration, a Portal Widget and ATF Tests, Packaged in an Update Set.',
    certificationIntro:
      'ServiceNow Runs Its Own Certification Exams. You Register and Pay for an Exam on ServiceNow University and Sit It with Pearson VUE, Remotely or at a Test Centre; the Exam Fee Is Paid to ServiceNow. For CAD, ServiceNow Suggests Its Welcome to ServiceNow, Scripting in ServiceNow Fundamentals and Application Development Fundamentals Courses; CSA Is Not a Listed Prerequisite. For CIS-ITSM, ServiceNow Requires the CIS – Data Foundations (CMDB and CSDM) Certification First and Suggests CSA-Level Administration Knowledge, Which This Course Assumes. Check Each Exam Page on ServiceNow University Before You Book.',
    certifications: [
      {
        name: 'ServiceNow Certified Application Developer (CAD)',
        note: 'Prepared in This Course: Scripting, Integrations, Scoped Apps and Testing, with Exam Practice in Module 8.',
      },
      {
        name: 'ServiceNow Certified Implementation Specialist – IT Service Management (CIS-ITSM)',
        note: 'Prepared in the ITSM Modules, with Exam Practice in Module 8. ServiceNow Requires the CIS – Data Foundations (CMDB and CSDM) Certification First, Which This Course Does Not Cover in Full.',
      },
    ],
    roles: [
      {
        title: 'ServiceNow Developer',
        text: 'Writes Scripts and Integrations for ITSM.',
        level: 'Junior to Mid',
      },
      {
        title: 'ServiceNow ITSM Developer',
        text: 'Builds and Maintains ITSM Automations.',
        level: 'Junior to Mid',
      },
      {
        title: 'ServiceNow Admin/Developer',
        text: 'Combines Admin and Development Work.',
        level: 'Junior to Mid',
      },
      {
        title: 'ServiceNow Integration Developer',
        text: 'Connects ServiceNow with Other Systems.',
        level: 'Mid',
      },
      {
        title: 'ServiceNow Platform Engineer',
        text: 'Keeps Instance Code, Upgrades and Performance Healthy.',
        level: 'Mid',
      },
      {
        title: 'ServiceNow Technical Consultant',
        text: 'Designs and Builds ITSM Solutions for Clients.',
        level: 'Experienced',
      },
    ],
    careers: {
      // Two rows for the same AmbitionBox role: the second is labelled "(experienced)" because the table uses role as its key.
      salaries: [
        { role: 'ServiceNow Developer', experience: '1 to 3 Years', pay: '₹5.5 L to ₹13.6 L' },
        { role: 'ServiceNow Developer (Experienced)', experience: '3 to 6 Years', pay: '₹7.8 L to ₹21.2 L' },
      ],
      salaryNote:
        'Annual Salary Ranges from AmbitionBox (Accessed November 2026). Actual Pay Depends on the Company, City, Skills and Experience.',
      path: [
        { stage: 'Start (with Admin Skills)', roles: 'ServiceNow Developer, Admin/Developer' },
        { stage: 'Grow (2 to 5 Years)', roles: 'ITSM Developer, Integration Developer' },
        { stage: 'Lead (5+ Years)', roles: 'Technical Consultant, ServiceNow Architect' },
      ],
    },
    faqs: [
      {
        q: 'Do I Need to Be a ServiceNow Admin Before This Course?',
        a: 'It Is Recommended. CSA-Level Knowledge of Tables, Forms and Roles Makes Development Much Easier. If You Are New to ServiceNow, Start with Our ServiceNow Admin Course; Module 1 Here Also Recaps the ITSM Tables.',
      },
      {
        q: 'What Is the ServiceNow Developer Course Syllabus?',
        a: 'Eight Modules: ITSM Processes for Developers, JavaScript and the Glide API, Client-Side Scripting, Server-Side Scripting, Incident, Problem and Change Automation, Integrations, Service Portal, and Testing with Career Readiness. Every Module Has a Hands-on Lab.',
      },
      {
        q: 'Which Language Is Used for ServiceNow Scripting?',
        a: 'JavaScript, Together with ServiceNow’s Glide APIs Such as GlideRecord, GlideSystem and GlideForm. This ServiceNow Scripting Course Teaches JavaScript from the Essentials.',
      },
      {
        q: 'What Is the Glide API in ServiceNow?',
        a: 'A Set of ServiceNow JavaScript Classes for Working with the Platform. GlideRecord Reads and Changes Records, GlideSystem Gives System Functions and Logging, and GlideForm (g_form) Controls Forms in the Browser.',
      },
      {
        q: 'What Is the Difference Between a Client Script and a Business Rule?',
        a: 'Client Scripts Run in the User’s Browser on Forms. Business Rules Run on the Server When Records Are Saved, Deleted or Queried.',
      },
      {
        q: 'What Is a Script Include?',
        a: 'Reusable Server-Side Code That Other Scripts Can Call, so Logic Is Written Once.',
      },
      {
        q: 'What Is IntegrationHub?',
        a: 'ServiceNow’s Tool for Connecting to Other Systems with Ready-Made Spokes and Flow Actions.',
      },
      {
        q: 'Does This Course Prepare Me for the ServiceNow CAD Certification?',
        a: 'Yes. The Scripting, Integration and Testing Modules Build the Skills the ServiceNow Certified Application Developer (CAD) Exam Tests, with Exam Practice in Module 8. CSA Is Not a Listed Prerequisite for CAD. ServiceNow Suggests Its Own Fundamentals Courses, and You Register and Pay for the Exam on ServiceNow University.',
      },
      {
        q: 'What Do I Need Before the ServiceNow CIS-ITSM Certification Exam?',
        a: 'ServiceNow Requires the CIS – Data Foundations (CMDB and CSDM) Certification Before CIS-ITSM, and Its Learning Path Suggests CSA-Level Administration Knowledge First. This Course Assumes That Knowledge but Does Not Cover CIS – Data Foundations in Full. Check the CIS-ITSM Page on ServiceNow University Before You Book.',
      },
      {
        q: 'What Is ATF in ServiceNow?',
        a: 'The Automated Test Framework, ServiceNow’s Tool for Automated Testing of Forms, Scripts and Flows.',
      },
      {
        q: 'Are There ServiceNow Developer Jobs in Hyderabad?',
        a: 'Yes. IT Services Firms and Global Capability Centres in Hyderabad Hire ServiceNow Developers. Entry Roles Such as ServiceNow Developer or Admin/Developer Suit People with Admin Skills Who Can Script.',
      },
      {
        q: 'Is ServiceNow Development a Good Career?',
        a: 'Developer Roles Pay More Than Admin Roles. AmbitionBox Lists ServiceNow Developer Salaries of ₹5.5 L to ₹13.6 L a Year in India for 1 to 3 Years of Experience, and ₹7.8 L to ₹21.2 L for 3 to 6 Years (November 2026). You Can Grow into Integration, Technical Consulting or Architect Roles.',
      },
      {
        q: 'What Can I Learn After ServiceNow ITSM Development?',
        a: 'A Product Course Such as HRSD, CSM or GRC, ServiceNow FDSE for AI Agents, or the Full ServiceNow Masters Program.',
      },
      {
        q: 'Are the ServiceNow Developer Classes Live or Recorded?',
        a: 'Both. Classes Are Live and Instructor-Led, Online or In-Class in Hyderabad, and Every Class Is Recorded so You Can Revise or Catch up. ARA Solutions Is Based in Hyderabad.',
      },
      {
        q: 'What Is the ServiceNow Developer Course Fee in Hyderabad?',
        a: 'Fees Depend on the Batch and Payment Option. Call or WhatsApp +91 90100 09225 for the Current Fees, EMI Options and the Next Batch Date.',
      },
      {
        q: 'Does the ServiceNow Developer Course Include Placement Support?',
        a: 'Yes. It Includes Resume and LinkedIn Help, Mock Interviews and Job Referrals Through ARA’s IT Staffing Clients and Partner Companies Until You Land Your First Offer. Offers Depend on Your Interview Performance.',
      },
    ],
  },
  {
    ...servicenow,
    slug: 'servicenow-hrsd',
    name: 'ServiceNow HR Service Delivery (HRSD)',
    shortName: 'ServiceNow HRSD',
    // From the client's page document (Nov 2026), written for the keywords chosen on 24 Nov 2026: primary
    // "servicenow hrsd training in hyderabad"; secondary "servicenow hrsd course", "servicenow hrsd
    // certification", "servicenow hrsd jobs in hyderabad". The 11 modules and their topics are the trainer's
    // syllabus, kept as they were (10 modules, then certification & career); a lab is added only where one of
    // the document's labs matches the module. ServiceNow renamed the Employee Service Center "Employee Center"
    // (Rome release, 2021); the module keeps the trainer's name and an FAQ explains the change.
    h1: 'ServiceNow HRSD Training in Hyderabad',
    tagline: 'Configure ServiceNow HRSD: HR Cases, SLAs, Lifecycle Events and the Employee Center Portal.',
    summary:
      'A ServiceNow HRSD Developer Builds the HR Help Desk Employees Use for Everything from Salary Letters to Onboarding. This ServiceNow HRSD Training in Hyderabad Takes You Through a Full Employee Journey: HR Services Routed to the Right Center of Excellence, SLAs That Keep HR on Time, an Onboarding Lifecycle Event and the Employee Portal That Ties It Together.',
    prerequisites:
      'ServiceNow Administration Knowledge (CSA Level) Is Recommended, Because HRSD Is Built on the Core Platform. A Basic Understanding of IT Concepts Helps.',
    details: {
      mode: 'Live, Online or In-Class in Hyderabad',
      coding: 'No Coding Needed',
      location: 'Hyderabad',
    },
    highlights: ['HR Cases & SLAs', 'Lifecycle Events & Onboarding', 'CIS-HR Exam Preparation'],
    about: {
      paragraphs: [
        'Our ServiceNow HRSD Training in Hyderabad Teaches You to Set up the HR Help Desk Large Companies Use for Employee Requests, HR Cases and Onboarding. HR Service Delivery (HRSD) Brings HR Services, HR Cases and the Employee Portal Together in One Place on ServiceNow.',
        'The ServiceNow HRSD Course Follows the Trainer’s Syllabus: Ten Modules on HR Roles and Profiles, HR Cases and SLAs, Centers of Excellence and HR Services, HR Criteria and Record Producers, Service Activities, Lifecycle Events and the Employee Service Center, Then a Final Module for the CIS-HR Exam and Interviews. Classes Are Live and Instructor-Led, and You Practise on Your Own ServiceNow Personal Developer Instance (PDI).',
      ],
      whyTitle: 'Why Learn ServiceNow HRSD in 2026',
      why: [
        'HRSD Is a Specialist ServiceNow Skill: Companies That Run HR on ServiceNow Need People Who Can Configure It.',
        'A Good Fit for HR Professionals Moving into HR Technology.',
        'A Clear Certification Goal: CIS-HR Is ServiceNow’s Certification for Implementing HR Service Delivery.',
      ],
    },
    audience: [
      {
        title: 'ServiceNow Administrators',
        text: 'Add HR Service Delivery, a Specialist ServiceNow Product, to Your Platform Skills.',
      },
      {
        title: 'HR Professionals',
        text: 'Use Your Knowledge of HR Processes to Move into HR Technology Roles.',
      },
      {
        title: 'Freshers and IT Support Professionals',
        text: 'Start a ServiceNow Career in a Focused Product with Clear Job Roles.',
      },
    ],
    outcomes: [
      'Configure HR Roles and HR Profiles to Control Access to HR Data',
      'Create and Manage HR Cases from Request to Closure',
      'Set up Centers of Excellence and HR Services That Employees Can Request',
      'Configure SLAs so HR Cases Are Handled on Time',
      'Build HR Criteria and Record Producers to Control Who Sees Which Service',
      'Design Service Activities That Complete an HR Service Step by Step',
      'Build Lifecycle Events Such as Employee Onboarding',
      'Configure Employee Center (Formerly the Employee Service Center) so Employees Can Find HR Services and Raise Requests',
    ],
    modules: [
      {
        title: 'HRSD Foundations & HR Roles',
        summary: 'What HRSD Is and Who Can Do What in It.',
        topics: [
          'HRSD Overview and HR Teams on ServiceNow',
          'HR Roles and Permissions',
          'HR Application Navigation',
          'HR Data Security Basics',
        ],
        lab: 'Activate HRSD on Your PDI and Assign HR Roles to Test Users.',
      },
      {
        title: 'HR Profiles & Case Creation',
        summary: 'The Employee Record and the HR Case.',
        topics: [
          'HR Profiles and Employee Data',
          'Creating HR Cases',
          'Case Fields, States and Assignment',
          'Opening Cases on Behalf of Employees',
        ],
        lab: 'Create HR Profiles and Open HR Cases on Behalf of Employees.',
      },
      {
        title: 'Centers of Excellence',
        summary: 'How HR Work Is Organised.',
        topics: ['HR Centers of Excellence (COE)', 'Linking Services to COEs'],
      },
      {
        title: 'HR Case & SLA Configuration',
        summary: 'Making Sure Requests Are Handled on Time.',
        topics: [
          'HR Case Configuration',
          'Assignment and Routing',
          'SLA Definitions and Conditions',
          'SLA Breaches and Escalation',
        ],
        lab: 'Configure Assignment Rules and an SLA for HR Cases with a Breach Warning.',
      },
      {
        title: 'HR Services',
        summary: 'How HR Work Is Offered to Employees.',
        topics: ['HR Service Configuration', 'Service Categories and Topic Details'],
        lab: 'Set up a Payroll COE with Three HR Services.',
      },
      {
        title: 'HR Lifecycle Events',
        summary: 'Running Multi-Step HR Processes.',
        topics: [
          'Lifecycle Event Types',
          'Activity Sets and Order',
          'Onboarding and Offboarding Examples',
          'Tracking Event Progress',
        ],
        lab: 'Build an Onboarding Lifecycle Event with HR, IT and Manager Activities.',
      },
      {
        title: 'HR Criteria & Record Producers',
        summary: 'Controlling Who Sees Which Service.',
        topics: [
          'HR Criteria and User Criteria',
          'Record Producers for HR Services',
          'Mapping Producers to Services',
        ],
        lab: 'Build HR Criteria and a Record Producer for One Country’s Employees.',
      },
      {
        title: 'Service Activities',
        summary: 'Turning Requests into Work.',
        topics: ['Defining Service Activities'],
      },
      {
        title: 'HR Case Management',
        summary: 'Working Cases End to End.',
        topics: ['Service Activities Inside Cases', 'Managing and Closing HR Cases'],
      },
      {
        title: 'Employee Service Center',
        summary: 'The Employee Portal.',
        topics: ['Employee Service Center Setup', 'HR Services on the Portal'],
        lab: 'Configure the Employee Service Center and Test the Full Employee Journey.',
      },
      {
        title: 'Certification & Career Readiness',
        summary: 'Preparing for the CIS-HR Exam and Job Interviews.',
        topics: [
          'CIS-HR Exam Topics and Practice Questions',
          'HRSD Interview Questions',
          'Resume and LinkedIn for HRSD Roles',
          'Mock Interview',
        ],
        lab: 'Take a Timed CIS-HR Practice Test and Review Weak Areas.',
      },
    ],
    tools: [
      'ServiceNow Platform',
      'HR Service Delivery (HRSD)',
      'HR Case Management',
      'HR Services',
      'HR Criteria',
      'Record Producers',
      'Lifecycle Events',
      'Service Level Agreements (SLAs)',
      'Employee Center (Formerly Employee Service Center)',
      'Personal Developer Instance (PDI)',
    ],
    skills: [
      'HR Roles and Data Privacy',
      'HR Case Management',
      'Centers of Excellence',
      'HR Service Configuration',
      'SLAs for HR',
      'HR Criteria',
      'Record Producers',
      'Lifecycle Events',
      'Employee Center Portal',
      'CIS-HR Exam Readiness',
    ],
    projects: [
      {
        title: 'Employee Onboarding Lifecycle',
        problem: 'New Joiners Wait for Laptops, Access and HR Tasks Because Nothing Is Coordinated.',
        text: 'Configure Onboarding with Ordered Activities for HR, IT and the Manager.',
        result: 'Onboarding Runs in Order, with Every Task Assigned to HR, IT or the Manager.',
        stack: ['Lifecycle Events', 'HR Services', 'Service Activities'],
      },
      {
        title: 'HR Case Management System',
        problem: 'HR Requests Arrive by Email and Nobody Knows Which Are Overdue.',
        text: 'Build Case Creation, Routing to Centers of Excellence, SLAs and Escalation.',
        result: 'HR Cases Are Routed to the Right COE, with SLAs and Escalation.',
        stack: ['HR Case Management', 'SLA', 'Centers of Excellence'],
      },
      {
        title: 'Employee Center Portal',
        problem: 'Employees Cannot Find HR Information, so They Raise Duplicate Requests.',
        text: 'Set up the Portal Where Employees Find HR Services and Raise Requests.',
        result: 'A Self-Service Portal Where Employees Find Answers and Raise the Right Request.',
        stack: ['Employee Center', 'Record Producers', 'HR Criteria'],
      },
    ],
    capstone:
      'Set up HRSD for a Sample Company: HR Roles, Centers of Excellence and HR Services, SLAs, an Onboarding Lifecycle Event and the Employee Center Portal, Demonstrated End to End.',
    certificationIntro:
      'ServiceNow Certifications Are Issued Only by ServiceNow, so No Training Institute Can Certify You Directly. This Course Prepares You for the Topics of the CIS-HR Exam. You Book and Pay for the Exam Yourself on ServiceNow University, Which Sets Its Own Eligibility Rules, and ServiceNow Recommends Three to Six Months of Experience on ServiceNow Projects, Including at Least One HR Project. An Advisor Can Explain the Current Steps.',
    certifications: [
      {
        name: 'ServiceNow Certified Implementation Specialist – Human Resources (CIS-HR)',
        note: 'Covered Across Modules 1 to 10, with Exam Preparation in Module 11.',
      },
      {
        name: 'ServiceNow Certified System Administrator (CSA)',
        note: 'Not Covered by This Course. Learners Usually Pass CSA Before Taking CIS-HR.',
      },
    ],
    roles: [
      {
        title: 'ServiceNow HRSD Developer',
        text: 'Builds HR Cases, Services, Record Producers and Lifecycle Events.',
        level: 'Junior to Mid',
      },
      {
        title: 'ServiceNow HRSD Technical Consultant',
        text: 'Designs and Builds HRSD Solutions for Clients.',
        level: 'Experienced',
      },
      {
        title: 'ServiceNow HRSD Consultant',
        text: 'Maps Client HR Processes to HRSD.',
        level: 'Mid to Senior',
      },
      {
        title: 'ServiceNow HRSD Implementation Specialist',
        text: 'Sets up HRSD from Centers of Excellence to the Employee Portal.',
        level: 'Mid',
      },
      { title: 'ServiceNow HR Administrator', text: 'Runs HRSD Day to Day.', level: 'Fresher to Mid' },
      {
        title: 'Employee Center (ESC) Developer',
        text: 'Builds and Maintains the Employee Portal.',
        level: 'Junior to Mid',
      },
    ],
    careers: {
      salaries: [
        { role: 'ServiceNow Administrator', experience: '1 to 7 Years', pay: '₹2.7 L to ₹10 L' },
        { role: 'ServiceNow Developer', experience: '1 to 3 Years', pay: '₹5.5 L to ₹13.6 L' },
      ],
      salaryNote:
        'Annual Salary Ranges for ServiceNow Roles in General, from AmbitionBox (Accessed November 2026). Actual Pay Depends on the Company, City, Skills and Experience.',
      path: [
        { stage: 'Start (0 to 2 Years)', roles: 'ServiceNow HR Administrator, Junior HRSD Developer' },
        { stage: 'Grow (2 to 5 Years)', roles: 'HRSD Developer, HRSD Implementation Specialist' },
        { stage: 'Lead (5+ Years)', roles: 'HRSD Technical Consultant, HRSD Architect' },
      ],
    },
    faqs: [
      {
        q: 'What Is ServiceNow HRSD?',
        a: 'ServiceNow HR Service Delivery (HRSD) Is the ServiceNow Product HR Teams Use to Handle Employee Requests, HR Cases and Processes Such as Onboarding in One Place. HRSD Developers and Consultants Configure It for Each Company.',
      },
      {
        q: 'What Is the ServiceNow HRSD Syllabus?',
        a: 'Eleven Modules: HRSD Foundations and HR Roles, HR Profiles and Case Creation, Centers of Excellence, HR Case and SLA Configuration, HR Services, HR Lifecycle Events, HR Criteria and Record Producers, Service Activities, HR Case Management, the Employee Service Center, and Certification and Career Readiness. Most Modules Include a Hands-on Lab.',
      },
      {
        q: 'Which ServiceNow HRSD Certification Does This Course Prepare Me For?',
        a: 'The ServiceNow Certified Implementation Specialist – Human Resources (CIS-HR), ServiceNow’s HRSD Certification, with Practice Tests in Module 11. You Book and Pay for the Exam on ServiceNow University. CSA Is Not Covered Here; Most Learners Pass It Before CIS-HR.',
      },
      {
        q: 'Do I Need ServiceNow Admin Experience Before the HRSD Course?',
        a: 'It Is Recommended. HRSD Runs on the Core ServiceNow Platform, so CSA-Level Knowledge of Tables, Forms and Roles Makes the Course Much Easier to Follow. If You Are New to ServiceNow, Start with ServiceNow Platform Administration; an Advisor Can Help You Plan Both.',
      },
      {
        q: 'Can HR Professionals Without Coding Learn HRSD?',
        a: 'Yes. Most HRSD Work Is Configuration, so It Needs Much Less Coding Than ServiceNow Development. Your Knowledge of HR Processes Such as Onboarding and Case Handling Is a Real Advantage.',
      },
      {
        q: 'Are the ServiceNow HRSD Classes Live or Recorded?',
        a: 'Both. Classes Are Live and Instructor-Led, Online or In-Class in Hyderabad, and Every Class Is Recorded so You Can Revise or Catch up. ARA Solutions Is Based in Hyderabad.',
      },
      {
        q: 'How Is ServiceNow HRSD Different from ITSM?',
        a: 'ITSM Handles IT Requests and Incidents. HRSD Handles Employee HR Requests, with Extra Privacy Controls for HR Data, Centers of Excellence and Lifecycle Events Such as Onboarding.',
      },
      {
        q: 'What Is an HR Center of Excellence in ServiceNow?',
        a: 'A Center of Excellence (COE) Groups HR Services by Area, Such as Payroll or Benefits, so Each Request Reaches the HR Team That Owns It.',
      },
      {
        q: 'What Is a Lifecycle Event in ServiceNow HRSD?',
        a: 'A Multi-Step HR Process, Such as Onboarding or Offboarding, Where Activities for HR, IT and the Manager Run in Order and Progress Is Tracked in One Place.',
      },
      {
        q: 'Is the Employee Service Center the Same as Employee Center?',
        a: 'Yes, It Is the Same HR Portal Under a Newer Name. From the Rome Release (2021), ServiceNow Renamed and Extended the Employee Service Center as Employee Center, on the Same /Esc Portal. Employees Use It to Find HR Information and Raise Requests That Become HR Cases.',
      },
      {
        q: 'What Does a ServiceNow HRSD Developer Do?',
        a: 'An HRSD Developer Builds and Configures HR Cases, HR Services, Record Producers and Lifecycle Events, and Keeps the Employee Portal Working. Many Start as a ServiceNow HR Administrator or Junior HRSD Developer and Grow into Consultant Roles.',
      },
      {
        q: 'Are There ServiceNow HRSD Jobs in Hyderabad?',
        a: 'Yes. IT Services Firms and Consultancies in Hyderabad Post ServiceNow HRSD Developer, Consultant and Architect Roles. Many Ask for a Few Years of ServiceNow Experience, so Freshers Usually Start as an HR Administrator or Junior HRSD Developer.',
      },
      {
        q: 'What ServiceNow HRSD Interview Questions Should I Prepare For?',
        a: 'Expect Questions on HR Cases and Their States, Centers of Excellence and HR Services, HR Criteria and User Criteria, Record Producers, Lifecycle Events, SLAs and HR Data Security. Module 11 Covers Common HRSD Interview Questions and Ends with a Mock Interview.',
      },
      {
        q: 'What Is the ServiceNow HRSD Course Fee in Hyderabad?',
        a: 'Fees Depend on the Batch and Payment Option. Call or WhatsApp +91 90100 09225 for the Current Fees, EMI Options and the Next Batch Date.',
      },
      {
        q: 'Does the ServiceNow HRSD Training in Hyderabad Include Placement Support?',
        a: 'Yes. It Includes Resume and LinkedIn Help for HRSD Roles, Mock Interviews and Job Referrals Through ARA’s IT Staffing Clients and Partner Companies Until You Land Your First Offer. Offers Depend on Your Interview Performance.',
      },
    ],
  },
  {
    ...servicenow,
    slug: 'servicenow-crm',
    name: 'ServiceNow CSM (Customer Service Management)',
    shortName: 'ServiceNow CSM',
    // Named CSM everywhere a visitor sees the course (menu, breadcrumb, heading); "CRM" stays in the text as
    // the other name people search for, and in the address (/servicenow-crm/) so existing links keep working.
    // From the client's page document (Nov 2026), written for the keywords chosen on 24 Nov 2026: primary
    // "servicenow csm training"; secondary "servicenow crm course", "servicenow cis-csm certification",
    // "servicenow csm jobs in hyderabad". The document's syllabus covers Customer Service Management only
    // (Field Service and Sales and Order Management are no longer listed). CSA is recommended, not required,
    // before CIS-CSM.
    h1: 'ServiceNow CSM Training in Hyderabad',
    tagline: 'Run Customer Service on ServiceNow: Cases, Agents, Portals and AI.',
    summary:
      'A ServiceNow CSM Specialist Builds the Customer Service Operation Companies Use to Resolve Customer Issues by Email, Chat and Portal. This ServiceNow CSM Training in Hyderabad Goes Beyond Case Forms: You Route Cases to the Right Agent, Give Customers a Working Self-Service Portal and Use ServiceNow Otto (Formerly Now Assist) to Summarise Cases and Draft Resolution Notes.',
    prerequisites:
      'ServiceNow Admin Knowledge (CSA Level) Is Recommended. Customer Service or CRM Experience Helps.',
    details: {
      mode: 'Live, Online or In-Class in Hyderabad',
      coding: 'No Coding Needed',
      location: 'Hyderabad',
    },
    highlights: [
      'Case Management & Routing',
      'Agent Workspace & Customer Portal',
      'CIS-CSM Exam Preparation',
    ],
    about: {
      paragraphs: [
        'Our ServiceNow CRM Course in Hyderabad Focuses on Customer Service Management (CSM), the ServiceNow Product Companies Use to Serve Their Own Customers. CSM Brings Customer Cases, Agents, Portals and Channels Together on One Platform.',
        'You Configure the Customer Data Model, Case Management and Routing, the Agent Workspace, a Customer Self-Service Portal, Omnichannel and Virtual Agent, Entitlements and SLAs, and ServiceNow Otto Features That Summarise Cases and Draft Resolution Notes. Classes Are Live and Instructor-Led, and the Course Prepares You for the ServiceNow CIS-CSM Certification Exam.',
      ],
      whyTitle: 'Why Learn ServiceNow CSM in 2026',
      why: [
        'Companies That Run Customer Service on ServiceNow Need People Who Can Configure CSM.',
        'Customer Service Skills Transfer: CRM, Support and Salesforce Experience All Help.',
        'AI Is Built In: The Course Covers ServiceNow Otto (Formerly Now Assist) in CSM, ServiceNow’s Generative AI for Service Agents.',
      ],
    },
    audience: [
      {
        title: 'ServiceNow Administrators',
        text: 'Add CSM, ServiceNow’s Customer Service Product, to Your Platform Skills.',
      },
      {
        title: 'CRM and Customer Service Professionals',
        text: 'Move from Running Service Teams to Configuring the Platform.',
      },
      {
        title: 'Salesforce or Dynamics Professionals',
        text: 'Add ServiceNow CRM to Your CRM Experience.',
      },
    ],
    outcomes: [
      'Explain How CSM Differs from ITSM and Set up CSM Roles',
      'Model B2B and B2C Customers with Accounts, Contacts, Consumers and Assets',
      'Configure Case Types, States, Assignment and Escalations',
      'Route Cases and Chats with Advanced Work Assignment',
      'Set up the CSM Configurable Workspace with Playbooks',
      'Build a Customer Self-Service Portal with Knowledge and Catalog Items',
      'Connect Email, Chat and Virtual Agent Channels',
      'Configure Entitlements and SLAs, and Use ServiceNow Otto for Case Summaries',
    ],
    modules: [
      {
        title: 'CSM Foundations',
        summary: 'How ServiceNow CSM Runs Customer Service.',
        topics: [
          'What CSM and ServiceNow CRM Are',
          'B2B and B2C Service Models',
          'CSM Applications and Roles',
          'CSM vs ITSM',
          'Activating CSM',
        ],
        lab: 'Activate CSM on Your PDI and Explore CSM Roles.',
      },
      {
        title: 'Customer Data Model',
        summary: 'Who the Customers Are and What They Own.',
        topics: [
          'Accounts and Contacts',
          'Consumers for B2C',
          'Products, Assets and Install Base',
          'Account Relationships',
          'Customer Data Security',
          'Asset-Based Service',
        ],
        lab: 'Create Accounts, Contacts, Consumers and Assets.',
      },
      {
        title: 'Case Management',
        summary: 'How Customer Cases Are Created, Worked and Closed.',
        topics: [
          'Case Lifecycle and States',
          'Case Types and Templates',
          'Assignment and Advanced Work Assignment',
          'Escalations',
          'Case Tasks',
        ],
        lab: 'Configure Case Types, States and Assignment with Advanced Work Assignment.',
      },
      {
        title: 'Agent Workspace',
        summary: 'The Workspace Service Agents Use Every Day.',
        topics: [
          'CSM Configurable Workspace',
          'Playbooks',
          'Agent Assist and Recommended Actions',
          'Interaction Records',
          'Workspace Configuration',
          'Agent Productivity Metrics',
        ],
        lab: 'Set up the CSM Configurable Workspace with a Playbook.',
      },
      {
        title: 'Customer Portal & Self-Service',
        summary: 'Where Customers Find Answers and Raise Cases.',
        topics: [
          'Customer Service Portal',
          'Knowledge Management',
          'Catalog Items for Customers',
          'Communities Basics',
          'Portal Security',
          'Portal Branding',
        ],
        lab: 'Build a Customer Portal with Knowledge and Case Creation.',
      },
      {
        title: 'Omnichannel & Virtual Agent',
        summary: 'Connect the Channels Customers Use.',
        topics: [
          'Email and Web Channels',
          'Chat and Messaging',
          'Virtual Agent Topics',
          'Channel Routing',
          'Interaction Management',
          'Channel Analytics',
        ],
        lab: 'Build a Virtual Agent Topic and Route a Chat to an Agent.',
      },
      {
        title: 'Entitlements, SLAs & AI',
        summary: 'Make Service Measurable, with ServiceNow Otto to Help Agents.',
        topics: [
          'Entitlements and Contracts',
          'SLAs for Customer Cases',
          'Case Summaries with ServiceNow Otto',
          'Resolution Notes and Knowledge Generation',
          'Service Reports and Dashboards',
        ],
        lab: 'Configure an Entitlement and SLA and Test ServiceNow Otto Case Summaries.',
      },
      {
        title: 'Certification & Career Readiness',
        summary: 'Get CIS-CSM Ready and Interview-Ready.',
        topics: [
          'CIS-CSM Exam Practice',
          'CSM Interview Questions',
          'Capstone Review',
          'Resume and LinkedIn',
          'Mock Interviews',
          'Exam-Day Strategy',
        ],
        lab: 'Take a Timed CIS-CSM Practice Test and Review Weak Areas.',
      },
    ],
    tools: [
      'ServiceNow Platform',
      'Customer Service Management (CSM)',
      'CSM Configurable Workspace',
      'Advanced Work Assignment',
      'Customer Service Portal',
      'Knowledge Management',
      'Virtual Agent',
      'Playbooks',
      'Service Level Agreements (SLAs)',
      'ServiceNow Otto (Formerly Now Assist)',
      'Performance Analytics',
      'Personal Developer Instance (PDI)',
    ],
    skills: [
      'CSM Data Model',
      'Case Management',
      'Advanced Work Assignment',
      'Agent Workspace',
      'Customer Portal',
      'Knowledge Management',
      'Virtual Agent',
      'Entitlements and SLAs',
      'ServiceNow Otto (Formerly Now Assist)',
      'Service Reporting',
    ],
    projects: [
      {
        title: 'B2B Case Management Setup',
        problem: 'A B2B Company’s Support Cases Reach the Wrong Team and Contracts Are Not Checked.',
        text: 'Configure Accounts, Contacts, Case Routing and Entitlements for a B2B Company.',
        result: 'Cases Are Routed by Skill and Checked Against Customer Entitlements.',
        stack: ['CSM', 'Advanced Work Assignment', 'Entitlements'],
      },
      {
        title: 'Customer Self-Service Portal',
        problem: 'Customers Call Support for Answers That Already Exist.',
        text: 'Build a Portal with Knowledge, Catalog Items and Case Creation.',
        result: 'A Self-Service Portal That Answers Routine Questions and Creates Cases When Needed.',
        stack: ['Customer Service Portal', 'Knowledge'],
      },
      {
        title: 'AI-Assisted Service Desk',
        problem: 'Agents Spend Too Long Reading Case History.',
        text: 'Add a Virtual Agent Topic and ServiceNow Otto Case Summaries to the Agent Workspace.',
        result:
          'Agents Read a Short Case Summary Instead of the Full History, and Virtual Agent Handles Routine Chats.',
        stack: ['Virtual Agent', 'ServiceNow Otto', 'Configurable Workspace'],
      },
    ],
    capstone:
      'Set up Customer Service for a Sample Company: Data Model, Case Routing, Agent Workspace, Portal, Virtual Agent, Entitlements and AI Features, Demonstrated End to End.',
    certificationIntro:
      'ServiceNow Certifications Are Issued Only by ServiceNow, so No Training Institute Can Certify You Directly. This Course Prepares You for the Topics of the CIS-CSM Exam. You Book and Pay for the Exam Yourself on ServiceNow University, Which Sets Its Own Eligibility Rules. CSA-Level Platform Knowledge Is Recommended First. An Advisor Can Explain the Current Steps.',
    certifications: [
      {
        name: 'ServiceNow Certified Implementation Specialist – Customer Service Management (CIS-CSM)',
        note: 'Covered Across Modules 1 to 7, with Timed Practice Tests in Module 8.',
      },
      {
        name: 'ServiceNow Certified System Administrator (CSA)',
        note: 'Not Covered by This Course. Recommended Before CIS-CSM; If You Are New to ServiceNow, Start with ServiceNow Platform Administration.',
      },
    ],
    roles: [
      {
        title: 'ServiceNow CSM Developer',
        text: 'Builds and Configures CSM Cases, Workspace and Portal.',
        level: 'Junior to Mid',
      },
      {
        title: 'ServiceNow CSM Consultant',
        text: 'Designs CSM Solutions for Clients.',
        level: 'Mid to Senior',
      },
      {
        title: 'ServiceNow CRM Analyst',
        text: 'Supports and Improves Customer Service on ServiceNow.',
        level: 'Fresher to Mid',
      },
      { title: 'ServiceNow CSM Implementation Specialist', text: 'Sets up CSM for a Company.', level: 'Mid' },
      {
        title: 'Customer Service Platform Administrator',
        text: 'Runs the CSM Platform Day to Day.',
        level: 'Fresher to Mid',
      },
      {
        title: 'Virtual Agent Developer',
        text: 'Builds Chatbot Conversations for Customers.',
        level: 'Junior to Mid',
      },
    ],
    careers: {
      salaries: [
        { role: 'ServiceNow Administrator', experience: '1 to 7 Years', pay: '₹2.7 L to ₹10 L' },
        { role: 'ServiceNow Developer', experience: '1 to 3 Years', pay: '₹5.5 L to ₹13.6 L' },
      ],
      salaryNote:
        'Annual Salary Ranges for ServiceNow Roles in General, from AmbitionBox (Accessed November 2026). Actual Pay Depends on the Company, City, Skills and Experience.',
      path: [
        { stage: 'Start (0 to 2 Years)', roles: 'CSM Administrator, ServiceNow CRM Analyst' },
        { stage: 'Grow (2 to 5 Years)', roles: 'CSM Developer, CSM Implementation Specialist' },
        { stage: 'Lead (5+ Years)', roles: 'CSM Consultant, CRM Solution Architect' },
      ],
    },
    faqs: [
      {
        q: 'What Is ServiceNow CSM?',
        a: 'Customer Service Management (CSM) Is ServiceNow’s Product for Running Customer Service: Cases, Agents, Portals and Channels on One Platform. CSM Specialists Configure It so Each Customer Issue Reaches the Right Agent and Gets Resolved.',
      },
      {
        q: 'Is ServiceNow CRM the Same as CSM?',
        a: 'CSM Is the Core of ServiceNow’s CRM Offering for Customer Service. ServiceNow Also Offers Sales and Order Management on the Same Platform; This Course Focuses on CSM.',
      },
      {
        q: 'What Is the ServiceNow CSM Syllabus?',
        a: 'Eight Modules: CSM Foundations, the Customer Data Model, Case Management, the Agent Workspace, the Customer Portal and Self-Service, Omnichannel and Virtual Agent, Entitlements, SLAs and AI, and Certification and Career Readiness. Every Module Has a Hands-on Lab.',
      },
      {
        q: 'Which Certification Does the ServiceNow CSM Course Prepare Me For?',
        a: 'The ServiceNow Certified Implementation Specialist – Customer Service Management (CIS-CSM), with Timed Practice Tests in Module 8. You Book and Pay for the Exam on ServiceNow University. CSA Is Recommended First but Is Not Covered in This Course.',
      },
      {
        q: 'Do I Need ServiceNow Admin Experience for the CSM Course?',
        a: 'It Is Recommended. CSA-Level Knowledge of Tables, Forms and Roles Makes CSM Much Easier to Configure. If You Are New to ServiceNow, Start with ServiceNow Platform Administration; an Advisor Can Help You Plan Both.',
      },
      {
        q: 'Are the ServiceNow CSM Classes Live or Recorded?',
        a: 'Both. Classes Are Live and Instructor-Led, Online or In-Class in Hyderabad, and Every Class Is Recorded so You Can Revise or Catch up. ARA Solutions Is Based in Hyderabad.',
      },
      {
        q: 'How Is ServiceNow CSM Different from ITSM?',
        a: 'ITSM Serves Employees with IT Issues. CSM Serves a Company’s External Customers, with Accounts, Contacts, Entitlements and Customer Portals.',
      },
      {
        q: 'How Does ServiceNow CRM Compare with Salesforce?',
        a: 'Both Are Used to Run Customer Service. ServiceNow CSM Is Built to Connect Customer Cases with the Teams That Fix the Underlying Issue, Such as IT and Operations, on the Same Platform. If You Know Salesforce, Your CRM Knowledge Transfers, and the Course Shows How ServiceNow Handles the Same Processes.',
      },
      {
        q: 'What Is Advanced Work Assignment?',
        a: 'A ServiceNow Feature That Routes Cases and Chats to an Available Agent with the Right Skills and Capacity.',
      },
      {
        q: 'What Is the CSM Configurable Workspace?',
        a: 'The Agent Workspace Where Service Agents See Cases, Customer Details and Recommended Actions in One Place.',
      },
      {
        q: 'Does the Course Cover ServiceNow Otto (Formerly Now Assist) in CSM?',
        a: 'Yes. Module 7 Uses ServiceNow Otto to Summarise Cases, Draft Resolution Notes and Create Knowledge Articles from Cases.',
      },
      {
        q: 'What Does a ServiceNow CSM Developer Do?',
        a: 'A CSM Developer Builds and Configures Customer Cases, the Agent Workspace, the Customer Portal and Virtual Agent Conversations. Many Start as a ServiceNow CRM Analyst or Customer Service Platform Administrator and Grow into CSM Developer Roles.',
      },
      {
        q: 'Are There ServiceNow CSM Jobs in Hyderabad?',
        a: 'Yes. IT Services Firms and Consultancies in Hyderabad Post ServiceNow CSM Developer and Consultant Roles, Often Together with ITSM. Many Ask for a Few Years of ServiceNow Experience, so Freshers Usually Start as a CRM Analyst or CSM Administrator.',
      },
      {
        q: 'What ServiceNow CSM Interview Questions Should I Prepare For?',
        a: 'Expect Questions on Accounts, Contacts and Consumers, Case States and Assignment, Advanced Work Assignment, Entitlements and SLAs, the Configurable Workspace and the Customer Portal. Module 8 Covers Common CSM Interview Questions and Ends with Mock Interviews.',
      },
      {
        q: 'What Is the ServiceNow CSM Course Fee in Hyderabad?',
        a: 'Fees Depend on the Batch and Payment Option. Call or WhatsApp +91 90100 09225 for the Current Fees, EMI Options and the Next Batch Date.',
      },
      {
        q: 'Does the ServiceNow CSM Training Include Placement Support?',
        a: 'Yes. It Includes Resume and LinkedIn Help, Mock Interviews and Job Referrals Through ARA’s IT Staffing Clients and Partner Companies Until You Land Your First Offer. Offers Depend on Your Interview Performance.',
      },
    ],
  },
  {
    ...servicenow,
    slug: 'servicenow-grc',
    name: 'ServiceNow Governance, Risk & Compliance (GRC)',
    shortName: 'ServiceNow GRC',
    // From the client's page document (Nov 2026), written for the keywords chosen on 24 Nov 2026: primary
    // "servicenow grc training in hyderabad"; secondary "servicenow grc course", "servicenow grc certification",
    // "servicenow grc jobs". ServiceNow renamed Vendor Risk Management to Third-party Risk Management (TPRM),
    // so module 7 uses the new name. ServiceNow University lists CSA as a suggested prerequisite for CIS-RC,
    // not a requirement.
    h1: 'ServiceNow GRC Training in Hyderabad',
    tagline: 'Run Governance, Risk and Compliance on ServiceNow: Policies, Controls, Risks and Audits.',
    summary:
      'A ServiceNow GRC Specialist Builds the System Companies Use to Prove They Follow the Rules. This ServiceNow GRC Training in Hyderabad Goes Beyond Frameworks on Slides: You Configure Entities, Controls and Risk Assessments, Run an Audit Engagement and Set up Continuous Monitoring That Flags Failing Controls Automatically.',
    prerequisites:
      'ServiceNow Admin Knowledge (CSA Level) Is Recommended. Audit, Risk or Compliance Experience Helps but Is Not Required.',
    details: {
      mode: 'Live, Online or In-Class in Hyderabad',
      coding: 'No Coding Needed',
      location: 'Hyderabad',
    },
    highlights: [
      'Policy, Risk & Audit',
      'Continuous Monitoring & Third-Party Risk',
      'CIS-RC Exam Preparation',
    ],
    about: {
      paragraphs: [
        'Our ServiceNow GRC Training in Hyderabad Teaches Governance, Risk, and Compliance on ServiceNow, Which ServiceNow Also Sells as Integrated Risk Management (IRM). Companies Use It to Manage Policies, Controls, Risks and Audits in One Place, and GRC Specialists Help Banks, Insurers and Other Regulated Firms Prove They Follow Laws and Standards.',
        'The ServiceNow GRC Course Covers the Entity Framework, Policy and Compliance, Risk Frameworks and Assessments, Audit Engagements, Continuous Monitoring and Third-Party Risk. Classes Are Live and Instructor-Led, You Practise on Your Own ServiceNow Personal Developer Instance (PDI), and the Course Prepares You for the CIS-RC (Risk and Compliance) Exam.',
      ],
      whyTitle: 'Why Learn ServiceNow GRC in 2026',
      why: [
        'GRC Is a Specialist ServiceNow Skill That Sets You Apart from General Administrators.',
        'Companies Face More Regulation Every Year and Need Tools That Prove They Comply.',
        'A Strong Move for Audit, Risk and Compliance Professionals into Technology Roles.',
      ],
    },
    audience: [
      {
        title: 'ServiceNow Administrators',
        text: 'Add GRC, a Specialist ServiceNow Product, to Your Platform Skills.',
      },
      {
        title: 'Audit, Risk & Compliance Professionals',
        text: 'Move into GRC Technology Roles Using Your Domain Knowledge.',
      },
      { title: 'Security Professionals', text: 'Connect Security Work to Risk and Compliance.' },
    ],
    outcomes: [
      'Explain How ServiceNow GRC Supports the Three Lines of Defence',
      'Configure Entity Types, Entity Classes and Scoping',
      'Load Authority Documents and Turn Citations into Controls',
      'Run Control Attestations and Track Compliance',
      'Build a Risk Framework and Run Scored Risk Assessments',
      'Plan and Run an Audit Engagement with Tests and Findings',
      'Set up Indicators That Test Controls Automatically',
      'Tier Third Parties and Send Them Risk Assessments',
    ],
    modules: [
      {
        title: 'GRC Foundations',
        summary: 'What GRC Means and How ServiceNow Supports It.',
        topics: [
          'GRC Concepts',
          'Three Lines of Defence',
          'ServiceNow GRC (IRM) Applications',
          'GRC Roles',
          'GRC Architecture',
          'Activating GRC on a Practice Instance',
        ],
        lab: 'Activate GRC on Your PDI and Assign GRC Roles.',
      },
      {
        title: 'Entity Framework',
        summary: 'Everything in GRC Hangs off Entities: The Things a Company Must Govern.',
        topics: [
          'Entities and Entity Types',
          'Entity Classes',
          'Scoping',
          'Entity Owners',
          'Entity Filters',
          'Entity Hierarchies',
        ],
        lab: 'Create Entity Types and Classes, Then Scope Entities.',
      },
      {
        title: 'Policy & Compliance',
        summary: 'How Rules Turn into Controls.',
        topics: [
          'Authority Documents and Citations',
          'Policies and Policy Statements',
          'Control Objectives and Controls',
          'Policy Lifecycle',
          'Control Attestations',
          'Compliance Dashboards',
        ],
        lab: 'Load an Authority Document and Generate Controls.',
      },
      {
        title: 'Risk Management',
        summary: 'How Risks Are Identified, Scored and Tracked.',
        topics: [
          'Risk Framework and Risk Statements',
          'Risk Library',
          'Risk Scoring and Criteria',
          'Risk Assessments',
          'Risk Appetite',
          'Risk Dashboards',
        ],
        lab: 'Build a Risk Framework and Run a Risk Assessment.',
      },
      {
        title: 'Audit Management',
        summary: 'Plan and Run Audits in ServiceNow.',
        topics: [
          'Audit Planning',
          'Audit Engagements',
          'Audit Tasks and Testing',
          'Findings and Issues',
          'Remediation',
          'Audit Reports',
        ],
        lab: 'Run an Audit Engagement with Tests and Findings.',
      },
      {
        title: 'Continuous Monitoring & Issues',
        summary: 'Check Controls Automatically and Manage What Fails.',
        topics: [
          'Indicators and Indicator Templates',
          'Automated Control Testing',
          'Issue Management and Issue Workflows',
          'Remediation Tasks',
        ],
        lab: 'Create an Indicator That Tests a Control Automatically.',
      },
      {
        title: 'Third-party Risk Management',
        summary: 'Manage the Risk That Suppliers Bring.',
        topics: [
          'Third-Party Portfolio and Tiering',
          'Third-Party Assessments and Questionnaires',
          'Third-Party Issues',
          'Third-Party Risk Reporting',
          'Third-Party Portal',
        ],
        lab: 'Tier Vendors and Send a Third-Party Risk Assessment.',
      },
      {
        title: 'Certification & Career Readiness',
        summary: 'Prepare for the CIS-RC Exam and GRC Interviews.',
        topics: [
          'CIS-RC Exam Practice',
          'Exam-Day Strategy',
          'ServiceNow GRC Interview Questions',
          'Capstone Review',
          'Resume and LinkedIn',
          'Mock Interviews',
        ],
        lab: 'Take a Timed CIS-RC Practice Test and Review Weak Areas.',
      },
    ],
    tools: [
      'ServiceNow Platform',
      'Governance, Risk, and Compliance (GRC)',
      'Integrated Risk Management (IRM)',
      'Policy and Compliance Management',
      'Risk Management',
      'Audit Management',
      'Indicators (Continuous Monitoring)',
      'Third-party Risk Management (TPRM)',
      'Entity Framework',
      'Performance Analytics',
      'Personal Developer Instance (PDI)',
    ],
    skills: [
      'GRC Concepts',
      'Entity Framework',
      'Policy and Compliance',
      'Control Management',
      'Risk Frameworks and Scoring',
      'Audit Management',
      'Continuous Monitoring',
      'Issue Management',
      'Third-Party Risk',
      'CIS-RC Exam Readiness',
    ],
    projects: [
      {
        title: 'ISO 27001 Compliance Setup',
        problem: 'A Company Must Prove ISO 27001 Compliance but Tracks Its Controls in Spreadsheets.',
        text: 'Load an Authority Document, Create Controls and Run Attestations for a Business Unit.',
        result: 'Controls Are Tracked, Attested and Reported in One System.',
        stack: ['Policy and Compliance', 'Controls', 'Attestations'],
      },
      {
        title: 'Enterprise Risk Register',
        problem: 'Leaders Cannot See the Company’s Top Risks in One Place.',
        text: 'Build a Risk Framework, Risk Statements and Scored Assessments with a Dashboard.',
        result: 'A Scored Risk Register with a Dashboard for Leadership.',
        stack: ['Risk Management', 'Risk Assessments', 'Dashboards'],
      },
      {
        title: 'Internal Audit Engagement',
        problem: 'Internal Audits Are Slow and Findings Are Not Followed Up.',
        text: 'Run an Audit with Tests, Findings and Remediation Tracking.',
        result: 'Audits, Findings and Remediation Are Tracked to Closure.',
        stack: ['Audit Management', 'Findings', 'Remediation'],
      },
    ],
    capstone:
      'Set up GRC for a Sample Bank: Entities, Policies and Controls, a Risk Register, an Audit Engagement, Continuous Monitoring and Third-Party Risk, Demonstrated End to End.',
    certificationIntro:
      'ServiceNow Certifications Are Issued Only by ServiceNow, so No Training Institute Can Certify You Directly. This Course Prepares You for the Topics of the CIS-RC Exam. You Book and Pay for the Exam Yourself on ServiceNow University, Which Sets Its Own Eligibility Rules and Links Exam Eligibility to Its GRC: Integrated Risk Management (IRM) Implementation Course. ServiceNow Suggests CSA-Level Platform Knowledge First and Recommends About Six Months of Hands-on Experience on ServiceNow Projects. An Advisor Can Explain the Current Steps.',
    certifications: [
      {
        name: 'ServiceNow Certified Implementation Specialist – Risk and Compliance (CIS-RC)',
        note: 'Covers Policy and Compliance, Risk, Audit and the Entity Framework: Modules 1 to 6, with Timed Practice Tests in Module 8.',
      },
      {
        name: 'ServiceNow Certified System Administrator (CSA)',
        note: 'Not Covered by This Course. Recommended Before CIS-RC; If You Are New to ServiceNow, Start with ServiceNow Platform Administration.',
      },
      {
        name: 'ServiceNow Certified Implementation Specialist – Third-party Risk Management (CIS-TPRM)',
        note: 'A Next Step. Module 7 Introduces Third-party Risk Management; This Separate Exam Goes Deeper into Implementing It.',
      },
    ],
    roles: [
      {
        title: 'ServiceNow GRC Developer',
        text: 'Configures GRC Applications and Automations.',
        level: 'Junior to Mid',
      },
      {
        title: 'ServiceNow GRC Consultant',
        text: 'Designs GRC Solutions for Clients.',
        level: 'Mid to Senior',
      },
      {
        title: 'ServiceNow IRM Analyst',
        text: 'Supports and Improves Risk and Compliance Processes.',
        level: 'Fresher to Mid',
      },
      { title: 'GRC Implementation Specialist', text: 'Sets up GRC for a Company.', level: 'Mid' },
      {
        title: 'Risk and Compliance Analyst',
        text: 'Runs Risk Assessments and Compliance Checks.',
        level: 'Fresher to Mid',
      },
      {
        title: 'Vendor Risk Analyst',
        text: 'Assesses the Risk That Suppliers Bring.',
        level: 'Fresher to Mid',
      },
    ],
    careers: {
      salaries: [
        { role: 'ServiceNow Administrator', experience: '1 to 7 Years', pay: '₹2.7 L to ₹10 L' },
        { role: 'ServiceNow Developer', experience: '1 to 3 Years', pay: '₹5.5 L to ₹13.6 L' },
      ],
      salaryNote:
        'Annual Salary Ranges for ServiceNow Roles in General, Not GRC Roles Specifically, from AmbitionBox (Accessed November 2026). Actual Pay Depends on the Company, City, Skills and Experience.',
      path: [
        { stage: 'Start (0 to 2 Years)', roles: 'IRM Analyst, Risk and Compliance Analyst' },
        { stage: 'Grow (2 to 5 Years)', roles: 'GRC Developer, GRC Implementation Specialist' },
        { stage: 'Lead (5+ Years)', roles: 'GRC Consultant, IRM Architect' },
      ],
    },
    faqs: [
      {
        q: 'What Is ServiceNow GRC?',
        a: 'ServiceNow Governance, Risk, and Compliance (GRC) Is the ServiceNow Product Companies Use to Set Rules, Manage Risks and Prove They Follow Laws and Standards, with Policies, Controls, Risks and Audits in One Place.',
      },
      {
        q: 'Is ServiceNow GRC the Same as IRM?',
        a: 'Yes, in Practice. ServiceNow Calls the Product Line Governance, Risk, and Compliance and Sells It in Integrated Risk Management (IRM) Packages, so Job Posts and Documentation Use Both Names.',
      },
      {
        q: 'Who Should Join This ServiceNow GRC Course?',
        a: 'ServiceNow Administrators, Audit, Risk and Compliance Professionals, and Security Professionals. CSA-Level Platform Knowledge Is Recommended. Audit or Risk Experience Helps but Is Not Required, Because the Course Explains GRC Concepts Before Configuring Them.',
      },
      {
        q: 'Which ServiceNow GRC Modules Does the Course Cover?',
        a: 'Policy and Compliance Management, Risk Management, Audit Management, Continuous Monitoring with Indicators and Third-party Risk Management, All Built on the Entity Framework. The Eight Modules End with Certification and Career Readiness, and Every Module Has a Hands-on Lab.',
      },
      {
        q: 'Which ServiceNow GRC Certification Does This Course Prepare Me For?',
        a: 'The ServiceNow Certified Implementation Specialist – Risk and Compliance (CIS-RC), with Timed Practice Tests in Module 8. You Book and Pay for the Exam on ServiceNow University. CIS-TPRM, for Third-Party Risk, Is a Separate Exam and a Good Next Step.',
      },
      {
        q: 'Do I Need the CSA Certification Before CIS-RC?',
        a: 'ServiceNow University Lists CSA-Level Knowledge as a Suggested Prerequisite, Not a Requirement. It Makes GRC Much Easier to Learn. If You Are New to ServiceNow, Start with ServiceNow Platform Administration; an Advisor Can Help You Plan Both.',
      },
      {
        q: 'What Is an Entity in ServiceNow GRC?',
        a: 'Anything the Company Must Govern, Such as a Business Unit, an Application or a Location. Controls and Risks Are Linked to Entities, so the Entity Framework Decides What Each Policy and Risk Applies To.',
      },
      {
        q: 'What Is Policy and Compliance Management in ServiceNow?',
        a: 'The GRC Application That Turns Laws and Standards into Controls. You Load Authority Documents, Link Their Citations to Control Objectives and Ask Control Owners to Attest That Each Control Works.',
      },
      {
        q: 'What Is Third-party Risk Management in ServiceNow?',
        a: 'The GRC Application for Supplier Risk: Tiering Third Parties, Sending Them Risk Assessments and Tracking Issues. It Replaced ServiceNow’s Older Vendor Risk Management, and Module 7 Covers It.',
      },
      {
        q: 'What Is Continuous Monitoring in ServiceNow GRC?',
        a: 'Automated Checks, Called Indicators, That Test Controls Regularly and Raise Issues When Something Fails.',
      },
      {
        q: 'What ServiceNow GRC Jobs Can I Apply for After the Course?',
        a: 'Entry Roles Include IRM Analyst, Risk and Compliance Analyst and Vendor Risk Analyst. With Experience Come GRC Developer, GRC Implementation Specialist and GRC Consultant Roles. Banks, Insurers, Consulting Firms and IT Services Companies That Implement ServiceNow for Regulated Clients Hire for Them.',
      },
      {
        q: 'What ServiceNow GRC Interview Questions Should I Prepare For?',
        a: 'Expect Questions on the Entity Framework, Authority Documents and Citations, Controls and Attestations, Risk Scoring, Audit Engagements, Indicators and Third-Party Risk. Module 8 Covers Common GRC Interview Questions and Ends with Mock Interviews.',
      },
      {
        q: 'Are the ServiceNow GRC Classes Live or Recorded?',
        a: 'Both. Classes Are Live and Instructor-Led, Online or In-Class in Hyderabad, and Every Class Is Recorded so You Can Revise or Catch up. ARA Solutions Is Based in Hyderabad.',
      },
      {
        q: 'What Is the ServiceNow GRC Course Fee in Hyderabad?',
        a: 'Fees Depend on the Batch and Payment Option. Call or WhatsApp +91 90100 09225 for the Current Fees, EMI Options and the Next Batch Date.',
      },
      {
        q: 'Does the ServiceNow GRC Training in Hyderabad Include Placement Support?',
        a: 'Yes. It Includes Resume and LinkedIn Help, Mock Interviews and Job Referrals Through ARA’s IT Staffing Clients and Partner Companies Until You Land Your First Offer. Offers Depend on Your Interview Performance.',
      },
    ],
  },
  {
    ...servicenow,
    slug: 'servicenow-fdse',
    name: 'ServiceNow Forward Deployed Software Engineer (FDSE)',
    // Menu and breadcrumb name starts with the heading's words, so the page a visitor lands on matches the link.
    shortName: 'ServiceNow AI Agents (FDSE)',
    // From the client's page document (Nov 2026), written for the keywords chosen on 24 Nov 2026: primary
    // "servicenow ai agents course"; secondary "servicenow ai agent developer", "servicenow forward deployed
    // engineer", "servicenow ai certification". "servicenow cad certification" belongs to the ITSM Development
    // page. Product names follow ServiceNow's 2026 renames: Now Assist is now ServiceNow Otto, Now Assist Skill
    // Kit is AI Skill Kit, Now Assist Data Kit is AI Data Kit and AI Control Tower is Super Intelligence Control
    // Tower. ServiceNow has no full AI certification; its AI micro-certifications are for executive sponsors.
    h1: 'ServiceNow AI Agents Course in Hyderabad (FDSE)',
    tagline: 'Build Apps, AI Skills and Agents on ServiceNow, Side by Side with Customers.',
    summary:
      'A ServiceNow Forward Deployed Software Engineer Works with Customers to Turn Their Problems into Working Apps and AI Agents on the ServiceNow AI Platform. This Course Goes Past Switching on ServiceNow Otto: You Build a Custom App, a Custom AI Skill and an Agentic Workflow, Connect Them to Outside Systems and Govern Them in Super Intelligence Control Tower.',
    prerequisites:
      'Programming Experience (JavaScript or Another Language) and ServiceNow Basics Are Recommended. The Course Suits Developers and Experienced ServiceNow Professionals.',
    details: {
      mode: 'Live, Online or In-Class in Hyderabad',
      coding: 'Coding Required (JavaScript)',
      location: 'Hyderabad',
    },
    highlights: ['AI Agent Studio & AI Skill Kit', 'Apps & Integrations', 'CAD Exam Preparation'],
    about: {
      paragraphs: [
        'Our ServiceNow AI Agents Course Is for Developers Who Want to Build Apps and AI Solutions Directly with Customers, the Way a ServiceNow Forward Deployed Engineer Does. Forward Deployed Software Engineers (FDSEs) Turn a Customer’s Problem into a Working ServiceNow Solution Quickly, from Custom Apps to AI Agents.',
        'You Run Discovery, Build Scoped Apps in ServiceNow Studio, Integrate Outside Systems, Create Custom Skills in AI Skill Kit (Formerly Now Assist Skill Kit), Build Agentic Workflows in AI Agent Studio and Govern Them in Super Intelligence Control Tower (Formerly AI Control Tower). Classes Are Live and Instructor-Led, and the Course Prepares You for the Certified Application Developer (CAD) Exam.',
      ],
      whyTitle: 'Why Learn ServiceNow AI Agents in 2026',
      why: [
        'ServiceNow Is Bringing AI Agents to All Its Products Under the ServiceNow Otto Name.',
        'Forward Deployed Roles Combine Coding with Direct Impact on Customers.',
        'It Builds on the Developer Skills You Already Have.',
      ],
    },
    audience: [
      { title: 'ServiceNow Developers', text: 'Move into AI Agent and Solution Engineering Roles.' },
      { title: 'Software Developers', text: 'Bring Your Coding Skills to the ServiceNow AI Platform.' },
      {
        title: 'Experienced ServiceNow Consultants',
        text: 'Add Hands-on Build Skills for Customer-Facing Delivery.',
      },
    ],
    outcomes: [
      'Run Customer Discovery and Scope a Pilot with Success Metrics',
      'Build Scoped Apps in ServiceNow Studio and App Engine',
      'Write Server and Client Code with the Glide API and UI Builder',
      'Connect Outside Systems with REST, IntegrationHub and MCP',
      'Build and Test Custom AI Skills in AI Skill Kit',
      'Build AI Agents and Agentic Workflows in AI Agent Studio',
      'Govern Agents and Skills in Super Intelligence Control Tower',
      'Test with ATF, Deploy and Hand a Solution Over to the Customer',
    ],
    modules: [
      {
        title: 'The Forward Deployed Role',
        summary: 'How FDSEs Work with Customers to Deliver Value Fast.',
        topics: [
          'What an FDSE Does',
          'Customer Discovery',
          'Scoping a Pilot',
          'Success Metrics',
          'Working with Customer Teams',
          'Writing a Pilot Proposal',
        ],
        lab: 'Run a Mock Discovery and Write a Pilot Scope.',
      },
      {
        title: 'Building Apps in ServiceNow Studio',
        summary: 'Scoped Applications, Built the Way Real Projects Are Delivered.',
        topics: [
          'Scoped Applications',
          'ServiceNow Studio',
          'Tables, Forms and Modules',
          'App Engine Basics',
          'Application Roles and Access',
          'Source Control',
        ],
        lab: 'Build a Scoped App with Tables, Forms and Modules in ServiceNow Studio.',
      },
      {
        title: 'Server & Client Development',
        summary: 'The Code Behind Custom Apps.',
        topics: [
          'Glide API',
          'Business Rules and Script Includes',
          'Client Scripts and UI Policies',
          'UI Builder Basics',
          'Debugging',
          'Code Review',
        ],
        lab: 'Write Business Rules, Script Includes and a UI Builder Page.',
      },
      {
        title: 'Integrations',
        summary: 'Connect the Systems a Customer Already Has.',
        topics: [
          'Outbound and Scripted REST',
          'IntegrationHub Spokes',
          'Import Sets',
          'MCP Client in AI Agent Studio',
          'API Authentication',
          'Error Handling',
        ],
        lab: 'Connect to an Outside API with IntegrationHub and Handle Errors.',
      },
      {
        title: 'Custom AI Skills with AI Skill Kit',
        summary: 'Build Your Own Generative AI Skills.',
        topics: [
          'ServiceNow Otto (Formerly Now Assist) and Skills',
          'AI Skill Kit (Formerly Now Assist Skill Kit)',
          'Prompt Design',
          'Testing with AI Data Kit',
          'Prompt Versioning',
          'Deploying Skills',
        ],
        lab: 'Build and Test a Custom Skill in AI Skill Kit.',
      },
      {
        title: 'AI Agents & Agentic Workflows',
        summary: 'Agents That Plan and Act.',
        topics: [
          'AI Agent Studio',
          'Agent Roles, Instructions and Tools',
          'Agentic Workflows',
          'Orchestrating Several Agents',
          'Testing Agents',
          'Human Approval Steps',
        ],
        lab: 'Build Two Agents and an Agentic Workflow in AI Agent Studio.',
      },
      {
        title: 'Governance, Testing & Deployment',
        summary: 'Make AI Safe for Production.',
        topics: [
          'Super Intelligence Control Tower (Formerly AI Control Tower)',
          'Guardian Content Checks',
          'Automated Test Framework (ATF)',
          'Update Sets and the App Repository',
          'Handover Documentation',
          'Production Readiness',
        ],
        lab: 'Review Agents in Super Intelligence Control Tower and Add ATF Tests.',
      },
      {
        title: 'Capstone & Career Readiness',
        summary: 'Deliver a Full Customer Solution and Get Interview-Ready.',
        topics: [
          'Capstone Pilot Delivery',
          'Presenting to Stakeholders',
          'CAD Exam Practice',
          'ServiceNow AI Learning Paths',
          'ServiceNow AI Agent Interview Questions',
          'Mock Interviews',
        ],
        lab: 'Deliver the Capstone Pilot with a Handover Pack.',
      },
    ],
    tools: [
      'ServiceNow AI Platform',
      'ServiceNow Studio',
      'App Engine',
      'UI Builder',
      'JavaScript & Glide API',
      'IntegrationHub',
      'Model Context Protocol (MCP)',
      'ServiceNow Otto (Formerly Now Assist)',
      'AI Skill Kit',
      'AI Data Kit',
      'AI Agent Studio',
      'Super Intelligence Control Tower',
      'Automated Test Framework',
    ],
    skills: [
      'Customer Discovery',
      'Scoped App Development',
      'Glide API and UI Builder',
      'IntegrationHub and REST',
      'AI Skill Kit',
      'AI Agent Studio',
      'Agentic Workflows',
      'AI Governance',
      'Automated Testing',
      'Solution Delivery',
    ],
    projects: [
      {
        title: 'Customer Intake App',
        problem: 'A Customer Runs a Key Process on Email and Spreadsheets.',
        text: 'Build a Scoped App for the Process with Forms, Logic and a REST Integration.',
        result: 'A Scoped App with Forms, Logic and an Integration Replaces the Manual Process.',
        stack: ['ServiceNow Studio', 'IntegrationHub', 'REST'],
      },
      {
        title: 'Custom AI Skill',
        problem: 'Agents Write the Same Responses Again and Again.',
        text: 'Build a Skill in AI Skill Kit That Drafts Responses from App Data, and Test It with a Dataset in AI Data Kit.',
        result: 'A Custom AI Skill Drafts Responses from App Data.',
        stack: ['AI Skill Kit', 'AI Data Kit'],
      },
      {
        title: 'Agentic Workflow Pilot',
        problem: 'A Customer Wants Proof That AI Agents Can Resolve Requests Safely.',
        text: 'Build Agents That Triage and Resolve Requests, with a Human Approval Step, Governed in Super Intelligence Control Tower.',
        result: 'A Governed Agentic Workflow Pilot with Measured Results.',
        stack: ['AI Agent Studio', 'Super Intelligence Control Tower'],
      },
    ],
    capstone:
      'Run a Complete Forward Deployed Engagement for a Sample Customer: Discovery, a Custom App, an AI Skill, an Agentic Workflow and Governance, Presented as a Pilot Result.',
    certificationIntro:
      'ServiceNow Certifications Are Issued Only by ServiceNow, so No Training Institute Can Certify You Directly. ServiceNow Has No Full Certification for AI Agents Yet: Its AI Micro-Certifications, Such as the Agentic AI Executive Micro-Certification, Are Short Courses for Executive Sponsors, Not Developer Credentials. For Developers, the Main Exam Is the Certified Application Developer (CAD), Which This Course Prepares You for. You Book and Pay for It Yourself on ServiceNow University. An Advisor Can Explain the Current Steps.',
    certifications: [
      {
        name: 'ServiceNow Certified Application Developer (CAD)',
        note: 'Covered by the App, Scripting and Integration Modules, with Practice Tests in Module 8. ServiceNow Recommends About Six Months of Hands-on App Development Before the Exam.',
      },
      {
        name: 'ServiceNow Certified System Administrator (CSA)',
        note: 'Not Required for CAD and Not Covered by This Course, but Useful Platform Knowledge. ServiceNow Platform Administration Prepares You for It.',
      },
    ],
    roles: [
      {
        title: 'Forward Deployed Software Engineer',
        text: 'Builds Solutions Directly with Customers.',
        level: 'Experienced',
      },
      {
        title: 'ServiceNow AI Agent Developer',
        text: 'Builds and Governs AI Agents and Skills.',
        level: 'Mid to Senior',
      },
      { title: 'ServiceNow Developer', text: 'Builds Apps and Integrations.', level: 'Junior to Mid' },
      { title: 'ServiceNow Solution Engineer', text: 'Prototypes and Demos Solutions.', level: 'Mid' },
      {
        title: 'ServiceNow Technical Consultant',
        text: 'Designs and Builds Client Solutions.',
        level: 'Experienced',
      },
      {
        title: 'App Engine Developer',
        text: 'Builds Custom Low-Code and Pro-Code Apps.',
        level: 'Junior to Mid',
      },
    ],
    careers: {
      salaries: [
        { role: 'ServiceNow Developer', experience: '1 to 3 Years', pay: '₹5.5 L to ₹13.6 L' },
        { role: 'Experienced ServiceNow Developer', experience: '3 to 6 Years', pay: '₹7.8 L to ₹21.2 L' },
      ],
      salaryNote:
        'Annual Salary Ranges for ServiceNow Developers in General, Not Forward Deployed or AI Agent Roles Specifically, from AmbitionBox (Accessed November 2026). Actual Pay Depends on the Company, City, Skills and Experience.',
      path: [
        { stage: 'Entry (with Developer Experience)', roles: 'ServiceNow Developer, App Engine Developer' },
        { stage: 'Grow (2 to 5 Years)', roles: 'AI Agent Developer, Forward Deployed Software Engineer' },
        { stage: 'Lead (5+ Years)', roles: 'Solution Engineer, ServiceNow AI Architect' },
      ],
    },
    faqs: [
      {
        q: 'What Does a ServiceNow Forward Deployed Engineer Do?',
        a: 'A Forward Deployed Software Engineer (FDSE) Works Directly with a Customer’s Team to Turn a Problem into a Working ServiceNow Solution Quickly, from a Custom App to AI Agents. The Role Mixes Coding, Problem Solving and Customer Communication.',
      },
      {
        q: 'Who Is This ServiceNow AI Agents Course For?',
        a: 'Developers and Experienced ServiceNow Professionals. It Is Not a First ServiceNow Course: If You Are New to the Platform, Start with ServiceNow Platform Administration; an Advisor Can Suggest a Path.',
      },
      {
        q: 'What Does a ServiceNow AI Agent Developer Do?',
        a: 'Builds, Tests and Governs AI Agents and AI Skills on ServiceNow: What Each Agent Does, Which Tools It Can Use, When a Person Must Approve, and How It Is Monitored Once It Is Live.',
      },
      {
        q: 'What Is AI Agent Studio in ServiceNow?',
        a: 'ServiceNow’s Tool for Building AI Agents. You Define Each Agent’s Role, Instructions and the Tools It Can Use, Then Combine Agents into Agentic Workflows. Module 6 Is Built Around It.',
      },
      {
        q: 'What Is AI Skill Kit (Formerly Now Assist Skill Kit) in ServiceNow?',
        a: 'ServiceNow’s Tool for Building Custom Generative AI Skills, Now Called AI Skill Kit. You Set the Inputs, the Prompt and Where the Output Appears, Then Test the Skill Before Deploying It. Module 5 Covers It.',
      },
      {
        q: 'What Is Super Intelligence Control Tower (Formerly AI Control Tower)?',
        a: 'ServiceNow’s Hub for Tracking and Governing the AI Agents, Models and Skills a Company Runs. ServiceNow Now Calls It Super Intelligence Control Tower, and Module 7 Uses It to Review Agents Before Go-Live.',
      },
      {
        q: 'Is There a ServiceNow AI Certification?',
        a: 'Not a Full One yet. ServiceNow’s AI Micro-Certifications, Such as the Agentic AI Executive Micro-Certification, Are Short Courses for Executive Sponsors. For Developers, the Main Exam Is CAD, Which This Course Prepares You For.',
      },
      {
        q: 'Does the Course Cover ServiceNow App Engine?',
        a: 'Yes. Module 2 Builds Scoped Apps with ServiceNow Studio and App Engine, and the Customer Intake Project Turns a Manual Process into an App.',
      },
      {
        q: 'Which ServiceNow Agentic AI Use Cases Will I Build?',
        a: 'An AI Skill That Drafts Responses from App Data, and an Agentic Workflow Where Agents Triage and Resolve Requests with a Human Approval Step, Alongside a Customer Intake App. The Capstone Brings Them Together as a Customer Pilot.',
      },
      {
        q: 'Do I Need JavaScript for the FDSE Course?',
        a: 'Yes, Basic JavaScript Helps. Module 3 Covers the ServiceNow Coding You Need, and You Need No Previous AI Experience: The AI Modules Start from the Basics.',
      },
      {
        q: 'Can I Practise AI Agent Studio on a Free Developer Instance?',
        a: 'ServiceNow’s Free Personal Developer Instances Have Limited or No Access to Its Generative AI Features. Ask an Advisor How AI Lab Access Works for Your Batch.',
      },
      {
        q: 'Are the ServiceNow FDSE Classes Live or Recorded?',
        a: 'Both. Classes Are Live and Instructor-Led, Online or In-Class in Hyderabad, and Every Class Is Recorded so You Can Revise or Catch up. ARA Solutions Is Based in Hyderabad.',
      },
      {
        q: 'What Is the ServiceNow FDSE Course Fee in Hyderabad?',
        a: 'Fees Depend on the Batch and Payment Option. Call or WhatsApp +91 90100 09225 for the Current Fees, EMI Options and the Next Batch Date.',
      },
      {
        q: 'Does the ServiceNow FDSE Course Include Placement Support?',
        a: 'Yes. It Includes Resume and LinkedIn Help, Mock Interviews and Job Referrals Through ARA’s IT Staffing Clients and Partner Companies Until You Land Your First Offer. Offers Depend on Your Interview Performance.',
      },
    ],
  },
  {
    ...servicenow,
    slug: 'servicenow-ba',
    name: 'ServiceNow Business Analyst',
    shortName: 'ServiceNow BA',
    // From the client's page document (Nov 2026), written for the keywords chosen on 24 Nov 2026: primary
    // "servicenow business analyst course"; secondary "servicenow business analyst jobs in hyderabad",
    // "servicenow functional consultant", "servicenow business analyst certification". "servicenow csa"
    // belongs to the Admin page. ServiceNow has no business analyst certification; CIS-ITSM now needs the
    // CIS-Data Foundations (CIS-DF) exam first.
    h1: 'ServiceNow Business Analyst Course in Hyderabad',
    tagline: 'Turn Business Needs into ServiceNow Solutions: Processes, User Stories and Testing.',
    summary:
      'A ServiceNow Business Analyst Decides What the ServiceNow Team Builds, by Turning How a Business Works into Clear Requirements. In This Course You Run Discovery for a Real ITSM Process, Map It to ServiceNow Features, Write User Stories Developers Can Build from and Take the Release Through Testing.',
    prerequisites: 'No Coding Needed. Business, IT Support or Process Experience Helps.',
    details: {
      mode: 'Live, Online or In-Class in Hyderabad',
      coding: 'No Coding Needed',
      location: 'Hyderabad',
    },
    highlights: ['ITSM Processes & Discovery', 'User Stories & UAT', 'CSA Exam Practice'],
    about: {
      paragraphs: [
        'Our ServiceNow Business Analyst Course in Hyderabad Prepares You to Lead the Business Side of ServiceNow Projects. BAs Understand How IT and Business Teams Work, Turn That into Clear Requirements and Make Sure the Delivered Solution Works for Users.',
        'You Learn ServiceNow Basics and ITSM Processes, Then Run Discovery, Map Processes, Write User Stories, Manage a Backlog and Plan UAT and Go-Live. Classes Are Live and Instructor-Led, You Practise on Your Own ServiceNow Personal Developer Instance (PDI), and You Finish with a Portfolio of BA Artefacts and CSA Practice Tests.',
      ],
      whyTitle: 'Why Learn ServiceNow Business Analysis in 2026',
      why: [
        'ServiceNow Projects Need Analysts, from ITSM Rollouts to HR and Customer Service.',
        'No Coding Needed: The Work Uses Business and Communication Skills.',
        'A Path into Consulting: BAs Often Grow into Functional Consultant and Product Owner Roles.',
      ],
    },
    audience: [
      { title: 'Business Analysts', text: 'Specialise in ServiceNow Projects.' },
      {
        title: 'IT Support & Service Desk Staff',
        text: 'Use Your ITSM Experience to Move into Analysis.',
      },
      { title: 'Graduates with Business Degrees', text: 'Start a ServiceNow Career with No Coding.' },
    ],
    outcomes: [
      'Explain How ServiceNow Projects Run and Who Does What',
      'Walk Through Incident, Problem, Change and Request on ServiceNow',
      'Run Discovery Workshops and Stakeholder Interviews',
      'Map as-Is and to-Be Processes and Find the Gaps',
      'Write User Stories with Acceptance Criteria, Out-of-the-Box First',
      'Manage a Backlog and Plan Sprints in Agile Development 2.0 or Jira',
      'Write UAT Scripts, Log Defects and Check Go-Live Readiness',
      'Plan User Training and Measure Adoption with Dashboards',
    ],
    modules: [
      {
        title: 'ServiceNow for Business Analysts',
        summary: 'What ServiceNow Does and How Projects Run.',
        topics: [
          'ServiceNow Platform Overview',
          'Lists, Forms and Records',
          'Roles on a ServiceNow Project',
          'Implementation Lifecycle',
          'Personal Developer Instance (PDI)',
          'Working with Developers',
        ],
        lab: 'Explore a ServiceNow Instance and Map the Roles on a Project.',
      },
      {
        title: 'ITSM Processes',
        summary: 'The Processes ServiceNow BAs Analyse Most.',
        topics: [
          'ITIL Basics',
          'Incident and Problem Management',
          'Change Management',
          'Request Fulfilment and the Service Catalog',
          'Knowledge Management',
        ],
        lab: 'Walk Through Incident, Problem, Change and Request on Your PDI.',
      },
      {
        title: 'Discovery & Process Mapping',
        summary: 'Run Discovery the Way Consultants Do.',
        topics: [
          'Discovery Workshops',
          'Workshop Facilitation',
          'Stakeholder Interviews',
          'As-Is and to-Be Maps',
          'Gap Analysis',
          'Process Modelling Tools',
        ],
        lab: 'Run a Mock Discovery Interview and Draw the as-Is Process.',
      },
      {
        title: 'Requirements & User Stories',
        summary: 'Requirements Developers Can Build From.',
        topics: [
          'Requirement Types',
          'User Stories and Acceptance Criteria',
          'Out-of-the-Box First',
          'Prioritisation',
          'Traceability',
          'Non-Functional Requirements',
        ],
        lab: 'Write 10 User Stories with Acceptance Criteria.',
      },
      {
        title: 'Backlogs & Agile Delivery',
        summary: 'Manage the Work in Sprints.',
        topics: [
          'Scrum Basics',
          'Backlog Management',
          'Sprint Planning',
          'Agile Development 2.0 on ServiceNow',
          'Jira and Confluence',
          'Release Planning',
        ],
        lab: 'Plan a Sprint in ServiceNow Agile Development 2.0.',
      },
      {
        title: 'Testing & UAT',
        summary: 'Check That Releases Work for Users.',
        topics: [
          'Test Scenarios',
          'UAT Planning',
          'Defect Management',
          'Regression Testing',
          'Automated Test Framework Basics',
          'Go-Live Readiness',
        ],
        lab: 'Write UAT Scripts and Log Defects.',
      },
      {
        title: 'Adoption, Reporting & AI',
        summary: 'Help Users Adopt the Solution.',
        topics: [
          'Training and Change Management',
          'Reports and Dashboards',
          'Adoption Metrics',
          'ServiceNow Otto (Formerly Now Assist) for Analysts',
          'AI for Discovery Interview Summaries',
        ],
        lab: 'Build a Dashboard and Draft a Training Plan.',
      },
      {
        title: 'Certification & Career Readiness',
        summary: 'Prepare for CSA and BA Interviews.',
        topics: [
          'CSA Exam Practice',
          'ServiceNow BA Interview Questions and Case Studies',
          'Portfolio of BA Artefacts',
          'Interview Storytelling',
          'Resume and LinkedIn',
          'Mock Interviews',
        ],
        lab: 'Take a CSA Practice Test and Present Your BA Portfolio.',
      },
    ],
    tools: [
      'ServiceNow Platform',
      'Incident, Problem and Change Management',
      'Service Catalog',
      'Knowledge Management',
      'Agile Development 2.0',
      'Reports and Dashboards',
      'Automated Test Framework',
      'Jira',
      'Confluence',
      'Lucidchart',
      'Excel',
    ],
    skills: [
      'ITSM Process Knowledge',
      'Discovery Workshops',
      'Process Mapping',
      'User Stories',
      'Out-of-the-Box First Design',
      'Backlog Management',
      'UAT',
      'Reporting',
      'Change Management',
      'CSA Exam Readiness',
    ],
    projects: [
      {
        title: 'Incident Process Redesign',
        problem: 'An IT Team’s Incident Process Is Slow and Inconsistent.',
        text: 'Map the Current Incident Process, Design the Future One and Write User Stories.',
        result: 'A Redesigned Process with User Stories Ready to Build.',
        stack: ['Lucidchart', 'Jira', 'Incident Management'],
      },
      {
        title: 'Service Catalog Requirements',
        problem: 'Employees Request Services in Many Different Ways.',
        text: 'Gather Requirements for Five Catalog Items and Map Them to ServiceNow Features.',
        result: 'Clear Requirements for Five Catalog Items, Mapped to ServiceNow Features.',
        stack: ['Service Catalog', 'Confluence'],
      },
      {
        title: 'UAT and Go-Live Pack',
        problem: 'A Release Is About to Go Live Without Testing or Training.',
        text: 'Write Test Cases, Run UAT and Prepare Training Material.',
        result: 'A Complete UAT and Go-Live Pack.',
        stack: ['Excel', 'Automated Test Framework'],
      },
    ],
    capstone:
      'Act as the BA on a ServiceNow ITSM Rollout: Discovery, Process Design, Backlog, UAT and a Training Plan, Presented to a Mock Steering Group.',
    certificationIntro:
      'ServiceNow Has No Certification Just for Business Analysts. Its AI Business Process Analyst Learning Path on ServiceNow University Awards Badges, Not a Certification, so Most ServiceNow BAs Show Their Platform Knowledge with the CSA Exam. This Course Includes CSA Practice Tests; You Book and Pay for the Exam Yourself on ServiceNow University, and IIBA Certificates Are Booked with IIBA. An Advisor Can Explain the Current Steps.',
    certifications: [
      {
        name: 'ServiceNow Certified System Administrator (CSA)',
        note: 'Practice Tests in Module 8. The Exam Tests Administration in More Depth Than BA Work Needs; ServiceNow Platform Administration Covers It in Full.',
      },
      {
        name: 'ServiceNow Certified Implementation Specialist – IT Service Management (CIS-ITSM)',
        note: 'A Next Step Once You Have ITSM Project Experience. ServiceNow Now Requires Its Data Foundations (CIS-DF) Exam First.',
      },
      {
        name: 'IIBA Entry Certificate in Business Analysis (ECBA)',
        note: 'A General Business Analysis Certificate from IIBA, Not ServiceNow, with No Experience Requirement. A Next Step If You Want BA Credentials Beyond ServiceNow.',
      },
    ],
    roles: [
      {
        title: 'ServiceNow Business Analyst',
        text: 'Gathers Requirements and Designs ServiceNow Solutions.',
        level: 'Fresher to Mid',
      },
      {
        title: 'ServiceNow Functional Consultant',
        text: 'Configures ServiceNow to Meet Business Needs.',
        level: 'Mid',
      },
      { title: 'ITSM Business Analyst', text: 'Improves IT Service Processes.', level: 'Fresher to Mid' },
      {
        title: 'ServiceNow Product Owner',
        text: 'Owns the Backlog for a ServiceNow Team.',
        level: 'Mid to Senior',
      },
      {
        title: 'ServiceNow Process Consultant',
        text: 'Designs ITSM Processes for Clients.',
        level: 'Experienced',
      },
      { title: 'UAT Analyst', text: 'Plans and Runs User Acceptance Testing.', level: 'Fresher to Mid' },
    ],
    careers: {
      salaries: [
        { role: 'Business Analyst', experience: '1+ Years', pay: '₹3 L to ₹17 L' },
        { role: 'IT Business Analyst', experience: 'Varies', pay: '₹3 L to ₹19 L' },
        { role: 'ServiceNow Administrator', experience: '1 to 7 Years', pay: '₹2.7 L to ₹10 L' },
      ],
      salaryNote:
        'Annual Salary Ranges for Business Analysts and ServiceNow Administrators in General, Not ServiceNow BAs Specifically, from AmbitionBox (Accessed November 2026). Actual Pay Depends on the Company, City, Skills and Experience.',
      path: [
        { stage: 'Start (0 to 2 Years)', roles: 'ServiceNow BA, ITSM Analyst, UAT Analyst' },
        { stage: 'Grow (2 to 5 Years)', roles: 'Functional Consultant, ServiceNow Product Owner' },
        { stage: 'Lead (5+ Years)', roles: 'Process Consultant, Engagement Lead' },
      ],
    },
    faqs: [
      {
        q: 'What Are the Roles and Responsibilities of a ServiceNow Business Analyst?',
        a: 'A ServiceNow BA Runs Discovery with the Business, Maps Current and Future Processes, Writes Requirements and User Stories, Manages the Backlog with the Product Owner, and Checks Through UAT That the Delivered Solution Meets the Need.',
      },
      {
        q: 'Who Should Join This ServiceNow Business Analyst Course?',
        a: 'Business Analysts, IT Support and Service Desk Staff, and Graduates with Business Degrees. No Coding Is Needed; Business, IT Support or Process Experience Helps, and Freshers with That Exposure Do Well.',
      },
      {
        q: 'Does ServiceNow Require Coding for Business Analysts?',
        a: 'No. BA Work Is Analysis, Requirements and Testing, and Developers Write the Code. You Do Need to Know What the Platform Does Out of the Box, Which This Course Teaches.',
      },
      {
        q: 'Is There a ServiceNow Business Analyst Certification?',
        a: 'Not a Dedicated One. Most ServiceNow BAs Take the CSA Exam to Show They Understand the Platform, and Some Add the IIBA Entry Certificate in Business Analysis (ECBA). ServiceNow University’s AI Business Process Analyst Learning Path Awards Badges, Not a Certification.',
      },
      {
        q: 'How Does Requirements Gathering Work on ServiceNow Projects?',
        a: 'Through Discovery Workshops and Stakeholder Interviews, Followed by Gap Analysis Against What ServiceNow Does Out of the Box. Modules 3 and 4 Cover It, with a Lab Where You Run a Mock Discovery Interview.',
      },
      {
        q: 'How Do You Write User Stories for ServiceNow?',
        a: 'Each Story Says Who Needs What and Why, with Acceptance Criteria the Developer and Tester Can Check. In Module 4 You Write 10 User Stories with Acceptance Criteria for an ITSM Process.',
      },
      {
        q: 'What Does Out-of-the-Box First Mean on ServiceNow?',
        a: 'Using ServiceNow’s Standard Features Before Building Anything Custom, Which Keeps Upgrades Easy and Costs Low. Clients Value BAs Who Keep Customisation to What Is Truly Needed.',
      },
      {
        q: 'What Is an ITSM Business Analyst?',
        a: 'A Business Analyst Who Specialises in IT Service Management Processes Such as Incident, Problem, Change and Request. Most ServiceNow Projects Start with ITSM, so Module 2 Covers These Processes on Your PDI.',
      },
      {
        q: 'Can This Course Lead to a ServiceNow Functional Consultant Role?',
        a: 'Yes, with Experience. A ServiceNow Functional Consultant Configures the Platform to Meet Business Needs, and BAs Often Move into the Role After Two to Five Years on Projects.',
      },
      {
        q: 'Are There ServiceNow Business Analyst Jobs in Hyderabad?',
        a: 'Yes. IT Services Firms and Consultancies in Hyderabad Post ServiceNow Business Analyst and ITSM Analyst Roles. Entry Roles Include ServiceNow Business Analyst, ITSM Business Analyst and UAT Analyst.',
      },
      {
        q: 'What ServiceNow Business Analyst Interview Questions Should I Prepare For?',
        a: 'Expect Questions on ITSM Processes, Discovery and Process Mapping, User Stories and Acceptance Criteria, Out-of-the-Box First Design and UAT, Often as a Case Study. Module 8 Covers Them and Ends with Mock Interviews and Your BA Portfolio.',
      },
      {
        q: 'Are the ServiceNow BA Classes Live or Recorded?',
        a: 'Both. Classes Are Live and Instructor-Led, Online or In-Class in Hyderabad, and Every Class Is Recorded so You Can Revise or Catch up. ARA Solutions Is Based in Hyderabad.',
      },
      {
        q: 'What Is the ServiceNow Business Analyst Course Fee in Hyderabad?',
        a: 'Fees Depend on the Batch and Payment Option. Call or WhatsApp +91 90100 09225 for the Current Fees, EMI Options and the Next Batch Date.',
      },
      {
        q: 'Does the ServiceNow Business Analyst Course Include Placement Support?',
        a: 'Yes. It Includes Resume and LinkedIn Help, Mock Interviews and Job Referrals Through ARA’s IT Staffing Clients and Partner Companies Until You Land Your First Offer. Offers Depend on Your Interview Performance.',
      },
    ],
  },
];
