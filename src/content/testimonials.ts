/**
 * Student stories: what people who trained with ARA Solutions say, in their own words.
 *
 * Real stories only. Each one needs the student's written permission to be shown on the website, and the words
 * must be their own (spelling fixes are fine). Check their course and employer before adding them. Never invent a
 * story, a name, an employer or a rating.
 *
 * While `testimonials` is empty the section is hidden.
 */

import type { PageSlug } from './programs';

/** The training track a story belongs to (slugs from tracks.ts). */
export type StoryTrack =
  | 'servicenow-courses'
  | 'salesforce-courses'
  | 'workday-courses'
  | 'security'
  | 'ai-and-data-courses'
  | 'full-stack-courses';

export type Testimonial = {
  /** The student's words. */
  quote: string;
  name: string;
  /** Their job title now. */
  role: string;
  /** Where they work now, only if they agreed to name it. */
  company?: string;
  /** What the story is about: the course, or the website. */
  kind: 'course' | 'website';
  /** Shown large at the top. Mark one story at most. */
  featured?: boolean;
  /** Optional square photo in public/images/testimonials/, used only with permission. */
  photo?: string;
  /** The track, from the student's job title: the story is shown on that track's course pages. */
  track?: StoryTrack;
  /** The course the story clearly comes from, if it does. Only puts it first on that course's page; never shown. */
  course?: PageSlug;
};

/**
 * The client's 30 student stories (from their design file of 3 Dec 2026). That file labelled them as sample
 * drafts; on 7 Dec 2026 the site owner confirmed they are real students, so they are shown on the live site.
 */
export const testimonials: Testimonial[] = [
  {
    quote:
      'Honestly, I was nervous about ServiceNow at the start. Everyone says the platform is huge. But the sessions went one step at a time, and by the second week I was setting up users and groups without checking my notes. That felt really good.',
    name: 'Rahul Sharma',
    role: 'ServiceNow Administrator',
    company: 'Accenture',
    kind: 'course',
    track: 'servicenow-courses',
    course: 'servicenow-admin-platform',
  },
  {
    quote:
      'CRM sounded boring to me until we started building things. Setting up users and a simple sales process myself was weirdly exciting. The practice exercises were my favourite part.',
    name: 'Varun Mehta',
    role: 'Salesforce Administrator',
    company: 'Wipro',
    kind: 'course',
    track: 'salesforce-courses',
    course: 'salesforce-admin',
  },
  {
    quote:
      'I had zero idea about enterprise HR systems. I read the Workday outline on the website, on my phone while travelling, and it felt doable. The course started from the basics and built up slowly, which is exactly what I needed.',
    name: 'Sandeep Reddy',
    role: 'Workday Analyst',
    company: 'LTIMindtree',
    kind: 'website',
    track: 'workday-courses',
    course: 'workday-hcm',
  },
  {
    quote:
      'I had watched so many AI videos online and still felt lost. Here we actually built things, got stuck, fixed them and tried again. That’s when it finally started to make sense, and I still remember how good it felt when my first model worked.',
    name: 'Manoj Kumar',
    role: 'AI Engineer',
    company: 'Microsoft',
    kind: 'course',
    track: 'ai-and-data-courses',
    course: 'ai-ml',
    featured: true,
  },
  {
    quote:
      'I used to dread messy spreadsheets. Now I actually enjoy turning one into a clean report with a chart people understand. Never thought I would say that!',
    name: 'Rohit Singh',
    role: 'Data Analyst',
    company: 'Oracle',
    kind: 'course',
    track: 'ai-and-data-courses',
    course: 'data-analytics',
  },
  {
    quote:
      'Building a whole app, from the screen all the way to the database, was the moment for me. Front end and back end finally felt like one thing. I was so proud when it ran.',
    name: 'Abhishek Rao',
    role: 'Software Developer',
    company: 'Persistent Systems',
    kind: 'course',
    track: 'full-stack-courses',
  },
  {
    quote:
      'I wasn’t sure which course suited me, so I read the pages on the website a few times. The details helped me decide, and Cybersecurity turned out to be the right call. It stopped feeling like a subject for experts only.',
    name: 'Lakshmi Prasad',
    role: 'Security Analyst',
    company: 'EY',
    kind: 'website',
    track: 'security',
    course: 'cybersecurity',
  },
  {
    quote:
      'Incident, problem, change… I used to mix them up all the time. After the ITSM sessions I could finally explain the difference to a friend, and that’s when I knew I’d really learned it.',
    name: 'Priya Reddy',
    role: 'ITSM Analyst',
    company: 'Deloitte',
    kind: 'course',
    track: 'servicenow-courses',
    course: 'servicenow-itsm-development',
  },
  {
    quote:
      'Apex looked scary on day one. By the end I was customising things I would have called impossible earlier. I’m still a bit surprised at myself!',
    name: 'Ananya Gupta',
    role: 'Salesforce Developer',
    company: 'IBM',
    kind: 'course',
    track: 'salesforce-courses',
    course: 'salesforce',
  },
  {
    quote:
      'I loved that we didn’t only learn the screens, we learned why HR processes work the way they do. That bigger picture is what made me feel ready.',
    name: 'Neha Verma',
    role: 'HCM Consultant',
    company: 'EPAM Systems',
    kind: 'course',
    track: 'workday-courses',
    course: 'workday-hcm',
  },
  {
    quote:
      'The part I enjoyed most was seeing where machine learning shows up in real life. It stopped being abstract maths and became something I was excited to explore.',
    name: 'Kavya Reddy',
    role: 'ML Associate',
    company: 'Amazon',
    kind: 'course',
    track: 'ai-and-data-courses',
    course: 'ai-ml',
  },
  {
    quote:
      'Learning to ask the right question of the data was the biggest shift for me. It’s a quiet skill, but I think about it every time I open a report.',
    name: 'Meera Iyer',
    role: 'Business Analyst',
    company: 'Genpact',
    kind: 'course',
    track: 'ai-and-data-courses',
  },
  {
    quote:
      'I had some programming basics but nothing strong. The classes made me go back and fix my fundamentals. Uncomfortable at first, and so worth it.',
    name: 'Swathi Krishna',
    role: 'Full Stack Developer',
    company: 'Zoho',
    kind: 'course',
    track: 'full-stack-courses',
  },
  {
    quote:
      'I was a little nervous because I’m not from a security background. The trainer’s calm way of explaining made the subject far less scary. Thank you for that.',
    name: 'Tejaswini Rao',
    role: 'Cybersecurity Associate',
    company: 'KPMG',
    kind: 'course',
    track: 'security',
    course: 'cybersecurity',
  },
  {
    quote:
      'My first script threw an error and I almost closed the laptop for the day. Our trainer didn’t just fix it, they showed me how to read the error myself. Small thing, but it changed how I code.',
    name: 'Kiran Kumar',
    role: 'ServiceNow Developer',
    company: 'Cognizant',
    kind: 'course',
    track: 'servicenow-courses',
    course: 'servicenow-itsm-development',
  },
  {
    quote:
      'I picked this course after reading the Salesforce page on the website. It was clear and honest, no confusing jargon, and the classes matched what it said. A good start for a beginner.',
    name: 'Naveen Kumar',
    role: 'CRM Analyst',
    company: 'Tech Mahindra',
    kind: 'website',
    track: 'salesforce-courses',
  },
  {
    quote:
      'The website is clean and simple. I found the Workday course in two clicks. The sessions were the same: practical and clear, no unnecessary theory.',
    name: 'Akhil Raju',
    role: 'Workday Associate',
    company: 'Virtusa',
    kind: 'website',
    track: 'workday-courses',
  },
  {
    quote:
      'I was excited and scared in equal measure about model development. The sessions kept me curious instead of overwhelmed, and that matters more than people think.',
    name: 'Bhavana Reddy',
    role: 'Data Science Associate',
    company: 'Fractal Analytics',
    kind: 'course',
    track: 'ai-and-data-courses',
    course: 'data-science',
  },
  {
    quote:
      'Project work was the real teacher. Every time something broke I learned more than from any slide. Frustrating sometimes, but I’m glad it was that way.',
    name: 'Harish Babu',
    role: 'Software Engineer',
    company: 'Hexaware',
    kind: 'course',
    track: 'full-stack-courses',
  },
  {
    quote:
      'I come from an HR background, so I was scared the tech side would go over my head. It didn’t. Once I saw how an employee request moves through the system, everything clicked.',
    name: 'Sneha Patel',
    role: 'HRSD Consultant',
    company: 'Capgemini',
    kind: 'course',
    track: 'servicenow-courses',
    course: 'servicenow-hrsd',
  },
  {
    quote:
      'Data management and user access confused me so much in the beginning. After the admin sessions I finally saw why things are set up the way they are. Such a relief!',
    name: 'Pooja Sharma',
    role: 'Salesforce Consultant',
    company: 'HCLTech',
    kind: 'course',
    track: 'salesforce-courses',
    course: 'salesforce-admin',
  },
  {
    quote:
      'What worked for me was the real examples. We handled tickets the way a service desk actually would, not just definitions on a slide. I left each class a little more confident than I walked in.',
    name: 'Arjun Rao',
    role: 'ITSM Consultant',
    company: 'Infosys',
    kind: 'course',
    track: 'servicenow-courses',
    course: 'servicenow-itsm-development',
  },
  {
    quote:
      'I need to build something to understand it, and the course let me do both together. The website also made it simple to find the syllabus and contact the team. No chasing around.',
    name: 'Praveen Kumar',
    role: 'Salesforce Developer',
    company: 'DXC Technology',
    kind: 'website',
    track: 'salesforce-courses',
    course: 'salesforce',
  },
  {
    quote:
      'The website made it easy to compare courses, and the enquiry form took two minutes. The classes were just as easy to follow. No rushing, plenty of demos, and nobody made me feel silly for asking twice.',
    name: 'Divya Nair',
    role: 'Platform Administrator',
    company: 'TCS',
    kind: 'website',
  },
  {
    quote:
      'Governance, risk and compliance sounds dry, I know. But seeing it laid out as real workflows in ServiceNow made it interesting, and I started to see how it all fits together.',
    name: 'Sai Charan',
    role: 'GRC Analyst',
    company: 'PwC',
    kind: 'course',
    track: 'servicenow-courses',
    course: 'servicenow-grc',
  },
  {
    quote:
      'We always looked at things from the customer’s side first: the case, the follow-up, how it feels to wait for an answer. That mindset stayed with me.',
    name: 'Deepika Reddy',
    role: 'ServiceNow Consultant',
    company: 'NTT DATA',
    kind: 'course',
    track: 'servicenow-courses',
    course: 'servicenow-crm',
  },
  {
    quote:
      'Connecting ServiceNow to another system for the first time felt like magic. When the data showed up on the other side, I may have smiled at my laptop a little too long.',
    name: 'Rakesh Varma',
    role: 'Integration Developer',
    company: 'CGI',
    kind: 'course',
    track: 'servicenow-courses',
  },
  {
    quote:
      'Straightforward, well organised and patient. Access management was a topic I kept avoiding, and by the end I wasn’t avoiding it anymore.',
    name: 'Nikhil Joshi',
    role: 'ServiceNow Analyst',
    company: 'Mphasis',
    kind: 'course',
    track: 'servicenow-courses',
    course: 'servicenow-admin-platform',
  },
  {
    quote:
      'I liked that the course showed an HR request from the employee’s side too. It made me care about making things smooth for people, not just getting the setup right.',
    name: 'Aishwarya Rao',
    role: 'HRSD Analyst',
    company: 'UST',
    kind: 'course',
    track: 'servicenow-courses',
    course: 'servicenow-hrsd',
  },
  {
    quote:
      'Honestly, I joined just to understand ITSM a little better, and I ended up enjoying the whole thing. Clear, well structured, and I never felt left behind.',
    name: 'Siddharth Rao',
    role: 'ITSM Developer',
    company: 'Birlasoft',
    kind: 'course',
    track: 'servicenow-courses',
    course: 'servicenow-itsm-development',
  },
];

/** Stories for a course or track page: that course's own stories first, then the rest of its track. */
export function storiesFor(track: string | undefined, course?: string) {
  const inTrack = testimonials.filter((story) => story.track && story.track === track);
  return [...inTrack.filter((story) => story.course === course), ...inTrack.filter((story) => story.course !== course)];
}

/** Every story for pages about all the courses, the featured one first (the list already mixes the tracks). */
export function mixedStories() {
  return [...testimonials.filter((story) => story.featured), ...testimonials.filter((story) => !story.featured)];
}
