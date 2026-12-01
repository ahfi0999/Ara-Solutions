/**
 * Extra content for a training track's page (/training-placement/<track>-courses/), written from the
 * client's page documents and our keyword research. A track without an entry here keeps the short
 * track page (hero, course cards, enquiry form).
 *
 * Workday: from "00-Hub-Workday-Courses.docx" (client, Nov 2026), rewritten for the keywords chosen on
 * 24 Nov 2026 (primary "workday course"; secondary "workday course in hyderabad", "workday training
 * institute in hyderabad", "workday certification course"). Hyderabad is the only location named (client,
 * 24 Nov 2026). The course-specific keywords (Workday HCM, Finance, Integration) belong to the course
 * pages, so this page links to them rather than targeting them.
 */

export type HubCompareRow = {
  slug: string;
  bestFor: string;
  coding: string;
  certifications: string[];
  roles: string[];
};

export type TrackHub = {
  seo: { title: string; description: string };
  /** The H1, with one phrase of it (`accent`) set in the italic accent. */
  hero: { title: string; accent: string; intro: string };
  /** A short paragraph under the course cards: why this skill is worth learning. */
  why: { title: string; text: string };
  compare: HubCompareRow[];
  /** "If you have … start with …" rows: the course slug to start with for each background. */
  chooser: {
    title: string;
    intro: string;
    /** `label`: the short button text in the course finder; `background`: the full sentence. */
    rows: { label: string; background: string; slug: string }[];
    note: string;
  };
  careers: {
    title: string;
    intro: string;
    salaries: { role: string; experience: string; pay: string }[];
    salaryNote: string;
    path: { stage: string; roles: string }[];
  };
  certifications: {
    title: string;
    intro: string;
    /** badge: the official badge image in public/images/certifications/, where the issuer publishes one. */
    /**
     * next: a later step, not an exam the course prepares you for (the course page says so). Listed apart and
     * not counted.
     */
    rows: { name: string; slug: string; badge?: string; next?: boolean }[];
    note: string;
  };
  benefits: { title: string; items: { title: string; text: string }[] };
  faqs: { q: string; a: string }[];
  closing: { title: string; intro: string };
};

const workday: TrackHub = {
  seo: {
    // The site adds " | ARA Solutions" (44 characters in all).
    title: 'Workday Courses in Hyderabad',
    description:
      'Workday courses in Hyderabad: HCM, Financials and Integrations. Live classes, hands-on projects, certification guidance and placement support.',
  },
  hero: {
    title: 'Workday Courses in Hyderabad with Placement Support',
    accent: 'Placement Support',
    intro:
      'Learn Workday HCM, Financials or Integrations with ARA Solutions in Hyderabad. Every Workday Course Includes Live Instructor-Led Classes, Hands-on Projects, Certification Guidance and Placement Support.',
  },
  why: {
    title: 'Why Learn Workday?',
    text: 'Workday Runs HR and Finance for Many Large Global Companies. IT Services Firms and Capability Centres in Hyderabad Hire Workday Consultants to Configure How Those Companies Hire, Pay and Manage People, Keep Their Books and Connect Workday to Other Systems.',
  },
  compare: [
    {
      slug: 'workday-hcm',
      bestFor: 'HR, Payroll and HRIS Professionals',
      coding: 'No Coding Needed',
      certifications: ['Workday Pro HCM Core', 'Workday Pro Security', 'Workday Pro HCM Reporting'],
      roles: ['Workday HCM Consultant', 'Workday HRIS Analyst', 'Workday Reporting Analyst'],
    },
    {
      slug: 'workday-finance',
      bestFor: 'Finance and Accounting Professionals; CA, CMA and Commerce Graduates',
      coding: 'No Coding Needed',
      certifications: [
        'Workday Pro Record to Report',
        'Workday Pro Procure to Pay',
        'Workday Pro Contracts to Cash',
      ],
      roles: ['Workday Financials Consultant', 'Workday Finance Analyst', 'Workday AP/AR Specialist'],
    },
    {
      slug: 'workday-integration',
      bestFor: 'Developers, Integration Engineers and Workday Functional Consultants',
      coding: 'Taught in the Course (XML, XSLT, APIs)',
      certifications: ['Workday Pro Workday Orchestrate Developer'],
      roles: ['Workday Integration Consultant', 'Workday Technical Consultant', 'Workday Studio Developer'],
    },
  ],
  chooser: {
    title: 'How to Learn Workday: Start from Your Background',
    intro:
      'Every ARA Workday Course Starts from the Workday Foundations, so You Do Not Need Workday Experience. Pick the Course That Builds on What You Already Know.',
    rows: [
      {
        label: 'HR, Payroll or HRIS',
        background: 'You Have an HR, Payroll or HRIS Background',
        slug: 'workday-hcm',
      },
      {
        label: 'Accounting or Finance',
        background: 'You Have an Accounting or Finance Background',
        slug: 'workday-finance',
      },
      {
        label: 'Development or Integration',
        background: 'You Have a Development or Integration Background',
        slug: 'workday-integration',
      },
    ],
    note: 'Freshers with an HR, Commerce or Technical Degree Can Join the Matching Course Too.',
  },
  careers: {
    title: 'Workday Careers and Salaries in India',
    intro:
      'Is Workday a Good Career? Workday Consultants Are Hired by IT Services Firms and Capability Centres in Hyderabad, and Integration Skills Are Especially Scarce. Typical Annual Salaries in India:',
    salaries: [
      { role: 'Workday HCM Consultant', experience: '2 to 10 Years', pay: '₹4 L to ₹15.6 L' },
      { role: 'Workday Integration Consultant (IT Services)', experience: 'Varies', pay: '₹4.5 L to ₹20 L' },
    ],
    salaryNote:
      'Annual Salary Ranges from AmbitionBox (Accessed November 2026). Actual Pay Depends on the Company, City, Skills and Experience.',
    path: [
      { stage: 'Start (0 to 2 Years)', roles: 'Workday HRIS Analyst, Reporting Analyst, Finance Analyst' },
      { stage: 'Grow (2 to 5 Years)', roles: 'Workday HCM, Financials or Integration Consultant' },
      { stage: 'Lead (5+ Years)', roles: 'Senior Workday Consultant, Workday Architect' },
    ],
  },
  certifications: {
    title: 'Workday Certification: What Each Course Prepares You For',
    intro:
      'Workday Pro Certifications Are Open Only to People Working at Workday Customers and Partners, so No Training Institute Can Certify You Directly. Our Courses Build the Hands-on Skills Those Employers Test Before Hiring, and the Certification Paths Listed Here Are the Ones You Can Take Once You Join One.',
    rows: [
      { name: 'Workday Pro HCM Core Certification', slug: 'workday-hcm' },
      { name: 'Workday Pro Security Certification', slug: 'workday-hcm' },
      { name: 'Workday Pro HCM Reporting Certification', slug: 'workday-hcm' },
      { name: 'Workday Pro Record to Report Certification', slug: 'workday-finance' },
      { name: 'Workday Pro Procure to Pay Certification', slug: 'workday-finance' },
      { name: 'Workday Pro Contracts to Cash Certification', slug: 'workday-finance' },
      // Workday is retiring the Workday Pro Integrations Certification in favour of Orchestrate Developer
      // (enrolment from 3 Apr 2026); partners take the "Services" version of the same exam.
      { name: 'Workday Pro Workday Orchestrate Developer Certification', slug: 'workday-integration' },
    ],
    note: 'Certification Names from Workday’s Workday Pro Programme (November 2026). Workday Sets the Eligibility and Exam Rules.',
  },
  benefits: {
    title: 'Why Learn Workday Online with ARA Solutions',
    items: [
      {
        title: 'Training Shaped by Real Hiring',
        text: 'ARA Also Runs an IT Staffing Business, so Our Workday Courses Follow What Client Companies Hire For.',
      },
      {
        title: 'Live Classes, Online or In-Class',
        text: 'Instructor-Led Classes Online or In-Class in Hyderabad, with Every Class Recorded so You Can Revise or Catch Up.',
      },
      {
        title: 'Projects and Certification Guidance',
        text: 'Hands-on Projects You Can Show Employers, Plus Guidance on the Workday Pro Certification Paths.',
      },
      {
        title: 'Placement Support',
        text: 'Resume and LinkedIn Help, Mock Interviews and Job Referrals. Offers Depend on Your Interview Performance.',
      },
    ],
  },
  faqs: [
    {
      q: 'Which Workday Course Should I Choose?',
      a: 'Choose by Background: Workday HCM If You Come from HR, Payroll or HRIS; Workday Finance If You Come from Accounting or Finance; Workday Integration If You Come from Development or Other Technical Work. An Advisor Can Help If You Are Unsure.',
    },
    {
      q: 'How Do I Learn Workday from Scratch?',
      a: 'Start with the Course That Matches Your Background, Learn the Workday Foundations, Then Practise Configuration, Reports and Data Loads Through Hands-on Projects. All Three ARA Workday Courses Start from the Basics, so No Workday Experience Is Needed.',
    },
    {
      q: 'Can a Workday Certification Course Get Me Certified?',
      a: 'Workday Pro Certifications Are Open Only to People Working at Workday Customers and Partners, so No Institute Can Certify You Directly. Our Courses Build the Skills Those Employers Test, and You Take the Official Exam Once You Join One of Them.',
    },
    {
      q: 'Are the Workday Classes Live or Recorded?',
      a: 'Both. Classes Are Live and Instructor-Led, Online or In-Class in Hyderabad, and Every Class Is Recorded for Revision. Our Advisors Are Based in Hyderabad.',
    },
    {
      q: 'What Are the Workday Course Fees?',
      a: 'Fees Depend on the Course and the Batch. Call or WhatsApp +91 90100 09225 for the Current Fees, EMI Options and the Next Batch Dates.',
    },
    {
      q: 'Do You Offer a Workday Course with Placement Support?',
      a: 'Yes. Every Workday Course Includes Resume and LinkedIn Help, Mock Interviews and Job Referrals Through ARA’s IT Staffing Clients and Partner Companies. Offers Depend on Your Interview Performance.',
    },
    {
      q: 'Are There Workday Jobs for Freshers?',
      a: 'Yes. Freshers with an HR, Commerce or Technical Degree Can Join Our Courses. Entry-Level Workday Roles Include HRIS Analyst, Reporting Analyst and Finance Analyst, Mostly at IT Services Firms and Capability Centres.',
    },
    {
      q: 'Is Workday a Good Career?',
      a: 'Workday Consultants Are Hired by IT Services Firms and Capability Centres in Hyderabad, and Integration Skills Are Especially Scarce. A Typical Path Runs from Analyst to Consultant to Senior Consultant or Architect.',
    },
    {
      q: 'What Is the Salary of a Workday Consultant in India?',
      a: 'AmbitionBox Lists ₹4 L to ₹15.6 L a Year for Workday HCM Consultants with 2 to 10 Years of Experience, and ₹4.5 L to ₹20 L for Workday Integration Consultants at IT Services Firms (November 2026). Pay Depends on the Company, City, Skills and Experience.',
    },
    {
      q: 'Do I Need Coding for Workday?',
      a: 'Not for Workday HCM or Workday Finance. Workday Integration Uses XML, XSLT and APIs, Which Are Taught in the Course.',
    },
  ],
  closing: {
    title: 'Talk to a Workday Course Advisor',
    intro:
      'Get a Course Recommendation for Your Background, the Current Fees and the Next Batch Dates. Call, WhatsApp or Request a Callback.',
  },
};

const servicenow: TrackHub = {
  seo: {
    // The site adds " | ARA Solutions" (47 characters in all).
    title: 'ServiceNow Courses in Hyderabad',
    description:
      'ServiceNow courses in Hyderabad: Admin, ITSM Development, Masters, HRSD, CSM, GRC, FDSE and BA. Live classes, projects, CSA/CIS prep and placement support.',
  },
  hero: {
    title: 'ServiceNow Courses in Hyderabad, from Admin to AI',
    accent: 'from Admin to AI',
    intro:
      'Choose from Eight ServiceNow Courses in Hyderabad at ARA Solutions: ServiceNow Admin, ITSM Development, Masters, HRSD, CSM, GRC, Forward Deployed Software Engineer (FDSE) and Business Analyst. Every Course Has Live Instructor-Led Classes, Hands-on Labs, Real Projects, Certification Guidance and Placement Support.',
  },
  why: {
    title: 'Why Learn ServiceNow?',
    text: 'ServiceNow Runs IT, HR, Customer Service and Risk Workflows for Many Large Companies. IT Services Firms and Capability Centres in Hyderabad Hire ServiceNow Administrators, Developers and Consultants to Set up and Run Those Workflows, and ServiceNow Otto (Formerly Now Assist) and AI Agents Have Added New AI Work on the Platform.',
  },
  compare: [
    {
      slug: 'servicenow-admin-platform',
      bestFor: 'Freshers and Graduates; IT Support and Help Desk Staff',
      coding: 'No Coding Needed',
      certifications: ['CSA'],
      roles: [
        'ServiceNow Administrator',
        'ServiceNow ITSM Support Specialist',
        'ServiceNow Platform Support Analyst',
      ],
    },
    {
      slug: 'servicenow-itsm-development',
      bestFor: 'ServiceNow Administrators and Software Developers',
      coding: 'Taught in the Course (JavaScript, Glide APIs)',
      certifications: ['CAD', 'CIS-ITSM'],
      roles: ['ServiceNow Developer', 'ServiceNow ITSM Developer', 'ServiceNow Integration Developer'],
    },
    {
      slug: 'servicenow',
      bestFor:
        'Freshers, Graduates and IT Support Staff Who Want Admin, Development, HRSD and AI in One Course',
      coding: 'Taught from the Basics (JavaScript)',
      certifications: [
        'CSA',
        'CAD',
        'CIS-HR',
        'Now Assist Executive Micro-Certification',
        'Agentic AI Executive Micro-Certification',
      ],
      roles: ['ServiceNow Administrator', 'ServiceNow Developer', 'ServiceNow HRSD Developer'],
    },
    {
      slug: 'servicenow-hrsd',
      bestFor: 'HR Professionals and ServiceNow Administrators',
      coding: 'No Coding Needed',
      certifications: ['CIS-HR'],
      roles: [
        'ServiceNow HRSD Consultant',
        'ServiceNow HRSD Developer',
        'ServiceNow HRSD Technical Consultant',
      ],
    },
    {
      slug: 'servicenow-crm',
      bestFor: 'Customer Service and CRM Professionals; ServiceNow Administrators',
      coding: 'No Coding Needed',
      certifications: ['CIS-CSM'],
      roles: ['ServiceNow CSM Consultant', 'ServiceNow CSM Developer', 'ServiceNow CRM Analyst'],
    },
    {
      slug: 'servicenow-grc',
      bestFor: 'Audit, Risk and Compliance Professionals; ServiceNow Administrators',
      coding: 'No Coding Needed',
      certifications: ['CIS-RC'],
      roles: ['ServiceNow GRC Consultant', 'ServiceNow GRC Developer', 'ServiceNow IRM Analyst'],
    },
    {
      slug: 'servicenow-fdse',
      bestFor: 'ServiceNow Developers and Software Developers',
      coding: 'Coding Required; Programming Experience Recommended',
      certifications: ['CAD'],
      roles: ['Forward Deployed Software Engineer', 'ServiceNow AI Agent Developer', 'ServiceNow Developer'],
    },
    {
      slug: 'servicenow-ba',
      bestFor: 'Business Analysts, Business Graduates and Service Desk Staff',
      coding: 'No Coding Needed',
      certifications: ['CSA'],
      roles: ['ServiceNow Business Analyst', 'ServiceNow Functional Consultant', 'ITSM Business Analyst'],
    },
  ],
  chooser: {
    title: 'How to Learn ServiceNow: Start from Your Background',
    intro:
      'Pick the Course That Builds on What You Already Know. HRSD, CSM and GRC Are Easier with ServiceNow Admin Basics, so an Advisor Can Tell You Whether to Take ServiceNow Admin First.',
    rows: [
      {
        label: 'New to ServiceNow',
        background: 'You Are New to ServiceNow and Want One Focused Course',
        slug: 'servicenow-admin-platform',
      },
      {
        label: 'Everything in One Course',
        background: 'You Want Admin, Development, HRSD and AI in One Course',
        slug: 'servicenow',
      },
      {
        label: 'Know Admin, Want to Code',
        background: 'You Know ServiceNow Admin and Want to Code',
        slug: 'servicenow-itsm-development',
      },
      { label: 'HR', background: 'You Have an HR Background', slug: 'servicenow-hrsd' },
      {
        label: 'Customer Service or CRM',
        background: 'You Work in Customer Service or CRM',
        slug: 'servicenow-crm',
      },
      {
        label: 'Audit, Risk or Compliance',
        background: 'You Work in Audit, Risk or Compliance',
        slug: 'servicenow-grc',
      },
      {
        label: 'Developer, into AI Agents',
        background: 'You Are a Developer and Want to Build AI Agents',
        slug: 'servicenow-fdse',
      },
      {
        label: 'Analysis and Requirements',
        background: 'You Prefer Requirements and Analysis to Configuration',
        slug: 'servicenow-ba',
      },
    ],
    note: 'Freshers and Graduates Can Start with ServiceNow Admin, ServiceNow Masters or ServiceNow Business Analyst. No ServiceNow Experience Is Needed for These Three.',
  },
  careers: {
    title: 'ServiceNow Careers and Salaries in India',
    intro:
      'Is ServiceNow a Good Career? Most ServiceNow Careers Start in Administration or Analysis, Then Grow into Development, a Module Such as HRSD, CSM or GRC, or AI Work on the Platform. Typical Annual Salaries in India:',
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
        roles: 'ServiceNow Administrator, HRSD Administrator, ServiceNow Business Analyst',
      },
      { stage: 'Grow (2 to 5 Years)', roles: 'ServiceNow Developer; HRSD, CSM or GRC Developer' },
      {
        stage: 'Lead (5+ Years)',
        roles: 'ServiceNow Technical Consultant, AI Agent Developer, ServiceNow Architect',
      },
    ],
  },
  certifications: {
    title: 'ServiceNow Certification Path: What Each Course Prepares You For',
    intro:
      'Most People Start with the Certified System Administrator (CSA) Exam, Which ServiceNow Suggests Before Its Certified Implementation Specialist (CIS) Exams. They Then Add the Developer Exam (CAD) or the CIS Exam for Their Module. Our Courses Prepare You for These Exams, and You Book Them Yourself Through ServiceNow University.',
    rows: [
      {
        name: 'ServiceNow Certified System Administrator (CSA)',
        slug: 'servicenow-admin-platform',
        badge: '/images/certifications/csa.png',
      },
      {
        name: 'ServiceNow Certified Application Developer (CAD)',
        slug: 'servicenow-itsm-development',
        badge: '/images/certifications/cad.png',
      },
      {
        name: 'ServiceNow Certified Implementation Specialist – IT Service Management (CIS-ITSM)',
        slug: 'servicenow-itsm-development',
        badge: '/images/certifications/cis-itsm.png',
      },
      {
        name: 'ServiceNow Certified Implementation Specialist – Human Resources (CIS-HR)',
        slug: 'servicenow-hrsd',
        badge: '/images/certifications/cis-hr.png',
      },
      {
        name: 'ServiceNow Certified Implementation Specialist – Customer Service Management (CIS-CSM)',
        slug: 'servicenow-crm',
        badge: '/images/certifications/cis-csm.png',
      },
      {
        name: 'ServiceNow Certified Implementation Specialist – Risk and Compliance (CIS-RC)',
        slug: 'servicenow-grc',
        badge: '/images/certifications/cis-rc.png',
      },
      {
        name: 'ServiceNow Certified Implementation Specialist – Third-party Risk Management (CIS-TPRM)',
        slug: 'servicenow-grc',
        badge: '/images/certifications/cis-tprm.png',
        next: true,
      },
      { name: 'Now Assist Executive Micro-Certification', slug: 'servicenow' },
      { name: 'Agentic AI Executive Micro-Certification', slug: 'servicenow' },
      {
        name: 'IIBA Entry Certificate in Business Analysis (ECBA)',
        slug: 'servicenow-ba',
        badge: '/images/certifications/ecba.png',
        next: true,
      },
    ],
    note: 'Names from ServiceNow University and IIBA (November 2026). Each Row Shows the Course That Prepares You for the Exam or Leads on to It. ServiceNow Sets the Eligibility, Prerequisites and Fees: CIS-ITSM, for Example, Now Also Needs the CIS – Data Foundations (CMDB and CSDM) Certification. ServiceNow Has No Full AI Certification yet; Its AI Credentials Are Short Executive Micro-Certifications.',
  },
  benefits: {
    title: 'Why Choose ARA as Your ServiceNow Training Institute',
    items: [
      {
        title: 'Training Shaped by Real Hiring',
        text: 'ARA Also Runs an IT Staffing Business, so Our ServiceNow Courses Follow What Client Companies Hire For.',
      },
      {
        title: 'Live Classes, Online or In-Class',
        text: 'Instructor-Led Classes Online or In-Class in Hyderabad, with Every Class Recorded so You Can Revise or Catch Up.',
      },
      {
        title: 'Labs, Projects and Certification Guidance',
        text: 'Hands-on Labs on a ServiceNow Instance, Projects You Can Show Employers, and Practice Questions for the CSA, CAD and CIS Exams.',
      },
      {
        title: 'Placement Support',
        text: 'Resume and LinkedIn Help, Mock Interviews and Job Referrals. Offers Depend on Your Interview Performance.',
      },
    ],
  },
  faqs: [
    {
      q: 'Which ServiceNow Course Is Best for Me?',
      a: 'It Depends on Your Background. Of Our ServiceNow Courses in Hyderabad, ServiceNow Admin and ServiceNow Masters Suit People New to ServiceNow, and ITSM Development Suits Admins Who Want to Code. HRSD, CSM and GRC Suit HR, Customer Service and Risk Professionals, FDSE Suits Developers, and Business Analyst Suits People Who Prefer Requirements to Configuration. An Advisor Can Help You Choose.',
    },
    {
      q: 'How Do I Learn ServiceNow from Scratch?',
      a: 'Start with the Platform Basics: Users and Roles, Tables and Forms, ITSM Processes and the Service Catalog. Then Practise on a Free Personal Developer Instance (PDI) from the ServiceNow Developer Program and Build Projects. ServiceNow Admin and ServiceNow Masters Both Start from Scratch, so No ServiceNow Experience Is Needed.',
    },
    {
      q: 'Is There a ServiceNow Course in Hyderabad for Freshers?',
      a: 'Yes. ServiceNow Admin, ServiceNow Masters and ServiceNow Business Analyst All Suit Freshers and Graduates. Entry-Level Roles Include ServiceNow Administrator, Platform Support Analyst and ServiceNow Business Analyst.',
    },
    {
      q: 'What Is the Difference Between ServiceNow ITSM, HRSD, CSM and GRC?',
      a: 'They Are ServiceNow Products for Different Teams. ITSM Handles IT Incidents, Requests and Changes; HRSD Handles Employees’ HR Requests; CSM (Customer Service Management) Handles Cases from External Customers; and GRC (ServiceNow Integrated Risk Management) Manages Risks, Policies, Controls and Audits. All Four Run on the Same Core Platform.',
    },
    {
      q: 'Which ServiceNow Module Is in Demand?',
      a: 'ITSM Is ServiceNow’s Core Product and the One Most Companies Start with, so Most ServiceNow Roles Involve It. HRSD, CSM and GRC Are Specialisms for HR, Customer Service and Risk Work, and Suit People with Experience in Those Areas. Every ARA ServiceNow Course Builds on the Same Core Platform.',
    },
    {
      q: 'Which ServiceNow Certification Should I Take First?',
      a: 'Usually the Certified System Administrator (CSA), Which ServiceNow Suggests Before Its Certified Implementation Specialist (CIS) Exams. Developers Then Add CAD, and Module Specialists Add the CIS Exam for Their Area, Such as CIS-HR, CIS-CSM or CIS-RC. CIS-ITSM Now Also Needs the CIS – Data Foundations (CMDB and CSDM) Certification.',
    },
    {
      q: 'Is ServiceNow a Good Career?',
      a: 'ServiceNow Is Used by Many Large Companies, and IT Services Firms and Capability Centres in Hyderabad Hire Administrators, Developers and Consultants for It. A Typical ServiceNow Career Path Runs from Administrator or Analyst to Developer or Module Specialist, Then to Technical Consultant or Architect. AmbitionBox Lists ₹2.7 L to ₹10 L a Year in India for ServiceNow Administrators with 1 to 7 Years of Experience (November 2026).',
    },
    {
      q: 'What Are the ServiceNow Course Fees in Hyderabad?',
      a: 'Fees Depend on the Course and the Batch. Call or WhatsApp +91 90100 09225 for the Current Fees, EMI Options and the Next Batch Dates.',
    },
    {
      q: 'Do the ServiceNow Courses Include Placement Support?',
      a: 'Yes. Every ServiceNow Course Includes Resume and LinkedIn Help, Mock Interviews and Job Referrals Through ARA’s IT Staffing Clients and Partner Companies. Offers Depend on Your Interview Performance.',
    },
    {
      q: 'How Do I Choose a ServiceNow Training Institute in Hyderabad?',
      a: 'Check That Classes Are Live and Recorded, That You Practise on a Real ServiceNow Instance, That You Build Projects You Can Show Employers, and Exactly What the Placement Support Includes. Ask for the Full Syllabus Before You Join: Each ARA Course Page Lists Its Modules, Projects, Certifications and Roles.',
    },
  ],
  closing: {
    title: 'Talk to a ServiceNow Course Advisor',
    intro:
      'Get a Course Recommendation for Your Background, the Current Fees and the Next Batch Dates. Call, WhatsApp or Request a Callback.',
  },
};

// Salesforce: from "00-Hub-Salesforce-Courses.docx" (client, Nov 2026), rewritten for the keywords chosen on
// 26 Nov 2026 (primary "salesforce courses in hyderabad"; secondary "salesforce training institute in hyderabad",
// "salesforce course fees in hyderabad", "which salesforce course is best"). Hyderabad is the only location named.
// "Salesforce training in Hyderabad" and the admin and developer course keywords belong to the flagship page
// (/salesforce/); admin, FDE and BA keywords belong to their course pages, so this page links to them.
// Certification names checked on trailhead.salesforce.com (26 Nov 2026).
const salesforce: TrackHub = {
  seo: {
    // The site adds " | ARA Solutions" (47 characters in all).
    title: 'Salesforce Courses in Hyderabad',
    description:
      'Salesforce courses in Hyderabad: Admin, Admin & Developer with Agentforce, FDE and Business Analyst. Live classes, projects, exam prep and placement support.',
  },
  hero: {
    title: 'Salesforce Courses in Hyderabad, from Admin to Agentforce',
    accent: 'from Admin to Agentforce',
    intro:
      'Choose from Four Salesforce Courses in Hyderabad at ARA Solutions: Salesforce Admin, Salesforce Admin & Developer with Agentforce, Salesforce Forward Deployed Engineer (FDE) and Salesforce Business Analyst. Every Course Has Live Instructor-Led Classes, Hands-on Labs in Your Own Salesforce Org, Real Projects, Certification Guidance and Placement Support.',
  },
  why: {
    title: 'Why Learn Salesforce?',
    text: 'Salesforce Is One of the Most Widely Used CRM Platforms: Companies of Every Size Run Sales, Customer Service and Marketing on It. With Agentforce, Salesforce Has Added AI Agents to the Platform, Creating New AI Roles Alongside Administrator, Developer and Business Analyst Jobs.',
  },
  compare: [
    {
      slug: 'salesforce-admin',
      bestFor: 'Freshers and Graduates; Sales, Support and Operations Staff',
      coding: 'No Coding Needed',
      certifications: ['Platform Administrator', 'Platform App Builder'],
      roles: ['Salesforce Administrator', 'Salesforce Support Analyst', 'CRM Analyst'],
    },
    {
      slug: 'salesforce',
      bestFor:
        'Freshers, Graduates and Career Switchers Who Want Admin, Development and Agentforce in One Course',
      coding: 'Taught from the Basics (Apex, LWC)',
      certifications: ['Platform Administrator', 'Platform Developer', 'Agentforce Specialist'],
      roles: ['Salesforce Administrator', 'Salesforce Developer', 'Salesforce Admin/Developer'],
    },
    {
      slug: 'salesforce-fde',
      bestFor: 'Salesforce Developers, Experienced Admins and Consultants, and Software Developers',
      coding: 'Coding Required; Programming Experience Recommended',
      certifications: ['Agentforce Specialist'],
      roles: ['Forward Deployed Engineer', 'Agentforce Developer', 'Salesforce AI Engineer'],
    },
    {
      slug: 'salesforce-ba',
      bestFor: 'Business and Operations Professionals; MBA, BBA and BCom Graduates; Salesforce Admins',
      coding: 'No Coding Needed',
      certifications: ['Business Analyst'],
      roles: ['Salesforce Business Analyst', 'Salesforce Functional Consultant', 'CRM Business Analyst'],
    },
  ],
  chooser: {
    title: 'How to Learn Salesforce: Start from Your Background',
    intro:
      'Not Sure Which Salesforce Course Is Best for You? Pick the One That Builds on What You Already Know. Salesforce Admin, Admin & Developer with Agentforce and Business Analyst Start from the Basics; Salesforce FDE Expects Coding or Salesforce Experience.',
    rows: [
      {
        label: 'New, No Coding',
        background: 'You Are New to Salesforce and Want a No-Coding Start',
        slug: 'salesforce-admin',
      },
      {
        label: 'Admin and Coding Together',
        background: 'You Want Admin, Development and Agentforce in One Course',
        slug: 'salesforce',
      },
      {
        label: 'Developer, into AI Agents',
        background: 'You Already Code or Work on Salesforce and Want to Build AI Agents',
        slug: 'salesforce-fde',
      },
      {
        label: 'Business or Operations Role',
        background: 'You Come from a Business, Sales or Operations Role and Prefer Analysis to Configuration',
        slug: 'salesforce-ba',
      },
    ],
    note: 'Freshers and Graduates Can Start with Salesforce Admin, Salesforce Admin & Developer with Agentforce or Salesforce Business Analyst. No Salesforce Experience Is Needed for These Three.',
  },
  careers: {
    title: 'Salesforce Careers and Salaries in India',
    intro:
      'Is Salesforce a Good Career? Salesforce Roles Range from No-Coding Admin and Analyst Jobs to Developer, AI and Architect Jobs, and IT Services Firms, Product Companies and Capability Centres Hire for Them. Typical Annual Salaries in India:',
    salaries: [
      { role: 'Salesforce Administrator', experience: '1 to 6 Years', pay: '₹2.5 L to ₹12 L' },
      { role: 'Senior Salesforce Administrator', experience: '3 to 9 Years', pay: '₹5.1 L to ₹25 L' },
      { role: 'Salesforce Engineer / Developer', experience: '1 to 6 Years', pay: '₹3 L to ₹23.2 L' },
      { role: 'Salesforce Architect', experience: '8 to 18 Years', pay: '₹19.9 L to ₹63 L' },
    ],
    salaryNote:
      'Annual Salary Ranges from AmbitionBox (Accessed November 2026). Actual Pay Depends on the Company, City, Skills and Experience.',
    path: [
      {
        stage: 'Start (0 to 2 Years)',
        roles: 'Salesforce Administrator, Junior Salesforce Developer, Salesforce Business Analyst',
      },
      {
        stage: 'Grow (2 to 5 Years)',
        roles: 'Salesforce Developer, Agentforce Developer, Salesforce Consultant',
      },
      { stage: 'Lead (5+ Years)', roles: 'Technical Lead, Forward Deployed Engineer, Salesforce Architect' },
    ],
  },
  certifications: {
    title: 'Salesforce Certification Path: What Each Course Prepares You For',
    intro:
      'Most People Start with Salesforce Certified Platform Administrator, Then Add Platform App Builder, Platform Developer, Agentforce Specialist or Business Analyst for the Role They Want. Our Courses Prepare You for These Exams, and You Register and Pay for Each One Yourself Through Salesforce’s Trailhead Academy.',
    // Salesforce exams have no short codes, so an exam that two courses prepare you for is listed once under each
    // course (as in the client's table); each card then shows every exam its course covers.
    rows: [
      { name: 'Salesforce Certified Platform Administrator', slug: 'salesforce-admin' },
      { name: 'Salesforce Certified Platform App Builder', slug: 'salesforce-admin' },
      { name: 'Salesforce Certified Platform Administrator II', slug: 'salesforce-admin', next: true },
      { name: 'Salesforce Certified Platform Administrator', slug: 'salesforce' },
      { name: 'Salesforce Certified Platform Developer', slug: 'salesforce' },
      { name: 'Salesforce Certified Agentforce Specialist', slug: 'salesforce' },
      { name: 'Salesforce Certified Agentforce Specialist', slug: 'salesforce-fde' },
      { name: 'Salesforce Certified Platform Developer', slug: 'salesforce-fde', next: true },
      { name: 'Salesforce Certified Data 360 Consultant', slug: 'salesforce-fde', next: true },
      { name: 'Salesforce Certified Business Analyst', slug: 'salesforce-ba' },
      { name: 'IIBA Entry Certificate in Business Analysis (ECBA)', slug: 'salesforce-ba', next: true },
    ],
    note: 'Names from Salesforce Trailhead and IIBA (November 2026). Salesforce Renamed Administrator to Platform Administrator and Platform Developer I to Platform Developer in July 2025, and Data Cloud Consultant Is Now Data 360 Consultant. Platform Administrator II and ECBA Are Next Steps After the Admin and BA Courses. Salesforce Sets the Exam Rules and Fees: Platform Administrator II Needs Platform Administrator First.',
  },
  benefits: {
    title: 'Why Choose ARA as Your Salesforce Training Institute',
    items: [
      {
        title: 'Training Shaped by Real Hiring',
        text: 'ARA Also Runs an IT Staffing Business, so Our Salesforce Courses Follow What Client Companies Hire For.',
      },
      {
        title: 'Live Classes, Online or In-Class',
        text: 'Instructor-Led Classes Online or In-Class in Hyderabad, with Every Class Recorded so You Can Revise or Catch Up.',
      },
      {
        title: 'Labs, Projects and Certification Guidance',
        text: 'Hands-on Labs in a Free Salesforce Developer Edition Org, Projects You Can Show Employers, and Practice Questions for the Salesforce Exams.',
      },
      {
        title: 'Placement Support',
        text: 'Resume and LinkedIn Help, Mock Interviews and Job Referrals. Offers Depend on Your Interview Performance.',
      },
    ],
  },
  faqs: [
    {
      q: 'Which Salesforce Course Should I Choose?',
      a: 'It Depends on Your Background. Of Our Salesforce Courses in Hyderabad, Salesforce Admin Suits People New to Salesforce Who Want a No-Coding Start, and Salesforce Admin & Developer with Agentforce Suits Those Who Want Admin, Coding and AI in One Course. Salesforce FDE Suits Developers and Experienced Salesforce Professionals Moving into AI Agents, and Salesforce Business Analyst Suits People from Business, Sales or Operations Roles. An Advisor Can Help You Choose.',
    },
    {
      q: 'Which Salesforce Courses Suit Freshers?',
      a: 'Salesforce Admin, Salesforce Admin & Developer with Agentforce and Salesforce Business Analyst All Suit Freshers and Graduates. Entry-Level Roles Include Salesforce Administrator, Junior Salesforce Developer and Salesforce Business Analyst. Salesforce FDE Is for People Who Already Code or Work on Salesforce.',
    },
    {
      q: 'How Do I Learn Salesforce from Scratch?',
      a: 'Start with the Platform Basics: Objects and Fields, Users and Security, Flow Automation and Reports. Practise in a Free Salesforce Developer Edition Org and on Trailhead, Then Build Projects You Can Show Employers. Salesforce Admin and Salesforce Admin & Developer with Agentforce Both Start from Scratch, so No Salesforce Experience Is Needed.',
    },
    {
      q: 'Does Salesforce Require Coding?',
      a: 'Not for Every Role. Salesforce Admin and Salesforce Business Analyst Need No Coding: Admins Work with Clicks, Flow and Reports. Developer Roles Use Apex and Lightning Web Components (LWC), Which Salesforce Admin & Developer with Agentforce Teaches from the Basics. Salesforce FDE Expects Some Programming Experience.',
    },
    {
      q: 'Admin, Developer or Business Analyst: Which Salesforce Role Suits Me?',
      a: 'Admins Configure and Run Salesforce with Clicks. Developers Build What Clicks Cannot, with Apex and LWC. Business Analysts Work Out What Should Be Built and Why, Then Check That It Works for Users. Choose Admin If You Like Setting Things up, Developer If You Enjoy Coding, and Business Analyst If You Enjoy Talking to People and Analysing Processes.',
    },
    {
      q: 'What Is Agentforce, and Which Courses Teach It?',
      a: 'Agentforce Is Salesforce’s Platform for AI Agents That Answer Questions and Take Actions, Such as Updating Records or Creating Cases, Using a Company’s Salesforce Data. Salesforce Admin Covers the Basics, Salesforce Admin & Developer with Agentforce Teaches You to Build an Agent, and Salesforce FDE Goes Deepest, with Custom Actions, Grounding in Data 360 (Formerly Data Cloud) and Testing.',
    },
    {
      q: 'Which Salesforce Certification Should I Get First?',
      a: 'Usually Salesforce Certified Platform Administrator, Called Salesforce Certified Administrator Until July 2025. Developers Then Add Platform Developer (Formerly Platform Developer I), App Builders Add Platform App Builder and AI Specialists Add Agentforce Specialist. Business Analysts Can Start with Salesforce Certified Business Analyst. Of the Exams on This Page, Only Platform Administrator II Needs Another Certification First.',
    },
    {
      q: 'Is Salesforce a Good Career?',
      a: 'Salesforce Skills Are in Steady Demand at IT Services Firms, Product Companies and Capability Centres, and Agentforce Has Added New AI Roles. A Typical Salesforce Career Path Runs from Administrator, Junior Developer or Business Analyst to Developer or Consultant, Then to Technical Lead or Architect.',
    },
    {
      q: 'What Are the Main Salesforce Job Roles and Salaries?',
      a: 'Common Roles Are Salesforce Administrator, Developer, Business Analyst, Consultant and Architect, Plus Newer AI Roles Such as Agentforce Developer and Forward Deployed Engineer. AmbitionBox Lists ₹2.5 L to ₹12 L a Year in India for Salesforce Administrators with 1 to 6 Years of Experience, ₹3 L to ₹23.2 L for Salesforce Engineers and Developers with 1 to 6 Years, and ₹19.9 L to ₹63 L for Architects with 8 to 18 Years (November 2026). Pay Depends on the Company, City, Skills and Experience.',
    },
    {
      q: 'What Are the Salesforce Course Fees in Hyderabad?',
      a: 'Fees Depend on the Course and the Batch. Call or WhatsApp +91 90100 09225 for the Current Fees, EMI Options and the Next Batch Dates.',
    },
    {
      q: 'Do the Salesforce Courses Include Placement Support?',
      a: 'Yes. Every Salesforce Course Includes Resume and LinkedIn Help, Mock Interviews and Job Referrals Through ARA’s IT Staffing Clients and Partner Companies. Offers Depend on Your Interview Performance.',
    },
    {
      q: 'How Do I Choose a Salesforce Training Institute in Hyderabad?',
      a: 'Check That Classes Are Live and Recorded, That You Practise in Your Own Salesforce Org, That You Build Projects You Can Show Employers, and Exactly What the Placement Support Includes. Check That the Course Uses Salesforce’s Current Certification Names, as Many Changed in 2025. Each ARA Course Page Lists Its Modules, Projects, Certifications and Roles.',
    },
  ],
  closing: {
    title: 'Talk to a Salesforce Course Advisor',
    intro:
      'Get a Course Recommendation for Your Background, the Current Fees and the Next Batch Dates. Call, WhatsApp or Request a Callback.',
  },
};

/**
 * AI & Data: from "00-Hub-AI-and-Data-Courses.docx" (client, Nov 2026), rewritten for the keywords chosen on
 * 26 Nov 2026 (primary "ai and data courses in hyderabad"; secondary "ai courses in hyderabad", "ai and data
 * science course in hyderabad", "ai training institute in hyderabad"). Hyderabad is the only location named.
 * The course keywords (AI & ML, Agentic AI, Data Science, Data Engineering, Data Analytics, AI Product Owner)
 * belong to the course pages, so this page links to them rather than targeting them.
 */
const aiData: TrackHub = {
  seo: {
    // The site adds " | ARA Solutions" (48 characters in all).
    title: 'AI and Data Courses in Hyderabad',
    description:
      'AI and data courses in Hyderabad: AI & ML, Agentic AI, Data Science, Data Engineering, Data Analytics and AI Product Owner. Live classes and placement support.',
  },
  hero: {
    title: 'AI and Data Courses in Hyderabad, from Analytics to AI Agents',
    accent: 'from Analytics to AI Agents',
    intro:
      'Choose from Six AI and Data Courses in Hyderabad at ARA Solutions: AI & Machine Learning, Agentic AI Engineering, Data Science, Data Engineering, Data Analytics and AI Product Owner. Every Course Has Live Instructor-Led Classes, Hands-on Projects, Certification Guidance and Placement Support.',
  },
  why: {
    title: 'Why Learn AI and Data Skills?',
    text: 'AI and Data Skills Are Now Expected Across IT, from Dashboards and Analytics to Machine Learning, Data Pipelines and AI Agents. IT Services Firms and Global Capability Centres in Hyderabad Hire Data Analysts, Data Engineers, Data Scientists and AI Engineers, and Newer Roles Focus on Generative AI and AI Agents.',
  },
  compare: [
    {
      slug: 'ai-ml',
      bestFor: 'Graduates and Freshers; Software Developers',
      coding: 'Taught in the Course (Python)',
      certifications: ['AWS Certified Machine Learning Engineer – Associate', 'AI-103'],
      roles: ['AI Engineer', 'Generative AI Developer', 'Machine Learning Engineer'],
    },
    {
      slug: 'data-science',
      bestFor: 'Graduates in Science, Maths, Engineering or Commerce; Data and Business Analysts',
      coding: 'Taught in the Course (Python)',
      certifications: ['AWS Certified Machine Learning Engineer – Associate', 'AI-300'],
      roles: ['Data Scientist', 'Junior Machine Learning Engineer', 'Data Analyst'],
    },
    {
      slug: 'data-engineering',
      bestFor: 'Graduates with Programming Basics; SQL, ETL and BI Developers',
      coding: 'Taught in the Course (SQL, Python)',
      certifications: ['Databricks Certified Data Engineer Associate'],
      roles: ['Data Engineer', 'Big Data Engineer', 'ETL Developer'],
    },
    {
      slug: 'data-analytics',
      bestFor: 'Freshers from Any Degree; Excel and MIS Professionals',
      coding: 'Taught in the Course (SQL, Python)',
      certifications: ['PL-300', 'Salesforce Certified Tableau Data Analyst'],
      roles: ['Data Analyst', 'Business Intelligence Analyst', 'Power BI Developer'],
    },
    {
      slug: 'agentic-ai',
      bestFor: 'Software Developers; AI and ML Engineers',
      coding: 'Coding Required (Basic Python)',
      certifications: ['AI-103'],
      roles: ['Agentic AI Engineer', 'AI Automation Engineer', 'AI Solutions Engineer'],
    },
    {
      slug: 'ai-product-owner',
      bestFor: 'Business Analysts and Product Owners; Project Managers',
      coding: 'No Coding Needed',
      certifications: ['PSPO I', 'PSPO-AI Essentials'],
      roles: ['AI Product Owner', 'AI Product Manager', 'AI Business Analyst'],
    },
  ],
  chooser: {
    title: 'Which AI Course Is Best for You? Start from Your Background',
    intro:
      'Pick the Course That Builds on What You Already Know. Agentic AI Engineering Builds on AI & Machine Learning, so an Advisor Can Tell You Whether to Take AI & ML First.',
    rows: [
      {
        label: 'No Coding Background',
        background: 'You Have No Coding Background and Want a Quick Route into a Data Job',
        slug: 'data-analytics',
      },
      {
        label: 'Predict with Data',
        background: 'You Want to Find Patterns in Data and Predict What Will Happen',
        slug: 'data-science',
      },
      {
        label: 'Build Data Pipelines',
        background: 'You Like Building Systems and Data Pipelines',
        slug: 'data-engineering',
      },
      {
        label: 'Build AI Apps',
        background: 'You Want to Build AI Apps with Machine Learning and LLMs',
        slug: 'ai-ml',
      },
      {
        label: 'Know LLMs, Want Agents',
        background: 'You Already Know Python and LLMs and Want to Build AI Agents',
        slug: 'agentic-ai',
      },
      {
        label: 'Product, BA or Project Roles',
        background: 'You Come from Product, Business Analysis or Project Roles',
        slug: 'ai-product-owner',
      },
    ],
    note: 'Freshers and Graduates Can Start with Data Analytics, Data Science, Data Engineering or AI & Machine Learning. Agentic AI Engineering Needs Basic Python, and AI Product Owner Suits People with Business or Project Experience.',
  },
  careers: {
    title: 'AI and Data Careers and Salaries in India',
    intro:
      'Is AI a Good Career? Most People Start as a Data Analyst or a Junior Engineer, Then Grow into Data Science, Data Engineering or AI Engineering. Newer Roles Focus on Generative AI and AI Agents. Typical Annual Salaries in India:',
    salaries: [
      { role: 'Data Analyst', experience: '0 to 6 Years', pay: '₹2 L to ₹13.9 L' },
      { role: 'Data Scientist', experience: '1 to 8 Years', pay: '₹3.8 L to ₹27.9 L' },
      { role: 'Data Engineer', experience: 'Varies', pay: '₹3.9 L to ₹22 L' },
      { role: 'ML Engineer', experience: 'Varies', pay: '₹3.6 L to ₹29 L' },
      { role: 'AI Engineer', experience: '0 to 6 Years', pay: '₹3.5 L to ₹33 L' },
    ],
    salaryNote:
      'Annual Salary Ranges from AmbitionBox (Accessed November 2026). Actual Pay Depends on the Company, City, Skills and Experience.',
    path: [
      { stage: 'Start (0 to 2 Years)', roles: 'Data Analyst, Junior Data Engineer, Junior Data Scientist' },
      { stage: 'Grow (2 to 5 Years)', roles: 'Data Scientist, Data Engineer, AI Engineer' },
      { stage: 'Lead (5+ Years)', roles: 'Senior AI Engineer, Data Architect, AI Product Manager' },
    ],
  },
  certifications: {
    title: 'AI and Data Certifications: What Each Course Prepares You For',
    intro:
      'Microsoft, AWS, Databricks, Salesforce (for Tableau) and Scrum.org Run the Exams Our Courses Prepare You for, and You Book and Pay for Each Exam Yourself with the Issuer. Cloud Exams Also Test the Provider’s Own Services, so Plan Some Hands-on Practice on AWS or Azure as Well. Microsoft Retired AI-102 and DP-100 in 2026, and Our Courses Prepare You for the Current AI-103 and AI-300 Exams.',
    rows: [
      { name: 'AWS Certified Machine Learning Engineer – Associate', slug: 'ai-ml' },
      { name: 'Microsoft Certified: Azure AI Apps and Agents Developer Associate (AI-103)', slug: 'ai-ml' },
      { name: 'Google Cloud Professional Machine Learning Engineer', slug: 'ai-ml', next: true },
      // Listed again so it also shows on the Data Science card (cards group rows by course).
      { name: 'AWS Certified Machine Learning Engineer – Associate', slug: 'data-science' },
      {
        name: 'Microsoft Certified: Machine Learning Operations Engineer Associate (AI-300)',
        slug: 'data-science',
      },
      { name: 'Databricks Certified Data Engineer Associate', slug: 'data-engineering' },
      {
        name: 'Microsoft Certified: Fabric Data Engineer Associate (DP-700)',
        slug: 'data-engineering',
        next: true,
      },
      { name: 'AWS Certified Data Engineer – Associate', slug: 'data-engineering', next: true },
      { name: 'Microsoft Certified: Power BI Data Analyst Associate (PL-300)', slug: 'data-analytics' },
      { name: 'Salesforce Certified Tableau Data Analyst', slug: 'data-analytics' },
      // AI-103 is added to the Agentic AI card from its compare row.
      { name: 'AWS Certified Generative AI Developer – Professional', slug: 'agentic-ai', next: true },
      { name: 'NVIDIA-Certified Associate: Generative AI LLMs (NCA-GENL)', slug: 'agentic-ai', next: true },
      { name: 'Scrum.org Professional Scrum Product Owner I (PSPO I)', slug: 'ai-product-owner' },
      {
        name: 'AI-Empowered SAFe Product Owner/Product Manager (POPM)',
        slug: 'ai-product-owner',
        next: true,
      },
      {
        name: 'Scrum.org Professional Scrum Product Owner – AI Essentials (PSPO-AI Essentials)',
        slug: 'ai-product-owner',
      },
    ],
    note: 'Names from Microsoft Learn, AWS, Google Cloud, NVIDIA, Databricks, Salesforce Trailhead, Scrum.org and Scaled Agile (November 2026). Each Card Shows the Course That Prepares You for the Exam or Leads on to It. The Issuers Set the Eligibility and Exam Rules: AWS and Google Cloud Recommend Hands-on Experience Before Their Professional Exams, and AWS Is Moving the Machine Learning Engineer – Associate Exam to a New Version (MLA-C02), in Beta from September 2026.',
  },
  benefits: {
    title: 'Why Choose ARA as Your AI Training Institute in Hyderabad',
    items: [
      {
        title: 'Training Shaped by Real Hiring',
        text: 'ARA Also Runs an IT Staffing Business, so Our AI and Data Courses Follow What Client Companies Hire For.',
      },
      {
        title: 'Live Classes, Online or In-Class',
        text: 'Instructor-Led Classes Online or In-Class in Hyderabad, with Every Class Recorded so You Can Revise or Catch Up.',
      },
      {
        title: 'Projects and Certification Guidance',
        text: 'Hands-on Labs, Projects You Can Show Employers, and Practice Questions for the Microsoft, AWS, Databricks and Scrum.org Exams.',
      },
      {
        title: 'Placement Support',
        text: 'Resume and LinkedIn Help, Mock Interviews and Job Referrals. Offers Depend on Your Interview Performance.',
      },
    ],
  },
  faqs: [
    {
      q: 'Which AI Course Is Best for Getting a Job?',
      a: 'The One That Matches Your Background and the Role You Want. Data Analytics Is the Quickest Start and Needs No Coding Experience. Data Science Suits People Who Want to Predict with Data, and Data Engineering Suits People Who Like Building Systems. AI & Machine Learning Suits Those Who Want to Build AI Apps, Agentic AI Engineering Suits Developers Who Already Know LLMs, and AI Product Owner Suits People from Product, Business Analysis or Project Roles. An Advisor Can Help You Choose.',
    },
    {
      q: 'Are There AI Courses in Hyderabad for Freshers?',
      a: 'Yes. Of Our AI and Data Courses in Hyderabad, Data Analytics Needs No Coding Experience, and AI & Machine Learning, Data Science and Data Engineering Teach Python from the Basics. School-Level Maths Is Enough to Start. Agentic AI Engineering Needs Basic Python, and AI Product Owner Suits People with Some Business or Project Experience.',
    },
    {
      q: 'What Is the Difference Between Data Analytics, Data Science and Data Engineering?',
      a: 'Data Analytics Explains What Happened, with Reports and Dashboards. Data Science Predicts What Will Happen, with Statistics and Machine Learning. Data Engineering Builds the Pipelines and Platforms That Both Depend on. Each Has Its Own Course and Its Own First Job: Data Analyst, Junior Data Scientist or Junior Data Engineer.',
    },
    {
      q: 'Should I Choose an AI Course or a Data Science Course?',
      a: 'Choose Data Science If You Enjoy Statistics and Want to Answer Business Questions with Data. Choose AI & Machine Learning If You Want to Build Applications with Machine Learning and Large Language Models. Both of These AI and Data Science Courses in Hyderabad Start Python from the Basics, and the Skills Overlap, so You Can Add the Other Later.',
    },
    {
      q: 'In What Order Should I Take the AI Courses?',
      a: 'AI & Machine Learning Comes First: It Teaches the Machine Learning, LLM and RAG Foundations. Agentic AI Engineering Builds on Them to Create AI Agents That Plan, Use Tools and Work Together. Data Analytics, Data Science and Data Engineering Each Stand Alone, and AI Product Owner Needs No Coding.',
    },
    {
      q: 'Is AI a Good Career?',
      a: 'IT Services Firms and Global Capability Centres in Hyderabad Hire Data Analysts, Data Engineers, Data Scientists and AI Engineers, and Newer Roles Focus on Generative AI and AI Agents. A Typical Path Runs from Data Analyst or Junior Engineer to Data Scientist, Data Engineer or AI Engineer, Then to Senior AI Engineer, Data Architect or AI Product Manager. AmbitionBox Lists ₹3.5 L to ₹33 L a Year in India for AI Engineers with 0 to 6 Years of Experience (November 2026).',
    },
    {
      q: 'Which AI and Data Certifications Are Worth Getting?',
      a: 'The One That Matches the Job You Want: Microsoft PL-300 for Data Analysts, Databricks Certified Data Engineer Associate for Data Engineers, AWS Certified Machine Learning Engineer – Associate or Microsoft AI-103 for ML and AI Engineers, and Scrum.org PSPO I for Product Owners. Microsoft Retired AI-102 and DP-100 in 2026, so Check That a Course Prepares You for the Current Exams.',
    },
    {
      q: 'Will AI Replace Data Analyst and Data Scientist Jobs?',
      a: 'AI Is Changing Data Jobs: Analysts and Data Scientists Now Use AI Assistants to Clean Data, Write Queries and Draft Reports, and Employers Expect Them to Check That Output. Our Courses Teach You to Use AI Tools in Your Work and to Judge When Their Answers Are Wrong.',
    },
    {
      q: 'Can I Join Without a Computer Science or IT Degree?',
      a: 'Yes. Graduates from Science, Commerce, Maths and Engineering Join Our AI and Data Courses. You Need Regular Practice and School-Level Maths; the Python and Statistics You Need Are Taught.',
    },
    {
      q: 'Can Working Professionals Join the AI and Data Courses?',
      a: 'Yes. Join In-Class in Hyderabad or Live Online, and Every Class Is Recorded, so You Can Catch up on One You Miss. Ask an Advisor About Batch Timings That Suit Working Professionals.',
    },
    {
      q: 'What Are the AI Course Fees in Hyderabad?',
      a: 'Fees Depend on the Course and the Batch. Call or WhatsApp +91 90100 09225 for the Current Fees, EMI Options and the Next Batch Dates.',
    },
    {
      q: 'Do the AI and Data Courses Include Placement Support?',
      a: 'Yes. Every Course Includes Resume and LinkedIn Help, Mock Interviews and Job Referrals Through ARA’s IT Staffing Clients and Partner Companies. Offers Depend on Your Interview Performance.',
    },
    {
      q: 'How Do I Choose an AI Training Institute in Hyderabad?',
      a: 'Check That Classes Are Live and Recorded, That You Build and Deploy Projects You Can Show Employers, That the Course Prepares You for Current Certification Exams, and Exactly What the Placement Support Includes. Ask for the Full Syllabus Before You Join: Each ARA Course Page Lists Its Modules, Tools, Projects, Certifications and Roles.',
    },
  ],
  closing: {
    title: 'Talk to an AI and Data Course Advisor',
    intro:
      'Get a Course Recommendation for Your Background, the Current Fees and the Next Batch Dates. Call, WhatsApp or Request a Callback.',
  },
};

const fullStack: TrackHub = {
  seo: {
    // The site adds " | ARA Solutions" (56 characters in all).
    title: 'Full Stack Developer Course in Hyderabad',
    description:
      'Full stack developer course in Hyderabad: MERN, Python or Java with AI, plus Business Analyst with GenAI. Live classes, real projects and placement support.',
  },
  hero: {
    title: 'Full Stack Developer Course in Hyderabad: MERN, Python or Java',
    accent: 'MERN, Python or Java',
    intro:
      'Choose a Full Stack Developer Course in Hyderabad in the Stack You Want to Work In: JavaScript (MERN), Python or Java, Each with AI Features Built in. ARA Solutions Also Offers Business Analyst with GenAI for People Who Want to Work on Software Projects Without Coding. Every Course Has Live Instructor-Led Classes, Hands-on Labs, Three Projects and a Capstone, Certification Preparation and Placement Support.',
  },
  why: {
    title: 'Why Learn Full Stack Development?',
    text: 'Full Stack Developers Build Both What Users See and the Servers and Databases Behind It. Startups, Product Companies and IT Services Firms in Hyderabad Hire Them, and Employers Now Also Expect Developers to Add AI Features to Their Apps and to Use AI Coding Tools Well.',
  },
  compare: [
    {
      slug: 'python-full-stack',
      bestFor: 'Freshers and Graduates; Data or AI Learners Who Want to Build Web Apps',
      coding: 'Taught from the Basics (Python and JavaScript)',
      certifications: ['PCAP', 'GitHub Foundations'],
      roles: ['Python Full Stack Developer', 'Python Developer', 'Django Developer'],
    },
    {
      slug: 'java-full-stack',
      bestFor: 'Freshers and Graduates; Java Developers Who Want Spring Boot, React and AI',
      coding: 'Taught from the Basics (Java and JavaScript)',
      certifications: ['1Z0-830'],
      roles: ['Java Full Stack Developer', 'Java Developer', 'Spring Boot Developer'],
    },
    {
      slug: 'full-stack-ai',
      bestFor: 'Freshers and Graduates; Front-End or Back-End Developers Who Want to Go Full Stack',
      coding: 'Taught from the Basics (JavaScript)',
      certifications: ['MongoDB Associate Developer'],
      roles: ['Full Stack Developer', 'MERN Stack Developer', 'Front-End (React) Developer'],
    },
    {
      slug: 'business-analyst-genai',
      bestFor: 'Graduates from Any Field and Working Professionals Who Prefer Analysis to Coding',
      coding: 'No Coding Needed',
      certifications: ['ECBA'],
      roles: ['Business Analyst', 'IT Business Analyst', 'Product Analyst'],
    },
  ],
  chooser: {
    title: 'Which Full Stack Course Is Best for You?',
    intro:
      'All Three Developer Courses Start from the Basics, so You Do Not Need Coding Experience. Pick the Stack That Fits the Work You Want to Do, or Business Analyst with GenAI If You Would Rather Not Code.',
    rows: [
      {
        label: 'Web Apps and AI',
        background: 'You Want to Build Web Apps and Work Towards AI',
        slug: 'python-full-stack',
      },
      {
        label: 'Enterprise Systems',
        background: 'You Want to Build Large Enterprise Systems for Banks and IT Services Firms',
        slug: 'java-full-stack',
      },
      {
        label: 'One Language, Front to Back',
        background: 'You Want One Language, JavaScript, for the Front End and the Back End',
        slug: 'full-stack-ai',
      },
      {
        label: 'Analysis, Not Coding',
        background: 'You Prefer Analysis and Working with People to Coding',
        slug: 'business-analyst-genai',
      },
    ],
    note: 'Freshers and Graduates Can Start with Any of the Three Developer Courses. Business Analyst with GenAI Suits Graduates from Any Field.',
  },
  careers: {
    title: 'Full Stack Developer Careers and Salaries',
    intro:
      'Is Full Stack Development a Good Career? Startups, Product Companies and IT Services Firms Hire Full Stack Developers at Every Level, and Developers Who Can Add AI Features and Deploy Their Own Apps Stand Out. Typical Annual Salaries from AmbitionBox, for India and for Hyderabad:',
    salaries: [
      { role: 'Full Stack Developer', experience: '0 to 7 Years', pay: '₹1.8 L to ₹15.4 L' },
      { role: 'Full Stack Developer (Hyderabad)', experience: 'Varies', pay: '₹2 L to ₹14.5 L' },
      { role: 'Business Analyst', experience: '1+ Years', pay: '₹3 L to ₹17 L' },
    ],
    salaryNote:
      'Annual Salary Ranges from AmbitionBox (Accessed November 2026). Actual Pay Depends on the Company, City, Skills and Experience.',
    path: [
      {
        stage: 'Start (0 to 2 Years)',
        roles: 'Junior Full Stack Developer, Java or Python Developer, Business Analyst',
      },
      {
        stage: 'Grow (2 to 5 Years)',
        roles: 'Full Stack Developer, Spring Boot or Django Developer, Senior BA',
      },
      { stage: 'Lead (5+ Years)', roles: 'Senior Engineer, Tech Lead, Solution Architect' },
    ],
  },
  certifications: {
    title: 'Full Stack Certifications: What Each Course Prepares You For',
    intro:
      'Each Course Prepares You for the Exams Below. You Register and Pay for Each Exam with the Organisation That Runs It: MongoDB, Python Institute, GitHub (Through Microsoft Learn), Oracle, IIBA or Scrum.org. Each Issuer Sets Its Own Rules, so Check the Current Requirements on Its Site Before You Book.',
    rows: [
      { name: 'Python Institute Certified Associate Python Programmer (PCAP)', slug: 'python-full-stack' },
      { name: 'GitHub Foundations', slug: 'python-full-stack' },
      { name: 'Oracle Certified Professional: Java SE 21 Developer (1Z0-830)', slug: 'java-full-stack' },
      { name: 'MongoDB Associate Developer (Node.js)', slug: 'full-stack-ai' },
      { name: 'IIBA Entry Certificate in Business Analysis (ECBA)', slug: 'business-analyst-genai' },
      {
        name: 'Scrum.org Professional Scrum Product Owner I (PSPO I)',
        slug: 'business-analyst-genai',
        next: true,
      },
    ],
    note: 'Names from Each Issuer’s Site (November 2026). The Java Course Page Also Covers Oracle’s Newer Java SE 25 Developer Exam (1Z0-831). Later Steps: AWS Certified Developer – Associate After Any Developer Course (AWS Recommends a Year of Hands-on AWS Experience; Its New Version, DVA-C03, Replaces DVA-C02 from 1 December 2026); Spring Certified Professional 2024 (2V0-72.22) After the Java Course (Broadcom Also Requires One of Its Approved Spring Courses); and IIBA CCBA Once You Have 3,750 Hours (Two to Three Years) of Business Analysis Work. The MERN Course Also Covers Much of the HTML, CSS, JavaScript and React in Meta’s Front-End Developer Professional Certificate, Which You Earn by Completing Meta’s Courses on Coursera.',
  },
  benefits: {
    title: 'Why Choose ARA as Your Full Stack Training Institute',
    items: [
      {
        title: 'Training Shaped by Real Hiring',
        text: 'ARA Also Runs an IT Staffing Business, so Our Full Stack Courses Follow What Client Companies Hire For.',
      },
      {
        title: 'Live Classes, Online or In-Class',
        text: 'Instructor-Led Classes Online or In-Class in Hyderabad, with Every Class Recorded so You Can Revise or Catch Up.',
      },
      {
        title: 'Projects and Certification Preparation',
        text: 'Hands-on Labs, Three Projects and a Capstone You Can Show Employers, Plus Practice for the Certifications Above.',
      },
      {
        title: 'Placement Support',
        text: 'Resume and LinkedIn Help, Mock Interviews and Job Referrals. Offers Depend on Your Interview Performance.',
      },
    ],
  },
  faqs: [
    {
      q: 'Which Full Stack Course Is Best for Me: MERN, Python or Java?',
      a: 'Choose by the Work You Want to Do. MERN Uses JavaScript from Front End to Back End and Suits Startups and Product Companies. Python Suits Web Apps That Lean on AI and Data. Java Suits Large Enterprise Systems at Banks, Insurers and IT Services Firms. If You Prefer Analysis to Coding, Choose Business Analyst with GenAI. An Advisor Can Help You Decide.',
    },
    {
      q: 'Can I Join a Full Stack Developer Course Without Coding Experience?',
      a: 'Yes. The MERN, Python and Java Courses All Start from the Basics, so You Need No Coding Background. Logical Thinking and Regular Practice Matter More. Business Analyst with GenAI Needs No Coding at All.',
    },
    {
      q: 'How Do I Become a Full Stack Developer?',
      a: 'Learn the Web Basics (HTML, CSS and JavaScript), Then One Front-End Framework Such as React, One Back-End Language and Framework, and a Database. Build and Deploy Real Projects, Put Them on GitHub and Prepare for Interviews. Each ARA Full Stack Course Follows This Route in One Stack, with AI Features Added.',
    },
    {
      q: 'Why Do the Full Stack Courses Include AI?',
      a: 'Employers Now Expect Developers to Build AI Features, Such as Chat Assistants and Answers from Documents, and to Use AI Coding Tools While Checking What They Produce. Each Course Teaches Both in Its Own Stack.',
    },
    {
      q: 'Which Certifications Do the Full Stack Courses Lead To?',
      a: 'MongoDB Associate Developer (MERN), Python Institute PCAP and GitHub Foundations (Python), Oracle Certified Professional: Java SE 21 Developer (Java), and IIBA ECBA and Scrum.org PSPO I (Business Analyst with GenAI). You Register and Pay for Each Exam with Its Issuer. AWS Certified Developer – Associate and Spring Certified Professional Are Later Steps.',
    },
    {
      q: 'Python or Java Full Stack: Which Is Better for Freshers?',
      a: 'Both Suit Freshers, and Both Courses Start from the Basics. Python Is Quicker to Pick up and Is Also the Main Language of AI and Data Work. Java Takes More Practice but Is Widely Used in Large Enterprise Systems at Banks, Insurers and IT Services Firms. Choose by the Kind of Company You Want to Work for, or Ask an Advisor.',
    },
    {
      q: 'Are There Full Stack Developer Jobs for Freshers?',
      a: 'Yes. Startups, Product Companies and IT Services Firms Hire Freshers as Junior Full Stack, React, Java or Python Developers. Deployed Projects and a GitHub Portfolio Help a Fresher Stand Out.',
    },
    {
      q: 'Is Full Stack Development a Good Career?',
      a: 'It Can Be. Full Stack Developers Are Hired at Every Level, from Startups to Large IT Services Firms, and Can Grow into Senior Engineer, Tech Lead or Solution Architect Roles. Adding AI Skills and Deployment Experience Makes a Stronger Profile.',
    },
    {
      q: 'What Is the Salary of a Full Stack Developer in Hyderabad?',
      a: 'AmbitionBox Lists ₹2 L to ₹14.5 L a Year for Full Stack Developers in Hyderabad, and ₹1.8 L to ₹15.4 L in India for 0 to 7 Years of Experience (November 2026). Pay Depends on the Company, Skills and Experience.',
    },
    {
      q: 'Why Is Business Analyst with GenAI Part of the Full Stack with AI Track?',
      a: 'It Suits People Who Want to Work on Software Projects Without Coding. Business Analysts Work Alongside Full Stack Developers, Turning Business Needs into Requirements and User Stories That Developers Build.',
    },
    {
      q: 'How Many Projects Do the Full Stack Courses Include?',
      a: 'Each Course Includes Three Real-World Projects and a Capstone. In the Developer Courses You Deploy Your Apps, so Employers Can Try Them and See Your Code on GitHub.',
    },
    {
      q: 'What Are the Full Stack Developer Course Fees in Hyderabad?',
      a: 'Fees Depend on the Course and the Batch. Call or WhatsApp +91 90100 09225 for the Current Fees, EMI Options and the Next Batch Dates. Advisors Can Also Suggest Batch Timings That Suit Working Professionals.',
    },
    {
      q: 'Is There a Full Stack Developer Course in Hyderabad with Placement Support?',
      a: 'Yes. Every Course in This Track Includes Resume and LinkedIn Help, Mock Interviews and Job Referrals Through ARA’s IT Staffing Clients and Partner Companies. Offers Depend on Your Interview Performance.',
    },
    {
      q: 'How Do I Choose a Full Stack Training Institute in Hyderabad?',
      a: 'Check That Classes Are Live and Recorded, That You Build and Deploy Projects You Can Show Employers, Which Certifications the Course Prepares You for, and Exactly What the Placement Support Includes. Ask for the Full Syllabus Before You Join: Each ARA Course Page Lists Its Modules, Projects, Certifications and Roles.',
    },
  ],
  closing: {
    title: 'Talk to a Full Stack Course Advisor',
    intro:
      'Get a Course Recommendation for Your Goals, the Current Fees and the Next Batch Dates. Call, WhatsApp or Request a Callback.',
  },
};

const hubs: Record<string, TrackHub> = {
  'workday-courses': workday,
  'servicenow-courses': servicenow,
  'salesforce-courses': salesforce,
  'ai-and-data-courses': aiData,
  'full-stack-courses': fullStack,
};

export const getHub = (trackSlug: string): TrackHub | undefined => hubs[trackSlug];
