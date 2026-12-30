import type { HTMLAttributes, ReactNode } from "react";

export interface NavLink { href: string; label: string }
export interface HeaderProps { links: NavLink[]; sticky?: boolean }
export interface ButtonProps { children?: ReactNode }
export interface SocialLink { icon: ReactNode; url: string; label?: string }
export interface SocialLinksProps { links: SocialLink[]; className?: string }
export interface TextTypeProps extends HTMLAttributes<HTMLElement> {
  text: string | string[];
  typingSpeed?: number;
  loop?: boolean;
  showCursor?: boolean;
  cursorCharacter?: ReactNode;
  pauseDuration?: number;
  initialDelay?: number;
  startOnVisible?: boolean;
}

export interface WorkCardProps {
  href: string;
  title: string;
  logo: ReactNode;
  period: string;
  summary: string;
  linkLabel: string;
  stats?: { value: string; label: string }[];
  featured?: boolean;
}
export interface ProjectImage { src: string; alt: string; width: number; height: number }
export interface Project {
  id: string;
  year: number;
  month: string;
  title: string;
  role?: string;
  subtitle?: string;
  status?: { label: string };
  metrics?: { value: string; label: string }[];
  impact?: string;
  bullets?: string[];
  techGroups?: { category: string; items: string[] }[];
  tech?: string[];
  links?: { label: string; href: string }[];
  images?: ProjectImage[];
  imagePlaceholder?: boolean;
}
export interface ProjectTimelineCardProps { project: Project }
export interface ProjectTimelineProps { projects: Project[] }
export interface ProjectImageGalleryProps { images: ProjectImage[] }

export interface MetricCardProps {
  label: string;
  value: number | string;
  delta?: string;
  deltaTone?: "good" | "bad" | "neutral";
  helpText?: string;
}
export interface StatBarRowProps {
  percent: number;
  label: ReactNode;
  gradientFrom: string;
  gradientTo: string;
  code?: string;
  icon?: ReactNode;
  tooltip?: ReactNode;
}
export interface DonutChartProps { data: { label: string; percent: number; color: string; icon?: ReactNode }[] }
export interface TrafficLineChartProps {
  dates: string[];
  series: { label: string; color: string; values: number[] }[];
  caption?: string;
}
export interface LabeledRow { name: string; visitors: number; pageViews?: number; uniqueVisitors?: number }
export interface DashboardPanelProps {
  visitors: MetricCardProps[];
  series?: { dates: string[]; visitors: number[]; pageViews: number[] };
  countries: { code: string; name: string; visitors: number; pageViews: number; uniqueVisitors: number }[];
  devices: LabeledRow[];
  browsers: LabeledRow[];
  os: LabeledRow[];
  referrers: LabeledRow[];
  title?: string;
  subheader?: string;
  credit?: ReactNode;
  topN?: number;
}
export interface AboutSectionProps { data?: Omit<DashboardPanelProps, "credit"> }
export interface ContactProps { email: string; blurb: ReactNode; name: string; location: string; photoSrc: string }
