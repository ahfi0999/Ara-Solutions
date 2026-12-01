import type { Program } from '../programs';

export type AiDataCourseSlug = 'data-science' | 'data-engineering' | 'data-analytics' | 'ai-product-owner';

/** Shared by the data courses in the AI & Data track. */
const data = {
  family: 'Data',
  accent: 'violet',
  heroImage: '/images/programs/ai-ml.jpg',
} as const;

export const aiDataCourses: Program<AiDataCourseSlug>[] = [
  {
    ...data,
    slug: 'data-science',
    name: 'Data Science',
    shortName: 'Data Science',
    // From the client's page document (Nov 2026), written for the keywords chosen on 26 Nov 2026: primary
    // "data science course in hyderabad"; secondary "data scientist course", "data science training in hyderabad
    // with placement", "data science jobs for freshers". Hyderabad is the only location named. "Data analytics" and
    // "data analyst" belong to the Data Analytics page, and "data engineer vs data scientist" to Data Engineering.
    // Certifications checked on 26 Nov 2026: Microsoft DP-100 is retired; its successor is Microsoft Certified:
    // Machine Learning Operations Engineer Associate (exam AI-300). AWS is moving MLA-C01 to MLA-C02.
    h1: 'Data Science Course in Hyderabad',
    tagline: 'Turn Data into Predictions and Decisions with Python, Statistics and Machine Learning.',
    summary:
      'A Data Scientist Turns Company Data into Predictions That Drive Decisions, Such as Which Customers Will Leave or How Much Stock to Order. This Data Scientist Course Goes Beyond Cleaning Data in Notebooks: You Test a Business Question with Statistics, Build and Tune Predictive Models, Explain Them to a Manager and Deploy One as an App.',
    prerequisites:
      'Basic Maths and Logical Thinking. No Coding Experience Needed: Python Is Taught from the Essentials.',
    details: {
      mode: 'Live, Online or In-Class in Hyderabad',
      coding: 'Python Taught from the Basics',
      location: 'Hyderabad',
    },
    highlights: ['Python, SQL & Statistics', 'Machine Learning & Forecasting', 'Deploy Models as Apps'],
    about: {
      paragraphs: [
        'Our Data Science Course in Hyderabad Teaches You to Turn Business Data into Predictions and Decisions. Data Scientists Answer Questions Such as Which Customers Will Leave, How Much Stock to Order and Which Marketing Works, Using Statistics and Machine Learning.',
        'You Learn Python and SQL, Statistics, Exploratory Analysis, Supervised and Unsupervised Machine Learning, Forecasting, Model Explainability and Deployment with Streamlit and FastAPI, and You Use LLMs to Speed up Analysis. Classes Are Live and Instructor-Led, and You Finish with Three Projects, a Capstone and Certification Practice.',
      ],
      whyTitle: 'Why Learn Data Science in 2026',
      why: [
        'Companies in Many Industries, from Banking to Retail, Use Data Science to Make Decisions.',
        'Employers Look for Data Scientists Who Can Deploy Models, Not Only Build Them, and This Course Teaches Deployment.',
        'Pay Grows with Experience, as the Salary Snapshot Below Shows.',
      ],
    },
    audience: [
      {
        title: 'Graduates in Science, Maths, Engineering or Commerce',
        text: 'Start a Data Career with Strong Foundations.',
      },
      { title: 'Data & Business Analysts', text: 'Move from Reporting into Prediction.' },
      { title: 'Software Developers', text: 'Add Data Science to Your Skills.' },
    ],
    outcomes: [
      'Work with Data in Python, pandas and NumPy, and Query It with SQL',
      'Answer Business Questions with Statistics and A/B Tests',
      'Explore Data and Tell Its Story with Charts',
      'Build and Tune Regression, Classification and Tree-Based Models',
      'Segment Customers and Spot Anomalies with Unsupervised Learning',
      'Forecast Sales with ARIMA, Prophet and Machine Learning',
      'Explain Models and Use LLMs in Data Work',
      'Deploy a Model as a Streamlit App or a FastAPI Service',
    ],
    modules: [
      {
        title: 'Python for Data Science',
        summary: 'Build Your Python Base for Data Work.',
        topics: [
          'Python Essentials',
          'pandas and NumPy',
          'Data Cleaning',
          'Jupyter Notebooks',
          'Git Basics',
          'SQL for Data Science',
        ],
        lab: 'Clean and Analyse a Sales Dataset with Pandas.',
      },
      {
        title: 'Statistics & Probability',
        summary: 'Answer Business Questions with Confidence.',
        topics: [
          'Descriptive Statistics',
          'Probability',
          'Sampling',
          'Hypothesis Testing',
          'A/B Tests',
          'Confidence Intervals',
        ],
        lab: 'Run an A/B Test and Explain the Result.',
      },
      {
        title: 'Exploratory Data Analysis',
        summary: 'Explore Data and Tell Its Story with Charts.',
        topics: [
          'Visualisation with Matplotlib and Seaborn',
          'Finding Patterns',
          'Outliers and Missing Data',
          'Feature Engineering',
          'Telling a Data Story',
          'Dashboarding Basics',
        ],
        lab: 'Build an EDA Report with Charts and a Data Story.',
      },
      {
        title: 'Supervised Machine Learning',
        summary: 'Build Models That Predict Outcomes.',
        topics: [
          'Linear and Logistic Regression',
          'Decision Trees and Random Forests',
          'Gradient Boosting',
          'Cross-Validation',
          'Hyperparameter Tuning',
          'Model Fairness',
        ],
        lab: 'Train, Tune and Compare Churn Models.',
      },
      {
        title: 'Unsupervised Learning',
        summary: 'Find Groups and Patterns Without Labels.',
        topics: [
          'Clustering',
          'Customer Segmentation',
          'Dimensionality Reduction',
          'Anomaly Detection',
          'Recommendation Basics',
          'Customer Lifetime Value',
        ],
        lab: 'Segment Customers with Clustering.',
      },
      {
        title: 'Time Series & Forecasting',
        summary: 'Predict Future Values Such as Sales.',
        topics: [
          'Time Series Concepts',
          'Trend and Seasonality',
          'ARIMA and Prophet',
          'Machine Learning for Forecasting',
          'Forecast Accuracy',
        ],
        lab: 'Forecast Monthly Sales with Prophet.',
      },
      {
        title: 'AI & Deployment',
        summary: 'Use Generative AI in Data Work and Deploy Models.',
        topics: [
          'LLMs for Data Science',
          'Model Explainability',
          'Streamlit Apps',
          'APIs with FastAPI',
          'Model Monitoring and Drift',
        ],
        lab: 'Explain a Model and Deploy It as a Streamlit App.',
      },
      {
        title: 'Capstone & Career Readiness',
        summary: 'Deliver an End-to-End Project and Prepare for Interviews.',
        topics: [
          'Capstone Project',
          'GitHub Portfolio',
          'Communicating Results',
          'Certification Practice',
          'Data Science Interview Questions',
          'Mock Interviews',
        ],
        lab: 'Present Your Capstone to a Mock Business Team.',
      },
    ],
    tools: [
      'Python',
      'pandas',
      'NumPy',
      'Matplotlib',
      'Seaborn',
      'scikit-learn',
      'XGBoost',
      'Prophet',
      'SQL',
      'Streamlit',
      'FastAPI',
      'Jupyter',
      'Git',
    ],
    skills: [
      'Python and pandas',
      'Statistics and A/B Testing',
      'Data Visualisation',
      'Feature Engineering',
      'Regression and Classification',
      'Clustering',
      'Time Series Forecasting',
      'Model Explainability',
      'Streamlit Apps',
      'Business Communication',
    ],
    projects: [
      {
        title: 'Customer Churn Prediction',
        problem: 'A Telecom Company Loses Customers Without Warning.',
        text: 'Predict Which Customers Will Leave and Explain Why.',
        result: 'A Churn Model That Flags at-Risk Customers and Explains Why.',
        stack: ['scikit-learn', 'XGBoost'],
      },
      {
        title: 'Sales Forecasting',
        problem: 'Stores Run Out of Popular Products or Overstock Slow Ones.',
        text: 'Forecast Monthly Sales by Store and Product.',
        result: 'Monthly Sales Forecasts by Store and Product.',
        stack: ['Prophet', 'pandas'],
      },
      {
        title: 'Customer Segmentation App',
        problem: 'Marketing Sends the Same Offer to Every Customer.',
        text: 'Group Customers by Behaviour and Share the Results in an App.',
        result: 'Customer Segments Shared in an App Marketers Can Use.',
        stack: ['Clustering', 'Streamlit'],
      },
    ],
    capstone:
      'Solve an End-to-End Business Problem with Data: Frame the Question, Analyse, Model, Explain and Deploy, Then Present Your Recommendations.',
    certificationIntro:
      'These Are Cloud Machine Learning Certifications, Run by AWS, Microsoft and Google. You Book and Pay for Each Exam with the Provider and Sit It Online or at a Test Centre. This Course Teaches the Machine Learning Skills the Exams Build on, from Data Preparation to Deployment and Monitoring, with Certification Practice in the Final Module. The Exams Also Test Each Provider’s Own Services, Such as Amazon SageMaker AI or Azure Machine Learning and Microsoft Foundry, so Plan Extra Hands-on Practice on That Platform. Check the Exam Page for the Current Version Before You Book.',
    certifications: [
      {
        name: 'AWS Certified Machine Learning Engineer – Associate',
        note: 'Shows You Can Build, Deploy and Monitor Machine Learning on AWS. AWS Is Moving the Exam to a New Version (MLA-C02), in Beta from September 2026, and Recommends at Least a Year of Hands-on Experience with Amazon SageMaker AI.',
      },
      {
        name: 'Microsoft Certified: Machine Learning Operations Engineer Associate (AI-300)',
        note: 'Shows You Can Run Machine Learning and Generative AI in Production on Azure Machine Learning and Microsoft Foundry. It Replaced the Azure Data Scientist Associate (DP-100), Retired in June 2026.',
      },
      {
        name: 'Google Cloud Professional Machine Learning Engineer',
        note: 'A Later Step for Designing ML Systems on Google Cloud. Google Recommends 3+ Years of Industry Experience, Including a Year or More on Google Cloud.',
      },
    ],
    roles: [
      {
        title: 'Data Scientist',
        text: 'Builds Models to Answer Business Questions.',
        level: 'Junior to Mid',
      },
      { title: 'Junior Machine Learning Engineer', text: 'Builds and Deploys Models.', level: 'Junior' },
      { title: 'Data Analyst', text: 'Analyses Data and Builds Reports.', level: 'Fresher' },
      {
        title: 'Business Analytics Associate',
        text: 'Uses Data to Support Business Decisions.',
        level: 'Fresher',
      },
      { title: 'Decision Scientist', text: 'Uses Data and Experiments to Guide Strategy.', level: 'Mid' },
      { title: 'Forecasting Analyst', text: 'Builds Sales and Demand Forecasts.', level: 'Junior to Mid' },
    ],
    careers: {
      salaries: [
        { role: 'Data Scientist', experience: '1 to 8 Years', pay: '₹3.8 L to ₹27.9 L' },
        { role: 'Data Analyst', experience: '0 to 6 Years', pay: '₹2 L to ₹13.9 L' },
      ],
      salaryNote:
        'Annual Salary Ranges from AmbitionBox (Accessed November 2026). Actual Pay Depends on the Company, City, Skills and Experience.',
      path: [
        {
          stage: 'Start (0 to 2 Years)',
          roles: 'Junior Data Scientist, Data Analyst, Business Analytics Associate',
        },
        { stage: 'Grow (2 to 5 Years)', roles: 'Data Scientist, Decision Scientist' },
        { stage: 'Lead (5+ Years)', roles: 'Senior Data Scientist, Analytics Manager' },
      ],
    },
    faqs: [
      {
        q: 'What Does a Data Scientist Do?',
        a: 'A Data Scientist Uses Data, Statistics and Machine Learning to Predict Outcomes and Help a Business Decide, for Example Which Customers May Leave or How Much Stock to Order. The Work Runs from Framing the Question and Cleaning Data to Building, Explaining and Deploying a Model.',
      },
      {
        q: 'What Is the Data Science Course Syllabus?',
        a: 'Our Data Science Course in Hyderabad Has Eight Modules: Python for Data Science, Statistics and Probability, Exploratory Data Analysis, Supervised Machine Learning, Unsupervised Learning, Time Series and Forecasting, AI and Deployment, and Capstone and Career Readiness. Every Module Has a Hands-on Lab.',
      },
      {
        q: 'What Is the Eligibility for the Data Science Course?',
        a: 'The Course Suits Graduates in Science, Maths, Engineering or Commerce, Data and Business Analysts, and Software Developers. You Need Basic Maths and Logical Thinking. No Coding Experience Is Needed, Because Python Is Taught from the Start. An Advisor Can Check Whether It Suits Your Background.',
      },
      {
        q: 'Do I Need Strong Maths to Learn Data Science?',
        a: 'No. Basic Maths Is Enough to Start. The Statistics You Need Is Taught in Module 2, with the Focus on Using It to Answer Business Questions Rather Than on Proofs.',
      },
      {
        q: 'Can Freshers Get Data Science Jobs?',
        a: 'Yes, Usually Through Entry Roles. Freshers Often Start as a Data Analyst, Business Analytics Associate or Junior Data Scientist and Grow into Data Scientist Roles in 2 to 5 Years. The Three Projects and the Capstone You Build Give You Work to Show in Interviews.',
      },
      {
        q: 'Is Data Science a Good Career?',
        a: 'Companies in Many Industries Use Data Science, and Employers Look for People Who Can Also Deploy Models and Use AI, Which This Course Covers. AmbitionBox Lists Data Scientist Salaries of ₹3.8 L to ₹27.9 L a Year in India for 1 to 8 Years of Experience (November 2026).',
      },
      {
        q: 'Does the Data Science Course Include AI?',
        a: 'Yes. In Module 7 You Use LLMs to Speed up Analysis and Learn Where They Help and Where They Mislead, Alongside Model Explainability and Deployment. For Deep Learning and Generative AI Applications, See Our AI & Machine Learning Course.',
      },
      {
        q: 'Which Certifications Does This Data Science Course Prepare Me For?',
        a: 'It Builds the Machine Learning Skills Behind the AWS Certified Machine Learning Engineer – Associate and Microsoft’s Machine Learning Operations Engineer Associate (Exam AI-300, Which Replaced DP-100), with Certification Practice in the Final Module. Each Exam Also Tests Its Provider’s Own Cloud Services, so Plan Extra Practice on That Platform. You Book and Pay for Each Exam with the Provider.',
      },
      {
        q: 'What Projects Will I Build in the Data Science Course?',
        a: 'A Customer Churn Prediction Model, Monthly Sales Forecasts by Store and Product, and a Customer Segmentation App, Plus an End-to-End Capstone That You Present to a Mock Business Team.',
      },
      {
        q: 'Do Data Scientists Need SQL?',
        a: 'Yes. Most Company Data Lives in Databases, so Data Scientists Use SQL Every Day Alongside Python. SQL Is Taught in Module 1.',
      },
      {
        q: 'How Is This Different from the AI & Machine Learning Course?',
        a: 'Data Science Focuses on Statistics, Analysis, Classic Machine Learning and Forecasting for Business Problems. The AI & Machine Learning Course Goes Further into Deep Learning and Generative AI Applications.',
      },
      {
        q: 'Are the Data Science Classes Live or Recorded?',
        a: 'Both. Classes Are Live and Instructor-Led, Online or In-Class in Hyderabad, and Every Class Is Recorded so You Can Revise or Catch up. ARA Solutions Is Based in Hyderabad.',
      },
      {
        q: 'What Can I Learn After the Data Science Course?',
        a: 'AI & Machine Learning, Agentic AI Engineering or Data Engineering.',
      },
      {
        q: 'What Are the Data Science Course Fees in Hyderabad?',
        a: 'Fees Depend on the Batch and Payment Option. Call or WhatsApp +91 90100 09225 for the Current Fees, EMI Options and the Next Batch Date.',
      },
      {
        q: 'Does This Data Science Training in Hyderabad Include Placement Support?',
        a: 'Yes. It Includes Resume and LinkedIn Help, Mock Interviews and Job Referrals Through ARA’s IT Staffing Clients and Partner Companies Until You Land Your First Offer. Offers Depend on Your Interview Performance.',
      },
    ],
  },
  {
    ...data,
    slug: 'data-engineering',
    name: 'Data Engineering',
    shortName: 'Data Engineering',
    // From the client's page document (Nov 2026), written for the keywords chosen on 26 Nov 2026: primary
    // "data engineering course in hyderabad"; secondary "data engineer training", "databricks course", "data
    // engineer jobs for freshers". Hyderabad is the only location named. "Data analytics" belongs to the Data
    // Analytics page. Databricks names follow its product renames: Delta Live Tables is now Lakeflow pipelines and
    // Databricks Jobs is Lakeflow Jobs. Microsoft DP-203 is retired; DP-700 (Fabric) is a next step until the
    // trainer confirms the course teaches Microsoft Fabric.
    h1: 'Data Engineering Course in Hyderabad',
    tagline: 'Build the Pipelines and Lakehouses That Every Data and AI Team Depends On.',
    summary:
      'A Data Engineer Builds the Pipelines That Collect, Clean and Deliver Data to Analysts, Data Scientists and AI Systems. This Data Engineer Training Goes Beyond Writing SQL Queries: You Build a Lakehouse on Databricks, Orchestrate Daily Pipelines with Airflow and dbt, Stream Live Orders with Kafka and Add the Tests and Monitoring That Production Data Needs.',
    prerequisites: 'Basic Programming or SQL Helps. Python and SQL Are Covered from the Essentials Up.',
    details: {
      mode: 'Live, Online or In-Class in Hyderabad',
      coding: 'SQL and Python Taught from the Essentials',
      location: 'Hyderabad',
    },
    highlights: ['SQL, Python & PySpark', 'Databricks Lakehouse', 'Airflow, dbt & Kafka Pipelines'],
    about: {
      paragraphs: [
        'Our Data Engineering Course in Hyderabad Trains You to Build the Pipelines and Platforms That Analytics and AI Teams Depend on. Data Engineers Collect Data from Many Sources, Clean and Model It, and Deliver It Reliably to Dashboards, Data Scientists and AI Systems.',
        'You Learn Advanced SQL and Python, Data Modelling, Apache Spark with PySpark, a Databricks Lakehouse with Delta Lake and Unity Catalog, Airflow and dbt Pipelines, Kafka Streaming and Azure and AWS Data Services, with Data Quality and CI/CD. Classes Are Live and Instructor-Led, and the Course Prepares You for the Databricks Certified Data Engineer Associate Exam.',
      ],
      whyTitle: 'Why Learn Data Engineering in 2026',
      why: [
        'Every Analytics and AI Project Needs Reliable Data, and Data Engineers Deliver It.',
        'Lakehouse Platforms Such as Databricks Are Widely Used, and Employers Look for People Who Can Build on Them.',
        'A Clear Career Path, from ETL Developer to Senior Data Engineer and Data Architect.',
      ],
    },
    audience: [
      {
        title: 'Graduates with Programming Basics',
        text: 'Start a Career Building the Systems Data Teams Rely On.',
      },
      { title: 'SQL, ETL & BI Developers', text: 'Move to Modern Cloud and Lakehouse Tools.' },
      { title: 'Software Engineers', text: 'Specialise in Data Infrastructure.' },
    ],
    outcomes: [
      'Write Advanced SQL with Window Functions and Python Ingestion Scripts',
      'Design Star Schemas and Handle Slowly Changing Dimensions',
      'Process Large Datasets with PySpark and Spark SQL',
      'Build Bronze, Silver and Gold Delta Tables on Databricks',
      'Orchestrate Pipelines with Airflow, dbt and Azure Data Factory',
      'Stream Data with Kafka and Spark Structured Streaming',
      'Load and Secure Data on Azure and AWS Data Services',
      'Add Data Quality Tests, CI/CD and Monitoring to Pipelines',
    ],
    modules: [
      {
        title: 'SQL & Python for Data',
        summary: 'The Core Skills Every Data Engineer Uses Daily.',
        topics: [
          'Advanced SQL and Window Functions',
          'Python for Data',
          'Files and Formats: CSV, JSON, Parquet',
          'APIs as Data Sources',
          'Git',
          'Data Contracts',
        ],
        lab: 'Write Window-Function SQL and a Python Ingestion Script.',
      },
      {
        title: 'Data Modelling & Warehousing',
        summary: 'Design How Data Is Stored for Fast, Reliable Analysis.',
        topics: [
          'Dimensional Modelling',
          'Star and Snowflake Schemas',
          'Slowly Changing Dimensions',
          'Data Warehouses',
          'Snowflake Basics',
          'Data Vault Basics',
        ],
        lab: 'Design a Star Schema for Retail Sales.',
      },
      {
        title: 'Big Data with Spark',
        summary: 'Process Large Datasets with Apache Spark.',
        topics: [
          'Spark Architecture',
          'PySpark',
          'DataFrames and Spark SQL',
          'Transformations and Actions',
          'Partitioning',
          'Performance Tuning',
        ],
        lab: 'Process a Large Dataset with PySpark.',
      },
      {
        title: 'Lakehouse with Databricks',
        summary: 'Build a Modern Lakehouse.',
        topics: [
          'Databricks Workspace',
          'Delta Lake',
          'Medallion Architecture',
          'Unity Catalog',
          'Lakeflow Jobs',
          'Lakeflow Pipelines (Formerly Delta Live Tables)',
        ],
        lab: 'Build Bronze, Silver and Gold Delta Tables.',
      },
      {
        title: 'Pipelines & Orchestration',
        summary: 'Schedule and Manage Pipelines.',
        topics: [
          'Apache Airflow DAGs',
          'dbt Models and Tests',
          'Azure Data Factory',
          'Incremental Loads',
          'Error Handling and Retries',
          'Backfills',
        ],
        lab: 'Build an Airflow DAG and dbt Models with Tests.',
      },
      {
        title: 'Streaming',
        summary: 'Process Data as It Arrives.',
        topics: [
          'Apache Kafka Basics',
          'Producers and Consumers',
          'Spark Structured Streaming',
          'Real-Time Use Cases',
          'Late and Duplicate Data',
          'Exactly-Once Processing',
        ],
        lab: 'Stream Orders Through Kafka into a Delta Table.',
      },
      {
        title: 'Cloud Data Platforms',
        summary: 'Use the Main Cloud Data Services.',
        topics: [
          'Azure Data Services',
          'AWS Data Services: S3, Glue and Redshift',
          'Storage and Security',
          'Cost Management',
          'Choosing a Platform',
          'Infrastructure as Code Basics',
        ],
        lab: 'Load Data into a Cloud Warehouse and Secure It.',
      },
      {
        title: 'Quality, DevOps & Career Readiness',
        summary: 'Make Pipelines Production-Ready and Prepare for Interviews.',
        topics: [
          'Data Quality Tests',
          'CI/CD for Data',
          'Monitoring and Alerts',
          'On-Call Basics',
          'Certification Practice',
          'Mock Interviews',
        ],
        lab: 'Add Data Quality Tests and a CI Pipeline.',
      },
    ],
    tools: [
      'SQL',
      'Python',
      'Apache Spark',
      'Databricks',
      'Delta Lake',
      'Apache Airflow',
      'dbt',
      'Apache Kafka',
      'Azure Data Factory',
      'AWS',
      'Snowflake',
      'Git',
    ],
    skills: [
      'Advanced SQL',
      'Python for Data',
      'Data Modelling',
      'Apache Spark',
      'Databricks and Delta Lake',
      'Airflow and dbt',
      'Kafka Streaming',
      'Azure and AWS Data Services',
      'Data Quality',
      'CI/CD for Data',
    ],
    projects: [
      {
        title: 'Retail Lakehouse',
        problem: 'Retail Sales Data Sits in Many Files and Systems.',
        text: 'Build Bronze, Silver and Gold Layers for Retail Sales Data on Databricks.',
        result: 'A Lakehouse with Clean, Trusted Sales Tables.',
        stack: ['Databricks', 'Delta Lake'],
      },
      {
        title: 'Orchestrated Daily Pipeline',
        problem: 'Reports Break Because Daily Data Loads Fail Silently.',
        text: 'Load, Transform and Test Data Every Day with Airflow and Dbt.',
        result: 'Orchestrated, Tested Pipelines with Alerts.',
        stack: ['Airflow', 'dbt'],
      },
      {
        title: 'Real-Time Order Stream',
        problem: 'Managers Need Live Order Numbers, Not Yesterday’s.',
        text: 'Stream Orders Through Kafka into a Live Dashboard Table.',
        result: 'A Real-Time Order Stream Feeding a Live Table.',
        stack: ['Kafka', 'Spark Structured Streaming'],
      },
    ],
    capstone:
      'Build a Production-Style Data Platform for a Sample Company: Ingestion, Lakehouse, Orchestration, Streaming and Quality Checks, with Documentation.',
    certificationIntro:
      'Each Certification Is Run by Its Vendor. You Book and Pay for the Exam with Databricks, Microsoft or AWS and Sit It Online or at a Test Centre. None of These Exams Has a Formal Prerequisite, but Each Vendor Expects Hands-on Experience; Databricks Suggests at Least Six Months on Its Platform. This Course Prepares You for the Databricks Certified Data Engineer Associate Exam, with Certification Practice in the Final Module. Check the Exam Page for the Current Version Before You Book.',
    certifications: [
      {
        name: 'Databricks Certified Data Engineer Associate',
        note: 'Prepared in This Course Through the Spark and Databricks Modules. The Exam Covers Data Ingestion and Transformation, Lakeflow Jobs, CI/CD, and Governance and Security on Databricks.',
      },
      {
        name: 'Microsoft Certified: Fabric Data Engineer Associate (DP-700)',
        note: 'A Next Step for Microsoft Roles. The Exam Is on Microsoft Fabric and Uses SQL, PySpark and KQL; This Course Builds the SQL, PySpark and Pipeline Skills, and Fabric Needs Extra Study. The Older Azure Data Engineer Associate (DP-203) Was Retired in March 2025.',
      },
      {
        name: 'AWS Certified Data Engineer – Associate',
        note: 'A Next Step for AWS Roles. AWS Recommends 2 to 3 Years of Data Engineering Experience and 1 to 2 Years of Hands-on AWS Experience.',
      },
    ],
    roles: [
      { title: 'Data Engineer', text: 'Builds and Runs Data Pipelines.', level: 'Junior to Mid' },
      { title: 'Big Data Engineer', text: 'Processes Large Datasets with Spark.', level: 'Mid' },
      { title: 'ETL Developer', text: 'Builds Data Extraction and Loading Jobs.', level: 'Fresher to Mid' },
      {
        title: 'Analytics Engineer',
        text: 'Models Data for Analysis with dbt and SQL.',
        level: 'Junior to Mid',
      },
      { title: 'Azure Data Engineer', text: 'Builds Pipelines on Azure.', level: 'Junior to Mid' },
      { title: 'Databricks Developer', text: 'Builds Lakehouse Solutions on Databricks.', level: 'Mid' },
    ],
    careers: {
      salaries: [{ role: 'Data Engineer', experience: 'Varies', pay: '₹3.9 L to ₹22 L' }],
      salaryNote:
        'Annual Salary Range from AmbitionBox (Accessed November 2026). Actual Pay Depends on the Company, City, Skills and Experience.',
      path: [
        { stage: 'Start (0 to 2 Years)', roles: 'ETL Developer, Junior Data Engineer' },
        { stage: 'Grow (2 to 5 Years)', roles: 'Data Engineer, Azure Data Engineer, Analytics Engineer' },
        { stage: 'Lead (5+ Years)', roles: 'Senior Data Engineer, Data Architect' },
      ],
    },
    faqs: [
      {
        q: 'What Does a Data Engineer Do?',
        a: 'A Data Engineer Builds the Pipelines That Collect, Clean and Deliver Data to Analysts, Data Scientists and AI Systems, and Keeps Them Reliable with Tests and Monitoring.',
      },
      {
        q: 'What Is the Data Engineering Course Syllabus?',
        a: 'Eight Modules: SQL and Python for Data, Data Modelling and Warehousing, Big Data with Spark, Lakehouse with Databricks, Pipelines and Orchestration, Streaming, Cloud Data Platforms, and Quality, DevOps and Career Readiness. Every Module Has a Hands-on Lab.',
      },
      {
        q: 'Data Engineer vs Data Scientist: What Is the Difference?',
        a: 'Data Engineers Build the Systems That Collect and Prepare Data. Data Scientists Use That Data to Build Models and Predictions. If You Enjoy Building and Automating, Data Engineering Is a Good Fit; If You Prefer Statistics and Modelling, See Our Data Science Course.',
      },
      {
        q: 'Can Freshers Get Data Engineer Jobs?',
        a: 'Yes, Usually Through Entry Roles Such as ETL Developer or Junior Data Engineer, Which Suit Graduates with Programming Basics. SQL, PySpark and the Projects You Build in This Course Make Your Profile Stronger.',
      },
      {
        q: 'Does the Data Engineering Course Teach PySpark?',
        a: 'Yes. Module 3 Teaches Apache Spark with PySpark: DataFrames, Spark SQL, Transformations and Actions, Partitioning and Performance Tuning. You Use PySpark Again on Databricks and for Streaming.',
      },
      {
        q: 'Does the Course Include Databricks Training?',
        a: 'Yes. Module 4 Is a Databricks Lakehouse Module: The Workspace, Delta Lake, the Medallion Architecture, Unity Catalog, Lakeflow Jobs and Lakeflow Pipelines (Formerly Delta Live Tables). The Retail Lakehouse Project Is Built on Databricks.',
      },
      {
        q: 'Does This Course Prepare Me for the Databricks Certified Data Engineer Associate Certification?',
        a: 'Yes. The Spark and Databricks Modules Cover What the Databricks Certified Data Engineer Associate Exam Tests, and Module 8 Includes Certification Practice. You Register and Pay for the Exam with Databricks. There Is No Formal Prerequisite, but Databricks Recommends at Least Six Months of Hands-on Experience.',
      },
      {
        q: 'Which Cloud Does the Data Engineering Course Use?',
        a: 'Azure and AWS: Azure Data Factory and Azure Data Services, and AWS S3, Glue and Redshift, with Databricks and Snowflake on Top. The Core Skills (SQL, Spark and Airflow) Work on Any Cloud.',
      },
      {
        q: 'Do I Need to Know Python for Data Engineering?',
        a: 'Basic Programming or SQL Helps. Python and SQL Are Taught from the Essentials up in Module 1.',
      },
      {
        q: 'What Is a Lakehouse?',
        a: 'A Data Platform That Combines a Data Lake’s Low-Cost Storage with a Warehouse’s Reliability, Such as Databricks with Delta Lake.',
      },
      {
        q: 'What Is Apache Airflow?',
        a: 'An Open-Source Tool for Scheduling and Monitoring Data Pipelines. Each Pipeline Is Written in Python as a DAG, a Set of Tasks and the Order They Run In.',
      },
      {
        q: 'Is Data Engineering a Good Career?',
        a: 'Every Analytics and AI Project Needs Reliable Data, so Data Engineers Are Hired Across Industries. AmbitionBox Lists Data Engineer Salaries of ₹3.9 L to ₹22 L a Year in India (November 2026), and the Path Leads to Senior Data Engineer and Data Architect Roles.',
      },
      {
        q: 'What Can I Learn After the Data Engineering Course?',
        a: 'Data Science, AI & Machine Learning, or a Cloud Certification Such as the AWS Certified Data Engineer – Associate.',
      },
      {
        q: 'What Are the Data Engineering Course Fees in Hyderabad?',
        a: 'Fees Depend on the Batch and Payment Option. Call or WhatsApp +91 90100 09225 for the Current Fees, EMI Options and the Next Batch Date.',
      },
      {
        q: 'Are the Data Engineering Classes Live or Recorded?',
        a: 'Both. Classes Are Live and Instructor-Led, Online or In-Class in Hyderabad, and Every Class Is Recorded so You Can Revise or Catch up. ARA Solutions Is Based in Hyderabad.',
      },
      {
        q: 'Does the Data Engineering Course in Hyderabad Include Placement Support?',
        a: 'Yes. It Includes Resume and LinkedIn Help, Mock Interviews and Job Referrals Through ARA’s IT Staffing Clients and Partner Companies Until You Land Your First Offer. Offers Depend on Your Interview Performance.',
      },
    ],
  },
  {
    ...data,
    slug: 'data-analytics',
    name: 'Data Analytics',
    shortName: 'Data Analytics',
    // From the client's page document (Nov 2026), written for the keywords chosen on 26 Nov 2026:
    // primary "data analytics course in hyderabad"; secondary "data analyst course with placement",
    // "power bi course in hyderabad", "pl-300 certification". Hyderabad is the only location named.
    h1: 'Data Analytics Course in Hyderabad',
    tagline: 'Turn Raw Data into Dashboards and Decisions with Excel, SQL, Power BI and Tableau.',
    summary:
      'A Data Analyst Turns Raw Business Data into the Dashboards and Answers Managers Use to Decide What to Do Next. This Data Analytics Course Goes Beyond Tool Features: You Clean Messy Data, Query It with SQL, Build Power BI and Tableau Dashboards and Present a Clear Recommendation from Them.',
    prerequisites: 'No Coding Experience Needed. Basic Excel Helps.',
    details: {
      mode: 'Live, Online or In-Class in Hyderabad',
      coding: 'No Prior Coding Needed; SQL and Python Are Taught from Scratch',
      location: 'Hyderabad',
    },
    highlights: ['Excel, SQL & Power BI', 'Tableau & Python for Analysts', 'PL-300 Certification Prep'],
    about: {
      paragraphs: [
        'Our Data Analytics Course in Hyderabad Is a Practical Way into a Data Career, with No Coding Background Needed. Data Analysts Turn Raw Business Data into Dashboards and Answers That Managers Use to Decide What to Do Next.',
        'You Learn Excel and Power Query, SQL, Statistics, Power BI with DAX, Tableau, Python for Analysts and AI Tools Such as Copilot, and Finish by Presenting a Data Story. If You Came Looking for a Power BI Course in Hyderabad, Power BI Has a Full Module, from Data Modelling and DAX to the Power BI Service and Row-Level Security. Classes Are Live and Instructor-Led, and the Course Prepares You for Microsoft’s PL-300 Exam for the Power BI Data Analyst Associate Certification.',
      ],
      whyTitle: 'Why Learn Data Analytics in 2026',
      why: [
        'Companies of Every Size, from Startups to Banks, Need People Who Can Turn Their Data into Decisions.',
        'Many Data Analyst Job Posts Ask for the Same Core Skills: Excel, SQL and Power BI.',
        'A Practical Start: No Coding Background Needed, with Clear Entry Roles for Freshers.',
      ],
    },
    audience: [
      { title: 'Freshers from Any Degree', text: 'Start a Data Career with No Coding Background.' },
      { title: 'Excel & MIS Professionals', text: 'Move up from Spreadsheets to SQL, Power BI and Tableau.' },
      { title: 'Business Professionals', text: 'Use Data to Make Better Decisions in Your Current Role.' },
    ],
    outcomes: [
      'Clean and Summarise Data in Excel with Power Query and PivotTables',
      'Query Databases with SQL, from Joins to Window Functions',
      'Use Basic Statistics to Test Whether a Change in the Numbers Is Real',
      'Model Data, Write DAX Measures and Publish Secure Reports in Power BI',
      'Build Interactive Dashboards in Tableau',
      'Automate a Weekly Report with Python and pandas',
      'Use Copilot and LLMs to Speed up Analysis, and Check Their Answers',
      'Present a Dashboard and a Clear Recommendation to Managers',
      'Prepare for the Microsoft PL-300 Exam',
    ],
    modules: [
      {
        title: 'Excel for Analysis',
        summary: 'Master the Analyst’s Everyday Tool.',
        topics: [
          'Formulas and Lookups',
          'PivotTables',
          'Power Query',
          'Charts',
          'Data Cleaning',
          'Excel Dashboards',
        ],
        lab: 'Clean a Messy Dataset with Power Query.',
      },
      {
        title: 'SQL for Data Analysis',
        summary: 'Pull and Shape Data from Databases Yourself.',
        topics: [
          'SELECT and Filtering',
          'Joins',
          'GROUP BY and Aggregates',
          'Subqueries and CTEs',
          'Window Functions',
          'Query Performance',
        ],
        lab: 'Write SQL Queries with Joins and Window Functions.',
      },
      {
        title: 'Statistics for Analysts',
        summary: 'Use Statistics to Answer Questions Correctly.',
        topics: [
          'Averages and Spread',
          'Distributions',
          'Correlation',
          'Hypothesis Testing Basics',
          'Common Statistics and Chart Mistakes',
        ],
        lab: 'Test Whether a Change in Sales Is Significant.',
      },
      {
        title: 'Power BI',
        summary: 'Build Interactive Reports in Microsoft Power BI.',
        topics: [
          'Data Modelling',
          'DAX Measures',
          'Visuals and Interactions',
          'Publishing and Sharing in the Power BI Service',
          'Row-Level Security',
        ],
        lab: 'Build a Power BI Report with DAX Measures.',
      },
      {
        title: 'Tableau',
        summary: 'Build Dashboards in Tableau.',
        topics: [
          'Connecting to Data',
          'Calculated Fields and Tableau Calculations',
          'Dashboards',
          'Parameters and Filters',
          'Publishing to Tableau Public',
        ],
        lab: 'Build an Interactive Tableau Dashboard.',
      },
      {
        title: 'Python for Analysts',
        summary: 'Analyse Larger Datasets with Python.',
        topics: ['Python Basics', 'pandas', 'Charts in Python', 'Automating Reports', 'Working in Notebooks'],
        lab: 'Automate a Weekly Report with Python.',
      },
      {
        title: 'AI for Analysts',
        summary: 'Use AI to Speed up Analysis, Safely.',
        topics: [
          'Copilot in Power BI and Excel',
          'LLMs for SQL and Summaries',
          'Prompting for Analysis',
          'Checking AI Output',
          'AI and Data Privacy',
        ],
        lab: 'Use Copilot to Draft and Check an Analysis.',
      },
      {
        title: 'Storytelling & Career Readiness',
        summary: 'Present Insights and Prepare for Interviews.',
        topics: [
          'Data Storytelling',
          'Presenting to Managers',
          'PL-300 Exam Practice',
          'Analyst Interview Questions and Case Studies',
          'Mock Interviews',
        ],
        lab: 'Present a Dashboard and a Recommendation.',
      },
    ],
    tools: [
      'Excel',
      'Power Query',
      'SQL',
      'Power BI',
      'DAX',
      'Tableau',
      'Tableau Public',
      'Python',
      'pandas',
      'Copilot in Power BI and Excel',
    ],
    skills: [
      'Excel and Power Query',
      'SQL',
      'Statistics',
      'Power BI and DAX',
      'Tableau',
      'Python and pandas',
      'Copilot for Analysis',
      'Data Cleaning',
      'Dashboard Design',
      'Data Storytelling',
    ],
    projects: [
      {
        title: 'Sales Performance Dashboard',
        problem: 'Leaders Cannot See Sales Performance by Region and Product.',
        text: 'Build a Power BI Dashboard That Tracks Sales by Region and Product, with DAX Measures.',
        result: 'A Power BI Dashboard Leaders Can Review Every Week.',
        stack: ['Power BI', 'DAX'],
      },
      {
        title: 'HR Attrition Analysis',
        problem: 'HR Does Not Know Why People Are Leaving.',
        text: 'Analyse Why Employees Leave and Recommend Actions.',
        result: 'An Attrition Analysis with Clear Actions for HR.',
        stack: ['SQL', 'Excel'],
      },
      {
        title: 'E-Commerce Story in Tableau',
        problem: 'An Online Store Needs to Understand Its Customers.',
        text: 'Tell a Customer Story with an Interactive Tableau Dashboard.',
        result: 'An Interactive Tableau Story of Customer Behaviour.',
        stack: ['Tableau'],
      },
    ],
    capstone:
      'Answer a Real Business Question End to End: Clean the Data, Analyse It, Build a Dashboard and Present a Recommendation.',
    certificationIntro:
      'Microsoft and Salesforce, Which Owns Tableau, Run Their Own Exams, and You Register and Pay for Each Exam with Them. PL-300 Is Booked Through Microsoft Learn and Taken with Pearson VUE, Online or at a Test Centre; It Has No Prerequisites, and You Renew the Certification Every Year with a Free Online Assessment on Microsoft Learn. The Tableau Exam Is Booked Through Salesforce’s Trailhead Site and Has No Prerequisites, Though Salesforce Recommends Hands-on Tableau Experience First. Check the Exam Page for the Current Rules Before You Book. This Course Prepares You for PL-300.',
    certifications: [
      {
        name: 'Microsoft Certified: Power BI Data Analyst Associate (PL-300)',
        note: 'Prepared in This Course: Power BI in Module 4, Copilot in Module 7 and PL-300 Practice in Module 8. Shows You Can Prepare, Model, Visualise and Analyse Data, and Manage and Secure Power BI.',
      },
      {
        name: 'Salesforce Certified Tableau Data Analyst',
        note: 'Module 5 Covers the Tableau Skills This Exam Builds on. Salesforce Recommends at Least Six Months of Hands-on Tableau Experience, Including Tableau Prep and Tableau Server or Tableau Cloud, so Plan Extra Practice Before You Book.',
      },
      {
        name: 'Google Data Analytics Professional Certificate',
        note: 'An Optional Extra, Separate from This Course: Google’s Self-Paced Online Certificate on Coursera, Earned by Completing Google’s Own Courses Rather Than by One Exam.',
      },
    ],
    roles: [
      { title: 'Data Analyst', text: 'Analyses Data and Builds Reports.', level: 'Fresher to Mid' },
      {
        title: 'Business Intelligence Analyst',
        text: 'Builds Dashboards for Decision Makers.',
        level: 'Junior to Mid',
      },
      { title: 'Power BI Developer', text: 'Builds Power BI Models and Reports.', level: 'Junior to Mid' },
      { title: 'MIS Analyst', text: 'Prepares Regular Business Reports.', level: 'Fresher' },
      { title: 'Tableau Developer', text: 'Builds Tableau Dashboards.', level: 'Junior to Mid' },
      { title: 'Reporting Analyst', text: 'Delivers Recurring Reports and KPIs.', level: 'Fresher' },
      {
        title: 'Business Analyst (Data)',
        text: 'Uses Data to Improve Business Processes.',
        level: 'Junior to Mid',
      },
    ],
    careers: {
      salaries: [{ role: 'Data Analyst', experience: '0 to 6 Years', pay: '₹2 L to ₹13.9 L' }],
      salaryNote:
        'Annual Salary Range from AmbitionBox (Accessed November 2026). Actual Pay Depends on the Company, City, Skills and Experience.',
      path: [
        { stage: 'Start (0 to 2 Years)', roles: 'Data Analyst, MIS Analyst, Reporting Analyst' },
        { stage: 'Grow (2 to 5 Years)', roles: 'BI Analyst, Power BI Developer' },
        { stage: 'Lead (5+ Years)', roles: 'Analytics Lead, BI Manager' },
      ],
    },
    faqs: [
      {
        q: 'What Does a Data Analyst Do?',
        a: 'A Data Analyst Collects, Cleans and Analyses Business Data, Then Builds Reports and Dashboards That Answer Questions Such as Which Products Are Growing or Why Customers Leave. Managers Use Those Answers to Decide What to Do Next.',
      },
      {
        q: 'What Is the Data Analytics Course Syllabus?',
        a: 'Eight Modules: Excel for Analysis, SQL for Data Analysis, Statistics for Analysts, Power BI, Tableau, Python for Analysts, AI for Analysts, and Storytelling and Career Readiness. Every Module Has a Hands-on Lab, and You Build Three Projects and a Capstone.',
      },
      {
        q: 'Does Data Analytics Require Coding?',
        a: 'You Do Not Need Any Coding Experience to Join. Excel, Power BI and Tableau Need No Code, and the SQL and Python You Use Are Taught from Scratch.',
      },
      {
        q: 'Data Analytics or Data Science: Which Is Right for Me?',
        a: 'Analytics Explains What Happened, with Reports and Dashboards. Data Science Predicts What Will Happen, with Models. Analytics Is a Quicker Start, and Many Analysts Move into Data Science Later.',
      },
      {
        q: 'Power BI or Tableau: Which Should I Learn?',
        a: 'Both Are Taught, so You Can Apply for Roles That Ask for Either. Power BI Works Closely with Excel and Other Microsoft Tools. Tableau Is Known for Visual Analysis, and Tableau Public Lets You Share Dashboards in a Free Online Portfolio.',
      },
      {
        q: 'What Is DAX?',
        a: 'Data Analysis Expressions, the Formula Language Used in Power BI to Build Measures Such as Sales Growth or Year-to-Date Totals.',
      },
      {
        q: 'Does This Course Prepare Me for the PL-300 Certification?',
        a: 'Yes. PL-300 Is Microsoft’s Exam for the Microsoft Certified: Power BI Data Analyst Associate Certification. The Course Covers the Areas It Tests, Including Copilot in Power BI, and Module 8 Includes PL-300 Practice. You Book and Pay for the Exam with Microsoft. The Tableau Module Also Covers the Skills Behind the Salesforce Certified Tableau Data Analyst Exam, Which Needs More Hands-on Practice After the Course.',
      },
      {
        q: 'Will I Use AI in This Course?',
        a: 'Yes. You Use Copilot in Power BI and Excel, and LLMs to Draft SQL and Summaries, and You Learn to Check Their Answers and Keep Private Data Safe.',
      },
      {
        q: 'What Projects Will I Build in the Data Analytics Course?',
        a: 'A Power BI Sales Performance Dashboard, an HR Attrition Analysis and an E-Commerce Customer Story in Tableau, Plus a Capstone Where You Answer a Real Business Question End to End.',
      },
      {
        q: 'Can Freshers Get Data Analyst Jobs?',
        a: 'Yes. Entry Roles Such as Data Analyst, MIS Analyst and Reporting Analyst Suit Freshers, and No Coding Background Is Needed to Start. Your Projects, a Tableau Public Portfolio and the PL-300 Certification Make Your Profile Stronger.',
      },
      {
        q: 'Is Data Analytics a Good Career?',
        a: 'Businesses in Every Industry Use Data to Make Decisions, so Analysts Work in Many Sectors. AmbitionBox Lists Data Analyst Salaries of ₹2 L to ₹13.9 L a Year in India for 0 to 6 Years of Experience (November 2026). From Analyst Roles You Can Grow into BI, Power BI Development or Analytics Leadership.',
      },
      {
        q: 'Is Power BI Enough to Get a Data Analyst Job?',
        a: 'Power BI with SQL and Excel Covers the Core of Many Analyst Job Posts, and This Course Teaches All Three, Plus Tableau and Python.',
      },
      {
        q: 'What Can I Learn After the Data Analytics Course?',
        a: 'Data Science to Build Predictive Models, Data Engineering to Build Data Pipelines, or AI Product Owner to Lead AI Products.',
      },
      {
        q: 'Are the Data Analytics Classes Live or Recorded?',
        a: 'Both. Classes Are Live and Instructor-Led, Online or In-Class in Hyderabad, and Every Class Is Recorded so You Can Revise or Catch up. ARA Solutions Is Based in Hyderabad.',
      },
      {
        q: 'What Is the Data Analytics Course Fee in Hyderabad?',
        a: 'Fees Depend on the Batch and Payment Option. Call or WhatsApp +91 90100 09225 for the Current Fees, EMI Options and the Next Batch Date.',
      },
      {
        q: 'Is This a Data Analyst Course with Placement Support?',
        a: 'Yes. It Includes Resume and LinkedIn Help, Mock Interviews and Job Referrals Through ARA’s IT Staffing Clients and Partner Companies Until You Land Your First Offer. Offers Depend on Your Interview Performance.',
      },
    ],
  },
  {
    slug: 'ai-product-owner',
    family: 'AI',
    accent: 'rose',
    heroImage: '/images/programs/agentic-ai.jpg',
    name: 'AI Product Owner',
    shortName: 'AI Product Owner',
    // From the client's page document (Nov 2026), written for the keywords chosen on 26 Nov 2026:
    // primary "ai product owner course"; secondary "ai product owner certification", "ai product manager
    // course in hyderabad", "product owner training in hyderabad". Hyderabad is the only location named.
    h1: 'AI Product Owner Course in Hyderabad',
    tagline: 'Decide Which AI Features to Build, How to Measure Them and How to Ship Them Responsibly.',
    summary:
      'An AI Product Owner Decides Which AI Features a Team Builds, Why They Matter and How Success Is Measured. This AI Product Owner Course Goes Beyond Buzzwords: You Find Real AI Use Cases, Write Backlogs an AI Team Can Build, Test a Clickable Prototype with Users and Set the Metrics and Guardrails for Release.',
    prerequisites:
      'No Coding Needed. Experience as a Business Analyst, Product Owner, Project Manager or in a Business Role Helps.',
    details: {
      mode: 'Live, Online or In-Class in Hyderabad',
      coding: 'No Coding Needed',
      location: 'Hyderabad',
    },
    highlights: [
      'AI Use Cases & Backlogs',
      'Prototypes, Metrics & Responsible AI',
      'PSPO I & PSPO-AI Essentials Prep',
    ],
    about: {
      paragraphs: [
        'Our AI Product Owner Course in Hyderabad Prepares Business Analysts, Product Owners and Project Managers to Lead AI Products. AI Product Owners Decide Which AI Features to Build, How to Measure Them and How to Release Them Responsibly.',
        'You Learn How AI and LLMs Work in Plain Terms, Product Ownership with Scrum, AI Use-Case Discovery, Backlogs for AI Features, No-Code Prototyping, AI Metrics and Responsible AI. If You Are Looking for Product Owner Training in Hyderabad, Module 2 Teaches the Product Owner Role in Scrum from the Start. Classes Are Live and Instructor-Led, and the Course Prepares You for Two Scrum.org Certifications: PSPO I and PSPO-AI Essentials.',
      ],
      whyTitle: 'Why Learn AI Product Ownership in 2026',
      why: [
        'Many Companies Are Adding AI Features and Need People Who Can Decide What to Build.',
        'Business Analysis, Product and Project Skills Transfer Directly into AI Product Roles.',
        'No Coding Needed: You Decide What to Build, and Engineers Build It.',
      ],
    },
    audience: [
      {
        title: 'Business Analysts & Product Owners',
        text: 'Lead AI Products and Features with Skills You Already Use.',
      },
      { title: 'Project Managers', text: 'Move into Product Roles on AI Teams.' },
      { title: 'Domain Experts', text: 'Use Your Industry Knowledge to Shape AI Products.' },
    ],
    outcomes: [
      'Explain How AI, Machine Learning and LLMs Work, and Where They Fail',
      'Write a Product Goal and Order a Product Backlog in Scrum',
      'Find and Score AI Use Cases on Value, Feasibility and Data Readiness',
      'Build a Business Case and Decide Whether to Build, Buy or Partner',
      'Write User Stories and Acceptance Criteria for AI Features, with Evaluation Criteria',
      'Prototype an AI Feature and Test It with Users',
      'Set Product, Quality, Cost and Guardrail Metrics for an AI Feature',
      'Check an AI Feature for Bias, Privacy, Security and Human Oversight',
      'Prepare for the Scrum.org PSPO I and PSPO-AI Essentials Assessments',
    ],
    modules: [
      {
        title: 'AI for Product People',
        summary: 'Understand AI Well Enough to Make Product Decisions.',
        topics: [
          'AI, Machine Learning and LLMs in Plain Business Terms',
          'What AI Can and Cannot Do',
          'Costs and Limits of AI Features',
          'AI Product Examples',
          'Working with AI Engineers',
        ],
        lab: 'Explain an AI Feature’s Limits to a Mock Stakeholder.',
      },
      {
        title: 'Product Ownership with Scrum',
        summary: 'The Product Owner Role, from Product Goal to Sprint Review.',
        topics: [
          'The Scrum Framework',
          'Product Goal and Vision',
          'Product Backlog Management',
          'Stakeholder Mapping and Management',
          'Sprint Reviews',
        ],
        lab: 'Write a Product Goal and Order a Backlog.',
      },
      {
        title: 'AI Opportunity Discovery',
        summary: 'Find Where AI Adds Value.',
        topics: [
          'Use-Case Discovery',
          'Value Versus Feasibility',
          'Data Readiness',
          'Build, Buy or Partner',
          'Business Cases',
          'Cost Estimation',
        ],
        lab: 'Score 10 AI Use Cases on Value and Feasibility.',
      },
      {
        title: 'Backlogs for AI Features',
        summary: 'Write Work an AI Team Can Build.',
        topics: [
          'User Stories for AI Features',
          'Acceptance Criteria for Uncertain Outputs, Down to Prompt Level',
          'Evaluation Criteria',
          'Data Requirements',
          'Release Planning',
        ],
        lab: 'Write AI User Stories with Evaluation Criteria.',
      },
      {
        title: 'Prototyping & AI UX',
        summary: 'Test AI Ideas Quickly with Users.',
        topics: [
          'No-Code AI Builders',
          'Clickable Prototypes in Figma',
          'Designing for AI Errors',
          'Human-in-the-Loop Design',
          'User Testing and Iteration',
        ],
        lab: 'Build a Clickable AI Prototype and Test It with Two Users.',
      },
      {
        title: 'Measuring AI Products',
        summary: 'Know Whether an AI Feature Works and Is Worth It.',
        topics: [
          'Product Metrics and Adoption',
          'AI Quality Evaluation',
          'Experiments and A/B Tests',
          'Cost per Outcome',
          'Guardrail Metrics',
        ],
        lab: 'Define the Metrics for an AI Feature.',
      },
      {
        title: 'Responsible AI & Governance',
        summary: 'Ship AI Safely.',
        topics: [
          'Bias and Fairness',
          'Privacy and Security',
          'AI Regulation Basics',
          'Human Oversight',
          'Governance Checklists',
        ],
        lab: 'Complete a Responsible AI Checklist for a Feature.',
      },
      {
        title: 'Capstone & Career Readiness',
        summary: 'Present an AI Product Plan and Prepare for PSPO and Interviews.',
        topics: [
          'Capstone Pitch and Product Storytelling',
          'PSPO I and PSPO-AI Essentials Practice',
          'Product Interview Questions',
          'Portfolio',
          'Mock Interviews',
        ],
        lab: 'Pitch Your AI Product to a Mock Leadership Team.',
      },
    ],
    tools: [
      'Jira',
      'Confluence',
      'Miro',
      'Figma',
      'ChatGPT',
      'Claude',
      'Gemini',
      'No-Code AI Builders',
      'Excel',
    ],
    skills: [
      'AI and LLM Fundamentals',
      'Scrum Product Ownership',
      'Use-Case Discovery',
      'AI Backlog Writing',
      'Prototyping',
      'AI Metrics',
      'Experimentation',
      'Responsible AI',
      'Stakeholder Management',
      'Product Pitching',
    ],
    projects: [
      {
        title: 'AI Support Assistant',
        problem: 'A Support Team Wants AI but Does Not Know Where to Start.',
        text: 'Define the Product, Backlog and Metrics for an AI Support Assistant.',
        result: 'A Product Plan, Backlog and Metrics for the Assistant.',
        stack: ['Jira', 'Miro'],
      },
      {
        title: 'Use-Case Portfolio',
        problem: 'Leadership Has Many AI Ideas but No Priorities.',
        text: 'Find and Rank 10 AI Use Cases for a Company, with Business Cases.',
        result: 'A Ranked AI Use-Case Portfolio with Business Cases.',
        stack: ['Miro', 'Excel'],
      },
      {
        title: 'Clickable AI Prototype',
        problem: 'An AI Idea Needs User Validation Before Engineers Spend Time on It.',
        text: 'Prototype an AI Feature and Test It with Users.',
        result: 'A Tested Clickable Prototype with User Feedback.',
        stack: ['Figma', 'No-Code AI Builder'],
      },
    ],
    capstone:
      'Take an AI Product from Idea to Release Plan: Discovery, Backlog, Prototype, Metrics and Governance, Pitched to a Mock Leadership Team.',
    certificationIntro:
      'Scrum.org Runs Its Own Online Assessments. You Buy Each Assessment on Scrum.org and Take It Online; Scrum.org Recommends a Course but Does Not Require One, and Its Certifications Do Not Expire. PSPO I Has 80 Questions and PSPO-AI Essentials Has 40, Each in 60 Minutes, and Both Need 85% to Pass. The Assessment Fees Are Paid to Scrum.org. Check the Assessment Pages on Scrum.org for the Current Rules Before You Buy. This Course Prepares You for Both.',
    certifications: [
      {
        name: 'Scrum.org Professional Scrum Product Owner I (PSPO I)',
        note: 'Prepared in This Course, with Product Ownership in Module 2 and PSPO Practice in Module 8. Shows You Understand the Product Owner’s Accountability in Scrum.',
      },
      {
        name: 'Scrum.org Professional Scrum Product Owner – AI Essentials (PSPO-AI Essentials)',
        note: 'Prepared in This Course Through the AI Modules. Scrum.org’s Assessment Covers AI Basics, AI Security and Ethics, and AI in Product Ownership.',
      },
      {
        name: 'AI-Empowered SAFe Product Owner/Product Manager (POPM)',
        note: 'A Next Step If Your Company Uses SAFe, the Scaled Agile Framework. Scaled Agile Runs This Certification, and This Course Does Not Teach SAFe.',
      },
    ],
    roles: [
      { title: 'AI Product Owner', text: 'Owns the Backlog for an AI Product Team.', level: 'Mid' },
      {
        title: 'AI Product Manager',
        text: 'Sets Strategy and Roadmap for AI Products.',
        level: 'Mid to Senior',
      },
      {
        title: 'AI Business Analyst',
        text: 'Gathers Requirements for AI Solutions.',
        level: 'Junior to Mid',
      },
      { title: 'AI Transformation Consultant', text: 'Helps Companies Adopt AI.', level: 'Experienced' },
      { title: 'Product Owner', text: 'Owns the Backlog for a Product Team.', level: 'Mid' },
      { title: 'Digital Product Manager', text: 'Manages Digital Products End to End.', level: 'Mid' },
    ],
    faqs: [
      {
        q: 'What Does an AI Product Owner Do?',
        a: 'An AI Product Owner Decides Which AI Features to Build, Writes and Orders the Backlog, Sets the Metrics and Guardrails, and Works with Engineers, Data Scientists and Stakeholders to Release Them.',
      },
      {
        q: 'Does an AI Product Owner Need to Code?',
        a: 'No. Product Owners Decide What to Build and Why; Engineers Build It. This Course Teaches Enough About How AI Works to Make Good Product Decisions and Talk with Engineers, Without Writing Code.',
      },
      {
        q: 'Who Is This AI Product Owner Course For?',
        a: 'Business Analysts, Product Owners, Project Managers and Domain Experts Moving into AI. If You Are New to Scrum, Module 2 Teaches the Product Owner Role from the Start. Freshers Can Ask an Advisor Whether the Course Suits Their Background.',
      },
      {
        q: 'How Is AI Product Ownership Different?',
        a: 'AI Outputs Are Uncertain, so You Define Evaluation Criteria, Data Needs and Guardrails, Not Just Features.',
      },
      {
        q: 'AI Product Owner vs AI Product Manager: What Is the Difference?',
        a: 'In Scrum, the Product Owner Is Accountable for the Product Backlog and for the Value the Team Delivers. A Product Manager Usually Owns Strategy, Roadmap and Market Fit, Often Across Several Products. In Many Companies One Person Does Both. This Course Teaches the Product Owner Role and the AI Product Skills Both Jobs Need, so It Also Suits People Looking for an AI Product Manager Course in Hyderabad.',
      },
      {
        q: 'Can a Business Analyst Become a Product Owner?',
        a: 'Yes, and It Is a Common Move. Business Analysts Already Gather Requirements and Write User Stories; Product Owners Also Order the Backlog and Decide What to Build. You Typically Start as an AI Business Analyst or Product Owner, Grow into an AI Product Owner or AI Product Manager Role in 2 to 5 Years, and Can Move into Roles Such as Head of AI Products or AI Transformation Lead After 5 Years or More.',
      },
      {
        q: 'Which AI Product Owner Certification Does This Course Prepare Me For?',
        a: 'Scrum.org’s Professional Scrum Product Owner – AI Essentials (PSPO-AI Essentials), Alongside PSPO I. PSPO-AI Essentials Shows You Understand How to Use AI in Product Ownership Responsibly, and It Adds Most Value Next to PSPO I and Real Product Experience. If Your Company Uses SAFe, Scaled Agile’s AI-Empowered SAFe Product Owner/Product Manager (POPM) Is a Next Step. You Buy Each Assessment from the Issuer.',
      },
      {
        q: 'What Is the PSPO Certification?',
        a: 'Professional Scrum Product Owner I (PSPO I) Is Scrum.org’s Product Owner Certification: A 60-Minute Online Assessment of 80 Questions with an 85% Pass Mark. No Course Is Required, and the Certification Does Not Expire. Scrum Alliance’s CSPO Is a Different Certification: You Earn It by Attending a CSPO Course with a Scrum Alliance Trainer, and You Renew It Every Two Years.',
      },
      {
        q: 'What Is Responsible AI?',
        a: 'Building AI That Is Fair, Private, Secure and Overseen by People. In Module 7 You Apply a Responsible AI Checklist to a Real Feature.',
      },
      {
        q: 'Which AI Tools Will I Use?',
        a: 'ChatGPT, Claude, Gemini and No-Code AI Builders, Plus Jira, Figma and Miro.',
      },
      {
        q: 'What Projects Will I Build in the AI Product Owner Course?',
        a: 'An AI Support Assistant Plan, a Ranked AI Use-Case Portfolio and a Clickable AI Prototype, Plus a Capstone That Takes an AI Product from Idea to Release Plan.',
      },
      {
        q: 'What Are Common AI Product Owner Interview Questions?',
        a: 'Expect Questions on Ordering a Backlog, Writing Acceptance Criteria for Uncertain AI Outputs, Measuring an AI Feature and Handling AI Risk. Module 8 Covers Product Interview Questions and a Mock Interview, and Your Capstone Pitch Gives You a Real Example to Talk About.',
      },
      {
        q: 'Is the AI Product Owner Role in Demand?',
        a: 'Companies Building AI Features Need People Who Can Connect Business Value to What Engineers Build, and That Is the AI Product Owner’s Job.',
      },
      {
        q: 'What Can I Learn After This Course?',
        a: 'Agentic AI Engineering for a Deeper Technical View of AI Agents, or Business Analyst with GenAI.',
      },
      {
        q: 'Are the AI Product Owner Classes Live or Recorded?',
        a: 'Both. Classes Are Live and Instructor-Led, Online or In-Class in Hyderabad, and Every Class Is Recorded so You Can Revise or Catch up. ARA Solutions Is Based in Hyderabad.',
      },
      {
        q: 'What Is the AI Product Owner Course Fee in Hyderabad?',
        a: 'Fees Depend on the Batch and Payment Option. Call or WhatsApp +91 90100 09225 for the Current Fees, EMI Options and the Next Batch Date.',
      },
      {
        q: 'Does the AI Product Owner Course Include Placement Support?',
        a: 'Yes. It Includes Resume and LinkedIn Help, Mock Interviews and Job Referrals Through ARA’s IT Staffing Clients and Partner Companies Until You Land Your First Offer. Offers Depend on Your Interview Performance.',
      },
    ],
  },
];
