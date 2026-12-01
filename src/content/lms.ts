/**
 * The ARA learning platform (LMS), as learners see it. Only features the platform actually has
 * (checked in the LMS code, ara-backend): live Zoom classes per batch, automatic class recordings,
 * per-lesson progress, an AI helper and trainer announcements.
 *
 * Not shown until ARA confirms them: how long course access lasts, completion certificates,
 * the AI helper's name, and the student login address.
 */
export const lmsFeatures = [
  {
    key: 'live',
    title: 'Live Classes on Zoom',
    short: 'Live Classes',
    text: 'Live Classes Are Scheduled for Your Batch, with Your Trainer.',
  },
  {
    key: 'recorded',
    title: 'Every Class Recorded',
    short: 'Every Class Recorded',
    text: 'Missed a Class? Each Live Class Is Recorded and Added to Your Course to Watch Later.',
  },
  {
    key: 'progress',
    title: 'Track Your Progress',
    short: 'Progress Tracking',
    text: 'See How Far You Are Through Each Program, Lesson by Lesson.',
  },
  {
    key: 'ai',
    title: 'AI Study Helper',
    short: 'AI Study Helper',
    text: 'Ask Questions While You Study, Right Inside the Platform.',
  },
  {
    key: 'updates',
    title: 'Trainer Updates',
    short: 'Trainer Updates',
    text: 'Announcements from Your Trainer for Your Batch, in One Place.',
  },
] as const;

export type LmsFeatureKey = (typeof lmsFeatures)[number]['key'];

/**
 * Career support included with every program, as the course pages and FAQs already say: resume and LinkedIn
 * help, mock interviews, interview preparation and placement assistance (which does not guarantee a job).
 */
export const careerIncluded = [
  { key: 'mock', short: 'Mock Interviews' },
  { key: 'prep', short: 'Interview Preparation' },
  { key: 'resume', short: 'Resume and LinkedIn Help' },
  { key: 'placement', short: 'Placement Assistance' },
] as const;

export type CareerKey = (typeof careerIncluded)[number]['key'];

export const lmsIntro =
  'Every Program Runs on Our Own Learning Platform: Join Live Classes, Catch up on Recordings and Track Your Progress in One Place.';
