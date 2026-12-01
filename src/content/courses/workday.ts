import type { Program } from '../programs';

export type WorkdayCourseSlug = 'workday-hcm' | 'workday-finance' | 'workday-integration';

/**
 * Shared by every Workday course page. Content from the client's page documents (Nov 2026), rewritten
 * for our keyword research. Workday certifies only people at its customers and partners, so each course
 * lists the Workday Pro certifications it prepares for with that condition stated.
 */
const workday = {
  family: 'Enterprise platforms',
  accent: 'amber',
  heroImage: '/videos/why-meeting.jpg',
} as const;

export const workdayCourses: Program<WorkdayCourseSlug>[] = [
  {
    ...workday,
    slug: 'workday-hcm',
    name: 'Workday HCM Techno-Functional',
    shortName: 'Workday HCM',
    // From the client's page document (Nov 2026), written for the keywords chosen on 24 Nov 2026:
    // primary "workday hcm course"; secondary "workday hcm training in hyderabad", "workday hcm jobs in
    // hyderabad", "workday techno functional course". Hyderabad is the only location named.
    h1: 'Workday HCM Techno-Functional Course in Hyderabad',
    tagline: 'Configure Workday HCM and Support It with Security, Reports and Data Loads.',
    summary:
      'A Workday HCM Consultant Sets up the System Large Companies Use to Hire, Pay and Manage Their People. This Workday HCM Training in Hyderabad Goes Beyond Walking Through Screens: You Build an Organisation, Configure a Hire Business Process, Secure It, Load Workers with EIB and Deliver the Headcount Reports HR Leaders Use.',
    prerequisites: 'No Prior Workday Experience Needed. HR, Payroll or IT Experience Helps.',
    details: {
      mode: 'Live, Online or In-Class in Hyderabad',
      coding: 'No Coding Needed',
      location: 'Hyderabad',
    },
    highlights: ['Core HCM Configuration', 'Reports & Calculated Fields', 'Security & EIB'],
    about: {
      paragraphs: [
        'Our Workday HCM Course Prepares You for Techno-Functional Roles on One of the Most Widely Used HR Cloud Platforms. Workday HCM Consultants Set up How Companies Hire, Organise, Pay and Support Their People, and Keep the System Secure and Reporting Correctly.',
        'You Configure Supervisory Organisations, Jobs and Staffing, Hire and Transfer Business Processes, Compensation and Absence, Security, Reports with Calculated Fields and Data Loads with EIB. Classes Are Live and Instructor-Led, and the Course Builds the Hands-on Skills Workday Customers and Partners Test Before They Hire.',
      ],
      whyTitle: 'Why Learn Workday HCM in 2026',
      why: [
        'Workday Runs HR for Many Global Companies, Several with Large Teams in Hyderabad.',
        'Techno-Functional Consultants Are in Demand: Configuration Plus Reports and Data Loads.',
        'A Strong Move for HR and Payroll Professionals into Better-Paid Technology Roles.',
      ],
    },
    audience: [
      {
        title: 'HR & Payroll Professionals',
        text: 'Move from HR Operations into Workday Roles That Pay More.',
      },
      { title: 'IT & HRIS Professionals', text: 'Add Workday, a Leading HR Cloud Platform, to Your Skills.' },
      { title: 'Freshers with an HR or MBA Background', text: 'Start a Career in HR Technology.' },
    ],
    outcomes: [
      'Explain Workday’s Object Model and Tenant Setup',
      'Configure Supervisory Organisations, Job Profiles and Positions',
      'Set up Staffing Models and Hire-to-Retire Business Processes',
      'Configure Compensation and Absence Basics',
      'Design Security Groups and Domain Security',
      'Build Reports with Calculated Fields',
      'Load Data with EIB',
      'Support HCM Changes After Go-Live',
    ],
    modules: [
      {
        title: 'Workday Foundations',
        summary: 'How Workday Works and How Companies Use It.',
        topics: [
          'Workday HCM Overview',
          'Navigation and Search',
          'Business Objects',
          'Tenants and Releases',
          'How Workday Projects Run',
          'Workday Release Cycles',
        ],
        lab: 'Navigate Workday and Find Workers, Organisations and Business Processes.',
      },
      {
        title: 'Core HCM',
        summary: 'The Organisations, Jobs and Locations Every Workday Customer Needs.',
        topics: [
          'Supervisory Organisations',
          'Job Profiles and Job Families',
          'Locations and Cost Centres',
          'Worker Data',
          'Organisation Hierarchies',
          'Organisation Types',
        ],
        lab: 'Build Supervisory Organisations, Job Profiles and Locations.',
      },
      {
        title: 'Staffing & Business Processes',
        summary: 'How People Join, Move and Leave.',
        topics: [
          'Staffing Models: Positions and Headcount',
          'Hire, Transfer and Termination',
          'Business Process Framework',
          'Approvals and Conditions',
          'Notifications',
          'Business Process Conditions',
        ],
        lab: 'Configure a Hire Business Process with Approvals and Notifications.',
      },
      {
        title: 'Compensation & Absence',
        summary: 'How People Are Paid and Take Leave.',
        topics: [
          'Compensation Packages and Grades',
          'Compensation Plans',
          'Merit and Bonus Basics',
          'Absence Plans and Time Off',
          'Accruals',
          'Eligibility Rules',
        ],
        lab: 'Set up a Compensation Plan and an Absence Plan.',
      },
      {
        title: 'Security',
        summary: 'Who Can See and Do What.',
        topics: [
          'Security Groups',
          'Domain Security Policies',
          'Business Process Security',
          'Role-Based Security',
          'Security Audits',
          'Security Troubleshooting',
        ],
        lab: 'Create a Security Group and Grant Domain Access.',
      },
      {
        title: 'Reports & Calculated Fields',
        summary: 'The Reports HR Depends on, and the Calculated Fields Behind Them.',
        topics: [
          'Workday Report Writer',
          'Simple, Advanced and Matrix Reports',
          'Calculated Fields',
          'Dashboards',
          'Report Sharing and Scheduling',
          'Report Data Sources',
        ],
        lab: 'Build an Advanced Report with a Calculated Field.',
      },
      {
        title: 'Data & Integrations',
        summary: 'Load and Update Data the Way Projects Do.',
        topics: [
          'EIB Inbound and Outbound',
          'Data Templates',
          'Data Validation',
          'Integration Overview',
          'Mass Data Changes',
          'Integration Events',
        ],
        lab: 'Load Workers with an Inbound EIB and Fix Validation Errors.',
      },
      {
        title: 'Career Readiness',
        summary: 'Prepare for Workday Interviews and Consulting Work.',
        topics: [
          'HCM Consultant Interview Questions',
          'Workday Project Scenarios',
          'Resume and LinkedIn',
          'Workday Career Paths',
          'Mock Interviews',
          'Consulting Communication',
        ],
        lab: 'Answer Mock Client Scenarios in a Consultant Interview.',
      },
    ],
    tools: [
      'Workday HCM',
      'Business Process Framework',
      'Workday Security',
      'Workday Report Writer',
      'Calculated Fields',
      'Dashboards',
      'EIB',
      'Excel',
    ],
    skills: [
      'Core HCM Configuration',
      'Supervisory Organisations',
      'Staffing Models',
      'Business Process Framework',
      'Compensation',
      'Absence',
      'Workday Security',
      'Report Writer',
      'Calculated Fields',
      'EIB Data Loads',
    ],
    projects: [
      {
        title: 'Organisation and Staffing Setup',
        problem: 'A Growing Company Has No Clear Organisation Structure or Position Control.',
        text: 'Build Supervisory Organisations, Jobs and a Position-Based Staffing Model.',
        result: 'A Clean Organisation and Position-Based Staffing Model.',
        stack: ['Core HCM'],
      },
      {
        title: 'Hire Business Process',
        problem: 'Hiring Involves Emails and Manual Approvals That Slow New Joiners Down.',
        text: 'Configure a Hire Process with Approvals, Conditions and Security.',
        result: 'A Configured Hire Process with Automatic Approvals and Notifications.',
        stack: ['Business Process Framework'],
      },
      {
        title: 'Headcount Report Pack',
        problem: 'HR Leaders Cannot Get Accurate Headcount and Attrition Numbers.',
        text: 'Build Headcount and Attrition Reports with Calculated Fields.',
        result: 'A Headcount Report Pack Built on Calculated Fields.',
        stack: ['Report Writer', 'Calculated Fields'],
      },
    ],
    capstone:
      'Configure Workday HCM for a Sample Company: Organisations, Staffing, a Hire Process, Compensation, Security, Reports and a Data Load, Presented as a Client Walkthrough.',
    certificationIntro:
      'Workday Certifications Are Issued Only by Workday, to People Working at Workday Customers and Partners, so No Training Institute Can Certify You Directly. This Course Builds the Skills These Workday HCM Certifications Test, and You Take the Exams Once You Work at a Customer or Partner.',
    certifications: [
      {
        name: 'Workday Pro HCM Core Certification',
        note: 'Shows Core HCM Configuration Skills. Taken After You Join a Workday Customer or Partner.',
      },
      {
        name: 'Workday Pro Security Certification',
        note: 'Shows Workday Security Configuration Skills. Taken After You Join a Workday Customer or Partner.',
      },
      {
        name: 'Workday Pro HCM Reporting Certification',
        note: 'Shows Workday HCM Reporting Skills. Taken After You Join a Workday Customer or Partner.',
      },
    ],
    roles: [
      {
        title: 'Workday HCM Consultant',
        text: 'Configures Workday HCM for Clients.',
        level: 'Fresher to Mid',
      },
      {
        title: 'Workday HRIS Analyst',
        text: 'Supports and Improves Workday for an HR Team.',
        level: 'Fresher to Mid',
      },
      { title: 'Workday Reporting Analyst', text: 'Builds Reports and Dashboards.', level: 'Fresher to Mid' },
      { title: 'Workday Security Analyst', text: 'Manages Workday Security.', level: 'Mid' },
      {
        title: 'Workday Techno-Functional Consultant',
        text: 'Combines Configuration with Reports and Data Loads.',
        level: 'Mid',
      },
      { title: 'Workday Compensation Analyst', text: 'Configures and Supports Compensation.', level: 'Mid' },
    ],
    careers: {
      salaries: [{ role: 'Workday HCM Consultant', experience: '2 to 10 Years', pay: '₹4 L to ₹15.6 L' }],
      salaryNote:
        'Annual Salary Range from AmbitionBox (Accessed November 2026). Actual Pay Depends on the Company, City, Skills and Experience.',
      path: [
        { stage: 'Start (0 to 2 Years)', roles: 'Workday HRIS Analyst, Reporting Analyst' },
        { stage: 'Grow (2 to 5 Years)', roles: 'Workday HCM Consultant, Security Analyst' },
        { stage: 'Lead (5+ Years)', roles: 'Senior Workday Consultant, Workday Solution Architect' },
      ],
    },
    faqs: [
      {
        q: 'What Is Workday HCM?',
        a: 'Workday Human Capital Management (HCM) Is a Cloud System Companies Use to Manage Hiring, Pay, Time off and Employee Data. A Workday HCM Consultant Configures It for Each Company.',
      },
      {
        q: 'What Is the Workday HCM Syllabus?',
        a: 'Eight Modules: Workday Foundations, Core HCM, Staffing and Business Processes, Compensation and Absence, Security, Reports and Calculated Fields, Data and Integrations with EIB, and Career Readiness. Every Module Has a Hands-on Lab.',
      },
      {
        q: 'What Does Techno-Functional Mean?',
        a: 'A Role That Combines Configuration (Functional) with Reports, Calculated Fields and Data Loads (Technical). This Workday Techno-Functional Course Teaches Both.',
      },
      {
        q: 'Are the Workday HCM Classes Live or Recorded?',
        a: 'Both. Classes Are Live and Instructor-Led, Online or In-Class in Hyderabad, and Every Class Is Recorded so You Can Revise or Catch up. ARA Solutions Is Based in Hyderabad.',
      },
      {
        q: 'Do I Need HR Experience?',
        a: 'It Helps but Is Not Required. The Course Explains HR Processes as It Configures Them.',
      },
      {
        q: 'Can I Get a Workday HCM Certification After This Course?',
        a: 'Workday Certifies Only People at Workday Customers and Partners. This Course Builds the Skills the Workday Pro HCM Certifications Test, and You Take the Exam After Joining One.',
      },
      {
        q: 'Will I Practise on a Workday Tenant?',
        a: 'Ask an Advisor About Practice Tenant Access for Your Batch.',
      },
      {
        q: 'What Is a Business Process in Workday?',
        a: 'A Set of Steps, Approvals and Notifications for an Event Such as a Hire or a Transfer.',
      },
      {
        q: 'What Is EIB in Workday?',
        a: 'Enterprise Interface Builder, Workday’s Tool for Loading and Extracting Data with Spreadsheets.',
      },
      {
        q: 'What Are Calculated Fields?',
        a: 'Fields That Compute Values from Other Data, Used in Reports and Business Processes.',
      },
      {
        q: 'Can Freshers Get Workday HCM Jobs?',
        a: 'Yes. Entry Roles Such as Workday HRIS Analyst or Reporting Analyst Suit Freshers with HR, MBA or Technical Degrees.',
      },
      {
        q: 'Is Workday HCM a Good Career?',
        a: 'Workday Is Used by Many Large Global Companies, and Workday HCM Consultants Are Hired by IT Services Firms and Capability Centres in Hyderabad.',
      },
      {
        q: 'What Can I Learn After Workday HCM?',
        a: 'Workday Integration, Workday Finance or Advanced HCM Areas Such as Compensation and Recruiting.',
      },
      {
        q: 'What Is the Workday HCM Course Fee?',
        a: 'Fees Depend on the Batch and Payment Option. Call or WhatsApp +91 90100 09225 for the Current Fees, EMI Options and the Next Batch Date.',
      },
      {
        q: 'Is This a Workday HCM Course with Placement Support?',
        a: 'Yes. It Includes Resume and LinkedIn Help, Mock Interviews and Job Referrals Through ARA’s IT Staffing Clients and Partner Companies Until You Land Your First Offer. Offers Depend on Your Interview Performance.',
      },
    ],
  },
  {
    ...workday,
    slug: 'workday-finance',
    name: 'Workday Financials',
    shortName: 'Workday Finance',
    // From the client's page document (Nov 2026), written for the keywords chosen on 24 Nov 2026:
    // primary "workday finance course"; secondary "workday finance training in hyderabad", "workday finance
    // jobs in hyderabad", "workday finance certification". Hyderabad is the only location named.
    h1: 'Workday Finance Course in Hyderabad',
    tagline: 'Configure Workday Financial Management: Ledgers, Payables, Receivables and Close.',
    summary:
      'A Workday Financials Consultant Sets up the System Large Companies Use to Keep Their Books. This Workday Finance Training in Hyderabad Goes Beyond Walking Through Accounting Screens: You Design the Foundation Data Model, Pay a Supplier, Invoice a Customer, Post Journals and Close the Month with the Reports Finance Teams Depend On.',
    prerequisites:
      'No Prior Workday Experience Needed. Accounting or Finance Knowledge (Commerce, CA, CMA or Finance Roles) Helps.',
    details: {
      mode: 'Live, Online or In-Class in Hyderabad',
      coding: 'No Coding Needed',
      location: 'Hyderabad',
    },
    highlights: [
      'Foundation Data Model & Worktags',
      'Procure-to-Pay & Receivables',
      'Month-End Close & Reporting',
    ],
    about: {
      paragraphs: [
        'Our Workday Finance Course Prepares You for Finance Systems Roles on Workday Financial Management, Often Called Workday Financials. Workday Financials Consultants Set up How Companies Record Transactions, Buy and Pay, Bill and Collect, and Close Their Books Each Month.',
        'You Design the Foundation Data Model (FDM) and Worktags, Configure the General Ledger, Procure-to-Pay, Receivables, Banking, Assets and Expenses, Run the Period-End Close and Secure Finance Business Processes. Classes Are Live and Instructor-Led, and the Course Suits Commerce, CA, CMA and Finance Professionals Moving into Technology.',
      ],
      whyTitle: 'Why Learn Workday Finance in 2026',
      why: [
        'Accounting Knowledge Plus Workday Configuration Skills Is a Less Common Combination.',
        'Workday Financials Consultants Are Hired by IT Services Firms and Capability Centres in Hyderabad.',
        'A Natural Next Step for SAP or Oracle Finance Professionals.',
      ],
    },
    audience: [
      {
        title: 'Finance & Accounting Professionals',
        text: 'Move from Finance Operations into Workday Roles.',
      },
      {
        title: 'CA, CMA & Commerce Graduates',
        text: 'Use Your Accounting Knowledge as a Workday Finance Consultant.',
      },
      { title: 'ERP Consultants', text: 'Add Workday Financials to Your SAP or Oracle Experience.' },
    ],
    outcomes: [
      'Explain Workday Financials and the Foundation Data Model',
      'Design Companies, Cost Centres and Worktags',
      'Set up Ledger Accounts, Posting Rules and Journals',
      'Configure Suppliers, Purchase Orders, Supplier Invoices and Payments',
      'Configure Customers, Customer Invoices and Payments',
      'Reconcile Bank Accounts and Depreciate Business Assets',
      'Run the Period-End Close and Build Financial Statements',
      'Secure Finance Processes with Approvals and Segregation of Duties',
    ],
    modules: [
      {
        title: 'Workday Financials Foundations',
        summary: 'How Workday Financials Works, and the Foundation Data Model Behind Every Transaction.',
        topics: [
          'Workday Financials Overview',
          'Foundation Data Model (FDM)',
          'Worktags',
          'Companies and Hierarchies',
          'Navigation',
          'Ledger Accounts vs Worktags',
        ],
        lab: 'Design an FDM with Companies, Cost Centres and Worktags.',
      },
      {
        title: 'General Ledger',
        summary: 'The Heart of the Books: Ledger Accounts, Posting Rules and Journals.',
        topics: [
          'Ledger Accounts and Account Sets',
          'Account Posting Rules',
          'Journals and Recurring Journals',
          'Journal Approvals',
          'Intercompany',
          'Ledger Reports',
        ],
        lab: 'Set up Ledger Accounts, Posting Rules and a Recurring Journal.',
      },
      {
        title: 'Procurement & Payables',
        summary: 'How Companies Buy and Pay: The Procure-to-Pay Process.',
        topics: [
          'Suppliers',
          'Supplier Contracts',
          'Requisitions and Purchase Orders',
          'Supplier Invoices',
          'Payments and Settlement',
          'Procurement Approvals',
        ],
        lab: 'Create a Supplier, a Purchase Order, a Supplier Invoice and a Payment.',
      },
      {
        title: 'Customers & Receivables',
        summary: 'How Companies Bill and Collect.',
        topics: [
          'Customers',
          'Customer Contracts',
          'Customer Invoices and Billing',
          'Customer Payments',
          'Collections',
          'Receivables Reports',
        ],
        lab: 'Create a Customer and an Invoice, Then Record the Payment.',
      },
      {
        title: 'Banking, Assets & Expenses',
        summary: 'Cash, Business Assets and Employee Expenses.',
        topics: [
          'Bank Accounts and Reconciliation',
          'Cash Management',
          'Business Assets and Depreciation',
          'Expense Reports',
          'Expense Policies',
          'Expense Audits',
        ],
        lab: 'Reconcile a Bank Account and Depreciate an Asset.',
      },
      {
        title: 'Close & Reporting',
        summary: 'Run the Month-End Close and Build Financial Reports.',
        topics: [
          'Period Close Tasks',
          'Accruals and Adjustments',
          'Consolidation Basics',
          'Financial Statements',
          'Report Writer for Finance',
          'Dashboards',
        ],
        lab: 'Run Month-End Accruals and Close the Period.',
      },
      {
        title: 'Business Processes & Security',
        summary: 'The Approvals and Controls Finance Teams Need.',
        topics: [
          'Finance Business Processes',
          'Approval Chains',
          'Segregation of Duties',
          'Security Groups and Domains',
          'Audit Trail and Audit Readiness',
        ],
        lab: 'Configure Approvals and Segregation of Duties.',
      },
      {
        title: 'Career Readiness',
        summary: 'Prepare for Workday Finance Interviews and Consulting Work.',
        topics: [
          'Financials Consultant Interview Questions',
          'Workday Financials Project Scenarios',
          'Resume and LinkedIn',
          'Workday Finance Career Paths',
          'Mock Interviews',
          'Consulting Communication',
        ],
        lab: 'Answer Mock Client Scenarios in a Consultant Interview.',
      },
    ],
    tools: [
      'Workday Financial Management',
      'Foundation Data Model',
      'Worktags',
      'General Ledger',
      'Procurement',
      'Business Assets',
      'Workday Report Writer',
      'EIB',
      'Excel',
    ],
    skills: [
      'Foundation Data Model',
      'Worktags',
      'General Ledger',
      'Procure-to-Pay',
      'Receivables and Billing',
      'Banking and Reconciliation',
      'Business Assets',
      'Expenses',
      'Period-End Close',
      'Finance Security',
    ],
    projects: [
      {
        title: 'Chart of Accounts and FDM',
        problem: 'A Company’s Chart of Accounts Is Too Complex to Report On.',
        text: 'Design the Foundation Data Model, Worktags and Ledger Accounts for a Company.',
        result: 'A Clean Foundation Data Model with Worktags for Reporting.',
        stack: ['FDM', 'Worktags', 'General Ledger'],
      },
      {
        title: 'Procure-to-Pay Process',
        problem: 'Supplier Invoices Are Paid Late and Without Proper Approvals.',
        text: 'Configure Suppliers, Purchase Orders, Supplier Invoices and Payments with Approvals.',
        result: 'A Controlled Procure-to-Pay Process with Approvals.',
        stack: ['Procurement', 'Payables'],
      },
      {
        title: 'Month-End Close Pack',
        problem: 'The Month-End Close Takes Too Long and the Numbers Are Unreliable.',
        text: 'Run Accruals, Close the Period and Produce the Financial Statements.',
        result: 'A Repeatable Close with Accruals and Financial Statements.',
        stack: ['General Ledger', 'Report Writer'],
      },
    ],
    capstone:
      'Configure Workday Financials for a Sample Company: FDM, Ledger, Procure-to-Pay, Receivables, Close and Reporting, Presented to a Mock Finance Team.',
    certificationIntro:
      'Workday Certifications Are Issued Only by Workday, to People Working at Workday Customers and Partners, so No Training Institute Can Certify You Directly. This Course Builds the Core Skills These Workday Financial Management Certifications Test, and You Take the Exams Once You Work at a Customer or Partner. The Exams Also Cover Advanced Areas Such as Revenue Recognition and Allocations, Which Workday Teaches in the Courses It Recommends for Each Exam.',
    certifications: [
      {
        name: 'Workday Pro Record to Report Certification',
        note: 'Shows Accounting, Period Close and Financial Reporting Skills. Taken After You Join a Workday Customer or Partner.',
      },
      {
        name: 'Workday Pro Procure to Pay Certification',
        note: 'Shows Procurement, Supplier Invoice and Payment Skills. Taken After You Join a Workday Customer or Partner.',
      },
      {
        name: 'Workday Pro Contracts to Cash Certification',
        note: 'Shows Customer Contract, Billing and Receivables Skills. Taken After You Join a Workday Customer or Partner.',
      },
    ],
    roles: [
      {
        title: 'Workday Financials Consultant',
        text: 'Configures Workday Financials for Clients.',
        level: 'Fresher to Mid',
      },
      {
        title: 'Workday Finance Analyst',
        text: 'Supports and Improves Workday for a Finance Team.',
        level: 'Fresher to Mid',
      },
      {
        title: 'Workday AP/AR Specialist',
        text: 'Runs Payables and Receivables in Workday.',
        level: 'Fresher to Mid',
      },
      {
        title: 'Workday Financials Reporting Analyst',
        text: 'Builds Finance Reports and Dashboards.',
        level: 'Fresher to Mid',
      },
      { title: 'Financial Systems Analyst', text: 'Maintains and Improves Finance Systems.', level: 'Mid' },
      {
        title: 'Workday Accounting Center Consultant',
        text: 'Configures Accounting and Posting Rules.',
        level: 'Mid',
      },
    ],
    faqs: [
      {
        q: 'What Is Workday Financials?',
        a: 'Workday Financial Management, Often Called Workday Financials or Workday Finance, Is a Cloud System Companies Use for Accounting, Procurement, Billing and Financial Reporting. A Workday Financials Consultant Configures It for Each Company.',
      },
      {
        q: 'What Are the Workday Finance Modules?',
        a: 'The Main Finance Areas in Workday Include the General Ledger, Procurement and Supplier Accounts, Customer Accounts and Contracts, Banking, Business Assets, Expenses and Financial Reporting. This Workday Finance Course Covers Them in Eight Modules: Workday Financials Foundations, General Ledger, Procurement and Payables, Customers and Receivables, Banking, Assets and Expenses, Close and Reporting, Business Processes and Security, and Career Readiness. Every Module Has a Hands-on Lab.',
      },
      {
        q: 'What Is the Foundation Data Model in Workday?',
        a: 'The Foundation Data Model (FDM) Is How Workday Structures Financial Data: A Short List of Ledger Accounts Plus Worktags Such as Company, Cost Centre and Project, Instead of Long Account Codes. Module 1 and the First Project Are Built Around FDM Design.',
      },
      {
        q: 'What Are Worktags in Workday?',
        a: 'Labels Such as Cost Centre, Project or Region Attached to Transactions, Used for Reporting and Posting.',
      },
      {
        q: 'What Is the Procure-to-Pay Process in Workday?',
        a: 'The Process from Requesting a Purchase to Paying the Supplier: Requisition, Purchase Order, Receipt, Supplier Invoice and Payment. You Configure It End to End in Module 3 and the Procure-to-Pay Project.',
      },
      {
        q: 'Is Workday Finance Good for CA, CMA or Commerce Students?',
        a: 'Yes. Accounting Knowledge Is a Big Advantage, Because the Course Configures Real Accounting Processes Such as Journals, Payables and the Month-End Close. It Is Not Required, and an Advisor Can Tell You Whether the Course Suits Your Background.',
      },
      {
        q: 'How Is Workday Financials Different from SAP or Oracle?',
        a: 'Workday Is Cloud-Only, Structures Data with the Foundation Data Model and Worktags, and Gets Two Major Updates a Year. SAP or Oracle Finance Experience Still Helps, Because the Accounting Processes Are Similar.',
      },
      {
        q: 'Can I Get a Workday Finance Certification After This Course?',
        a: 'Workday Certifies Only People at Workday Customers and Partners. This Course Builds the Skills the Workday Pro Record to Report, Procure to Pay and Contracts to Cash Certifications Test, and You Take the Exam After Joining One.',
      },
      {
        q: 'Are the Workday Finance Classes Live or Recorded?',
        a: 'Both. Classes Are Live and Instructor-Led, Online or In-Class in Hyderabad, and Every Class Is Recorded so You Can Revise or Catch up. ARA Solutions Is Based in Hyderabad.',
      },
      {
        q: 'Will I Practise Workday Finance on a Tenant?',
        a: 'Ask an Advisor About Practice Tenant Access for Your Batch.',
      },
      {
        q: 'What Projects Will I Build in the Workday Finance Course?',
        a: 'A Chart of Accounts and FDM Design, a Procure-to-Pay Process and a Month-End Close Pack, Plus a Capstone That Configures Workday Financials for a Sample Company.',
      },
      {
        q: 'How Do I Become a Workday Finance Consultant?',
        a: 'Learn Workday Financials Configuration on Top of Your Accounting Knowledge, Build Projects You Can Show, Then Start in a Role Such as Workday Finance Analyst or AP/AR Specialist. A Typical Path Leads to Workday Financials Consultant or Financial Systems Analyst in 2 to 5 Years, and to Senior Financials Consultant or Finance Solution Architect After 5 Years.',
      },
      {
        q: 'Can Freshers Get Workday Finance Jobs in Hyderabad?',
        a: 'Yes. IT Services Firms and Capability Centres in Hyderabad Hire for Entry Roles Such as Workday Finance Analyst, AP/AR Specialist and Financials Reporting Analyst, Which Suit Freshers with a Commerce, CA or CMA Background.',
      },
      {
        q: 'What Can I Learn After Workday Finance?',
        a: 'Workday Integration, Workday Adaptive Planning or Advanced Financials Areas.',
      },
      {
        q: 'What Is the Workday Finance Course Fee in Hyderabad?',
        a: 'Fees Depend on the Batch and Payment Option. Call or WhatsApp +91 90100 09225 for the Current Fees, EMI Options and the Next Batch Date.',
      },
      {
        q: 'Is This a Workday Finance Course with Placement Support?',
        a: 'Yes. It Includes Resume and LinkedIn Help, Mock Interviews and Job Referrals Through ARA’s IT Staffing Clients and Partner Companies Until You Land Your First Offer. Offers Depend on Your Interview Performance.',
      },
    ],
  },
  {
    ...workday,
    slug: 'workday-integration',
    name: 'Workday Integration',
    shortName: 'Workday Integration',
    // From the client's page document (Nov 2026), written for the keywords chosen on 24 Nov 2026:
    // primary "workday integration course"; secondary "workday integration training in hyderabad",
    // "workday studio training", "workday integration consultant". Hyderabad is the only location named.
    h1: 'Workday Integration Course in Hyderabad',
    tagline: 'Connect Workday with Payroll, Finance and Other Systems Using EIB, Studio and APIs.',
    summary:
      'A Workday Integration Consultant Builds the Connections That Move Worker and Finance Data Between Workday and the Other Systems a Company Runs. This Workday Integration Training in Hyderabad Goes Beyond EIB Uploads: You Build a Payroll Feed with Core Connectors, Transform Data with XSLT, Develop a Workday Studio Integration and Expose Live Employee Data Through Workday APIs.',
    prerequisites:
      'Some Technical Background Helps, Such as XML, SQL or Programming Basics. No Prior Workday Experience Needed.',
    details: {
      mode: 'Live, Online or In-Class in Hyderabad',
      coding: 'Taught in the Course (XML, XSLT, APIs)',
      location: 'Hyderabad',
    },
    highlights: ['EIB, Core Connectors & Studio', 'XML, XSLT & Document Transformation', 'SOAP, REST & RaaS'],
    about: {
      paragraphs: [
        'Our Workday Integration Course Prepares You for Technical Roles That Connect Workday with Payroll, Benefits, Finance and Other Systems. Every Workday Customer Runs Integrations, and Fewer People Have the Technical Skills to Build Them Than the Functional Skills to Configure Workday.',
        'You Build EIB Loads, Core Connectors and Cloud Connect Feeds, Transform Data with XML and XSLT, Develop Workday Studio Integrations, Call Workday Web Services and REST APIs, Expose Reports as a Service (RaaS) and Get Started with Workday Orchestrate. Classes Are Live and Instructor-Led, and Every Module Includes a Hands-on Build.',
      ],
      whyTitle: 'Why Learn Workday Integration in 2026',
      why: [
        'Integration Skills Are Scarcer Than Functional Workday Skills.',
        'Every Workday Customer Needs Integrations, and Support for Them After Go-Live.',
        'Builds on Technical Skills You May Already Have, Such as SQL, XML or ETL.',
      ],
    },
    audience: [
      {
        title: 'Developers & Integration Engineers',
        text: 'Specialise in Workday, Where Integration Skills Are Scarce.',
      },
      {
        title: 'Workday HCM or Finance Consultants',
        text: 'Add the Technical Side to Your Functional Workday Skills.',
      },
      { title: 'ETL & Middleware Professionals', text: 'Bring Your Data and Integration Skills to Workday.' },
    ],
    outcomes: [
      'Choose the Right Workday Integration Tool for Each Need',
      'Set up Integration System Users and Security',
      'Build Inbound and Outbound EIBs',
      'Configure Core Connector: Worker with Change Detection',
      'Transform Workday XML with XSLT and Document Transformation',
      'Build and Debug Integrations in Workday Studio',
      'Call Workday SOAP and REST APIs and Expose Reports as a Service',
      'Monitor Integrations and Fix Failed Runs',
    ],
    modules: [
      {
        title: 'Integration Foundations',
        summary: 'How Workday Connects to Other Systems, and Which Tool Fits Each Job.',
        topics: [
          'Workday Integration Landscape',
          'Integration Types',
          'Choosing the Right Tool',
          'Integration System Users and Security',
          'Integration Events',
        ],
        lab: 'Set up an Integration System User and Its Security.',
      },
      {
        title: 'EIB',
        summary: 'Enterprise Interface Builder: The Simplest and Most Used Workday Integrations.',
        topics: [
          'Inbound EIB',
          'Outbound EIB',
          'Data Templates',
          'EIB Transformations',
          'Scheduling',
          'Error Handling',
        ],
        lab: 'Build an Outbound EIB That Extracts Data from a Custom Report.',
      },
      {
        title: 'Core Connectors & Cloud Connect',
        summary: 'Workday’s Pre-Built Connectors for Payroll, Benefits and Other Common Needs.',
        topics: [
          'Core Connector: Worker',
          'Change Detection',
          'Integration Services',
          'Connector Field Mapping',
          'Field Overrides',
          'Cloud Connect for Benefits and Third-Party Payroll',
        ],
        lab: 'Configure Core Connector: Worker with Change Detection.',
      },
      {
        title: 'XML, XSLT & Document Transformation',
        summary: 'Turn Workday Data into the Formats Other Systems Need.',
        topics: [
          'XML and XPath',
          'XPath Functions',
          'XSLT Basics',
          'Document Transformation',
          'Output Formats: CSV and Fixed Width',
          'Testing Transformations',
        ],
        lab: 'Transform Worker XML into a Fixed-Width File with XSLT.',
      },
      {
        title: 'Workday Studio',
        summary: 'Complex Integrations, Built in Workday’s Integration Development Tool.',
        topics: [
          'Studio Environment',
          'Assemblies and Components',
          'Splitting and Aggregating',
          'Error Handling',
          'Studio Debugging',
          'Deploying Studio Integrations',
        ],
        lab: 'Build a Studio Integration with Error Handling.',
      },
      {
        title: 'Web Services & APIs',
        summary: 'Call Workday’s SOAP and REST APIs and Expose Reports as Services.',
        topics: [
          'Workday Web Services (SOAP)',
          'Workday REST API',
          'Reports as a Service (RaaS)',
          'Authentication and OAuth',
          'Testing with Postman',
        ],
        lab: 'Call a Workday Web Service and a REST Endpoint from Postman.',
      },
      {
        title: 'Orchestration & Support',
        summary: 'Build Orchestrations and Support Integrations After Go-Live.',
        topics: [
          'Workday Orchestrate',
          'Integration Monitoring',
          'Troubleshooting Failures',
          'Release Impact and Testing',
          'Documentation',
        ],
        lab: 'Monitor an Integration Run and Fix a Failed Event.',
      },
      {
        title: 'Career Readiness',
        summary: 'Prepare for Workday Integration Interviews and Solution Design.',
        topics: [
          'Integration Consultant Interview Questions',
          'Scenario Design Questions',
          'Solution Design',
          'Resume and LinkedIn',
          'Workday Integration Career Paths',
          'Mock Interviews',
        ],
        lab: 'Design an Integration for a Mock Client Scenario.',
      },
    ],
    tools: [
      'Workday EIB',
      'Core Connectors',
      'Cloud Connect',
      'Workday Studio',
      'Document Transformation',
      'Workday Web Services',
      'Workday REST API',
      'Reports as a Service (RaaS)',
      'XML, XSLT & XPath',
      'Workday Orchestrate',
      'Postman',
    ],
    skills: [
      'EIB',
      'Core Connectors',
      'Cloud Connect',
      'XML and XPath',
      'XSLT',
      'Workday Studio',
      'Workday Web Services (SOAP)',
      'Workday REST API',
      'Reports as a Service',
      'Integration Monitoring',
    ],
    projects: [
      {
        title: 'Worker Data Load',
        problem: 'HR Loads Worker Data by Hand, Causing Errors.',
        text: 'Load and Update Worker Data with an Inbound EIB and Validation.',
        result: 'Clean Bulk Loads with EIB and Validation.',
        stack: ['EIB'],
      },
      {
        title: 'Payroll Provider Feed',
        problem: 'A Payroll Provider Needs Accurate Worker Changes Every Pay Cycle.',
        text: 'Build a Payroll Feed with Core Connector: Worker and an XSLT Transformation.',
        result: 'An Automated Payroll Feed with Core Connectors and XSLT.',
        stack: ['Core Connectors', 'XSLT'],
      },
      {
        title: 'Real-Time Employee API',
        problem: 'Another App Needs Live Employee Data from Workday.',
        text: 'Expose Employee Data Through RaaS and the Workday REST API for Another App.',
        result: 'Real-Time Employee Data Through RaaS and REST.',
        stack: ['RaaS', 'REST API', 'Postman'],
      },
    ],
    capstone:
      'Design and Build a Set of Integrations for a Sample Company: An Inbound Load, a Payroll Feed and an API, with Monitoring and Documentation.',
    certificationIntro:
      'Workday Certifications Are Issued Only by Workday, to People Working at Workday Customers and Partners, so No Training Institute Can Certify You Directly. Workday Is Retiring the Workday Pro Integrations Certification and Replacing It with the Workday Pro Workday Orchestrate Developer Certification. This Course Covers the Integration Foundations and Introduces Workday Orchestrate; the Exam Goes Deeper into Orchestrate, Which Workday Teaches in the Courses It Recommends. You Take the Exam Once You Work at a Customer or Partner.',
    certifications: [
      {
        name: 'Workday Pro Workday Orchestrate Developer Certification',
        note: 'Shows You Can Build and Maintain Integrations Between Workday and Other Systems. Taken After You Join a Workday Customer.',
      },
      {
        name: 'Workday Pro Workday Orchestrate Developer Services Certification',
        note: 'The Partner Version of the Same Certification. Taken After You Join a Workday Partner.',
      },
    ],
    roles: [
      {
        title: 'Workday Integration Consultant',
        text: 'Builds and Supports Workday Integrations.',
        level: 'Fresher to Mid',
      },
      {
        title: 'HRIS Integration Analyst',
        text: 'Supports Integrations for an HR Systems Team.',
        level: 'Fresher to Mid',
      },
      {
        title: 'Workday Technical Consultant',
        text: 'Handles Integrations, Reports and Data Loads.',
        level: 'Mid',
      },
      { title: 'Workday Studio Developer', text: 'Builds Complex Studio Integrations.', level: 'Mid' },
      {
        title: 'Middleware Developer (Workday)',
        text: 'Connects Workday Through Middleware Such as MuleSoft or Boomi.',
        level: 'Mid',
      },
      { title: 'Workday Integration Architect', text: 'Designs Integration Strategy.', level: 'Experienced' },
    ],
    careers: {
      salaries: [
        {
          role: 'Workday Integration Consultant (IT Services)',
          experience: 'Varies',
          pay: '₹4.5 L to ₹20 L',
        },
      ],
      salaryNote:
        'Annual Salary Range from AmbitionBox (Accessed November 2026). Actual Pay Depends on the Company, City, Skills and Experience.',
      path: [
        { stage: 'Start (0 to 2 Years)', roles: 'HRIS Integration Analyst, Junior Integration Consultant' },
        { stage: 'Grow (2 to 5 Years)', roles: 'Workday Integration Consultant, Studio Developer' },
        { stage: 'Lead (5+ Years)', roles: 'Workday Technical Lead, Integration Architect' },
      ],
    },
    faqs: [
      {
        q: 'What Is a Workday Integration?',
        a: 'A Connection That Moves Data Between Workday and Another System, Such as a Payroll Provider, a Benefits Provider or a Finance System. A Workday Integration Consultant Builds, Secures and Supports These Connections.',
      },
      {
        q: 'What Are the Types of Workday Integrations?',
        a: 'EIB for Simple Loads and Extracts, Core Connectors and Cloud Connect for Pre-Built Feeds Such as Payroll and Benefits, Workday Studio for Complex Integrations, Web Services and REST APIs for Real-Time Access, and Workday Orchestrate, Workday’s Newer Tool for Building Integrations. This Workday Integration Course Covers Each of Them.',
      },
      {
        q: 'What Is the Difference Between EIB and Core Connectors in Workday?',
        a: 'EIB (Enterprise Interface Builder) Handles Simple Loads and Extracts with Spreadsheets or Reports. Core Connectors Are Pre-Built Integrations for Common Needs, Such as Core Connector: Worker for Payroll Feeds, and Can Send Only the Changes Since the Last Run.',
      },
      {
        q: 'What Is Workday Studio?',
        a: 'Workday’s Development Tool for Complex Integrations That Need More Logic Than EIB or Core Connectors Allow, Such as Splitting Large Files or Custom Error Handling. Module 5 Is Workday Studio Training: Assemblies, Components, Debugging and Deployment.',
      },
      {
        q: 'What Is XSLT Used for in Workday?',
        a: 'XSLT Transforms Workday’s XML Output into the Format Another System Expects, Such as CSV or a Fixed-Width File. You Practise XSLT Transformation in Module 4 and the Payroll Feed Project.',
      },
      {
        q: 'What Is RaaS in Workday?',
        a: 'Reports as a Service: A Workday Custom Report Exposed as a Web Service That Other Systems Can Call.',
      },
      {
        q: 'Do I Need Coding Experience for Workday Integration?',
        a: 'Some Technical Background Helps. XML, XSLT and API Basics Are Taught in the Course, and Workday Studio Builds on Them Later.',
      },
      {
        q: 'Can I Get a Workday Integration Certification After This Course?',
        a: 'Workday Certifies Only People at Workday Customers and Partners. Its Integrations Certification Is Now the Workday Pro Workday Orchestrate Developer Certification, Which Replaces the Retiring Workday Pro Integrations Certification. This Course Builds the Foundations It Tests, and You Take the Exam After Joining a Customer or Partner.',
      },
      {
        q: 'Are the Workday Integration Classes Live or Recorded?',
        a: 'Both. Classes Are Live and Instructor-Led, Online or In-Class in Hyderabad, and Every Class Is Recorded so You Can Revise or Catch up. ARA Solutions Is Based in Hyderabad.',
      },
      {
        q: 'Will I Practise Workday Studio on a Tenant?',
        a: 'Ask an Advisor About Practice Tenant Access for Your Batch, Including Workday Studio.',
      },
      {
        q: 'What Projects Will I Build in the Workday Integration Course?',
        a: 'A Worker Data Load with EIB, a Payroll Provider Feed with Core Connectors and XSLT, and a Real-Time Employee API with RaaS and REST, Plus a Capstone That Brings Them Together with Monitoring and Documentation.',
      },
      {
        q: 'What Does a Workday Integration Consultant Do?',
        a: 'Designs, Builds and Supports the Integrations Between Workday and Other Systems, Such as Payroll Feeds, Benefits Files, Finance Interfaces and APIs, and Monitors Them and Fixes Failures After Go-Live.',
      },
      {
        q: 'What Is the Workday Integration Consultant Salary?',
        a: 'AmbitionBox Lists ₹4.5 L to ₹20 L a Year for Workday Integration Consultants at IT Services Firms in India (November 2026). Pay Depends on the Company, City, Skills and Experience.',
      },
      {
        q: 'Are There Workday Integration Jobs in Hyderabad?',
        a: 'Yes. IT Services Firms and Capability Centres in Hyderabad Hire Workday Integration Consultants, HRIS Integration Analysts and Studio Developers. Entry Roles Such as HRIS Integration Analyst Suit Freshers with a Technical Degree.',
      },
      {
        q: 'What Can I Learn After Workday Integration?',
        a: 'Workday Extend, for Building Custom Apps on Workday (Workday Offers the Workday Pro Workday Extend Developer I Certification for It), or a Functional Area Such as Workday HCM or Financials.',
      },
      {
        q: 'What Is the Workday Integration Course Fee in Hyderabad?',
        a: 'Fees Depend on the Batch and Payment Option. Call or WhatsApp +91 90100 09225 for the Current Fees, EMI Options and the Next Batch Date.',
      },
      {
        q: 'Is This a Workday Integration Course with Placement Support?',
        a: 'Yes. It Includes Resume and LinkedIn Help, Mock Interviews and Job Referrals Through ARA’s IT Staffing Clients and Partner Companies Until You Land Your First Offer. Offers Depend on Your Interview Performance.',
      },
    ],
  },
];
