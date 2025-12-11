import { LucideIcon } from 'lucide-react';

export interface NavItem {
  label: string;
  href: string;
}

export interface ServiceItem {
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface PortfolioItem {
  title: string;
  category: string;
  description: string;
  imageUrl: string;
  stats?: string;
}

export interface TeamMember {
  name: string;
  role: string;
  description: string;
  imageUrl: string;
}

export interface BlogPost {
  title: string;
  excerpt: string;
  date: string;
}
