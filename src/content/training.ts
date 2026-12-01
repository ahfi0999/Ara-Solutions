/**
 * The Training & Placement page (/training-placement/), from the client's "00-Training-and-Placement-Main-Page.docx"
 * (Nov 2026). Primary keyword "it training and placement in hyderabad". Hyderabad is the only location named; no
 * course level (client decisions). Course counts, the track list, the comparison and the certifications come from the
 * course data, so they stay in step with the course pages.
 */
import type { PageSlug } from '@/content/programs';

export const trainingPage = {
  hero: {
    title: 'IT Training & Placement Courses in Hyderabad',
    accent: 'Courses in Hyderabad',
    /** `{courses}` and `{tracks}` are filled in from the course data. */
    intro:
      'ARA Solutions Offers Job-Focused IT Training and Placement Support from Hyderabad. Choose from {courses} Courses Across {tracks} Tracks: Salesforce, ServiceNow, Workday, AI and Data, Cybersecurity and Full Stack with AI.',
  },
  tracks: {
    title: 'Choose Your Training Track',
    intro:
      'Every Course Is Taught Live by Working Professionals, Recorded for Revision and Built Around Hands-on Labs, Real Projects and Official Certifications. Because ARA Solutions Also Runs an IT Staffing Business, Our Courses Follow the Skills Client Companies Are Hiring for, and Our Placement Team Refers Trained Learners to Those Openings.',
  },
  chooser: {
    title: 'Which Course Is Right for You?',
    intro: 'Start from Your Background. An Advisor Can Then Match You to a Course and Batch on a Free Call.',
    rows: [
      {
        background: 'You Are New to IT and Have Never Coded',
        courses: ['salesforce-admin', 'servicenow-admin-platform', 'data-analytics'],
      },
      { background: 'You Want to Code', courses: ['full-stack-ai', 'python-full-stack', 'java-full-stack'] },
      {
        background: 'You Have an HR or Finance Background',
        courses: ['workday-hcm', 'workday-finance', 'servicenow-hrsd'],
      },
      {
        background: 'You Want to Work in AI',
        courses: ['ai-ml', 'agentic-ai'],
        note: 'AI & ML First, Then Agentic AI',
      },
      {
        background: 'You Are Good with Business and People',
        courses: ['business-analyst-genai', 'salesforce-ba', 'ai-product-owner'],
      },
      { background: 'You Want Security Work', courses: ['cybersecurity'] },
    ] satisfies { background: string; courses: PageSlug[]; note?: string }[],
  },
  careers: {
    title: 'IT Careers and Salaries in India',
    intro:
      'Each Track Leads to Different Roles and Salary Ranges. These Are Typical Annual Ranges for Common Entry and Mid-Level Roles Across Our Tracks.',
    salaries: [
      { role: 'Salesforce Administrator', experience: '1 to 6 Years', pay: '₹2.5 L to ₹12 L' },
      { role: 'ServiceNow Administrator', experience: '1 to 7 Years', pay: '₹2.7 L to ₹10 L' },
      { role: 'Workday HCM Consultant', experience: '2 to 10 Years', pay: '₹4 L to ₹15.6 L' },
      { role: 'Data Analyst', experience: '0 to 6 Years', pay: '₹2 L to ₹13.9 L' },
      { role: 'Full Stack Developer', experience: '0 to 7 Years', pay: '₹1.8 L to ₹15.4 L' },
      { role: 'SOC Analyst', experience: '1 to 5 Years', pay: '₹3 L to ₹8.9 L' },
    ],
    salaryNote:
      'Annual Salary Ranges from AmbitionBox (Accessed November 2026). Actual Pay Depends on the Company, City, Skills and Experience.',
    pathTitle: 'Your IT Career Path',
    path: [
      {
        stage: 'Start (0 to 2 Years)',
        roles: 'Administrator, Analyst, Junior Developer or Support Roles in Your Track',
      },
      { stage: 'Grow (2 to 5 Years)', roles: 'Developer, Consultant, Engineer or Specialist Roles' },
      { stage: 'Lead (5+ Years)', roles: 'Senior Consultant, Lead, Architect or Manager Roles' },
    ],
  },
  certifications: {
    title: 'Certifications Across Our IT Courses',
    intro:
      'Each Course Prepares You for Official Certifications from the Platform or Body That Issues Them. Open a Course for Its Exams and What You Need to Do to Sit Them.',
    note: 'You Book and Pay for Each Exam with Its Issuer. Some Exams Have Their Own Eligibility Rules, Which Each Course Page Explains.',
  },
  benefits: {
    title: 'Why Learn with ARA Solutions',
    items: [
      {
        title: 'Training Shaped by Real Hiring',
        text: 'ARA Also Runs an IT Staffing Business, so Our Courses Follow What Client Companies Hire For.',
      },
      {
        title: 'Live Classes, Online or In-Class',
        text: 'Live, Instructor-Led Classes Online or In-Class in Hyderabad, with Every Class Recorded.',
      },
      {
        title: 'Projects and Certification Prep',
        text: 'Hands-on Projects You Can Show Employers, Plus Preparation for Official Certifications.',
      },
      {
        title: 'Placement Support',
        text: 'Resume and LinkedIn Help, Mock Interviews and Job Referrals. Offers Depend on Your Interview Performance.',
      },
    ],
  },
  faqs: [
    {
      q: 'Which IT Course Is Right for Freshers?',
      a: 'Salesforce Admin, ServiceNow Admin and Data Analytics Are Good First Courses with Clear Entry Roles. If You Enjoy Coding, Choose a Full Stack Course.',
    },
    {
      q: 'Where Is ARA Solutions Located?',
      a: 'Our Office Is in Hyderabad, and In-Class Batches Are Held There. Classes Also Run Live Online, and Every Class Is Recorded.',
    },
    {
      q: 'Are the IT Training Classes Online or in a Classroom?',
      a: 'Both. Join Live, Instructor-Led Classes Online or Attend In-Class at Our Hyderabad Office, and Every Class Is Recorded so You Can Revise or Catch up. Ask an Advisor About Batch Timings for Each.',
    },
    {
      q: 'Do You Provide Placement Support After the Course?',
      a: 'Yes: Resume and LinkedIn Help, Mock Interviews and Job Referrals Through ARA’s IT Staffing Clients and Partner Companies. Offers Depend on Your Interview Performance.',
    },
    {
      q: 'Do the Courses Include Certification Preparation?',
      a: 'Yes. Each Course Page Lists the Official Certifications It Prepares You for and What You Need to Do to Take Each Exam.',
    },
    {
      q: 'How Do I Choose an IT Course?',
      a: 'Use the Guide on This Page, or Talk to an Advisor, Who Will Match a Course to Your Background and Goals.',
    },
    {
      q: 'Do I Need a Technical Degree to Join?',
      a: 'No. Many of Our Courses Suit Graduates from Any Field.',
    },
    {
      q: 'Can Working Professionals Join an IT Course?',
      a: 'Yes. Ask an Advisor About Batch Timings That Suit Working Professionals.',
    },
    {
      q: 'What Projects Will I Build in an IT Course?',
      a: 'Every Course Includes Hands-on Projects You Can Show Employers. Each Course Page Lists Its Projects.',
    },
    {
      q: 'How Do I Find Course Fees and Batch Dates?',
      a: 'Call or WhatsApp an Advisor on +91 90100 09225 for Current Fees and the Next Batch Dates.',
    },
    {
      q: 'Which IT Track Has the Most Jobs in Hyderabad?',
      a: 'Salesforce, ServiceNow and Data Roles Are All Widely Hired for in Hyderabad. The Right Choice Depends on Your Background, so Talk to an Advisor.',
    },
    {
      q: 'Can I Switch to IT from a Non-IT Career?',
      a: 'Yes. Salesforce Admin, ServiceNow Admin, Data Analytics and Business Analyst Courses Suit Career Switchers.',
    },
  ],
  closing: {
    title: 'Start Your IT Career with ARA Solutions',
    intro:
      'Our Advisors Help You Choose the Right Course, Explain Fees and Batch Timings, and Answer Any Question Before You Join.',
  },
};
