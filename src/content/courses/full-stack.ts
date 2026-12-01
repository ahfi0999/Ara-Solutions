import type { Program } from '../programs';

export type FullStackCourseSlug = 'python-full-stack' | 'java-full-stack' | 'business-analyst-genai';

/** Shared by the two developer courses in the Full Stack with AI track. */
const developer = {
  family: 'Development',
  accent: 'indigo',
  heroImage: '/images/programs/full-stack-ai.jpg',
  prerequisites:
    'No Prior Coding Experience Needed. Logical Thinking and Regular Practice Matter More Than a Background in Programming.',
} as const;

export const fullStackCourses: Program<FullStackCourseSlug>[] = [
  {
    ...developer,
    slug: 'python-full-stack',
    name: 'Python Full Stack with AI',
    shortName: 'Python Full Stack',
    // From the client's page document (Nov 2026), written for the keywords chosen on 26 Nov 2026:
    // primary "python full stack course in hyderabad"; secondary "python full stack developer course",
    // "python full stack with ai course", "python full stack developer jobs in hyderabad for freshers".
    // Hyderabad is the only location named.
    h1: 'Python Full Stack Course in Hyderabad with AI',
    tagline: 'Build Web Apps End to End with Python, Django, FastAPI and React, with AI Built In.',
    summary:
      'A Python Full Stack Developer Builds Web Apps from the Database to the Screen, in a Language Also Widely Used for AI. This Python Full Stack Developer Course Goes Beyond Scripts and Syntax: You Build a Django and React Job Portal, an AI Document Assistant with FastAPI and a SaaS Dashboard You Deploy Live.',
    details: {
      mode: 'Live, Online or In-Class in Hyderabad',
      coding: 'Taught from the Basics',
      location: 'Hyderabad',
    },
    highlights: ['Django, FastAPI & React', 'AI Features with LLMs & RAG', 'PCAP Certification Prep'],
    about: {
      paragraphs: [
        'Our Python Full Stack Course in Hyderabad Teaches You to Build Web Applications End to End with Python, a Language Also Widely Used for AI and Data Work. You Learn Django for Complete Web Apps, FastAPI for Fast APIs and React for the Front End.',
        'As a Python Full Stack with AI Course, It Also Teaches You to Add LLM and RAG Features to Your Apps. You Work with PostgreSQL, Authentication, REST APIs, Testing with pytest and Deployment with Docker, and Finish with Three Deployed Projects and a Capstone. Classes Are Live and Instructor-Led, and the Course Prepares You for the Python Institute PCAP Certification.',
      ],
      whyTitle: 'Why Learn Python Full Stack in 2026',
      why: [
        'Python Is One of the Most Widely Used Programming Languages, and One of the Easier Ones to Learn.',
        'One Language for Web Apps and AI Opens Two Career Paths.',
        'Django and FastAPI Are Widely Used by Startups and Product Companies.',
      ],
    },
    audience: [
      {
        title: 'Freshers & Graduates',
        text: 'Start a Developer Career with Python, a Beginner-Friendly Language That Is Also Used for AI.',
      },
      {
        title: 'Data & AI Learners',
        text: 'Add Web Development so You Can Ship Your AI Work as Apps People Can Use.',
      },
      {
        title: 'Career Switchers',
        text: 'Move into Software Development with Deployed Projects Employers Can Try.',
      },
    ],
    outcomes: [
      'Build Responsive Web Pages with HTML, CSS and JavaScript, and Manage Code with Git and GitHub',
      'Write Clean, Structured Python with Modules, Classes and Error Handling',
      'Design PostgreSQL Databases and Run Migrations with an ORM',
      'Build Complete Web Apps with Django, Django Admin and Django REST Framework',
      'Build Fast, Documented APIs with FastAPI and Pydantic',
      'Build React Front Ends That Call Your Own APIs',
      'Add AI Features to Your Apps with LLM APIs and RAG',
      'Test with pytest, Containerise with Docker and Deploy with CI/CD',
    ],
    modules: [
      {
        title: 'Web Foundations',
        summary: 'The Base of Every Web App.',
        topics: [
          'How the Web Works',
          'HTML and CSS',
          'JavaScript Essentials',
          'Git and GitHub',
          'Developer Tools',
          'Developer Workflow',
        ],
        lab: 'Build a Responsive Page and Push It to GitHub.',
      },
      {
        title: 'Python Programming',
        summary: 'Write Clean, Structured Python.',
        topics: [
          'Python Essentials',
          'Functions and Modules',
          'Object-Oriented Python',
          'Files and Errors',
          'Virtual Environments',
          'Type Hints',
        ],
        lab: 'Write Python Modules with Classes and Error Handling.',
      },
      {
        title: 'Databases and SQL',
        summary: 'Design and Query Relational Databases.',
        topics: [
          'SQL Essentials',
          'PostgreSQL',
          'Data Modelling',
          'ORMs',
          'Migrations',
          'Query Optimisation',
        ],
        lab: 'Design a PostgreSQL Schema and Run Migrations.',
      },
      {
        title: 'Django',
        summary: 'Build Complete Web Apps with Django.',
        topics: [
          'Models, Views and Templates',
          'Django Admin',
          'Authentication',
          'Forms',
          'Django REST Framework',
          'Django Signals',
        ],
        lab: 'Build a Django App with Login and Admin.',
      },
      {
        title: 'APIs with FastAPI',
        summary: 'Build Fast, Modern APIs.',
        topics: [
          'FastAPI Basics',
          'Pydantic Models',
          'Async Endpoints',
          'API Authentication',
          'Automatic API Docs',
          'Background Tasks',
        ],
        lab: 'Build a FastAPI Service with Pydantic Models.',
      },
      {
        title: 'Front End with React',
        summary: 'Build Interfaces That Call Your APIs.',
        topics: [
          'Components and State',
          'Hooks',
          'Routing',
          'Calling APIs',
          'Styling',
          'Form Validation in React',
        ],
        lab: 'Build a React Front End That Calls Your API.',
      },
      {
        title: 'AI in Python Apps',
        summary: 'Add AI Features to Your Apps.',
        topics: [
          'LLM APIs from Python',
          'Prompt Design for Apps',
          'RAG with Vector Search',
          'AI Document Features',
          'AI Safety Basics',
        ],
        lab: 'Add a Document Q&A Feature with RAG.',
      },
      {
        title: 'Testing, Deployment and Career Readiness',
        summary: 'Ship Your Apps and Prepare for Interviews.',
        topics: [
          'Testing with pytest',
          'Docker',
          'CI/CD and Cloud Hosting',
          'Monitoring',
          'Certification Practice Questions',
          'Coding Interviews and Mock Interviews',
        ],
        lab: 'Test with pytest and Deploy with Docker.',
      },
    ],
    tools: [
      'Python',
      'Django',
      'Django REST Framework',
      'FastAPI',
      'Pydantic',
      'PostgreSQL',
      'HTML & CSS',
      'JavaScript',
      'React',
      'LLM APIs',
      'pytest',
      'Docker',
      'Git & GitHub',
    ],
    skills: [
      'Python Programming',
      'SQL and PostgreSQL',
      'Django',
      'Django REST Framework',
      'FastAPI',
      'React',
      'Authentication',
      'AI Features with RAG',
      'Testing with pytest',
      'Docker Deployment',
    ],
    projects: [
      {
        title: 'Job Portal',
        problem: 'Job Seekers and Recruiters Need a Simple Place to Meet.',
        text: 'Build a Job Portal with Accounts, Job Search and Applications, Using Django, React and PostgreSQL.',
        result: 'A Django and React Job Portal with Accounts and Search.',
        stack: ['Django', 'React', 'PostgreSQL'],
      },
      {
        title: 'AI Document Assistant',
        problem: 'Staff Waste Time Searching Through Documents for Answers.',
        text: 'Build an Assistant That Answers Questions from Uploaded Documents, Using FastAPI, an LLM API and RAG.',
        result: 'Staff Ask a Question and Get an Answer Drawn from Their Own Documents.',
        stack: ['FastAPI', 'LLM API', 'RAG'],
      },
      {
        title: 'Deployed SaaS Dashboard',
        problem: 'A Small Business Needs a Live Dashboard with User Accounts.',
        text: 'Build and Deploy a Dashboard with User Accounts and Billing Screens.',
        result: 'A SaaS-Style Dashboard Running Live in the Cloud.',
        stack: ['Django', 'Docker'],
      },
    ],
    capstone:
      'Build and Deploy a Python Web Product with Django or FastAPI, React and an AI Feature, and Present It as a Portfolio Piece.',
    certificationIntro:
      'Each Certification Below Is Run by Its Issuer, Not by ARA Solutions. You Buy the Exam from the Issuer and Take It with Them, Usually Online; the Exam Fee Is Paid to the Issuer. This Course Prepares You for PCAP and GitHub Foundations. AWS Certified Developer – Associate Is a Later Step: AWS Recommends a Year or More of Hands-on Experience Building Applications on AWS First. Check the Issuer’s Exam Page for the Current Version and Rules Before You Book.',
    certifications: [
      {
        name: 'Python Institute PCAP – Certified Associate Python Programmer',
        note: 'Prepared in This Course, Mainly in the Python Programming Module, with Practice Questions in Module 8. The Current Exam Version Is PCAP-31-04. No Prerequisites; the Python Institute Recommends PCEP-Level Knowledge.',
      },
      {
        name: 'GitHub Foundations',
        note: 'Prepared in This Course. Git and GitHub Are Taught in Module 1 and Used in Every Project. The Exam (GH-900) Is Booked Through Microsoft Learn and Does Not Need Renewal.',
      },
      {
        name: 'AWS Certified Developer – Associate',
        note: 'A Next Step Once You Have Built and Deployed Apps on AWS. The Exam’s New Version Is DVA-C03.',
      },
    ],
    roles: [
      {
        title: 'Python Full Stack Developer',
        text: 'Builds Web Apps End to End in Python.',
        level: 'Fresher to Mid',
      },
      { title: 'Python Developer', text: 'Writes Python Services and Scripts.', level: 'Fresher to Mid' },
      { title: 'Django Developer', text: 'Builds Web Apps with Django.', level: 'Junior to Mid' },
      {
        title: 'Back-End Developer (Python)',
        text: 'Builds APIs with Django or FastAPI.',
        level: 'Fresher to Mid',
      },
      { title: 'Front-End Developer', text: 'Builds React Interfaces.', level: 'Fresher to Mid' },
      { title: 'AI Application Developer', text: 'Adds AI Features to Apps.', level: 'Junior' },
    ],
    careers: {
      salaries: [
        { role: 'Full Stack Developer', experience: '0 to 7 Years', pay: '₹1.8 L to ₹15.4 L' },
        { role: 'Full Stack Developer (Hyderabad)', experience: 'Varies', pay: '₹2 L to ₹14.5 L' },
      ],
      salaryNote:
        'Annual Salary Ranges for the Full Stack Developer Job Title from AmbitionBox (Accessed November 2026). Actual Pay Depends on the Company, City, Skills and Experience.',
      path: [
        { stage: 'Start (0 to 2 Years)', roles: 'Python Developer, Junior Full Stack Developer' },
        { stage: 'Grow (2 to 5 Years)', roles: 'Python Full Stack Developer, Django Developer' },
        { stage: 'Lead (5+ Years)', roles: 'Senior Developer, Tech Lead' },
      ],
    },
    faqs: [
      {
        q: 'What Is a Python Full Stack Developer?',
        a: 'A Developer Who Builds a Web Application End to End with Python: The Database, the Back End with Django or FastAPI, and the Front End People Use, Usually Built with React.',
      },
      {
        q: 'What Is the Python Full Stack Course Syllabus?',
        a: 'Eight Modules: Web Foundations, Python Programming, Databases and SQL, Django, APIs with FastAPI, Front End with React, AI in Python Apps, and Testing, Deployment and Career Readiness. Every Module Has a Hands-on Lab.',
      },
      {
        q: 'Do I Need Coding Experience to Join the Python Full Stack Course?',
        a: 'No. The Course Starts from the Basics. Logical Thinking and Regular Practice Matter More Than Your Background.',
      },
      {
        q: 'Why Learn Python for Full Stack Development?',
        a: 'Python Is One of the Easier Languages to Learn, and It Is Also Widely Used for AI and Data Work. With One Language You Can Build Web Apps and Add AI Features to Them, Which Opens Two Career Paths.',
      },
      {
        q: 'Django or FastAPI: Which Does the Course Teach?',
        a: 'Both. Django Is a Complete Framework for Web Apps, with an Admin Panel, Logins and Forms Built in. FastAPI Is a Lighter Framework for Fast APIs and AI Services. You Build Projects with Each.',
      },
      {
        q: 'Does the Course Teach Django and React Together?',
        a: 'Yes. You Build Back Ends with Django and Django REST Framework and Front Ends with React, Then Connect Them in the Job Portal Project.',
      },
      {
        q: 'How Is AI Used in This Python Full Stack with AI Course?',
        a: 'Module 7 Teaches You to Call LLM APIs from Python, Design Prompts and Build Retrieval-Augmented Generation (RAG) with Vector Search. You Use These Skills to Build the AI Document Assistant and the AI Feature in Your Capstone.',
      },
      {
        q: 'Which Certifications Does the Python Full Stack Course Prepare Me For?',
        a: 'Python Institute PCAP – Certified Associate Python Programmer and GitHub Foundations. AWS Certified Developer – Associate Is a Next Step Once You Have Hands-on AWS Experience. You Book and Pay for Each Exam with Its Issuer.',
      },
      {
        q: 'What Projects Are in the Python Full Stack Course?',
        a: 'A Django and React Job Portal, an AI Document Assistant Built with FastAPI and RAG, and a SaaS-Style Dashboard You Deploy to the Cloud with Docker, Plus a Capstone You Present as a Portfolio Piece.',
      },
      {
        q: 'Can Freshers Get Python Full Stack Developer Jobs in Hyderabad?',
        a: 'Yes. Entry Roles Such as Python Developer, Junior Full Stack Developer and Back-End Developer (Python) Are Open to Freshers Who Can Show Working Projects. IT Services Firms, Product Companies and Global Capability Centres in Hyderabad Hire Python Developers.',
      },
      {
        q: 'Is Python Full Stack Development a Good Career?',
        a: 'It Can Be. Python Is Used for Web Apps, Automation, Data and AI, so Your Skills Carry Across Roles. AmbitionBox Lists Full Stack Developer Salaries of ₹1.8 L to ₹15.4 L a Year in India for 0 to 7 Years of Experience (November 2026). From There You Can Grow into Senior Developer, Tech Lead or AI Application Roles.',
      },
      {
        q: 'What Can I Learn After the Python Full Stack Course?',
        a: 'AI & Machine Learning, Agentic AI Engineering or Data Engineering. You Already Know Python and Have Built AI Features, Which Is a Good Base for Each of Them.',
      },
      {
        q: 'Are the Python Full Stack Classes Live or Recorded?',
        a: 'Both. Classes Are Live and Instructor-Led, Online or In-Class in Hyderabad, and Every Class Is Recorded so You Can Revise or Catch up. ARA Solutions Is Based in Hyderabad.',
      },
      {
        q: 'What Is the Python Full Stack Course Fee in Hyderabad?',
        a: 'Fees Depend on the Batch and Payment Option. Call or WhatsApp +91 90100 09225 for the Current Fees, EMI Options and the Next Batch Date.',
      },
      {
        q: 'Is This a Python Full Stack Course with Placement Support?',
        a: 'Yes. It Includes Resume and LinkedIn Help, Mock Interviews and Job Referrals Through ARA’s IT Staffing Clients and Partner Companies Until You Land Your First Offer. Offers Depend on Your Interview Performance.',
      },
    ],
  },
  {
    ...developer,
    slug: 'java-full-stack',
    name: 'Java Full Stack with AI',
    shortName: 'Java Full Stack',
    // From the client's page document (Nov 2026), written for the keywords chosen on 26 Nov 2026:
    // primary "java full stack course in hyderabad"; secondary "java full stack developer course",
    // "java full stack with ai course", "java full stack developer jobs in hyderabad for freshers".
    // Hyderabad is the only location named.
    h1: 'Java Full Stack Course in Hyderabad with AI',
    tagline: 'Build Enterprise Web Apps with Java, Spring Boot, Microservices and React, with AI Built In.',
    summary:
      'A Java Full Stack Developer Builds the Secure, Large-Scale Applications That Banks, Insurers and Enterprises Run on. This Java Full Stack Developer Course Goes Beyond Core Syntax and Small Programs: You Build a Secure Banking App with Spring Boot and React, Split an E-Commerce System into Microservices and Add an AI Help-Desk Assistant with Spring AI.',
    details: {
      mode: 'Live, Online or In-Class in Hyderabad',
      coding: 'Taught from the Basics',
      location: 'Hyderabad',
    },
    highlights: [
      'Spring Boot, Microservices & React',
      'AI Features with Spring AI',
      'Oracle Java SE 21 Exam Prep',
    ],
    about: {
      paragraphs: [
        'Our Java Full Stack Course in Hyderabad Prepares You for the Developer Roles That Large Companies, Banks and IT Services Firms Hire for. You Learn Java and Spring Boot for the Back End, React for the Front End and Microservices for Large Systems, with AI Features Through Spring AI.',
        'You Build Secure REST APIs, Work with MySQL and JPA, Secure Apps with Spring Security and JWT, Split Systems into Microservices, Add AI Features and Deploy with Docker. Classes Are Live and Instructor-Led, and the Course Prepares You for the Oracle Certified Professional: Java SE 21 Developer Exam.',
      ],
      whyTitle: 'Why Learn Java Full Stack in 2026',
      why: [
        'Java Runs Core Systems at Banks, Insurers and Large Enterprises, and IT Services Firms Hire Java Developers to Build and Support Them.',
        'Spring Boot and Microservices Are Widely Used for Enterprise Back Ends.',
        'Spring AI Brings AI Features into Java Apps, so You Can Work on AI Projects Without Leaving Java.',
      ],
    },
    audience: [
      {
        title: 'Freshers & Graduates',
        text: 'Learn Java, a Language Many IT Services Firms and Banks Hire for, from the Basics.',
      },
      { title: 'Java Developers', text: 'Add Spring Boot, Microservices, React and AI to Your Skills.' },
      { title: 'Career Switchers', text: 'Move into Software Development with Enterprise-Style Projects.' },
    ],
    outcomes: [
      'Write Object-Oriented Java with Collections, Exceptions and Java 21 Features',
      'Use Streams, Lambdas and JDBC to Work with MySQL',
      'Build REST APIs with Spring Boot, Spring Data JPA and Hibernate',
      'Secure Applications with Spring Security, JWT and Role-Based Access',
      'Build React Front Ends That Call Your Spring APIs',
      'Split an Application into Microservices with an API Gateway and Docker',
      'Add AI Chat and RAG Features with Spring AI',
      'Test with JUnit, Build with Maven and Set up CI Pipelines',
    ],
    modules: [
      {
        title: 'Core Java',
        summary: 'Build a Strong Java Base.',
        topics: [
          'Syntax and Data Types',
          'Object-Oriented Programming',
          'Exceptions',
          'Collections',
          'Java 21 Features',
          'Records and Sealed Classes',
        ],
        lab: 'Write Object-Oriented Java Programs with Collections.',
      },
      {
        title: 'Advanced Java and SQL',
        summary: 'Use Java with Databases.',
        topics: ['Streams and Lambdas', 'Multithreading Basics', 'SQL with MySQL', 'JDBC', 'Design Patterns'],
        lab: 'Use Streams and JDBC to Query MySQL.',
      },
      {
        title: 'Spring Boot',
        summary: 'Build REST APIs with Spring Boot.',
        topics: [
          'Spring Core and Dependency Injection',
          'Spring Boot REST APIs',
          'Spring Data JPA and Hibernate',
          'Validation',
          'Exception Handling in APIs',
          'Testing with JUnit',
        ],
        lab: 'Build a Spring Boot REST API with JPA.',
      },
      {
        title: 'Security',
        summary: 'Secure Your Apps and Their Users.',
        topics: [
          'Spring Security',
          'JWT Authentication',
          'Roles and Permissions',
          'Method-Level Security',
          'OWASP Basics',
          'Secure Coding',
        ],
        lab: 'Secure the API with Spring Security and JWT.',
      },
      {
        title: 'Web Foundations and React',
        summary: 'Build Front Ends That Call Your APIs.',
        topics: [
          'HTML, CSS and JavaScript',
          'React Components and Hooks',
          'Routing',
          'State Management',
          'Forms and Validation',
          'Calling Spring APIs',
        ],
        lab: 'Build a React Front End for the API.',
      },
      {
        title: 'Microservices',
        summary: 'Split Apps into Services.',
        topics: [
          'Microservice Design',
          'Service Communication',
          'API Gateway and Service Discovery',
          'Resilience Patterns',
          'Docker for Services',
          'Configuration and Secrets',
        ],
        lab: 'Split an App into Two Microservices with Docker.',
      },
      {
        title: 'AI in Java Apps',
        summary: 'Add AI with Spring AI.',
        topics: [
          'Spring AI Basics',
          'LLM Calls from Java',
          'Prompt Templates in Spring AI',
          'AI Chat Features',
          'RAG in Java',
          'AI Safety',
        ],
        lab: 'Add an AI Chat Endpoint with Spring AI.',
      },
      {
        title: 'Testing, Deployment and Career Readiness',
        summary: 'Ship Your Apps and Prepare for Interviews.',
        topics: [
          'Testing Strategy',
          'Maven Builds',
          'Docker and CI Pipelines',
          'Oracle Java Certification Practice',
          'Coding Interviews and Mock Interviews',
        ],
        lab: 'Write JUnit Tests and Build with Maven.',
      },
    ],
    tools: [
      'Java',
      'Spring Boot',
      'Spring Security',
      'Spring Data JPA',
      'Hibernate',
      'MySQL',
      'React',
      'JavaScript',
      'Maven',
      'JUnit',
      'Docker',
      'Spring AI',
      'Git & GitHub',
      'IntelliJ IDEA',
    ],
    skills: [
      'Core and Advanced Java',
      'SQL and JDBC',
      'Spring Boot',
      'Spring Data JPA and Hibernate',
      'Spring Security and JWT',
      'React',
      'Microservices',
      'Spring AI',
      'JUnit and Maven',
      'Docker',
    ],
    projects: [
      {
        title: 'Online Banking App',
        problem: 'A Bank Needs Secure Online Account Access and Transfers.',
        text: 'Build a Secure Banking App with Accounts, Transfers and JWT Login.',
        result: 'A Secure Banking App with Login, Accounts and Transfers.',
        stack: ['Spring Boot', 'Spring Security', 'React'],
      },
      {
        title: 'E-Commerce Microservices',
        problem: 'An Online Store Cannot Scale Its Single Large Application.',
        text: 'Split an E-Commerce System into Product, Order and Payment Services.',
        result: 'Product, Order and Payment Microservices That Can Be Deployed and Scaled Separately.',
        stack: ['Spring Boot', 'Microservices', 'Docker'],
      },
      {
        title: 'AI Help-Desk Assistant',
        problem: 'Customers Wait for Answers to Simple Questions.',
        text: 'Add an AI Assistant That Answers Customer Questions Inside the App.',
        result: 'Customers Get Answers to Simple Questions Without Waiting for Staff.',
        stack: ['Spring AI', 'Spring Boot'],
      },
    ],
    capstone:
      'Build and Deploy an Enterprise-Style Java Application with Spring Boot, React, Microservices and an AI Feature, with Tests and Documentation.',
    certificationIntro:
      'Each Certification Below Is Run by Its Issuer, Not by ARA Solutions: You Book and Pay for the Exam with Oracle, Broadcom or AWS. This Course Prepares You for the Oracle Java SE 21 Developer Exam. Spring Certified Professional and AWS Certified Developer – Associate Are Later Steps with Their Own Requirements, Explained Below. Check the Issuer’s Exam Page for the Current Rules Before You Book.',
    certifications: [
      {
        name: 'Oracle Certified Professional: Java SE 21 Developer',
        note: 'Prepared in This Course, Mainly in the Core Java and Advanced Java Modules, with Practice in Module 8. Exam 1Z0-830, Booked with Oracle University. Oracle Also Offers a Newer Java SE 25 Developer Exam (1Z0-831).',
      },
      {
        name: 'Spring Certified Professional 2024',
        note: 'A Later Step, Issued by Broadcom (Exam 2V0-72.22). Our Spring Boot, Security and Testing Modules Cover Many of Its Topics, but Broadcom’s Guide Also Asks for One of Its Own Spring Courses, and the Exam Is Based on Older Spring Versions.',
      },
      {
        name: 'AWS Certified Developer – Associate',
        note: 'A Next Step Once You Have Built and Deployed Apps on AWS. AWS Recommends a Year or More of Hands-on Experience First. The Exam’s New Version Is DVA-C03.',
      },
    ],
    roles: [
      {
        title: 'Java Full Stack Developer',
        text: 'Builds Java Back Ends and React Front Ends.',
        level: 'Fresher to Mid',
      },
      { title: 'Java Developer', text: 'Builds Java Applications.', level: 'Fresher to Mid' },
      { title: 'Spring Boot Developer', text: 'Builds REST APIs and Services.', level: 'Junior to Mid' },
      { title: 'Back-End Developer', text: 'Builds Server Logic and APIs.', level: 'Fresher to Mid' },
      { title: 'Microservices Developer', text: 'Builds and Runs Microservices.', level: 'Mid' },
      {
        title: 'Software Engineer',
        text: 'Builds and Maintains Software Across the Stack.',
        level: 'Fresher to Mid',
      },
    ],
    careers: {
      salaries: [
        { role: 'Full Stack Developer', experience: '0 to 7 Years', pay: '₹1.8 L to ₹15.4 L' },
        { role: 'Full Stack Developer (Hyderabad)', experience: 'Varies', pay: '₹2 L to ₹14.5 L' },
      ],
      salaryNote:
        'Annual Salary Ranges for the Full Stack Developer Job Title from AmbitionBox (Accessed November 2026). Actual Pay Depends on the Company, City, Skills and Experience.',
      path: [
        { stage: 'Start (0 to 2 Years)', roles: 'Java Developer, Junior Full Stack Developer' },
        { stage: 'Grow (2 to 5 Years)', roles: 'Java Full Stack Developer, Spring Boot Developer' },
        { stage: 'Lead (5+ Years)', roles: 'Senior Engineer, Tech Lead, Solution Architect' },
      ],
    },
    faqs: [
      {
        q: 'What Does a Java Full Stack Developer Do?',
        a: 'A Java Full Stack Developer Builds the Whole Application: The Database and the Java Back End with Spring Boot, and the Front End with React. In Large Companies They Also Build Secure APIs and Microservices.',
      },
      {
        q: 'What Is the Java Full Stack Course Syllabus?',
        a: 'Eight Modules: Core Java, Advanced Java and SQL, Spring Boot, Security, Web Foundations and React, Microservices, AI in Java Apps, and Testing, Deployment and Career Readiness. Every Module Has a Hands-on Lab.',
      },
      {
        q: 'Is Java Hard to Learn If I Have Never Coded?',
        a: 'Java Is Structured and Logical, and with Regular Practice Beginners Pick It up Well. No Coding Experience Is Needed: Core Java Is Taught from the Start.',
      },
      {
        q: 'Does the Course Teach Spring Boot and React Together?',
        a: 'Yes. Spring Boot Is a Java Framework for Building Production-Ready APIs and Services Quickly. You Build REST APIs with It and a React Front End That Calls Them, First in the Module Labs and Then in the Online Banking App.',
      },
      {
        q: 'What Are Microservices?',
        a: 'An Application Split into Small Services That Each Do One Job and Can Be Deployed Separately. You Split an E-Commerce System into Product, Order and Payment Services in Module 6.',
      },
      {
        q: 'How Is AI Used in the Java Full Stack with AI Course?',
        a: 'You Add AI Features to Java Apps with Spring AI: LLM Calls, Prompt Templates, Chat Endpoints and Retrieval-Augmented Generation (RAG). You Also Use AI Coding Assistants While Building, and Review What They Produce.',
      },
      {
        q: 'Which Java Version Does the Course Use?',
        a: 'Java 21, a Long-Term Support (LTS) Release That Matches the Oracle Java SE 21 Developer Exam (1Z0-830). Java 25 Is the Newest LTS Release, and Oracle Also Offers a Java SE 25 Developer Exam (1Z0-831). Your Trainer Can Help You Choose the Exam That Suits You.',
      },
      {
        q: 'Does the Course Prepare Me for an Oracle Java Certification?',
        a: 'Yes. It Prepares You for the Oracle Certified Professional: Java SE 21 Developer Exam (1Z0-830), with Certification Practice in Module 8. You Book and Pay for the Exam with Oracle University. Spring Certified Professional and AWS Certified Developer – Associate Are Later Options.',
      },
      {
        q: 'What Projects Are in the Java Full Stack Course?',
        a: 'An Online Banking App with Spring Boot, Spring Security and React, an E-Commerce System Split into Microservices, and an AI Help-Desk Assistant with Spring AI, Plus an Enterprise-Style Capstone with Tests and Documentation.',
      },
      {
        q: 'Can Freshers Get Java Full Stack Developer Jobs in Hyderabad?',
        a: 'Yes. Entry Roles Such as Java Developer, Junior Full Stack Developer and Software Engineer Are Open to Freshers with Strong Core Java and Working Projects. IT Services Firms, Banks and Global Capability Centres in Hyderabad Hire Java Developers.',
      },
      {
        q: 'Is Java Full Stack in Demand?',
        a: 'Yes. Banks, Insurers and IT Services Firms Run Large Java Systems and Hire Java Developers Steadily. AmbitionBox Lists Full Stack Developer Salaries of ₹1.8 L to ₹15.4 L a Year in India for 0 to 7 Years of Experience (November 2026).',
      },
      {
        q: 'What Can I Learn After the Java Full Stack Course?',
        a: 'A Cloud Certification Such as AWS Certified Developer – Associate, or Our Agentic AI Engineering Course to Build AI Agents.',
      },
      {
        q: 'Are the Java Full Stack Classes Live or Recorded?',
        a: 'Both. Classes Are Live and Instructor-Led, Online or In-Class in Hyderabad, and Every Class Is Recorded so You Can Revise or Catch up. ARA Solutions Is Based in Hyderabad.',
      },
      {
        q: 'What Is the Java Full Stack Course Fee in Hyderabad?',
        a: 'Fees Depend on the Batch and Payment Option. Call or WhatsApp +91 90100 09225 for the Current Fees, EMI Options and the Next Batch Date.',
      },
      {
        q: 'Is This a Java Full Stack Course with Placement Support?',
        a: 'Yes. It Includes Resume and LinkedIn Help, Mock Interviews and Job Referrals Through ARA’s IT Staffing Clients and Partner Companies Until You Land Your First Offer. Offers Depend on Your Interview Performance.',
      },
    ],
  },
  {
    slug: 'business-analyst-genai',
    family: 'Business analysis',
    accent: 'sky',
    heroImage: '/videos/why-meeting.jpg',
    name: 'Business Analyst with GenAI',
    shortName: 'Business Analyst with GenAI',
    // From the client's page document "Business Analyst with GenAI" (Nov 2026), written for the keywords chosen on
    // 26 Nov 2026: primary "business analyst course in hyderabad"; secondary "business analyst course in hyderabad
    // with placement", "business analyst with ai course", "ecba certification training". Salesforce BA and
    // ServiceNow BA keywords belong to those pages, and "product owner certification" to AI Product Owner.
    h1: 'Business Analyst Course in Hyderabad with GenAI',
    tagline: 'Gather Requirements, Model Processes and Deliver Change, with GenAI as Your Assistant.',
    summary:
      'A Business Analyst Works Out What a Business Really Needs and Makes Sure the IT Team Builds the Right Thing. In This Course You Run Elicitation for a Case Study, Model the Process, Write Agile User Stories, Check the Data with SQL and Use GenAI Tools to Produce a Complete Requirements Pack Faster.',
    prerequisites: 'No Coding Background Needed. Graduates from Any Field Can Join; Work Experience Helps.',
    details: {
      mode: 'Live, Online or In-Class in Hyderabad',
      coding: 'No Coding Needed',
      location: 'Hyderabad',
    },
    highlights: ['Requirements, BPMN & Agile', 'SQL, Power BI & GenAI', 'IIBA ECBA Prep'],
    about: {
      paragraphs: [
        'Our Business Analyst Course in Hyderabad Prepares You to Work Out What Businesses Need and Make Sure IT Teams Build the Right Thing. Business Analysts Work in Every Industry, and Generative AI Tools Now Help Them Draft, Summarise and Check Their Work Faster.',
        'You Learn Elicitation and Requirements, BPMN Process Modelling, Agile and Scrum, Data Analysis with SQL and Power BI, Generative AI for Business Analysts, Testing and Delivery, and Domain Knowledge in Banking, Healthcare and Retail. Every Module Has a Hands-on Lab, and the Course Prepares You for the IIBA Entry Certificate in Business Analysis (ECBA).',
        'Classes Are Live and Instructor-Led, Online or In-Class in Hyderabad, and Every Class Is Recorded. Placement Support Covers Your Resume and LinkedIn, Mock Interviews and Job Referrals Through ARA’s IT Staffing Clients and Partner Companies. Offers Depend on Your Interview Performance.',
      ],
      whyTitle: 'Why Learn Business Analysis with GenAI in 2026',
      why: [
        'Business Analysts Are Hired in Every Industry, from Banking to Healthcare and Retail.',
        'AI Tools Speed up Drafting and Summarising, so Analysts Who Use Them Well, and Check the Output, Work Faster.',
        'No Coding Needed: The Work Uses Communication and Analysis Skills.',
      ],
    },
    audience: [
      {
        title: 'Graduates from Any Field',
        text: 'Start an IT Career That Uses Communication and Analysis, Not Coding.',
      },
      {
        title: 'Working Professionals',
        text: 'Use Your Domain Knowledge in Banking, Healthcare or Retail as a Business Analyst.',
      },
      { title: 'Testers and Support Staff', text: 'Move from Testing or Support into Analysis Roles.' },
    ],
    outcomes: [
      'Plan Business Analysis Work and Map Stakeholders',
      'Elicit Requirements with Interviews, Workshops, Questionnaires and Observation',
      'Write BRDs, FRDs, Use Cases, User Stories and Acceptance Criteria',
      'Model Processes with BPMN and Design Wireframes in Balsamiq and Figma',
      'Work as a BA in Scrum Teams with Jira and Confluence',
      'Query Data with SQL and Build Simple Power BI Reports',
      'Use ChatGPT and Microsoft Copilot to Draft and Review Analysis Work Safely',
      'Plan UAT, Track Defects and Support Release and User Training',
    ],
    modules: [
      {
        title: 'Business Analysis Foundations',
        summary: 'The BA Role and How Projects Use It.',
        topics: [
          'The Role of a Business Analyst',
          'BABOK Guide Knowledge Areas',
          'SDLC and Project Types',
          'Stakeholders and Stakeholder Analysis',
          'BA Deliverables',
        ],
        lab: 'Write a BA Plan and a Stakeholder Map.',
      },
      {
        title: 'Elicitation and Requirements',
        summary: 'Find Out What the Business Needs.',
        topics: [
          'Interviews and Workshops',
          'Questionnaires and Observation',
          'Requirement Types',
          'BRD and FRD',
          'Prioritisation',
          'Writing Use Cases',
        ],
        lab: 'Run a Mock Stakeholder Interview and Write a BRD Section.',
      },
      {
        title: 'Modelling and Design',
        summary: 'Show Requirements Visually.',
        topics: [
          'BPMN Process Models',
          'Wireframes with Balsamiq and Figma',
          'Data Flow Diagrams',
          'Gap Analysis',
          'Business Rules',
        ],
        lab: 'Draw a BPMN Process and Wireframes.',
      },
      {
        title: 'Agile and Scrum',
        summary: 'Work as a BA in an Agile Team.',
        topics: [
          'Scrum Roles and Events',
          'User Stories and Acceptance Criteria',
          'Backlog Refinement',
          'Story Mapping',
          'Definition of Done',
          'Jira and Confluence',
        ],
        lab: 'Write User Stories and Run a Backlog Refinement Session.',
      },
      {
        title: 'Data for Analysts',
        summary: 'Use Data to Support Decisions.',
        topics: [
          'Excel Analysis',
          'SQL Basics',
          'Power BI Basics',
          'Data Requirements',
          'KPIs',
          'Data Dictionaries',
        ],
        lab: 'Query Data with SQL and Build a Simple Power BI Report.',
      },
      {
        title: 'Generative AI for Business Analysts',
        summary: 'Use AI to Work Faster, and Check Its Quality.',
        topics: [
          'ChatGPT and Microsoft Copilot for BAs',
          'Summarising Interviews',
          'Drafting User Stories and Test Cases',
          'Reviewing AI Output',
          'Data Privacy and Confidentiality',
        ],
        lab: 'Draft and Review User Stories and Test Cases with AI.',
      },
      {
        title: 'Testing and Delivery',
        summary: 'Make Sure What Is Built Meets the Need.',
        topics: [
          'Test Scenarios',
          'User Acceptance Testing (UAT)',
          'Defect Tracking',
          'Release and Change Management',
          'User Training and Training Plans',
        ],
        lab: 'Write UAT Scripts and Log Defects.',
      },
      {
        title: 'Domains and Career Readiness',
        summary: 'Apply Your Skills to Common Domains and Prepare for Interviews.',
        topics: [
          'Banking and Payments',
          'Healthcare',
          'Retail and E-Commerce',
          'ECBA Practice Questions',
          'Business Analyst Interview Questions and Mock Interviews',
        ],
        lab: 'Analyse a Banking Case Study End to End.',
      },
    ],
    tools: [
      'Jira',
      'Confluence',
      'draw.io',
      'Microsoft Visio',
      'Balsamiq',
      'Figma',
      'Excel',
      'SQL',
      'Power BI',
      'ChatGPT',
      'Microsoft Copilot',
    ],
    skills: [
      'Elicitation',
      'Requirements Documentation',
      'BPMN Modelling',
      'Wireframing',
      'Agile and Scrum',
      'User Stories',
      'SQL and Power BI Basics',
      'GenAI for Analysts',
      'UAT',
      'Domain Knowledge',
    ],
    projects: [
      {
        title: 'Loan Application Redesign',
        problem: 'A Bank’s Loan Approval Takes Too Long.',
        text: 'Analyse the Bank’s Loan Process and Redesign It with BPMN Models and User Stories.',
        result: 'A Redesigned Loan Process with BPMN Models and a Backlog of User Stories.',
        stack: ['draw.io', 'Jira', 'BPMN'],
      },
      {
        title: 'Hospital Appointment System',
        problem: 'A Hospital’s Appointment Booking Frustrates Patients.',
        text: 'Gather Requirements and Design Wireframes for a New Appointment System.',
        result: 'Requirements and Wireframes for a New Booking System.',
        stack: ['Balsamiq', 'Confluence'],
      },
      {
        title: 'AI-Assisted Requirements Pack',
        problem: 'A Team Must Deliver Requirements Fast for a New Product.',
        text: 'Use GenAI to Draft a Full Requirements Pack, Then Review and Correct It.',
        result: 'A Complete Requirements Pack, Drafted with GenAI and Checked by You.',
        stack: ['ChatGPT', 'Microsoft Copilot'],
      },
    ],
    capstone:
      'Act as the BA on a Project in Your Chosen Domain: Elicitation, Process Models, Backlog, Data Analysis and UAT, Presented to a Mock Steering Group.',
    certificationIntro:
      'IIBA and Scrum.org Run Their Own Exams, and Neither Needs Work Experience or a Set Course. This Course Prepares You for ECBA and Gives You a Start on PSPO I: You Book and Pay for Each Exam with IIBA or Scrum.org. CCBA Is a Next Step Once You Have Worked as a Business Analyst.',
    certifications: [
      {
        name: 'IIBA Entry Certificate in Business Analysis (ECBA)',
        note: 'Shows You Know Core Business Analysis Practice. No Experience or Training Hours Are Needed, and the Exam Is Taken Online. Covered by Modules 1 to 4 and 7, with Practice Questions in Module 8.',
      },
      {
        name: 'Scrum.org Professional Scrum Product Owner I (PSPO I)',
        note: 'Shows You Understand Product Ownership in Scrum. Module 4 Covers Scrum Roles, Events and Backlog Work; the Exam Goes Deeper (85% Is Needed to Pass), so Plan Extra Study; the AI Product Owner Course Prepares You for It in Full.',
      },
      {
        name: 'IIBA Certification of Capability in Business Analysis (CCBA)',
        note: 'A Next Step for Working BAs. IIBA Asks for Two to Three Years (3,750 Hours) of Business Analysis Experience in the Last Seven Years, 21 Professional Development Hours and Two References.',
      },
    ],
    roles: [
      {
        title: 'Business Analyst',
        text: 'Gathers and Documents Business Requirements.',
        level: 'Fresher to Mid',
      },
      { title: 'IT Business Analyst', text: 'Bridges Business and IT Teams.', level: 'Fresher to Mid' },
      { title: 'Product Analyst', text: 'Analyses Product Use and Requirements.', level: 'Junior to Mid' },
      { title: 'Functional Consultant', text: 'Configures Systems to Business Needs.', level: 'Mid' },
      {
        title: 'Agile Business Analyst',
        text: 'Writes User Stories and Supports Scrum Teams.',
        level: 'Junior to Mid',
      },
      { title: 'Business Systems Analyst', text: 'Analyses and Improves Business Systems.', level: 'Mid' },
    ],
    careers: {
      field: 'Business Analyst',
      salaries: [
        { role: 'Business Analyst', experience: '1+ Years', pay: '₹3 L to ₹17 L' },
        { role: 'IT Business Analyst', experience: 'Varies', pay: '₹3 L to ₹19 L' },
      ],
      salaryNote:
        'Annual Salary Ranges from AmbitionBox (Accessed November 2026). Actual Pay Depends on the Company, City, Skills and Experience.',
      path: [
        { stage: 'Start (0 to 2 Years)', roles: 'Business Analyst, IT Business Analyst' },
        { stage: 'Grow (2 to 5 Years)', roles: 'Senior BA, Product Analyst, Functional Consultant' },
        { stage: 'Lead (5+ Years)', roles: 'Lead BA, Product Owner, Business Systems Manager' },
      ],
    },
    faqs: [
      {
        q: 'What Does a Business Analyst Do Day to Day?',
        a: 'A Business Analyst Talks to Stakeholders, Writes Requirements and User Stories, Models Processes and Checks That the Delivered Work Meets the Need. In an Agile Team the BA Also Helps Refine the Backlog and Supports Testing.',
      },
      {
        q: 'What Is the Business Analyst Course Syllabus?',
        a: 'Eight Modules, Each with a Hands-on Lab: Business Analysis Foundations, Elicitation and Requirements, Modelling and Design, Agile and Scrum, Data for Analysts, Generative AI for Business Analysts, Testing and Delivery, and Domains and Career Readiness. Three Projects and a Capstone Bring Them Together.',
      },
      {
        q: 'Is This Business Analyst Course in Hyderabad Good for Freshers?',
        a: 'Yes. Graduates from Any Field Can Join, and No Coding Is Needed. The Course Starts from the BA Role Itself, and Freshers with Strong Communication and Analytical Skills Do Well. Entry Roles Include Business Analyst and IT Business Analyst.',
      },
      {
        q: 'Does Business Analysis Work Require Coding?',
        a: 'No. BA Work Is About Understanding Needs and Communicating Clearly. Basic SQL and Data Skills Help, and the Course Teaches Them, but You Do Not Write Application Code.',
      },
      {
        q: 'How Does This Business Analyst Course Use Generative AI?',
        a: 'Module 6 Teaches You to Use ChatGPT and Microsoft Copilot to Summarise Interviews and Draft User Stories and Test Cases, Then Review the Output for Accuracy. It Also Covers Data Privacy and Confidentiality, so You Know What Not to Share with an AI Tool.',
      },
      {
        q: 'Will AI Replace Business Analysts?',
        a: 'AI Speeds up Drafting and Summarising, but Businesses Still Need People to Understand Needs, Make Decisions and Get Agreement. This Course Teaches You to Use AI for the Routine Work and to Check What It Produces.',
      },
      {
        q: 'Does This Course Prepare Me for the IIBA ECBA Certification?',
        a: 'Yes. The Course Covers the Core Business Analysis Topics, and Module 8 Adds ECBA Practice Questions. IIBA Sets No Experience or Training-Hour Requirement: You Book and Pay for the Online Exam with IIBA. Its CCBA Certification Is a Next Step Once You Have Two to Three Years of BA Experience.',
      },
      {
        q: 'What Is BPMN in Business Analysis?',
        a: 'Business Process Model and Notation, a Standard Way to Draw Business Processes so Business and IT Teams Read Them the Same Way. You Draw BPMN Models in Module 3 and in the Loan Application Project.',
      },
      {
        q: 'Which Domains Does the Business Analyst Course Cover?',
        a: 'Banking and Payments, Healthcare, and Retail and E-Commerce. Module 8 Uses Case Studies from These Domains, and in the Capstone You Choose Your Own.',
      },
      {
        q: 'What Business Analyst Interview Questions Should I Prepare For?',
        a: 'Expect Questions on Elicitation Techniques, BRDs and FRDs, User Stories and Acceptance Criteria, BPMN, Scrum Events, UAT and Basic SQL, Often as a Case Study. Module 8 Covers Them and Ends with Mock Interviews.',
      },
      {
        q: 'What Can I Learn After the Business Analyst with GenAI Course?',
        a: 'You Can Specialise in a Platform with Salesforce BA or ServiceNow BA, or Move Towards Product Roles with AI Product Owner.',
      },
      {
        q: 'What Is the Business Analyst Course Fee in Hyderabad?',
        a: 'Fees Depend on the Batch and Payment Option. Call or WhatsApp +91 90100 09225 for the Current Fees, EMI Options and the Next Batch Date.',
      },
      {
        q: 'Are the Business Analyst Classes Live or Recorded?',
        a: 'Both. Classes Are Live and Instructor-Led, Online or In-Class in Hyderabad, and Every Class Is Recorded so You Can Revise or Catch up. ARA Solutions Is Based in Hyderabad.',
      },
      {
        q: 'Does the Business Analyst Course in Hyderabad Include Placement Support?',
        a: 'Yes. Alongside the Training You Get Resume and LinkedIn Help, Technical and HR Mock Interviews, and Job Referrals Through ARA’s IT Staffing Clients and Partner Companies Until You Land Your First Offer. Offers Depend on Your Interview Performance.',
      },
    ],
  },
];
