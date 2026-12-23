/**
 * Company content (About, Approach, Case studies, Careers). Wording follows ARA's original website
 * and ARA's pitch deck.
 */

import { site } from './site';

/**
 * About Us page, from the client's "ARA Solutions About Us page content" document (Nov 2026), in the order the
 * sections appear. Items the document left for the client to fill in (founder cards, social links, figure
 * periods) are not shown until they are supplied.
 */
export const about = {
  seo: {
    title: 'About ARA Solutions | IT Staffing & Training in Hyderabad',
    description:
      'ARA Solutions is a Hyderabad company that hires IT and non-IT talent for businesses and trains professionals for jobs, with placement support.',
  },
  h1: 'IT Staffing and Training Company in Hyderabad',
  tagline: 'Built for Ambition. Powered by People.',
  lead: 'Hiring the Right People. Growing the Right Careers.',
  intro:
    'ARA Solutions Is a Hyderabad-Based Staffing, Training and Placement Company. We Help Businesses Hire the Right People, and We Train People for the Roles Those Businesses Hire For.',
  story: [
    'ARA Solutions Is a Hyderabad-Based Staffing, Training and Placement Company, Founded in 2022. We Help Businesses Hire the Right People, and We Train People and Help Them Build Careers in IT.',
    'Our Founders Bring 30 Years of Combined Experience in the IT Industry. They Know What Employers Look for, and That Shapes Everything We Do.',
    'We Believe Learning Is the Surest Way to Grow as Technology Keeps Changing. We Support Our Clients and Learners at Every Step, from the First Conversation to the First Day on the Job.',
  ],
  /** The picture beside the story on wide screens (AraBridge): ARA between the two sides it serves. */
  bridge: {
    businesses: { title: 'Businesses', text: 'Hire the Right People' },
    learners: { title: 'Learners', text: 'Build Careers in IT' },
  },
  forBusinesses: {
    title: 'For Businesses: Staffing and Recruitment',
    intro: 'We Provide IT and Non-IT Talent Through the Model That Suits You.',
    services: [
      {
        slug: 'fulltime-staffing',
        name: 'Fulltime Staffing',
        text: 'Permanent Hires Across Technology, Sales, HR, Finance and Operations.',
      },
      {
        slug: 'corp-to-corp',
        name: 'Contract Staffing (C2C)',
        text: 'Skilled Consultants for Project Work.',
      },
      {
        slug: 'rpo',
        name: 'Recruitment Process Outsourcing (RPO)',
        text: 'A Dedicated Recruitment Team That Works as an Extension of Yours.',
      },
      {
        slug: 'international-consulting',
        name: 'International Recruitment',
        text: 'Cross-Border Sourcing, Screening and Verification.',
      },
    ],
  },
  forProfessionals: {
    title: 'For Individuals: Training and Placement',
    text: 'We Prepare People for the Roles Employers Hire for. Individuals Learn Salesforce, ServiceNow, Workday, AI and Data, Cybersecurity and Full Stack Through Live Labs and Real Projects, with Resume Help, Mock Interviews and Job Referrals. Companies Can Also Train Their Teams with Our Corporate Training.',
  },
  oneRoof: [
    {
      title: 'We Know What Employers Ask For.',
      text: 'We Recruit Every Day, so Our Courses Follow Real Hiring Needs.',
    },
    {
      title: 'We Know What Candidates Can Do.',
      text: 'We Train People Ourselves, so We Know Their Real Skills.',
    },
    {
      title: 'One Team, One Standard.',
      text: 'Employers and Learners Speak to the Same People, Before and After the Hire.',
    },
  ],
  howWeWork: [
    {
      title: 'Listen First.',
      text: 'We Understand the Role, the Team and the Goal Before We Suggest Anything.',
    },
    {
      title: 'Screen Properly.',
      text: 'Candidates Are Checked for Skills and Communication Before We Share Their Profile.',
    },
    { title: 'Train by Doing.', text: 'Learners Build Real Projects and Practise Interviews.' },
    { title: 'Stay Until It Works.', text: 'We Follow up Through Joining and After.' },
  ],
  /** The founders' combined experience, as the document words it (the other figures come from `stats`). */
  experience: { value: '30 Years', label: 'Combined Founder Experience in the IT Industry' },
  faqs: [
    {
      q: 'Where Is ARA Solutions Based?',
      a: 'We Are Based in Hyderabad, Telangana. We Recruit for Companies in India, the USA and the UK, and Our Training Runs Online and In-Class at Our Hyderabad Office, with Every Class Recorded.',
    },
    {
      q: 'Is ARA Solutions a Staffing Company or a Training Institute?',
      a: 'Both. We Recruit Talent for Businesses, and We Train People and Help Place Them in Jobs. One Team Does Both.',
    },
    {
      q: 'What Kind of Companies Do You Recruit For?',
      a: 'We Recruit for IT and Non-IT Roles for Companies in India, the USA and the UK. See the Staffing Services Page for the Options.',
    },
    {
      q: 'Do You Offer Training for Companies?',
      a: 'Yes. We Provide Corporate Training That Upskills Your Teams on the Technologies They Work With.',
    },
    {
      q: 'Who Can Join Your Training Programs?',
      a: 'Freshers, Working IT Professionals and Career Changers. Each Course Page Lists Its Prerequisites, and Our Advisors Can Help You Choose.',
    },
    {
      q: 'Do You Guarantee a Job After Training?',
      a: 'We Give Placement Support: Resume Building, Mock Interviews and Job Referrals. Offers Depend on Your Interview Performance.',
    },
    {
      q: 'How Can I Talk to Someone at ARA Solutions?',
      a: `Call or WhatsApp ${site.phone}, Email ${site.email}, or Request a Callback.`,
    },
  ],
  closing: 'Hiring, or Building Your Career? Talk to Us.',
};

/** ARA's core capabilities, from the pitch deck (slide 2). */
export const capabilities = [
  { title: 'Global Talent', text: 'Executive Search and Specialised Staffing.' },
  { title: 'Tech Upskilling', text: 'High-Impact, Industry-Ready Workforce Training.' },
  { title: 'IT Consulting', text: 'Custom Enterprise Digital Solutions.' },
  { title: 'Academic Alliances', text: 'Strategic Learning Programs and Development.' },
] as const;

/** How ARA's training works, and why it is "shaped by hiring". */
export const trainingApproach = {
  title: 'Training Shaped by Real Hiring',
  paragraphs: [
    'Because We Recruit for Companies Every Day, We Know What Employers Screen for. Our Programs Teach Exactly That, in the Technologies Companies Are Hiring for Now.',
    'Every Program Is Hands-on, Built Around Real Projects, and Finishes with Interview Preparation and Placement Assistance, so Learners Leave Ready for the Job, Not Just the Exam.',
  ],
  points: [
    'Hands-on Labs in Every Module',
    'Real Projects and a Capstone',
    'Certification Preparation Where Offered',
    'Interview Preparation',
    'Placement Assistance',
  ],
} as const;

/** After joining: ARA's customer engagement journey, from the pitch deck (slide 9). */
export const afterJoining = [
  { title: 'Pre-Hiring Alignment', text: 'Agree on Goals, Roles and Timelines.' },
  { title: 'Active Collaboration', text: 'Regular Progress Updates with Your Hiring Team.' },
  { title: 'Transition Support', text: 'Offer, Joining and Onboarding Support.' },
  { title: 'Proactive Engagement', text: 'Feedback After Placement and Early Sight of Your Next Hires.' },
  { title: 'Continued Commitment', text: 'Ongoing Support as Your Workforce Needs Change.' },
] as const;

export const deliveryStructures = [
  {
    title: 'Onsite Delivery',
    text: 'Recruitment and Staffing Support Integrated Directly with Your Team, Local Facilities and Operational Location.',
  },
  {
    title: 'Hybrid / Nearshore',
    text: 'A Combination of Local Coordination and Remote Talent Sourcing for Cost Efficiency and Geographic Reach.',
  },
  {
    title: 'Dedicated Development Team',
    text: 'Curated Technical Teams Assembled for Specific Project Scopes, Platforms and Technology Milestones.',
  },
];

export const processBenefits = {
  intro:
    'Every Failed Hire Has a Cost That Rarely Shows up on the Recruitment Invoice: Lost Project Momentum, Team Frustration, and the Time Spent Starting the Search All Over Again. A Disciplined Process Prevents That, Keeps Candidates Engaged, and Produces Outcomes Both Sides Can Stand Behind.',
  items: [
    { title: 'Lower Hiring Costs', text: 'Reduce Rework and Replacement Costs.' },
    { title: 'Faster Productivity', text: 'Get the Right People on Board Sooner.' },
    { title: 'Stronger Teams', text: 'Higher Retention and Better Outcomes.' },
  ],
  standards: ['Focused Search', 'Clear Communication', 'Flexible Engagement', 'Accountable Delivery'],
};

export const careersCulture = {
  intro:
    'We’re a People-First Workforce and Recruitment Partner. The Same Accountability, Transparency and Growth We Deliver to Clients, We Invest in Our Own Recruiters, Technical Advisors, Trainers and Delivery Leaders.',
  values: [
    {
      title: 'Work That Matters',
      text: 'Every Placement Changes a Career Trajectory and Solves a Critical Business Bottleneck. We Take That Responsibility Seriously.',
    },
    {
      title: 'Room to Grow',
      text: 'We’re Growing Across Domestic GCC Hubs and International Markets. Your Contribution Will Be Noticed, Valued and Rewarded.',
    },
    {
      title: 'Real Accountability',
      text: 'We Operate with Genuine Transparency, Clear Expectations and an Open, Collaborative Team Culture.',
    },
  ],
  closing:
    'Whether You’re an Experienced Recruiter, an Account Manager, a Technology Trainer, or Someone Looking to Break into the Workforce Solutions Industry: If You Hold Yourself to High Standards, We Want to Talk to You.',
};
