export type PublishStatus = "draft" | "published" | "archived";

export interface NavigationMenu {
  id: string;
  label: string;
  href: string;
  location: "header" | "footer";
  is_external: boolean;
  is_active: boolean;
  display_order: number;
}

export interface ExternalLink {
  id: string;
  link_key: string;
  label: string;
  description: string | null;
  url: string;
  is_active: boolean;
  open_in_new_tab: boolean;
}

export interface WebsitePageSection {
  title: string;
  body?: string;
  items?: string[];
}

export interface WebsitePageContent {
  subtitle?: string;
  sections?: WebsitePageSection[];
}

export interface WebsitePage {
  id: string;
  slug: string;
  title: string;
  content: WebsitePageContent;
  status: PublishStatus;
}

export interface HomepageBanner {
  id: string;
  title: string;
  subtitle: string | null;
  image_url: string | null;
  cta_label: string | null;
  cta_url: string | null;
  is_active: boolean;
  display_order: number;
}

export interface Program {
  id: string;
  slug: string;
  name: string;
  category: string;
  short_description: string;
  full_description: string | null;
  objectives?: string | null;
  requirements?: string | null;
  image_url: string | null;
  registration_url: string | null;
  status: PublishStatus;
  is_featured: boolean;
  display_order: number;
}

export interface Course {
  id: string;
  slug: string;
  title: string;
  short_description: string | null;
  description: string | null;
  thumbnail_url: string | null;
  level: string | null;
  schedule_info: string | null;
  category_name?: string | null;
  status: PublishStatus;
  display_order: number;
}

export interface ScholarshipRequirement {
  id: string;
  scholarship_id: string;
  requirement_text: string;
  display_order: number;
}

export interface ScholarshipProgram {
  id: string;
  slug: string;
  name: string;
  description: string;
  coverage_benefits: string | null;
  terms_conditions: string | null;
  application_procedures: string | null;
  registration_start: string | null;
  registration_end: string | null;
  important_dates: string | null;
  registration_url: string | null;
  announcements: string | null;
  image_url: string | null;
  status: PublishStatus;
  requirements?: ScholarshipRequirement[];
}

export interface ScholarshipAwardee {
  id: string;
  scholarship_id: string | null;
  full_name: string;
  school_origin: string;
  receiving_university: string;
  photo_url: string | null;
  status: PublishStatus;
  display_order: number;
}

export interface PartnerSchool {
  id: string;
  school_name: string;
  city_regency: string;
  province: string;
  photo_url: string | null;
  status: PublishStatus;
  display_order: number;
}

export interface MediaPartner {
  id: string;
  media_name: string;
  logo_url: string | null;
  status: PublishStatus;
  display_order: number;
}

export interface CorporatePartner {
  id: string;
  company_name: string;
  logo_url: string | null;
  status: PublishStatus;
  display_order: number;
}

export interface UniversityPartner {
  id: string;
  university_name: string;
  logo_url: string | null;
  status: PublishStatus;
  display_order: number;
}

export interface Article {
  id: string;
  slug: string;
  title: string;
  excerpt: string | null;
  content: string;
  cover_image_url: string | null;
  category_name?: string | null;
  published_at: string | null;
  status: PublishStatus;
}

export interface SiteIdentity {
  brand_name: string;
  meaning: string;
  tagline: string;
  email: string;
  phone: string;
  whatsapp: string;
  address: string;
}

export interface SocialLink {
  platform: string;
  label: string;
  url: string;
}

export interface HomepageHeroContent {
  badge?: string;
  title?: string;
  highlight?: string;
  description?: string;
  points?: string[];
}

export interface HomepageAboutCard {
  label: string;
  desc: string;
}

export interface HomepageAboutContent {
  eyebrow?: string;
  title?: string;
  body?: string;
  cards?: HomepageAboutCard[];
}

export interface HomepageAdvantage {
  title: string;
  desc: string;
}

export interface HomepageAdvantagesContent {
  eyebrow?: string;
  title?: string;
  items?: HomepageAdvantage[];
}

export interface HomepageContent {
  hero?: HomepageHeroContent;
  about?: HomepageAboutContent;
  advantages?: HomepageAdvantagesContent;
}

export interface ResolvedHomepageContent {
  hero: Required<HomepageHeroContent>;
  about: Required<HomepageAboutContent>;
  advantages: Required<HomepageAdvantagesContent>;
}

// ---------------------------------------------------------------------------
// LMS & PORTAL SISWA
// ---------------------------------------------------------------------------
export interface StudentProfile {
  id: string;
  user_id: string;
  student_code: string;
  school_origin: string | null;
  institution_name: string | null;
  address: string | null;
  date_of_birth: string | null;
}

export interface LearningModule {
  id: string;
  course_id: string;
  title: string;
  description: string | null;
  display_order: number;
  is_published: boolean;
}

export type MaterialType = "text" | "pdf" | "image" | "resource" | "link";

export interface LearningMaterial {
  id: string;
  module_id: string;
  title: string;
  material_type: MaterialType;
  content_text: string | null;
  file_url: string | null;
  is_downloadable: boolean;
  display_order: number;
}

export interface LearningVideo {
  id: string;
  module_id: string;
  title: string;
  description: string | null;
  video_url: string;
  duration_seconds: number | null;
  display_order: number;
}

export interface Assignment {
  id: string;
  module_id: string;
  title: string;
  instructions: string;
  due_date: string | null;
  max_score: number;
  is_published: boolean;
}

export type SubmissionStatus =
  | "submitted"
  | "reviewed"
  | "returned"
  | "approved";

export interface Submission {
  id: string;
  assignment_id: string;
  student_id: string;
  file_url: string | null;
  notes: string | null;
  status: SubmissionStatus;
  score: number | null;
  feedback: string | null;
  submitted_at: string;
  reviewed_at: string | null;
}

export type EnrollmentStatus = "active" | "completed" | "suspended";

export interface Enrollment {
  id: string;
  student_id: string;
  course_id: string;
  status: EnrollmentStatus;
  enrolled_at: string;
  completed_at: string | null;
}

export interface LearningProgress {
  id: string;
  student_id: string;
  module_id: string;
  is_completed: boolean;
  progress_percent: number;
  last_accessed_at: string;
  completed_at: string | null;
}

export interface Certificate {
  id: string;
  student_id: string;
  course_id: string | null;
  certificate_number: string;
  title: string;
  file_url: string;
  issued_at: string;
}

export interface AppNotification {
  id: string;
  user_id: string | null;
  title: string;
  message: string;
  category: string;
  is_read: boolean;
  is_global: boolean;
  created_at: string;
}
