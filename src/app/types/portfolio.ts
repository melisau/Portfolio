import type { LucideIcon } from "lucide-react";

export type SocialLink = {
  label: string;
  url: string;
  icon: LucideIcon;
};

export type Project = {
  slug: string;
  kinds: Array<'web' | 'mobile' | 'game' | 'shopify'>;
  /* Kartın üzerine gelince oynayan kısa, sessiz video. */
  preview?: string;
  title: string;
  category: string;
  summary: string;
  technologies: string[];
  year: string;
  image: string;
  imageFit?: "cover" | "contain";
  imageBackground?: string;
  accent: string;
  liveUrl?: string;
  sourceUrl?: string;
};

export type Experience = {
  title: string;
  organization: string;
  period: string;
  description: string;
};

export type SkillGroup = {
  title: string;
  description: string;
  skills: string[];
  icon: LucideIcon;
};
