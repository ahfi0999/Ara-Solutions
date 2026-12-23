/**
 * Companies where ARA Solutions' trained / placed alumni work (confirmed by ARA).
 * Logos: public/logos/alumni/ (public domain / CC0 files from Wikimedia Commons).
 * `size` balances logo shapes: sm = wide wordmarks, lg = compact or stacked marks.
 */
export const alumniCompanies = [
  { name: 'Accenture', logo: 'accenture', size: 'md' },
  { name: 'Deloitte', logo: 'deloitte', size: 'sm' },
  { name: 'Tata Consultancy Services', logo: 'tcs', size: 'lg' },
  { name: 'Infosys', logo: 'infosys', size: 'md' },
  { name: 'Wipro', logo: 'wipro', size: 'lg' },
  { name: 'HCLTech', logo: 'hcltech', size: 'sm' },
  { name: 'Tech Mahindra', logo: 'techmahindra', size: 'md' },
  { name: 'Cognizant', logo: 'cognizant', size: 'sm' },
  { name: 'Capgemini', logo: 'capgemini', size: 'sm' },
  { name: 'LTIMindtree', logo: 'ltimindtree', size: 'sm' },
  { name: 'IBM', logo: 'ibm', size: 'md' },
  { name: 'KPMG', logo: 'kpmg', size: 'md' },
  { name: 'EY', logo: 'ey', size: 'lg' },
  { name: 'Genpact', logo: 'genpact', size: 'lg' },
  { name: 'Microsoft', logo: 'microsoft', size: 'sm' },
  { name: 'Amazon', logo: 'amazon', size: 'md' },
  { name: 'Oracle', logo: 'oracle', size: 'sm' },
] as const;

/**
 * Organisations ARA Solutions has recruited for, grouped as in ARA's pitch deck (client approved showing them).
 * Logos: public/logos/clients/ (official logo files). `height` is the logo height in px, chosen so wide
 * wordmarks and compact marks look equally weighted. A client without a logo shows its name as text.
 */
export const clientele: { name: string; sector: string; logo?: string; height?: number }[] = [
  { name: 'Huntington Bank', sector: 'Banking & payments', logo: 'huntington.svg', height: 28 },
  { name: 'Citizens Financial Group', sector: 'Banking & payments', logo: 'citizens.svg', height: 30 },
  { name: 'American Express', sector: 'Banking & payments', logo: 'amex.svg', height: 56 },
  { name: 'Vanguard', sector: 'Investment & insurance', logo: 'vanguard.svg', height: 29 },
  { name: 'BlueCross BlueShield', sector: 'Investment & insurance', logo: 'bcbs.svg', height: 28 },
  { name: 'DXC Technology', sector: 'Technology consulting', logo: 'dxc.svg', height: 44 },
  { name: 'LTIMindtree', sector: 'Technology consulting', logo: 'ltimindtree.svg', height: 28 },
  { name: 'Royal Cyber', sector: 'Technology consulting', logo: 'royalcyber.svg', height: 30 },
  // The only CriticalRiver logo available is 253px wide, so it is kept small enough to stay sharp on
  // high-resolution screens. Swap in a vector (SVG) logo from the client when available.
  { name: 'CriticalRiver', sector: 'Digital engineering', logo: 'criticalriver.webp', height: 18 },
  { name: 'iLink Digital', sector: 'Digital engineering', logo: 'ilink.svg', height: 22 },
  { name: 'Mealsan Technology Solutions', sector: 'Digital engineering' },
  { name: 'Akkodis', sector: 'Talent & workforce solutions', logo: 'akkodis.svg', height: 22 },
  { name: 'Apex Systems', sector: 'Talent & workforce solutions', logo: 'apex.webp', height: 28 },
  { name: 'Simplify Alpha', sector: 'Talent & workforce solutions', logo: 'simplifyalpha.svg', height: 36 },
  { name: 'Heitmeyer Consulting', sector: 'Consulting', logo: 'heitmeyer.webp', height: 25 },
  { name: 'Rice University', sector: 'Higher education', logo: 'rice.svg', height: 23 },
];

/** How a learner goes from first call to placement support. Based on ARA's existing services. */
export const journey = [
  {
    title: 'Talk to an Advisor',
    text: 'Share Your Background and Goals. We Recommend the Right Program and Explain Schedules and Fees.',
  },
  {
    title: 'Learn by Doing',
    text: 'Concepts Are Taught Through Hands-on Labs, so You Practise Every Skill as You Learn It.',
  },
  {
    title: 'Build Real Projects',
    text: 'Work on Industry-Style Projects and a Capstone You Can Show to Employers.',
  },
  {
    title: 'Get Interview-Ready',
    text: 'Resume and LinkedIn Reviews, Mock Interviews and Guidance on How Teams Hire.',
  },
  {
    title: 'Placement Assistance',
    text: 'Our Team Helps Connect You with Hiring Opportunities, Drawing on 3 Decades in the IT Industry.',
  },
] as const;

/**
 * The finish line of the learner journey, celebrated when the progress line reaches it.
 * Worded as the goal we work towards, never as a guaranteed job (we offer placement assistance).
 */
export const journeyFinale = {
  label: 'Offer Letter',
  stamp: 'Offer Accepted',
  title: 'Offer in Hand. Congratulations!',
  text: 'The Moment We Work Towards with Every Learner: Your First Offer in a New Tech Role.',
} as const;

/** The six barriers to better hiring, from ARA's pitch deck. */
export const hiringBarriers = [
  'Talent Shortages',
  'Unqualified Profiles',
  'Candidate Drop-Offs',
  'Long Hiring Cycles',
  'Rising Hiring Costs',
  'Scalability Challenges',
] as const;

/**
 * Why ARA: the four company pillars from ARA's pitch deck, each with the hiring barriers it addresses.
 * `big` is the large figure shown on the card, when the pillar has one.
 */
export const pillars = [
  {
    title: '48-Hour Turnaround',
    text: 'Targeted Shortlists Delivered Fast: Profiles from Our Own Database in 2 to 4 Hours, Open-Market Candidates Fully Assessed Within 48 Hours.',
    big: { value: '48', unit: 'H' },
    solves: ['Talent Shortages', 'Long Hiring Cycles'],
  },
  {
    title: '24×7 Support',
    text: 'Coverage Across International Time Zones, so Your Hiring Keeps Moving While Your Team Sleeps.',
    big: { value: '24×', unit: '7' },
    solves: ['Candidate Drop-Offs', 'Scalability Challenges'],
  },
  {
    title: 'L1 Interview + Video',
    text: 'Every Candidate Is Screened by a Recruiter-Led L1 Interview, and the Video Is Shared with You.',
    solves: ['Unqualified Profiles'],
  },
  {
    title: 'Background Check',
    text: 'Employment, Education and Identity Verified Before a Profile Reaches You.',
    solves: ['Unqualified Profiles', 'Rising Hiring Costs'],
  },
] as const;

/**
 * ARA's hiring process from the pitch deck (slide 6): two sourcing channels, one complete hiring journey.
 * Steps 3 to 5 are the open-market path; profiles from ARA's own database skip them.
 */
export const hiringProcess = [
  { title: 'Requirement Understanding', short: 'Role, Skills & Hiring Needs' },
  { title: 'Candidate Sourcing', short: 'Two Sourcing Channels' },
  { title: 'Profile Screening', short: 'Skills, Experience & Fit' },
  { title: 'L1 Interview + Video', short: 'Recruiter-Led Screening' },
  { title: 'Background Verification', short: 'Employment, Education & Identity' },
  { title: 'Profile Submission', short: 'Shortlisted Profiles to You' },
  { title: 'Client Interview', short: 'Interviews & Feedback' },
  { title: 'Offer & Joining', short: 'Offer Closure & Onboarding' },
] as const;

/** The two sourcing channels in ARA's hiring process. */
export const sourcingChannels = {
  database: { name: 'Our Database', text: 'Direct Submission in', time: '2–4 Hrs' },
  openMarket: { name: 'Open Market', text: 'Full Assessment in', time: '48 Hrs' },
  outcome: 'Successful Talent Deployment',
} as const;

/** Roles ARA recruits for, from the pitch deck: specialist IT and non-IT hiring. */
export const roleGroups = [
  {
    title: 'IT & Niche Technology',
    groups: [
      { name: 'AI & Data', roles: 'AI, ML & GenAI · Data Engineering & BI' },
      { name: 'Cloud & Security', roles: 'Cloud, DevOps & SRE · Cybersecurity, GRC & IAM' },
      { name: 'Enterprise & Software', roles: 'ERP, Salesforce & ServiceNow · Full Stack & QA' },
    ],
  },
  {
    title: 'Non-IT & Industry',
    groups: [
      { name: 'Corporate Functions', roles: 'Finance & Banking · HR & Admin · Sales & Support' },
      { name: 'Healthcare & Engineering', roles: 'Pharma & Life Sciences · Healthcare · Manufacturing' },
      {
        name: 'Commerce & Operations',
        roles: 'Retail & E-Commerce · Logistics & Supply Chain · Volume Hiring',
      },
    ],
  },
] as const;

/*
 * FAQ, one list per audience, exactly as written by the SEO team ("Frequently Asked Questions About
 * ARA Solutions"). All of them go into the home page's FAQ data for Google.
 */

/** For businesses (home Hiring tab, Services page). */
export const hiringFaqs = [
  {
    q: 'What Recruitment and Staffing Services Does ARA Solutions Offer?',
    a: 'ARA Solutions Offers Fulltime Staffing, Contract Staffing (Corp-to-Corp / C2C), IT and Non-IT Recruitment, International Recruitment Support and Background Verification Services.',
  },
  {
    q: 'Does ARA Solutions Recruit for Both IT and Non-IT Positions?',
    a: 'Yes. We Support Recruitment Across Technology, Software Development, Enterprise Platforms, AI, Data, Cloud, Cybersecurity, Finance, HR, Sales, Healthcare, Engineering and Other Business Functions.',
  },
  {
    q: 'Can ARA Solutions Support Specialised Technical and Bulk Hiring Requirements?',
    a: 'We Support Specialised and Volume Recruitment Requirements Based on the Skills, Experience, Hiring Location, Number of Positions and Agreed Timelines.',
  },
  {
    q: 'How Does the Recruitment Process Work?',
    a: 'Our Process Typically Includes Requirement Understanding, Talent Sourcing, Candidate Screening, Initial Evaluation, Profile Submission, Interview Coordination, Offer Support and Joining Follow-up.',
  },
  {
    q: 'Does ARA Solutions Provide International Recruitment Services?',
    a: 'Yes. We Support Relevant International Recruitment and Cross-Border Hiring Requirements Across Selected Markets, Depending on the Role and Engagement Requirements.',
  },
] as const;

/** For individuals (home Training tab). */
export const trainingFaqs = [
  {
    q: 'What IT Training Programs Are Available at ARA Solutions?',
    a: 'Our Current Programs Include Salesforce, ServiceNow, AI & Machine Learning, Agentic AI, Cybersecurity and Full Stack Development with AI.',
  },
  {
    q: 'Do the Training Programs Include Practical Projects?',
    a: 'Yes. Our Programs Incorporate Hands-on Learning, Practical Exercises and Industry-Oriented Projects to Help Learners Apply Their Technical Knowledge.',
  },
  {
    q: 'Does ARA Solutions Provide Placement Assistance After Training?',
    a: 'Yes. We Provide Placement Assistance, Interview Preparation and Career Guidance to Help Eligible Learners Explore Relevant Employment Opportunities. Placement Assistance Does Not Guarantee Employment.',
  },
  {
    q: 'Are the Courses Suitable for Freshers and Working Professionals?',
    a: 'Program Suitability Depends on the Course, Your Educational Background, Existing Technical Knowledge and Career Objectives. Our Advisors Can Help You Identify an Appropriate Program.',
  },
  {
    q: 'Does ARA Solutions Provide Certification Preparation?',
    a: 'Selected Programs Include Preparation for Relevant Certification Examinations, Such as ServiceNow CSA and Salesforce Platform Administrator, Depending on the Course Structure.',
  },
] as const;

/** Every FAQ, for the Ask ARA assistant's knowledge. */
export const generalFaqs = [...hiringFaqs, ...trainingFaqs];

/*
 * Home page: content for the training half and the split FAQ.
 * Every line comes from content already on the site (the learner journey, program FAQs and certifications).
 */

/** Why learn with ARA: what every program includes. */
export const trainingPillars = [
  {
    title: 'Hands-on Labs',
    text: 'Concepts Are Taught Through Hands-on Labs, so You Practise Every Skill as You Learn It.',
  },
  {
    title: 'Real Projects',
    text: 'Industry-Style Projects and a Capstone You Can Show to Employers.',
  },
  {
    title: 'Certification Preparation',
    text: 'Prepare for Official Exams Such as Salesforce Platform Administrator and ServiceNow CSA, Where the Program Has One.',
  },
  {
    title: 'Interview Preparation',
    text: 'Resume and LinkedIn Reviews, Mock Interviews and Guidance on How Teams Hire.',
  },
  {
    title: 'Placement Assistance',
    text: 'Our Team Connects You with Hiring Opportunities, Drawing on 3 Decades in the IT Industry.',
  },
  {
    title: 'Our Own Learning Platform',
    text: 'Live Classes, Every Class Recorded, Progress Tracking and an AI Study Helper, in One Place.',
    href: '/training-placement/#learning-platform',
  },
] as const;

/**
 * The Results cards: the wording from the client's design (Dec 2026), in ARA Title Case. The full cards sit on the
 * Staffing and Training pages; the home page shows a short version (each number with its label only). Each hiring
 * row takes its number from its case study in records.ts (caseId), so the figure is always the real one.
 */
export const resultsCopy = {
  /** The home page's short individuals card: the label under each number. */
  short: { placed: 'Professionals Placed', courses: 'Courses', tracks: 'Career Tracks' },
  businesses: [
    {
      caseId: 'rpo-healthcare',
      label: 'End-to-End Hiring',
      title: 'Complete Hiring, Handled for You',
      text: 'We Find, Screen and Onboard the Right People, so Your Team Can Stay Focused on the Business.',
    },
    {
      caseId: 'consulting-apac',
      label: 'Growth & Expansion',
      title: 'Hiring Set up in New Locations',
      text: 'Opening a New Office or Entering a New Region? We Build Your Local Team from the Ground up.',
    },
    {
      caseId: 'it-staffing-saas',
      label: 'Tech Teams',
      title: 'Skilled Tech Talent, on Demand',
      text: 'Developers and IT Specialists Matched to Your Projects and Your Way of Working.',
    },
  ],
  placements: {
    label: 'Placements',
    title: 'Professionals Placed in Roles',
    text: 'Across ServiceNow, Salesforce, Workday, AI & Data and Full Stack.',
  },
  curriculum: { label: 'Curriculum', title: 'Career-Focused Courses in Six Tracks' },
  experience: {
    label: 'Founder Experience',
    title: 'Three Decades of Hands-on IT',
    text: 'Built into Every ARA Course and Every Placement.',
  },
};
