import type { CategoryInfo, DisciplineInfo, ArticleCategory, Discipline } from '../types';

export const CATEGORIES: CategoryInfo[] = [
  { id: 'phd', label: 'PhD Positions', description: 'Doctoral research opportunities', icon: 'GraduationCap', color: 'bg-primary-500' },
  { id: 'postdoc', label: 'Postdoc', description: 'Postdoctoral research positions', icon: 'Microscope', color: 'bg-cyan-500' },
  { id: 'faculty', label: 'Faculty Jobs', description: 'Professor and lecturer positions', icon: 'Building2', color: 'bg-accent-500' },
  { id: 'conference', label: 'Conferences', description: 'Academic conferences and symposiums', icon: 'Users', color: 'bg-teal-500' },
  { id: 'scholarship', label: 'Scholarships', description: 'Funding for studies', icon: 'Award', color: 'bg-emerald-500' },
  { id: 'grant', label: 'Grants', description: 'Research funding opportunities', icon: 'Banknote', color: 'bg-green-500' },
  { id: 'workshop', label: 'Workshops', description: 'Training and skill development', icon: 'Wrench', color: 'bg-orange-500' },
  { id: 'internship', label: 'Internships', description: 'Research internship programs', icon: 'Briefcase', color: 'bg-amber-500' },
  { id: 'fellowship', label: 'Fellowships', description: 'Fellowship programs', icon: 'Star', color: 'bg-yellow-500' },
  { id: 'award', label: 'Awards', description: 'Academic recognitions', icon: 'Trophy', color: 'bg-rose-500' },
];

export const DISCIPLINES: DisciplineInfo[] = [
  { id: 'computer-science', label: 'Computer Science', icon: 'Monitor' },
  { id: 'engineering', label: 'Engineering', icon: 'Cog' },
  { id: 'physics', label: 'Physics', icon: 'Atom' },
  { id: 'mathematics', label: 'Mathematics', icon: 'Calculator' },
  { id: 'biology', label: 'Biology', icon: 'Dna' },
  { id: 'chemistry', label: 'Chemistry', icon: 'FlaskConical' },
  { id: 'medicine', label: 'Medicine', icon: 'Stethoscope' },
  { id: 'economics', label: 'Economics', icon: 'TrendingUp' },
  { id: 'business', label: 'Business', icon: 'LineChart' },
  { id: 'social-sciences', label: 'Social Sciences', icon: 'Users' },
  { id: 'humanities', label: 'Humanities', icon: 'BookOpen' },
  { id: 'arts', label: 'Arts', icon: 'Palette' },
  { id: 'law', label: 'Law', icon: 'Scale' },
  { id: 'education', label: 'Education', icon: 'School' },
  { id: 'environmental', label: 'Environmental', icon: 'Leaf' },
  { id: 'interdisciplinary', label: 'Interdisciplinary', icon: 'Layers' },
];

export const LOCATIONS = [
  'Pan India',
  'Tamil Nadu',
  'Madhya Pradesh',
  'Gujarat',
  'Odisha',
  'Andhra Pradesh',
  'Chhattisgarh',
  'Chandigarh',
  'Maharashtra',
  'Karnataka',
  'Delhi',
  'Uttar Pradesh',
  'West Bengal',
  'Rajasthan',
  'Kerala',
  'Telangana',
  'Bihar',
  'Punjab',
  'Haryana',
];

export const CATEGORY_MAP: Record<ArticleCategory, CategoryInfo> = Object.fromEntries(
  CATEGORIES.map(c => [c.id, c])
) as Record<ArticleCategory, CategoryInfo>;

export const DISCIPLINE_MAP: Record<Discipline, DisciplineInfo> = Object.fromEntries(
  DISCIPLINES.map(d => [d.id, d])
) as Record<Discipline, DisciplineInfo>;

export const DEFAULT_NOTIFICATION_PREFERENCES = {
  email: true,
  browser: true,
  frequency: 'daily' as const,
  categories: ['phd', 'faculty', 'conference'] as ArticleCategory[],
  deadlineReminders: true,
  deadlineReminderDays: 7,
};

export const ITEMS_PER_PAGE = 12;

