import {
  BriefcaseBusiness,
  CirclePlay,
  FileUser,
  ListChecks,
  Megaphone,
  MessagesSquare,
  Sparkles,
  Users,
  Video,
  type LucideIcon,
} from 'lucide-react';
import { careerIncluded, lmsFeatures, type CareerKey, type LmsFeatureKey } from '@/content/lms';

/** One icon per learning-platform feature, shared by the Training page section and the program pages. */
export const LMS_ICONS: Record<LmsFeatureKey, LucideIcon> = {
  live: Video,
  recorded: CirclePlay,
  progress: ListChecks,
  ai: Sparkles,
  updates: Megaphone,
};

/** One icon per career-support item. */
export const CAREER_ICONS: Record<CareerKey, LucideIcon> = {
  mock: Users,
  prep: MessagesSquare,
  resume: FileUser,
  placement: BriefcaseBusiness,
};

/** Everything included with every program, with its icon: the platform features first, then the career support. */
export const INCLUDED: { key: string; short: string; Icon: LucideIcon }[] = [
  ...lmsFeatures.map((feature) => ({ key: feature.key, short: feature.short, Icon: LMS_ICONS[feature.key] })),
  ...careerIncluded.map((item) => ({ key: item.key, short: item.short, Icon: CAREER_ICONS[item.key] })),
];
