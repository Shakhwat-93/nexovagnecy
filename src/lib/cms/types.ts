export type CmsTabName =
  | 'site_settings'
  | 'services'
  | 'projects'
  | 'process_steps'
  | 'why_nexova'
  | 'packages'
  | 'testimonials'
  | 'inquiries';

export interface SiteSettingRow {
  key: string;
  value: string;
  group: string;
  description: string;
}

export interface ServiceItem {
  id: string;
  order: string;
  title: string;
  tagline: string;
  description: string;
  deliverables: string; // pipe-separated
  badge: string;
  active: string;
}

export interface ProjectItem {
  id: string;
  order: string;
  title: string;
  category: 'Motion Video' | 'Website' | 'SaaS' | 'Digital' | string;
  summary: string;
  thumbnail_url: string;
  video_url: string;
  live_url: string;
  tags: string; // pipe-separated
  is_placeholder: string;
  featured: string;
  active: string;
}

export interface ProcessStepItem {
  id: string;
  order: string;
  step_number: string;
  title: string;
  description: string;
  deliverable_note: string;
}

export interface WhyNexovaItem {
  id: string;
  order: string;
  title: string;
  description: string;
  icon: string;
  span: 'wide' | 'normal' | string;
  accent_label: string;
}

export interface PackageItem {
  id: string;
  order: string;
  name: string;
  subtitle: string;
  price_placeholder: string;
  billing_note: string;
  features: string; // pipe-separated
  cta_label: string;
  highlighted: string;
  active: string;
}

export interface TestimonialItem {
  id: string;
  order: string;
  quote: string;
  author_name: string;
  author_role: string;
  company: string;
  is_placeholder: string;
  active: string;
}

export interface InquiryItem {
  id: string;
  created_at: string;
  name: string;
  email: string;
  service: string;
  budget: string;
  message: string;
  status: 'New' | 'Contacted' | 'Closed' | string;
}

export interface CmsDatabase {
  site_settings: SiteSettingRow[];
  services: ServiceItem[];
  projects: ProjectItem[];
  process_steps: ProcessStepItem[];
  why_nexova: WhyNexovaItem[];
  packages: PackageItem[];
  testimonials: TestimonialItem[];
  inquiries: InquiryItem[];
}

export type CmsBackendMode = 'apps-script' | 'service-account' | 'local-json';

export interface CmsResponse {
  data: CmsDatabase;
  settings: Record<string, string>;
  mode: CmsBackendMode;
  sheetId: string;
  updatedAt: string;
}
