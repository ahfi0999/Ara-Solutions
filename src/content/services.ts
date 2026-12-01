import { site } from './site';

/**
 * ARA Solutions IT staffing and workforce services (the Staffing menu).
 * Wording follows the client's "Services Pages v2" content pack (December 2026), adapted to the site's
 * sections and Title Case. Left out on purpose until ARA confirms them: tax-form names (W-9 / GST),
 * "statutory compliance", cost-per-hire savings, "junior to leadership" and markets beyond the US, UK,
 * Europe and India.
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
  /** Questions people ask about this service (shown on the recruiter pinboard). */
  faqs: { q: string; a: string }[];
};

export const services: Service[] = [
  {
    slug: 'fulltime-staffing',
    image: '/images/services/fulltime-staffing.jpg',
    imageAlt: 'Recruiter shaking hands with a new hire, fulltime staffing by ARA Solutions',
    name: 'Fulltime Staffing (IT & Non-IT)',
    shortName: 'Fulltime Staffing',
    menuText: 'Permanent IT and Non-IT Hires',
    badge: 'Permanent Hiring',
    headline: 'Fulltime IT and Non-IT Staffing in Hyderabad',
    summary:
      'Permanent Hires Who Stay, Grow and Perform. We Find, Assess and Place Permanent Talent for Companies in India, the USA and the UK.',
    cta: 'Start Your Search',
    promises: [
      {
        title: 'Hires Chosen for the Long Term',
        text: 'We Look at Adaptability, Values and Context, Not Just Keyword Matches.',
      },
      {
        title: 'Shortlists Worth Your Panel’s Time',
        text: 'Profiles Are Screened Before You See Them, so Your Interviewers Spend Their Time Deciding, Not Filtering.',
      },
      {
        title: 'Follow-Through After Joining',
        text: 'We Support the Offer and Joining, and Stay in Touch Through the Early Months.',
      },
    ],
    story: {
      eyebrow: 'Long-term impact',
      title: 'What a Wrong Hire Costs',
      paragraphs: [
        'A Permanent Hire Shapes Your Culture, Your Knowledge and Your Capability for Years. When It Goes Wrong, You Pay Three Times.',
        'That Is Why We Qualify Candidates on Capability, Culture and Readiness Before We Submit Them, and Stay Involved Through the Early Months.',
      ],
      points: [
        { title: 'Your Team Is Disrupted', text: 'Work Is Redistributed and Morale Dips' },
        { title: 'You Pay Again', text: 'Rehiring Costs Money, and Lost Output Adds up' },
        { title: 'You Lose Time', text: 'Critical Goals Slip While the Seat Is Empty' },
      ],
    },
    pillars: {
      eyebrow: 'Our methodology',
      title: 'How We Find a Good Permanent Hire',
      items: [
        {
          title: 'Built Around Your Role',
          text: 'We Build the Candidate Profile Around the Skills, the Team, Your Leadership Style and the Goals of the Hire.',
        },
        {
          title: 'Screened Before You See Them',
          text: 'Technical Depth, Communication, Experience and Fit Are Checked Before a Profile Reaches You.',
        },
        {
          title: 'Measured by Retention',
          text: 'We Measure Success by Retention and Long-Term Performance, Not by Offers Accepted, and Follow up on Ramp-up After Joining.',
        },
      ],
    },
    process: {
      eyebrow: 'How we hire',
      title: 'How We Run a Permanent Search',
      steps: [
        {
          title: 'Understand the Role',
          text: 'The Skills, the Team, Your Leadership Style and the Goals of the Hire.',
        },
        {
          title: 'Source',
          text: 'From Our Own Database and the Open Market, in Parallel. Database Profiles Can Reach You in 2 to 4 Hours; Open-Market Candidates Are Fully Assessed Within 48 Hours.',
        },
        { title: 'Screen', text: 'Technical Depth, Communication, Experience and Fit.' },
        { title: 'First Interview', text: 'A Recruiter-Led L1 Interview, Recorded and Shared with You.' },
        {
          title: 'Verify',
          text: 'Employment, Education and Identity, Plus Background, Reference and Compliance Checks.',
        },
        { title: 'Submit', text: 'A Shortlist with Our Notes on Each Person.' },
        {
          title: 'Interview, Offer and Join',
          text: 'We Coordinate Your Interviews, Support the Offer and Stay in Touch After Joining.',
        },
      ],
    },
    closing: {
      title: 'Hiring a Permanent Team Member?',
      text: 'Tell Us the Role, the Skills and When You Need the Person. We’ll Call You Back with a Shortlist Plan and Timeline.',
    },
    faqs: [
      {
        q: 'How Long Does It Take to Fill a Permanent Role?',
        a: 'Profiles from Our Own Database Can Reach You in 2 to 4 Hours, and Open-Market Candidates Are Fully Assessed Within 48 Hours. The Full Time to Hire Also Depends on the Role, Candidates’ Notice Periods and How Quickly Your Panel Can Interview.',
      },
      {
        q: 'What Do You Need from Me to Start?',
        a: 'The Role, the Skills That Matter Most, the Team and Location, the Level and Salary Range, and When You Need the Person. You Can Share These on a Call or Through the Form.',
      },
      {
        q: 'What Do Your Checks Cover?',
        a: 'Technical Depth, Communication and Cultural Fit, a Recorded First Interview That We Share with You, and Verification of Employment, Education and Identity. We Also Run Reference and Compliance Checks.',
      },
      {
        q: 'Do You Hire for Leadership and Non-IT Roles?',
        a: 'Yes. We Hire for Leadership Roles, and for Non-IT Functions Such as Sales, HR, Finance, Operations and Customer Success as Well as IT.',
      },
      {
        q: 'Will I See the Candidate Before My Own Interview?',
        a: 'Yes. You Receive a Shortlist with Our Notes on Each Person, and the Recording of Their First Interview.',
      },
      {
        q: 'What Happens After the Person Joins?',
        a: 'We Support Joining and Ramp-up, and Follow up in the Early Months on How the Hire Is Settling in.',
      },
      {
        q: 'Can You Also Provide Contract Talent or Run All Our Recruiting?',
        a: 'Yes. Contract Staffing Brings in Specialists for a Project, and Recruitment Process Outsourcing Gives You a Dedicated Recruiting Team.',
      },
    ],
  },
  {
    slug: 'corp-to-corp',
    image: '/images/services/corp-to-corp.jpg',
    imageAlt: 'IT consultants with tablets in a data centre, contract staffing (C2C) by ARA Solutions',
    name: 'Contract Staffing (C2C)',
    shortName: 'Contract Staffing (C2C)',
    menuText: 'Contract Experts for Project Needs',
    badge: 'Contract Talent for Projects',
    headline: 'Contract IT Staffing (C2C) in Hyderabad',
    summary:
      'Contract Specialists, Deployed in Days. Vetted Consultants for Projects and Niche Skills, Often Deployed Within 3 to 5 Business Days.',
    cta: 'Request Contract Talent',
    promises: [
      {
        title: 'Deployment Speed',
        text: 'Matched from Consultants Already Active in the Market Across Niche Stacks, so You Are Not Waiting on a Long Search.',
      },
      {
        title: 'Clear Paperwork',
        text: 'A Vendor-to-Vendor Agreement and Checked Documents for Every Engagement.',
      },
      {
        title: 'Flexible Capacity',
        text: 'Add Consultants as a Project Starts and Release Them as Milestones Close, Without Adding Permanent Headcount.',
      },
    ],
    story: {
      eyebrow: 'On-demand expertise',
      title: 'When Contract Staffing Is the Right Call',
      paragraphs: [
        'Choose Contract Staffing When an Enterprise Migration, a Security Audit or a Product Launch Needs Specialists Now, When Your Workload Spikes, or When You Need a Niche Skill for a Defined Project Rather Than a Permanent Role.',
        'In a C2C Engagement the Consultant Is Engaged Through a Vendor-to-Vendor Agreement, Not as Your Employee. You Get the Skill Without Adding to Your Permanent Headcount.',
      ],
      points: [
        { title: 'A Project Needs Specialists Now', text: 'Migrations, Security Audits, Product Launches' },
        { title: 'Your Workload Spikes', text: 'More Work Than Your Team Can Absorb' },
        { title: 'A Niche Skill for a Defined Period', text: 'Not a Permanent Role' },
        { title: 'Your Headcount Is Capped', text: 'But the Work Is Not' },
      ],
    },
    pillars: {
      eyebrow: 'How C2C works',
      title: 'The C2C Model at a Glance',
      items: [
        {
          title: 'Targeted Sourcing',
          text: 'Search and Screening for the Exact Skill, Stack and Timeline You Need.',
        },
        {
          title: 'One Point of Contact',
          text: 'We Handle Vendor Coordination and Rate Negotiation for You.',
        },
        {
          title: 'Ready to Start',
          text: 'We Handle the Onboarding Logistics, so the Consultant Can Begin on the Agreed Date.',
        },
        {
          title: 'Checked Paperwork',
          text: 'We Check the Documents the Agreement Needs Before the Consultant Starts.',
        },
      ],
    },
    process: {
      eyebrow: 'How we place a contractor',
      title: 'From Requirement to Start Date',
      intro:
        'Skills We Place Include Salesforce, ServiceNow, Workday, AI and Data, Cloud and DevOps, Cybersecurity, Full Stack and QA. If Your Stack Isn’t Listed, Ask Us.',
      steps: [
        { title: 'Share Your Need', text: 'The Skills, Stack, Project Length, Location and Start Date.' },
        {
          title: 'We Match',
          text: 'From Contract Consultants Active in the Market, and from the Open Market Where Needed.',
        },
        {
          title: 'Screen and First Interview',
          text: 'Skills and Experience Are Checked, and a Recruiter-Led L1 Interview Is Recorded and Shared with You.',
        },
        {
          title: 'Verify',
          text: 'Identity, Employment and Education, Plus the Documents for the Agreement.',
        },
        { title: 'You Interview', text: 'We Schedule Your Panel and Collect Feedback.' },
        {
          title: 'Onboard',
          text: 'We Coordinate the Agreement, Rate and Start Date, Often Within 3 to 5 Business Days.',
        },
      ],
    },
    closing: {
      title: 'Need Specialists for Your Next Project?',
      text: 'Share the Skills and Timeline, and We’ll Come Back with a Shortlist Plan. If Your Requirement Is Permanent, Our Fulltime Staffing Service Can Help.',
    },
    faqs: [
      {
        q: 'What Does C2C Mean?',
        a: 'C2C Stands for Corp-to-Corp, Also Called Vendor-to-Vendor. The Consultant Is Engaged Through a Business-to-Business Agreement, Not as an Employee of Your Company.',
      },
      {
        q: 'How Quickly Can a Consultant Start?',
        a: 'Often Within 3 to 5 Business Days, Depending on the Skill, Availability and How Fast Your Panel Interviews.',
      },
      {
        q: 'What Does “Vetted” Mean Here?',
        a: 'We Screen Skills and Experience, Run a Recorded First Interview That We Share with You, and Verify Identity, Employment and Education Before You See a Profile.',
      },
      {
        q: 'Who Handles the Paperwork?',
        a: 'We Coordinate the Vendor-to-Vendor Agreement, Check the Documents It Needs, and Handle Vendor Coordination and Onboarding Logistics.',
      },
      {
        q: 'Can I Scale the Team up and Down?',
        a: 'Yes. Engagements Are Scoped by Project Milestone, so You Can Add Consultants as Work Starts and Release Them as It Ends.',
      },
      {
        q: 'Can You Place Consultants for Roles in the USA and the UK?',
        a: 'We Recruit for Clients in India, the USA and the UK. Tell Us the Location and We’ll Confirm What We Can Support.',
      },
      {
        q: 'Do You Also Hire Permanent Staff?',
        a: 'Yes. Our Fulltime Staffing Service Finds, Assesses and Places Permanent Hires, and Stays in Touch After Joining.',
      },
    ],
  },
  {
    slug: 'rpo',
    image: '/images/services/rpo.jpg',
    imageAlt:
      'Recruitment team working together on laptops, recruitment process outsourcing by ARA Solutions',
    name: 'Recruitment Process Outsourcing (RPO)',
    shortName: 'Recruitment Process Outsourcing',
    menuText: 'A Dedicated Recruiting Team for You',
    badge: 'A Dedicated Recruiting Team',
    headline: 'Recruitment Process Outsourcing (RPO) in Hyderabad',
    summary:
      'A Recruiting Team That Works as Part of Yours. We Run Your Hiring End to End with a Dedicated Team, Service Levels You Set and Reporting You Can Read.',
    cta: 'Request an RPO Consultation',
    promises: [
      {
        title: 'One Team Instead of Many Agencies',
        text: 'Bring Your Agency Spend into a Single Dedicated Team.',
      },
      {
        title: 'Capacity That Scales',
        text: 'Add Recruiting Capacity for Product Launches and Hiring Surges, and Reduce It When They End.',
      },
      {
        title: 'Service Levels You Can Check',
        text: 'We Track Time-to-Fill, Interview Feedback Turnaround and Offer Closure.',
      },
    ],
    story: {
      eyebrow: 'Why outsource recruiting',
      title: 'Why Companies Outsource Recruiting',
      paragraphs: [
        'When a Company Grows Quickly, Hiring Managers Spend Their Days Screening Instead of Building. HR Is Stretched, Candidates Wait, and Decisions Get Rushed.',
        'RPO Takes the Process off Your Plate, from Planning to Joining Day, and Your Managers Make Only the Final Decision. Your Team Stays in Control of Who Gets Hired.',
      ],
      points: [
        { title: 'A Dedicated Team', text: 'A Senior Talent Partner and Technical Sourcers' },
        { title: 'Weekly Calibration', text: 'Custom Service Levels with Velocity Reporting' },
        { title: 'Your Tools, Your Process', text: 'Works Inside Your Slack, Teams and ATS' },
        { title: 'No Long-Term Lock-in', text: 'Recruiting Capacity Goes up or Down on Demand' },
      ],
    },
    pillars: {
      eyebrow: 'Why partner on RPO',
      title: 'An Extension of Your Team',
      items: [
        {
          title: 'We Work Alongside Your People',
          text: 'We Partner with Your Talent Leaders, Hiring Managers and HR, and Do Not Replace Them.',
        },
        {
          title: 'Scalable Capacity',
          text: 'Cover Seasonal or Surge Hiring Without Adding Permanent Payroll.',
        },
        {
          title: 'A Consistent Candidate Experience',
          text: 'Candidates Hear from Us Quickly and Often, and the Experience Supports Your Employer Brand.',
        },
      ],
    },
    process: {
      eyebrow: 'How RPO runs',
      title: 'Five Stages, from Plan to Joining Day',
      steps: [
        {
          title: 'Plan',
          text: 'We Agree Hiring Volume, Role Requirements, Service Levels, Metrics and Timelines.',
        },
        {
          title: 'Source',
          text: 'Dedicated Sourcing Across Active and Passive Candidate Pools in Your Target Markets.',
        },
        {
          title: 'Screen',
          text: 'Behavioural and Technical Pre-Evaluations, Plus Preliminary Compensation Checks.',
        },
        {
          title: 'Coordinate',
          text: 'We Schedule Panels, Keep Candidates Informed and Run Tight Feedback Loops.',
        },
        {
          title: 'Support',
          text: 'We Facilitate Offers, Stay in Touch Before Joining, Verify Credentials and Support Joining Day.',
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
      title: 'Ready to Scale Your Hiring?',
      text: 'Tell Us What You Hire for and How Many Roles. We’ll Call You Back to Plan the Service Levels and the Team.',
    },
    faqs: [
      {
        q: 'What Is RPO?',
        a: 'Recruitment Process Outsourcing Means a Dedicated External Team Runs Some or All of Your Recruiting, from Planning to Joining, Working Inside Your Tools and to Your Service Levels.',
      },
      {
        q: 'How Is RPO Different from Using a Staffing Agency?',
        a: 'An Agency Fills One Role at a Time. An RPO Team Is Dedicated to Your Hiring, Learns Your Teams and Standards, Reports Against Agreed Service Levels and Works as an Extension of Your Own Recruiting.',
      },
      {
        q: 'When Is RPO the Right Choice?',
        a: 'When You Hire Continuously or in Volume, When Your Recruiters or Hiring Managers Are Stretched, When You Want Predictable Reporting, or When You Want Fewer Agencies to Manage. For One or Two Roles, Fulltime Staffing Usually Fits Better.',
      },
      {
        q: 'Will You Replace Our HR Team?',
        a: 'No. We Work Alongside Your Talent Leaders and HR Partners. Your Team Stays in Control of Who Is Hired.',
      },
      {
        q: 'Which Tools Do You Work in?',
        a: 'The Tools You Already Use, Including Slack, Teams and Your Applicant Tracking System (ATS).',
      },
      {
        q: 'How Do You Report Progress?',
        a: 'Through Weekly Calibration and Pipeline Reporting, Measured Against Service Levels Such as Time-to-Fill, Interview Feedback Turnaround and Offer Closure.',
      },
      {
        q: 'Can We Scale the Team up or Down?',
        a: 'Yes. There Is No Long-Term Lock-in, and Recruiting Capacity Goes up or Down on Demand.',
      },
      {
        q: 'Do You Recruit for IT and Non-IT Roles?',
        a: 'Yes. See the Staffing Services Page for the Roles We Hire for.',
      },
      {
        q: 'What Do You Need to Get Started?',
        a: 'The Roles You Hire for, Your Expected Volume, the Service Levels and Metrics You Want, and Your Timelines. We’ll Propose a Plan.',
      },
    ],
  },
  {
    slug: 'international-consulting',
    image: '/images/services/international-consulting.jpg',
    imageAlt: 'Globe showing countries, international recruitment by ARA Solutions',
    name: 'International Recruitment',
    shortName: 'International Recruitment',
    menuText: 'Verified Global Talent',
    badge: 'Cross-Border Hiring',
    headline: 'International Recruitment: US, UK, Europe and India',
    summary:
      'Cross-Border Hiring, Verified Before the Offer. We Connect Your Team with IT and Non-IT Talent Across the US, UK, Europe and India, and Check Every Candidate Before an Offer Is Made.',
    cta: 'Request an International Consultation',
    promises: [
      {
        title: 'Sourcing Where the Skill Is',
        text: 'Searches Built Around Where the Talent Is, Across the US, UK, Europe and India.',
      },
      {
        title: 'Verification Before the Offer',
        text: 'Employment, Education, Identity, References and, Where the Law Allows, a Background Check.',
      },
      {
        title: 'Coordination Across Time Zones',
        text: 'Scheduling, Follow-ups and Candidate Communication Across Countries.',
      },
    ],
    story: {
      eyebrow: 'Global talent',
      title: 'Hiring Beyond Your Own Country',
      paragraphs: [
        'We Identify, Engage and Assess Talent in the Markets Where the Skill Is, for Clients Who Need Capability Beyond Their Own Country.',
        'Hiring Across Borders Raises a Practical Question: How Will the Person Be Engaged? The Usual Routes Are an Employer of Record (EOR), a Direct Contract or a Local Subsidiary. We Do Not Give Legal, Tax or Immigration Advice, so We Work Alongside Your Own Advisers and EOR Partner, and Share Local Compensation Benchmarks to Help You Plan the Offer.',
      ],
      points: [
        { title: 'Cross-Market Sourcing', text: 'Across the US, UK, Europe and India' },
        { title: 'Candidate Coordination', text: 'Across Time Zones and Working Cultures' },
        { title: 'Alongside Your Advisers', text: 'Legal, Tax and Visa Advice Stays with Them' },
      ],
    },
    pillars: {
      eyebrow: 'Verification',
      title: 'What We Verify Before an Offer',
      items: [
        {
          title: 'Employment History & Tenure',
          text: 'Previous Employment Records, Job Titles, Tenure and Key Responsibilities.',
        },
        {
          title: 'Educational Credentials',
          text: 'Qualifications, Degrees, Institutions and Year of Completion.',
        },
        {
          title: 'Identity & Address',
          text: 'The Candidate’s Identity, and Their Current and Permanent Address.',
        },
        {
          title: 'Background Check',
          text: 'A Criminal Background Check, with the Candidate’s Written Consent and Under Local Law.',
        },
        {
          title: 'Supervisory References',
          text: 'Reference Checks with Previous Managers on Performance, Behaviour and Reliability.',
        },
        {
          title: 'Professional Certifications',
          text: 'Industry Certifications, Licences and Memberships. Which Checks Apply Depends on the Role and the Country.',
        },
      ],
    },
    process: {
      eyebrow: 'How it works',
      title: 'How an International Search Works',
      steps: [
        {
          title: 'Source',
          text: 'We Map and Engage Talent Across the Target Markets and Specialist Networks.',
        },
        {
          title: 'Assess',
          text: 'Screening for Technical Skill, Communication and Readiness to Work Across Borders.',
        },
        {
          title: 'Verify',
          text: 'Pre-Offer Checks on Employment, Education, Identity, References and More.',
        },
        {
          title: 'Coordinate',
          text: 'Interviews Scheduled Across Time Zones, with Feedback Collected After Each Round.',
        },
        {
          title: 'Engage',
          text: 'We Support the Offer and the Move into the New Role, Alongside Your Advisers.',
        },
      ],
      tags: [
        'Time-Zone Coordination',
        'Pre-Offer Verification',
        'Local Compensation Benchmarks',
        'Transition Support',
      ],
    },
    closing: {
      title: 'Hiring Across Borders?',
      text: 'Tell Us the Role, the Market and the Timeline. We’ll Call You Back with a Plan.',
    },
    faqs: [
      {
        q: 'Which Countries Do You Recruit in?',
        a: 'The US, UK, Europe and India, Depending on the Role. Tell Us the Role and the Country, and We’ll Confirm What We Can Support.',
      },
      {
        q: 'What Do You Check Before an Offer Is Made?',
        a: 'Employment History, Education, Identity and Address, Supervisory References and Professional Certifications, Plus a Criminal Background Check with the Candidate’s Written Consent and Under Local Law. Which Checks Apply Depends on the Role and the Country.',
      },
      {
        q: 'Do You Help with Visas or Work Permits?',
        a: 'No. We Do Not Give Immigration, Visa, Legal or Tax Advice. We Can Work Alongside Your Own Advisers.',
      },
      {
        q: 'Can You Help Us Decide How to Engage Someone Abroad?',
        a: 'We Work Alongside Your Legal, Tax and EOR Partners and Share Local Compensation Benchmarks. The Choice of Structure, and Any Legal or Tax Advice, Stays with You and Your Advisers.',
      },
      {
        q: 'How Do You Handle Different Time Zones?',
        a: 'We Schedule Interviews and Follow-ups Across Time Zones, so Candidates and Your Panel Are Not Left Waiting.',
      },
      {
        q: 'Is This for Permanent or Contract Roles?',
        a: 'Both. Fulltime Staffing Covers Permanent Hires, and Contract Staffing Covers Project Specialists.',
      },
      {
        q: 'What Do You Need from Me to Start?',
        a: 'The Role, the Skills, the Target Country, the Working Model (Onsite, Hybrid or Remote), the Number of Positions and Your Timeline.',
      },
    ],
  },
];

/** Questions about staffing in general (the Staffing page, on the recruiter pinboard). */
export const staffingFaqs = [
  {
    q: 'What Staffing Services Does ARA Solutions Offer?',
    a: 'Fulltime Staffing, Contract Staffing (C2C), Recruitment Process Outsourcing (RPO) and International Recruitment, for IT and Non-IT Roles.',
  },
  {
    q: 'Do You Hire for Non-IT Roles Too?',
    a: 'Yes. As Well as IT, We Recruit for Corporate Functions Such as HR, Finance and Administration, for Healthcare and Engineering, and for Commerce and Operations.',
  },
  {
    q: 'How Fast Can You Send Profiles?',
    a: 'Profiles from Our Own Database Can Reach You in 2 to 4 Hours, and Open-Market Candidates Are Fully Assessed Within 48 Hours. Contract Consultants Are Often Deployed Within 3 to 5 Business Days, Depending on the Skill and Your Interview Process.',
  },
  {
    q: 'What Checks Do You Run Before a Profile Reaches Me?',
    a: 'We Screen Skills and Experience, Run a Recruiter-Led First Interview That We Record and Share with You, and Verify Employment, Education and Identity.',
  },
  {
    q: 'Can You Handle Specialised or Bulk Hiring?',
    a: 'Yes. Send Us the Skills, Experience, Location, Number of Positions and Timeline, and We’ll Propose a Plan. For Continuous or High-Volume Hiring, Recruitment Process Outsourcing Usually Fits Best.',
  },
  {
    q: 'What Is the Difference Between Fulltime and Contract Staffing?',
    a: 'Fulltime Staffing Places a Permanent Employee on Your Payroll. Contract Staffing Brings in a Vetted Consultant for a Defined Project or Period, Through a Vendor-to-Vendor Agreement, Without Adding to Your Permanent Headcount.',
  },
  {
    q: 'Do You Hire Internationally?',
    a: 'Yes. International Recruitment Covers the US, UK, Europe and India, Depending on the Role. We Do Not Give Immigration, Visa, Legal or Tax Advice.',
  },
  {
    q: 'Where Are You Based, and Who Do You Serve?',
    a: 'We Are Based in Hyderabad and Recruit for Clients in India, the USA and the UK.',
  },
  {
    q: 'How Do We Get Started?',
    a: `Call or WhatsApp ${site.phone}, or Fill in the Form Below. Tell Us the Role, Skills, Number of Positions and When You Need Them, and We’ll Call You Back with a Plan and Timeline.`,
  },
];

/** "Which one fits you?": the situation, and the service to start with. */
export const serviceFit: { situation: string; slug: ServiceSlug }[] = [
  { situation: 'You Need a Permanent Team Member for a Core Role', slug: 'fulltime-staffing' },
  { situation: 'A Project Needs a Specialist Soon, for a Defined Period', slug: 'corp-to-corp' },
  { situation: 'You Are Hiring in Volume, or Your Recruiters Are Stretched', slug: 'rpo' },
  { situation: 'The Talent You Need Is in Another Country', slug: 'international-consulting' },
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
