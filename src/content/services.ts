/**
 * ARA Solutions IT staffing and workforce services.
 * Content follows ARA's original website pages for each service.
 */

export type ServiceSlug = 'corp-to-corp' | 'fulltime-staffing' | 'rpo' | 'international-consulting';

export type Service = {
  slug: ServiceSlug;
  name: string;
  shortName: string;
  menuText: string;
  badge: string;
  headline: string;
  summary: string;
  cta: string;
  /** Card photo (path under /public): CC0 photos from StockSnap, sources listed in SERVICE_PHOTO_SOURCES. */
  image?: string;
  /** Alt text and title of `image`: what the photo shows, and the service. */
  imageAlt?: string;
  /** Three key promises shown beside the hero. */
  promises: { title: string; text: string }[];
  /** "Why it matters" story. */
  story: { eyebrow: string; title: string; paragraphs: string[]; points: { title: string; text: string }[] };
  /** Main cards: model dimensions, advantages or methods. */
  pillars: { eyebrow: string; title: string; items: { title: string; text: string }[] };
  /** Optional step-by-step process. */
  process?: {
    eyebrow: string;
    title: string;
    intro?: string;
    steps: { title: string; text: string }[];
    tags?: string[];
  };
  closing: { title: string; text: string };
};

export const services: Service[] = [
  {
    slug: 'fulltime-staffing',
    image: '/images/services/fulltime-staffing.jpg',
    imageAlt: 'Recruiter shaking hands with a new hire, full-time staffing by ARA Solutions',
    name: 'Fulltime Staffing (IT & Non-IT)',
    shortName: 'Fulltime Staffing',
    menuText: 'Permanent IT and Non-IT Hires',
    badge: 'Permanent Talent Acquisition',
    headline: 'Fulltime Staffing',
    summary:
      'Permanent Engineering and Leadership Hires, Measured by Long-Term Team Retention, Technical Capability and Cultural Performance, Not Just Offer Signing.',
    cta: 'Initiate a Search',
    promises: [
      {
        title: 'Retention-Focused',
        text: 'Candidates Chosen for Adaptability, Values and Context, Beyond Keyword Matches.',
      },
      { title: 'Quality Shortlists', text: 'Save Valuable Panel Hours with Meticulously Vetted Shortlists.' },
      {
        title: 'Placement Support',
        text: 'A True Recruitment Partnership with Follow-Through and Joining Support.',
      },
    ],
    story: {
      eyebrow: 'Long-term impact',
      title: 'A Permanent Hire Is an Investment',
      paragraphs: [
        'A Permanent Hire Is an Investment in Your Company’s Culture, Institutional Knowledge and Long-Term Capability. The Cost of Getting It Wrong, in Lost Productivity, Team Disruption and the Expense of Re-Recruiting, Is Higher Than Ever.',
        'ARA Solutions Manages the Permanent Search Process from Discovery Through Placement with the Rigour a Long-Term Commitment Deserves. We Qualify Candidates Thoroughly on Capability, Culture and Readiness, and Stay Involved Through the Crucial Early Months.',
      ],
      points: [
        { title: 'Team Disruption', text: 'A Bad Hire Impacts Performance and Morale' },
        { title: 'Higher Costs', text: 'Re-Hiring, Training and Lost Productivity' },
        { title: 'Time Lost', text: 'Sets Back Critical Goals' },
      ],
    },
    pillars: {
      eyebrow: 'Our methodology',
      title: 'Our Permanent Search Methodology',
      items: [
        {
          title: 'Targeted Permanent Search',
          text: 'We Build the Candidate Profile Around Your Actual Role Context, Team Culture, Leadership Style and Strategic Business Goals.',
        },
        {
          title: 'Qualification & Interviews',
          text: 'Rigorous Screening Before Any Candidate Reaches Your Desk, Filtering for Technical Depth, Communication and Mutual Commitment.',
        },
        {
          title: 'Sustainable Fit',
          text: 'We Measure Success by Retention and Long-Term Performance, Not Just Offer Acceptance.',
        },
      ],
    },
    closing: {
      title: 'Start Your Search',
      text: 'Tell Us About the Role You Need to Fill. We’ll Outline Our Candidate Pipeline and Timeline.',
    },
  },
  {
    slug: 'corp-to-corp',
    image: '/images/services/corp-to-corp.jpg',
    imageAlt: 'IT consultants with tablets in a data centre, corp-to-corp staffing by ARA Solutions',
    name: 'Contract Staffing',
    shortName: 'Contract Staffing',
    menuText: 'Contract Experts for Project Needs',
    badge: 'Agile Project Staffing Model',
    headline: 'Contract Staffing',
    summary:
      'Flexible Consultant Engagement. Niche Technical Skills Deployed on Demand. Built for Enterprise Project Velocity Without Overhead.',
    cta: 'Request Contract Talent',
    promises: [
      {
        title: 'Deployment Speed',
        text: 'Rapid Contractor Matching from Pre-Cleared, Active Contract Engineers Across Niche Tech Stacks.',
      },
      {
        title: 'Statutory Compliance',
        text: 'Clean Vendor-to-Vendor Master Service Agreements (MSAs) and Verified W9 / GST Paperwork.',
      },
      {
        title: 'Flexible Engagements',
        text: 'Scale Engineering Pods up or Down Smoothly as Project Milestones Conclude.',
      },
    ],
    story: {
      eyebrow: 'On-demand expertise',
      title: 'Specialists Who Contribute from Day One',
      paragraphs: [
        'When a Critical Project Demands Specialised Expertise, Such as an Enterprise Migration, a Security Audit or a Sudden Surge in Engineering Workload, You Need Professionals Who Can Contribute from Day One, Under an Engagement Structure That Matches the Project’s Scope.',
        'Our Corp-to-Corp Model Connects You with Vetted Consultants Through Compliant, Structured Vendor-to-Vendor Arrangements, Keeping Overhead Low, Deployment Fast and Accountability Clear.',
      ],
      points: [
        { title: 'Skilled Experts', text: 'Ready to Contribute from Day One' },
        { title: 'Compliant & Structured', text: 'Vendor-to-Vendor Made Simple' },
        { title: 'Faster Project Delivery', text: 'Keep Your Momentum' },
      ],
    },
    pillars: {
      eyebrow: 'Workforce architecture',
      title: 'The C2C Model at a Glance',
      items: [
        {
          title: 'Search Approach',
          text: 'Fast, Targeted Sourcing for Specific Skill Requirements, Niche Tech Stacks and Aggressive Project Timelines.',
        },
        {
          title: 'Core Support',
          text: 'Vendor Coordination, Thorough Rate Negotiations, Onboarding Logistics and Strict Statutory Compliance.',
        },
        {
          title: 'Best Suited For',
          text: 'Projects with Fixed Scopes, Specialised Skill Gaps, Sudden Workload Surges or Variable Workforce Needs.',
        },
        {
          title: 'Business Value',
          text: 'Access High-Calibre Expertise Immediately Without the Long-Term Overhead or Commitments of a Permanent Hire.',
        },
      ],
    },
    closing: {
      title: 'Need Specialists for Your Next Project?',
      text: 'Tell Us the Skills and Timeline. If Your Requirement Is Permanent, Our Fulltime Staffing Service Offers End-to-End Recruitment with Retention Support.',
    },
  },
  {
    slug: 'rpo',
    image: '/images/services/rpo.jpg',
    imageAlt: 'Recruitment team working together on laptops, recruitment process outsourcing by ARA Solutions',
    name: 'Recruitment Process Outsourcing (RPO)',
    shortName: 'Recruitment Process Outsourcing',
    menuText: 'A Dedicated Recruiting Team for You',
    badge: 'Scalable Embedded Talent Engine',
    headline: 'Recruitment Process Outsourcing (RPO)',
    summary:
      'A Dedicated Recruitment Engine Embedded into Your Workflow. Custom SLAs, Rigorous Candidate Verification and Elastic Sourcing for High-Growth Enterprises.',
    cta: 'Request an RPO Consultation',
    promises: [
      {
        title: 'Lower Cost per Hire',
        text: 'Reduce Agency Fees Through Unified, Dedicated Recruitment Pods.',
      },
      {
        title: 'Hiring Throughput',
        text: 'Scalable Sourcing That Flexes with Product Launch Cycles and Hiring Surges.',
      },
      {
        title: 'SLA Tracking',
        text: 'Clear Metrics Across Time-to-Fill, Interview Feedback Turnaround and Offer Closures.',
      },
    ],
    story: {
      eyebrow: 'Recruitment trends',
      title: 'Why Teams Outsource Recruitment',
      paragraphs: [
        'Managing Recruitment Internally During Periods of Growth or High-Volume Hiring Pulls Hiring Managers Away from Their Core Work, Stretches Internal HR Thin, and Often Leads to Compromised Hiring Decisions Under Timeline Pressure.',
        'ARA Solutions RPO Gives You a Dedicated Recruitment Engine, Embedded Within Your Workflow, Aligned with Your Culture and Operating Under Clear SLAs. We Manage the Process End to End so Your Team Can Focus on Making the Final Decision.',
      ],
      points: [
        { title: 'Dedicated Talent Partner', text: 'Senior Talent Partner and Technical Sourcers' },
        { title: 'Weekly Calibration', text: 'Custom SLAs with Velocity Reporting' },
        { title: 'Your Tools', text: 'Works Inside Your Slack, Teams and ATS' },
        { title: 'No Long-Term Lock-in', text: 'Scale Recruitment Pods up or Down on Demand' },
      ],
    },
    pillars: {
      eyebrow: 'Why partner on RPO',
      title: 'An Extension of Your Team',
      items: [
        {
          title: 'Scalable Capacity',
          text: 'Ramp Recruitment Capacity up or Down to Match Seasonality and Hiring Surges Without Adding Permanent Internal Payroll.',
        },
        {
          title: 'Consistent Candidate Experience',
          text: 'A Structured, Responsive Hiring Process That Protects and Elevates Your Employer Brand with Every Applicant.',
        },
        {
          title: 'An Extension, Not a Replacement',
          text: 'We Work Alongside Your Internal Talent Leaders, Hiring Managers and HR Business Partners, Not in Competition with Them.',
        },
      ],
    },
    process: {
      eyebrow: 'Execution rigour',
      title: 'The 5-Stage RPO Delivery Framework',
      intro: 'A Structured, Outcome-Driven Approach to Help You Hire Faster, Smarter and at Scale.',
      steps: [
        {
          title: 'Plan',
          text: 'Define Hiring Volume, Role Competencies, SLAs, Calibration Metrics and Target Timelines.',
        },
        {
          title: 'Source',
          text: 'Deploy Dedicated Sourcing Channels Across Active and Passive Talent Pools in Target Markets.',
        },
        {
          title: 'Screen',
          text: 'Structured Behavioural Screens, Technical Pre-Evaluations and Preliminary Compensation Checks.',
        },
        {
          title: 'Coordinate',
          text: 'Panel Schedules, Candidate Status Communication and Tight Post-Interview Feedback Loops.',
        },
        {
          title: 'Support',
          text: 'Offer Facilitation, Pre-Joining Touchpoints, Credential Verification and Joining-Day Assurance.',
        },
      ],
      tags: [
        'Dedicated Recruiters',
        'SLA-Driven Timelines',
        'Candidate Experience Focus',
        'Transparent Pipeline Reporting',
      ],
    },
    closing: {
      title: 'Explore RPO for Your Team',
      text: 'Whether You Need Recruitment Support for a Business Unit, a Hiring Surge or Your Entire Organisation, Let’s Talk About the Right Model.',
    },
  },
  {
    slug: 'international-consulting',
    image: '/images/services/international-consulting.jpg',
    imageAlt: 'Globe showing countries, international consulting by ARA Solutions',
    name: 'International Consulting',
    shortName: 'International Consulting',
    menuText: 'Verified Global Talent',
    badge: 'Cross-Border Global Mobility & Verification',
    headline: 'International Consulting',
    summary:
      'Connecting Enterprise Teams with Global Engineering Talent Across the US, UK, Europe and India. Compliant Cross-Border Hiring, Rigorous Credential Verification and Zero Offer-Stage Ambiguity.',
    cta: 'Request International Consultation',
    promises: [
      {
        title: 'Global Delivery Reach',
        text: 'Cross-Market Sourcing Networks Across the US, UK, Middle East and Indian GCC Tech Corridors.',
      },
      {
        title: 'Pre-Offer Credential Checks',
        text: 'Employment Verification, Identity Screening, Academic Credential Audits and Statutory Clearances.',
      },
      {
        title: 'Compliance & Mobility Advisory',
        text: 'Onboarding Logistics, Time-Zone Alignment and Tax Compliance Coordination.',
      },
    ],
    story: {
      eyebrow: 'Global talent advantage',
      title: 'Capability Beyond Your Immediate Geography',
      paragraphs: [
        'We Identify, Engage and Assess Talent Across International Markets for Clients Who Need Capability Beyond Their Immediate Geography, and Advise on Engagement Structures, Local Compensation Benchmarks and Cross-Border Compliance.',
        'Before an Offer Is Made, We Verify What Matters: Employment History, Education, Identity, Background, References and Professional Certifications.',
      ],
      points: [
        { title: 'Cross-Market Sourcing', text: 'Talent Mapping Across the US, UK, EU and India' },
        { title: 'Consulting Support', text: 'EOR, Direct Contract or Local Subsidiary Advice' },
        { title: 'Candidate Coordination', text: 'Across Time Zones and Cultural Contexts' },
      ],
    },
    pillars: {
      eyebrow: 'Verification',
      title: 'Protect Your Next Hire Before They Start',
      items: [
        {
          title: 'Employment History & Tenure',
          text: 'Verify Previous Employment Records, Job Titles, Tenure and Key Responsibilities.',
        },
        {
          title: 'Educational Credentials',
          text: 'Validate Qualifications, Degrees, Institutions and Year of Completion Directly from Source.',
        },
        {
          title: 'Identity & Address',
          text: 'Confirm Candidate Identity and Current and Permanent Address with Reliable Checks.',
        },
        {
          title: 'Criminal Background Check',
          text: 'Screen for Criminal Records as per Local and International Compliance Standards.',
        },
        {
          title: 'Supervisory References',
          text: 'Reference Checks with Previous Managers on Performance, Behaviour and Reliability.',
        },
        {
          title: 'Professional Certifications',
          text: 'Verify Industry Certifications, Licences and Memberships for Authenticity.',
        },
      ],
    },
    process: {
      eyebrow: 'How it works',
      title: 'The Cross-Border Sourcing Lifecycle',
      steps: [
        {
          title: 'Source',
          text: 'Map and Engage Talent Across Target International Markets and Specialised Professional Networks.',
        },
        {
          title: 'Assess',
          text: 'Screen for Technical Competence, Communication Fluency and Readiness for Cross-Border Collaboration.',
        },
        {
          title: 'Coordinate',
          text: 'Manage Interview Schedules Across Multiple Time Zones with Responsive Communication at Every Step.',
        },
        {
          title: 'Engage',
          text: 'Support the Offer, Contract Structure and Onboarding Transition for Lasting Success.',
        },
      ],
      tags: [
        'Time-Zone Alignment',
        'Cross-Border Compliance',
        'Market Compensation Intelligence',
        'Transition Management',
      ],
    },
    closing: {
      title: 'Hiring Across Borders?',
      text: 'Whether You Need Background Check Support on an Active Candidate or Guidance on International Sourcing, We’re Ready to Help.',
    },
  },
];

export const getService = (slug: string) => services.find((service) => service.slug === slug);

/** Roles covered by Fulltime Staffing (from ARA's original site). */
export const roleCoverage = {
  it: [
    'Software Engineering (Frontend, Backend, Full Stack)',
    'Cloud & DevOps Architecture',
    'Data Engineering, BI & Analytics',
    'AI / ML & Advanced Automation',
    'Cybersecurity & InfoSec',
    'Enterprise Platforms (ServiceNow, Salesforce)',
  ],
  nonIt: [
    'Sales Leadership & Account Management',
    'Human Resources & Talent Acquisition',
    'Operations & Process Excellence',
    'Finance, Accounting & Controlling',
    'Executive & Administrative Support',
    'Customer Success & Technical Support',
  ],
};

/** Contract vs permanent comparison (from ARA's original site). */
export const engagementComparison = [
  {
    name: 'Fulltime Staffing',
    tagline: 'Permanent Talent for Lasting Impact.',
    points: [
      'Direct Hire on Your Company Payroll',
      'Technical, Behavioural and Cultural Assessment',
      'Background, Reference and Compliance Checks',
      'End-to-End Joining Support and Ramp-up',
      'Placement Support and Retention Follow-Through',
    ],
    bestFor: 'Core Roles and Long-Term Team Growth',
    href: '/services/fulltime-staffing/',
  },
  {
    name: 'Contract Staffing (C2C)',
    tagline: 'On-Demand Expertise for Your Project Needs.',
    points: [
      'Vetted Third-Party Consultants and Contractors',
      'Fast Deployment, Often Within 3 to 5 Business Days',
      'Milestone-Based, with Clear Deliverables and Scope',
      'Vendor-to-Vendor Billing, No Internal Headcount Increase',
      'Scale up or Down as Project Phases Evolve',
    ],
    bestFor: 'Short- to Mid-Term Project Engagements',
    href: '/services/corp-to-corp/',
  },
];

/** Where the service card photos come from (all CC0, free to use without attribution). */
export const SERVICE_PHOTO_SOURCES = {
  'corp-to-corp': 'https://stocksnap.io/photo/servers-woman-ZYGIOUX4QU',
  'fulltime-staffing': 'https://stocksnap.io/photo/shaking-hands-GEKK2UOHCY',
  rpo: 'https://stocksnap.io/photo/team-meeting-VQXYE2ZEHC',
  'international-consulting': 'https://stocksnap.io/photo/global-map-UN4MECXXU6',
} as const;
