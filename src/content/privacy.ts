import { site } from './site';

/**
 * The privacy policy (/privacy/; renamed from "Privacy Notice", client, 3 Dec 2026), from the client's "Privacy notice" document (Nov 2026), written for India's
 * Digital Personal Data Protection Act, 2023. It must describe what the site and the team really do, so update
 * it whenever a form, tool or tracking tag changes (and change `updated`). The document asks for a lawyer's
 * review before it is final.
 *
 * Facts the client still has to supply are left out rather than guessed (see the document's "Confirm before
 * publishing" list): registered office address and CIN, the grievance contact's name, response times, retention
 * periods, office hours, and whether advertising tags are used. Add them here when they arrive.
 * Ask ARA's provider (Anthropic, Claude) is taken from the site's settings; check it if the provider changes. Since 17 Dec 2026
 * Ask ARA chats are not saved; "Talk to an Advisor" requests and chats go to the CRM (lib/advisor-chat). Chats saved
 * to the Google Sheet before then are deleted after CHAT_KEEP_MONTHS (lib/chat-log): change both together.
 *
 * Text supports **bold** and [links](https://example.com); table cells too.
 */

export type PrivacyBlock =
  | { kind: 'text'; text: string }
  | { kind: 'list'; items: string[] }
  /** `rowHead`: how the first column looks: names in code type (cookies), bold, or plain. */
  | { kind: 'table'; caption: string; head: string[]; rows: string[][]; rowHead?: 'code' | 'bold' | 'plain' }
  | { kind: 'contact' };

export type PrivacySection = { id: string; title: string; blocks: PrivacyBlock[] };

export type Privacy = {
  updated: string;
  intro: string;
  /** "Privacy at a glance": the short version, at the top. */
  glance: string[];
  sections: PrivacySection[];
};

const email = `[${site.email}](${site.emailHref})`;
const privacyEmail = `[${site.email}](${site.emailHref}?subject=Privacy%20Request)`;

export const privacyRequestHref = `${site.emailHref}?subject=Privacy%20Request`;

export const privacy: Privacy = {
  updated: '17 December 2026',
  intro:
    'This Policy Explains What Personal Information ARA Solutions Collects, Why We Collect It, Who Sees It, How Long We Keep It, and What You Can Do About It. It Applies to arasolutions.in and to the Training, Placement and Staffing Work We Do Through It, on the Phone, on WhatsApp and by Email.',
  glance: [
    'We Collect Only What We Need to Help You: Your Name, Contact Details, What You Are Looking for, and Basic Website Usage.',
    'We Use It to Answer Your Enquiry, Run Our Training and Placement, Consider Candidates for Roles, and Help Employers Hire.',
    'We Never Sell Your Personal Information, and We Do Not Hand It to Others so That They Can Market to You.',
    'A Candidate’s Profile Goes to an Employer Only After the Candidate Agrees to It for That Role.',
    `You Can Ask to See, Correct or Delete Your Data, or Withdraw Your Consent, at Any Time. Write to ${email}.`,
  ],
  sections: [
    {
      id: 'who-we-are',
      title: 'Who We Are',
      blocks: [
        {
          kind: 'text',
          text: `${site.legalName} (“ARA”, “We”, “Us”) Is a Company in ${site.address.city}, ${site.address.region}, ${site.address.country}. We Provide IT Training with Placement Support, Corporate Training, and IT and Non-IT Staffing and Recruitment.`,
        },
        {
          kind: 'text',
          text: 'Under India’s Digital Personal Data Protection Act, 2023 (“DPDP Act”), ARA Is the **Data Fiduciary** for the Personal Data Described Here. That Means We Decide Why and How It Is Used, and We Are Responsible for Looking After It.',
        },
      ],
    },
    {
      id: 'which-part',
      title: 'Which Part Applies to You',
      blocks: [
        {
          kind: 'table',
          caption: 'Which Sections of This Policy Apply to You',
          head: ['If You Are…', 'What We Hold', 'Read Sections'],
          rows: [
            [
              'Visiting the Website',
              'Technical and Usage Data, Cookies',
              '[3](#what-we-collect), [4](#cookies)',
            ],
            [
              'Sending an Enquiry or Using Ask ARA',
              'Your Details and What You Tell Us',
              '[3](#what-we-collect), [4](#cookies)',
            ],
            [
              'A Candidate or Jobseeker',
              'Your CV and Career Details',
              '[3](#what-we-collect), [6](#sharing)',
            ],
            [
              'A Learner or Course Applicant',
              'Your Enrolment, Progress and Placement Records',
              '[3](#what-we-collect), [6](#sharing)',
            ],
            [
              'An Employer or Client',
              'Your Business Contact Details and Hiring Needs',
              '[3](#what-we-collect), [6](#sharing)',
            ],
          ],
        },
        { kind: 'text', text: 'Sections 5 to 13 Apply to Everyone.' },
      ],
    },
    {
      id: 'what-we-collect',
      title: 'What We Collect, Why, and Who Sees It',
      blocks: [
        {
          kind: 'text',
          text: 'We List Each Kind of Information, the Reason We Collect It, and Who Inside or Outside ARA Can See It.',
        },
        {
          kind: 'table',
          caption: 'What We Collect, Why We Need It and Who Sees It',
          head: ['What You Give Us', 'Why We Need It', 'Who Sees It'],
          rowHead: 'plain',
          rows: [
            [
              '**Enquiry Form:** Your Name, Phone or WhatsApp Number, the Service You Are Interested in and, If You Choose, Your Email, Background, Message and the Page You Came From',
              'To Reply, Discuss Training or Hiring, and Follow Up',
              'Our Counsellors and Recruiters Handling Your Enquiry',
            ],
            [
              '**Ask ARA Assistant:** The Questions You Type and the Answers. If You Tap Talk to an Advisor: Your Name, Phone Number, Email If You Give It, How You Want Us to Reply, Whether You Want Course Updates, Your Latest Question, Ask ARA’s Answer, the Page You Were on and Your Chat with Our Team',
              'To Produce an Answer, Connect You with Our Team, Reply the Way You Chose and Follow Up',
              'Our AI Provider, Anthropic (Claude), Which Writes the Answers, and Our Counsellors and Recruiters, Who See Your Advisor Request and Chat',
            ],
            [
              '**Candidates:** CV, Contact Details, Experience, Qualifications, Skills, LinkedIn Profile If You Share It, and Notes from Our Conversations with You',
              'To Assess Your Fit, Match You to Roles, and Put You Forward When You Agree',
              'Our Recruitment Team. An Employer, Only as Set Out in [Section 6](#sharing)',
            ],
            [
              '**Learners:** Name, Contact Details, Education and Work Background, CV, Enrolment Details, Attendance and Assessment Records, and Placement-Support Records',
              'To Run Your Course, Track Your Progress and Support Your Job Search',
              'Your Trainers, Our Placement Team and Our Administrators',
            ],
            [
              '**Employers and Clients:** Your Name, Role, Company, Work Email and Phone, and the Roles or Skills You Need',
              'To Understand Your Brief, Find Suitable Candidates and Manage Our Work with You',
              'Our Client-Engagement and Recruitment Teams',
            ],
            [
              '**Calls, WhatsApp and Email:** Your Contact Details and What You Tell Us',
              'To Answer You and Keep a Record of What We Agreed',
              'The Team Member Handling Your Conversation',
            ],
          ],
        },
        {
          kind: 'text',
          text: 'Please Do Not Send Us Bank Details, Government ID Numbers (Such as Aadhaar or PAN) or Health Information Unless We Have Specifically Asked for Them for a Stated Reason. If a CV Contains Them, We Will Remove Them.',
        },
        {
          kind: 'text',
          text: '**Collected Automatically When You Visit the Site:** Your IP Address, Browser and Device Type, the Pages You View, How You Reached Us, and the Date and Time of Your Visit. We Use This to Keep the Site Secure, Stop Spam and Abuse (Including Rate Limiting), Fix Problems and Understand How the Site Is Used.',
        },
        {
          kind: 'text',
          text: '**Ask ARA.** Ask ARA Is an AI Assistant. What You Type Is Passed to Our AI Provider so It Can Write a Reply. We Do Not Save Your Chat with Ask ARA. If You Tap Talk to an Advisor, We Save Your Name, Phone Number, Email If You Give It, How You Want Us to Reply, Your Latest Question, Ask ARA’s Answer and the Page You Were on in Our Customer-Management System, and Our Team Replies to You There or the Way You Chose. If You Tick Course Updates by Email or WhatsApp, We Record That Choice, and You Can Change It Any Time. Please Do Not Type Other Personal Details, Such as Your CV, Bank Details, ID Numbers, Passwords, PINs or OTPs.',
        },
      ],
    },
    {
      id: 'cookies',
      title: 'Cookies and Analytics',
      blocks: [
        {
          kind: 'text',
          text: 'Cookies Are Small Files That a Website Stores in Your Browser. We Use Only the Following.',
        },
        {
          kind: 'table',
          caption: 'Cookies and Browser Storage Used on This Website',
          head: ['Name', 'Set By', 'What It Does', 'How Long It Lasts'],
          rowHead: 'code',
          rows: [
            [
              'Google Tag Manager',
              'Google',
              'Loads Our Measurement Tools. Sets No Cookies of Its Own',
              'Nothing Is Stored',
            ],
            [
              '_ga, _ga_*',
              'Google Analytics',
              'Counts Visits and Builds Combined Reports on How the Site Is Used',
              'Up to 2 Years',
            ],
            [
              'ara-dock-min',
              'ARA Solutions',
              'Remembers Whether You Minimised the Contact Panel',
              'Until You Close the Tab. Never Sent to Us',
            ],
          ],
        },
        {
          kind: 'text',
          text: 'You Can Block or Delete Cookies in Your Browser Settings, or Install Google’s [Analytics Opt-Out Add-on](https://tools.google.com/dlpage/gaoptout). The Site Works Without Them. For How Google Handles Data, See [Google’s Own Privacy Policy](https://policies.google.com/privacy).',
        },
      ],
    },
    {
      id: 'why-we-use',
      title: 'Why We May Use Your Information',
      blocks: [
        {
          kind: 'text',
          text: 'We Use Your Information with Your Consent. You Give It When You Submit a Form, Contact Us, Apply for a Role or Enrol on a Course. You Can Withdraw It at Any Time ([Section 10](#your-rights)).',
        },
        {
          kind: 'text',
          text: 'Some Uses Do Not Need Consent Because the Law Allows Them. For Example, We May Keep Records or Share Information Where a Law, Court or Government Authority Requires It, or to Protect Rights, Safety or Property.',
        },
        { kind: 'text', text: 'We Use Your Information for These Purposes, and No Others:' },
        {
          kind: 'list',
          items: [
            'Replying to Your Enquiry and Contacting You by Phone, WhatsApp or Email About It;',
            'Running Training and Placement, and Delivering Staffing, Recruitment and Consulting Services;',
            'Considering Candidates for Roles and Putting Them Forward;',
            'Answering Your Questions in Ask ARA, and Calling You Back When You Ask Us To;',
            'Measuring and Improving the Website and Our Marketing;',
            'Keeping Our Systems Secure and Preventing Spam and Abuse;',
            'Meeting Our Legal Obligations and Protecting Our Legal Rights.',
          ],
        },
      ],
    },
    {
      id: 'sharing',
      title: 'Who We Share It With',
      blocks: [
        { kind: 'text', text: 'We Never Sell Your Personal Information.' },
        {
          kind: 'table',
          caption: 'Who We Share Personal Information With',
          head: ['Who', 'What They Receive', 'Why'],
          rows: [
            [
              'Employers and Clients',
              'A Candidate’s Profile (CV and Relevant Details)',
              'Only for a Role the Candidate Has Agreed to Be Put Forward For',
            ],
            [
              'Service Providers',
              'Only What They Need to Do Their Job',
              'Website Hosting (Amazon Web Services, Mumbai Region), Google Sheets and Our Email and Customer-Management Tools, Google Analytics, and Our Ask ARA Provider (Anthropic)',
            ],
            [
              'Authorities and Advisers',
              'Information the Law Requires, or That We Need to Protect Our Rights',
              'Legal, Regulatory or Court Requirements, and Our Professional Advisers, Under a Duty of Confidentiality',
            ],
            [
              'A Successor Business',
              'Relevant Records',
              'If ARA Is Merged with, or Sold to, Another Business. We Will Tell You, and This Policy Will Keep Applying',
            ],
          ],
        },
        {
          kind: 'text',
          text: 'Our Service Providers Act on Our Instructions and May Not Use Your Information for Their Own Purposes.',
        },
        {
          kind: 'text',
          text: '**Candidates.** Before We Send Your Profile to an Employer, We Tell You the Role and the Company, or Describe the Company If Its Name Is Confidential, and Ask Whether You Want to Be Considered. We Go Ahead Only When You Say Yes, by Call, WhatsApp or Email. You Can Say No, and You Can Withdraw Later.',
        },
      ],
    },
    {
      id: 'storage',
      title: 'Where Your Information Is Stored',
      blocks: [
        {
          kind: 'text',
          text: 'Our Website Is Hosted by Amazon Web Services in Its Mumbai Region, in India. Some of Our Providers, Such as Google and Our AI Provider, May Process Information Outside India, Including in the United States. Where That Happens, We Choose Providers with Established Security Practices and Rely on the Protections in Our Agreements with Them.',
        },
        {
          kind: 'text',
          text: 'If You Contact Us from Outside India, for Example from the UK or EU, Local Law May Give You Additional Rights. Tell Us and We Will Respond to Your Request in Line with the Law That Applies to You.',
        },
      ],
    },
    {
      id: 'retention',
      title: 'How Long We Keep It',
      blocks: [
        {
          kind: 'text',
          text: 'We Keep Information Only for as Long as We Need It for the Purpose It Was Collected for. After That We Delete or Anonymise It, Unless the Law Requires Us to Keep It Longer.',
        },
        {
          kind: 'table',
          caption: 'How Long We Keep Each Kind of Information',
          head: ['Information', 'How Long We Keep It'],
          rows: [
            [
              'Enquiry Details',
              'While We Help You with Your Enquiry and Follow up. You Can Ask Us to Delete Them Sooner',
            ],
            [
              'Candidate CVs and Profiles',
              'While You Are an Active Candidate, and Longer Only If You Ask Us to Keep You on File for Future Roles. You Can Ask Us to Delete It Sooner',
            ],
            [
              'Learner Records',
              'While You Are on the Course and While We Support Your Placement, so We Can Confirm Your Course Details',
            ],
            [
              'Employer and Client Contacts',
              'While We Work Together, and Afterwards Only as Long as Our Records Need',
            ],
            [
              'Website Server Logs (Including IP Addresses)',
              'Only as Long as We Need Them to Keep the Site Secure and Fix Problems',
            ],
            ['Analytics Data', 'As Set in Our Google Analytics Account'],
            [
              'Talk to an Advisor Requests and Chats',
              'While We Help You with Your Request and Follow up. You Can Ask Us to Delete Them Sooner',
            ],
            [
              'Ask ARA Chats Saved Before 17 December 2026',
              'Up to 6 Months, Then Deleted. Our AI Provider Also Handles Chats Under Its Own Terms',
            ],
            ['Records We Must Keep by Law, Such as Accounts', 'For the Period the Law Requires'],
          ],
        },
      ],
    },
    {
      id: 'security',
      title: 'How We Protect It',
      blocks: [
        {
          kind: 'text',
          text: 'We Use Reasonable Security Safeguards. The Site Is Served Only Over HTTPS. Only the Staff Who Need an Enquiry, CV or Learner Record to Do Their Work Can Open It. We Use Established, Reputable Providers and Review Who Has Access.',
        },
        {
          kind: 'text',
          text: 'If a Personal-Data Breach Affects You, We Will Tell You and the Authorities as the Law Requires.',
        },
      ],
    },
    {
      id: 'your-rights',
      title: 'Your Rights',
      blocks: [
        { kind: 'text', text: 'You Can Ask Us To:' },
        {
          kind: 'list',
          items: [
            'Show You a Summary of the Personal Data We Hold About You, and Who We Have Shared It With;',
            'Correct, Complete or Update Anything That Is Wrong or Out of Date;',
            'Erase Your Data, Unless the Law Requires Us to Keep It;',
            'Withdraw Your Consent at Any Time. This Will Not Affect What We Did Before You Withdrew It. It May Mean We Can No Longer Provide a Service That Needs Your Data;',
            'Deal with a Complaint About How We Have Handled Your Data;',
            'Nominate Another Person to Exercise Your Rights If You Die or Become Unable to Act for Yourself.',
          ],
        },
        {
          kind: 'text',
          text: `**How to Make a Request.** Email ${privacyEmail} with the Subject Line “Privacy Request”, or Call [${site.phone}](${site.phoneHref}). Tell Us Your Name and the Phone Number or Email You Used with Us, so That We Can Find Your Records and Confirm It Is You. There Is No Charge.`,
        },
        {
          kind: 'text',
          text: '**How Quickly We Reply.** We Acknowledge Your Request Promptly and Reply as Soon as We Can. If We Need Longer, We Will Tell You Why. The Law Allows up to 90 Days for Grievances, and We Will Never Take Longer.',
        },
        {
          kind: 'text',
          text: '**If You Are Not Satisfied.** Contact Us First ([Section 13](#contact)). If We Have Not Resolved Your Complaint, You Can Complain to the Data Protection Board of India.',
        },
      ],
    },
    {
      id: 'marketing',
      title: 'Calls, WhatsApp, Email and Marketing',
      blocks: [
        {
          kind: 'text',
          text: 'We Contact You About What You Asked Us About. If We Also Send You Information About Other Courses or Roles, Every Message Will Tell You How to Stop. You Can Also Tell Us on a Call, by WhatsApp or by Email, and We Will Stop. Stopping Marketing Does Not Stop Messages We Need to Send About a Course or Role You Have Already Joined or Applied For.',
        },
      ],
    },
    {
      id: 'children',
      title: 'Children',
      blocks: [
        {
          kind: 'text',
          text: `Our Services Are for People Aged 18 and Over. We Do Not Knowingly Collect Personal Data from Anyone Under 18. If You Believe a Child Has Given Us Their Information, Email ${email} and We Will Delete It, Unless the Law Requires Us to Keep It.`,
        },
      ],
    },
    {
      id: 'contact',
      title: 'Other Websites, Changes and Contact',
      blocks: [
        {
          kind: 'text',
          text: '**Links to Other Sites.** Our Site Links to Services Such as WhatsApp and Google Maps. They Have Their Own Privacy Policies, and This Policy Does Not Cover Them.',
        },
        {
          kind: 'text',
          text: '**Changes to This Policy.** If We Change How We Use Your Data, We Will Update This Page and Its “Last Updated” Date. For a Significant Change, We Will Show a Notice on the Site, and We Will Ask for Your Consent Again If the Law Requires It.',
        },
        { kind: 'text', text: '**Contact Us, and Our Grievance Contact**' },
        { kind: 'contact' },
      ],
    },
  ],
};
