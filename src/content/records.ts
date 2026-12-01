/**
 * Case studies and job openings, carried over unchanged from ARA's original website.
 * Please confirm the case-study figures are accurate before launch.
 */

export type CaseStudy = {
  id: string;
  tag: string;
  title: string;
  description: string;
  metrics: { value: string; label: string }[];
  clientOverview: string;
  challenge: string;
  solution: string;
  keyOutcomes: string[];
};

export type JobOpening = {
  id: string;
  title: string;
  department: string;
  location: string;
  type: string;
  description: string;
  responsibilities: string[];
  requirements: string[];
};

export const caseStudies: CaseStudy[] = [
  {
    id: 'it-staffing-saas',
    tag: 'IT STAFFING',
    title: 'Scaling Engineering Teams for a Global Product Company',
    description:
      'Helped a Fast-Growing SaaS Company Hire 50+ Skilled Engineers in 6 Months, Reducing Time-to-Hire by 40% While Maintaining High Quality.',
    metrics: [
      {
        value: '50+',
        label: 'Hires',
      },
      {
        value: '40%',
        label: 'Faster Hiring',
      },
      {
        value: '95%',
        label: 'Retention Rate',
      },
    ],
    clientOverview:
      'High-Growth B2B Enterprise SaaS Provider Undergoing Series C Expansion Across North America and Offshore Hubs.',
    challenge:
      'Sudden Product Roadmap Acceleration Required Onboarding Distributed Senior Full-Stack, DevOps, and Cloud Architects Within Tight Sprint Cycles Without Compromising Technical Screening Thresholds.',
    solution:
      'ARA Solutions Deployed a Dedicated Technical Sourcing Pod with Standardised Coding Assessments, Structured Cultural Interviews, and Pre-Calibrated Offer Negotiation Workflows.',
    keyOutcomes: [
      '52 Specialised Engineering Hires Closed in Under 6 Months',
      'Average Time-to-Fill Decreased from 58 Days to 34 Days',
      '95% 12-Month Retention Rate Across All Onboarded Technical Staff',
    ],
  },
  {
    id: 'rpo-healthcare',
    tag: 'RPO',
    title: 'End-to-End Recruitment for a Healthcare Provider',
    description:
      'Delivered a Complete RPO Solution, Hiring 200+ Clinical and Non-Clinical Staff Across Multiple Locations, Improving the Offer Acceptance Rate by 30%.',
    metrics: [
      {
        value: '200+',
        label: 'Hires',
      },
      {
        value: '30%',
        label: 'Higher Acceptance',
      },
      {
        value: '3',
        label: 'Locations',
      },
    ],
    clientOverview:
      'Regional Multi-Facility Healthcare System Experiencing Rapid Network Expansion and Acute Nurse/Administrative Staffing Shortages.',
    challenge:
      'Fragmented, Decentralised Recruiting Caused High Candidate Drop-off, Inconsistent Credentialing Verification, and Costly Reliance on Emergency Locum Tenens Agencies.',
    solution:
      'Designed and Deployed an Integrated RPO Engine with Centralised Requisition Management, Rigorous Licence/Credential Pre-Clearance, and Automated Interview Scheduling.',
    keyOutcomes: [
      '215 Vetted Clinical & Operational Staff Members Successfully Placed',
      'Candidate Offer Acceptance Rate Surged by 30%',
      'Substantial Reduction in External Temp-Agency Contingency Spend',
    ],
  },
  {
    id: 'consulting-apac',
    tag: 'INTERNATIONAL CONSULTING',
    title: 'Expanding Talent Operations into New Markets',
    description:
      'Supported a Mid-Sized Enterprise in Setting up Its Talent Operations in the APAC Region, Enabling Successful Market Entry and 100+ Strategic Hires.',
    metrics: [
      {
        value: '100+',
        label: 'Hires',
      },
      {
        value: '2',
        label: 'New Markets',
      },
      {
        value: '6 Months',
        label: 'Go-Live',
      },
    ],
    clientOverview:
      'Mid-Sized Global Technology Consulting Enterprise Establishing Regional Operations Across Singapore and India.',
    challenge:
      'Navigating Unfamiliar Regional Labour Regulations, Cross-Border Tax Compliance, Local Compensation Benchmarks, and Rapid Talent Acquisition Without a Local Entity Established.',
    solution:
      'Delivered an Employer of Record (EOR) Advisory Framework Coupled with International Sourcing Pipelines and Localised Onboarding Compliance Packages.',
    keyOutcomes: [
      'Established Full Operational Capability in 2 Regional Hubs in Under 6 Months',
      '100+ Local Hires Safely Compliant with Local Employment and Benefits Statutes',
      'Single Point of Operational Contact with Transparent Billing and SLAs',
    ],
  },
  {
    id: 'talent-leadership',
    tag: 'TALENT ADVISORY',
    title: 'Building a Future-Ready Leadership Pipeline',
    description:
      'Partnered with a Global Organisation to Design and Implement a Leadership Hiring Strategy, Resulting in Stronger Bench Strength and 2x Internal Promotions.',
    metrics: [
      {
        value: '2x',
        label: 'Internal Promotions',
      },
      {
        value: '35%',
        label: 'Leadership Pipeline Growth',
      },
      {
        value: '12 Months',
        label: 'Program Duration',
      },
    ],
    clientOverview:
      'Multinational Financial and Logistics Enterprise Preparing for Executive Succession and Digital Transformation Initiatives.',
    challenge:
      'High Reliance on External Executive Search for Mid-to-Senior Tiers, Causing Cultural Misalignment, Lengthy Ramp Periods, and Attrition Among High-Potential Managers.',
    solution:
      'Built an Integrated Executive Competency Map, a Leadership Assessment Rubric and a Targeted External Succession Pipeline for Critical Department Heads.',
    keyOutcomes: [
      'Doubled (2x) the Rate of Internal Senior Promotions Within 12 Months',
      'Expanded Qualified Successor Pipeline Bench Strength by 35%',
      'Reduced Average Leadership Vacancy Duration by 45%',
    ],
  },
];

export const jobOpenings: JobOpening[] = [
  {
    id: 'frontend-dev',
    title: 'Senior Frontend Developer',
    department: 'Technology',
    location: 'Bangalore, India',
    type: 'Fulltime',
    description:
      'Build Modern, Scalable Web Applications and Create Exceptional User Experiences for Global Clients.',
    responsibilities: [
      'Architect and Build Resilient, Accessible Web Interfaces Using React, TypeScript, and Modern CSS.',
      'Collaborate with Design and Product Leads to Craft High-Fidelity Enterprise UI Components.',
      'Optimise Web Performance and Core Web Vitals Across Desktop and Mobile Viewports.',
    ],
    requirements: [
      '5+ Years of Experience with Modern React, TypeScript, and State Management.',
      'Strong Eye for UI Craft, Micro-Interactions, and Component Modularity.',
      'Experience Working with Enterprise Product Teams or High-Growth Tech Firms.',
    ],
  },
  {
    id: 'it-recruiter',
    title: 'IT Recruiter',
    department: 'Human Resources',
    location: 'Hyderabad, India',
    type: 'Fulltime',
    description: 'Identify, Engage, and Hire Top IT Talent Across Various Technologies and Domains.',
    responsibilities: [
      'Source, Screen, and Build Deep Talent Networks Across Cloud, Full Stack and Enterprise Platforms.',
      'Partner Closely with Client Hiring Managers and GCC Directors to Understand Technical Mandates.',
      'Deliver White-Glove Candidate Experience Throughout the Entire Hiring Journey.',
    ],
    requirements: [
      '3+ Years in IT Recruiting with Established Candidate Networks in India / APAC.',
      'Strong Technical Comprehension Across Modern Software Stacks and Engineering Levels.',
      'Excellent Verbal and Written Communication Skills.',
    ],
  },
  {
    id: 'account-manager',
    title: 'Account Manager',
    department: 'Client Management',
    location: 'Bangalore, India',
    type: 'Fulltime',
    description:
      'Manage Client Relationships, Drive Business Growth, and Ensure Successful Delivery of Workforce Solutions.',
    responsibilities: [
      'Act as the Primary Strategic Liaison for Key Enterprise Client Accounts.',
      'Oversee Fulfilment SLAs, Contract Renewals, and Resource Scale-up Pipelines.',
      'Conduct Regular Strategic Reviews with Enterprise Talent Leaders.',
    ],
    requirements: [
      '4+ Years in IT Staffing Account Management or Enterprise Client Relationship Management.',
      'Proven Track Record Managing Revenue Quotas and Delivery Governance.',
      'Strong Negotiation and Presentation Capabilities.',
    ],
  },
  {
    id: 'tech-trainer',
    title: 'Technical Trainer',
    department: 'Learning & Development',
    location: 'Remote / India',
    type: 'Fulltime',
    description:
      'Deliver Engaging Technical Training Sessions and Help Professionals Build Future-Ready Skills.',
    responsibilities: [
      'Design Curriculum and Lead Hands-on Bootcamp Sessions for Corporate Cohorts.',
      'Deliver Real-World Scenario Workshops Across Cloud, DevOps and Full Stack Tracks.',
      'Assess Cohort Progress, Deliver Code Reviews, and Provide Mentor Feedback.',
    ],
    requirements: [
      '3+ Years of Hands-on Development Experience Plus Demonstrable Training/Mentoring Experience.',
      'Deep Expertise in Modern JavaScript/TypeScript, Cloud Basics or Python Ecosystems.',
      'Engaging Teaching Style with High Empathy for Learner Growth.',
    ],
  },
];
